// @ts-nocheck
// One flock flies through the page as it scrolls, after a 4-second intro on the first visit.
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

function loadFlight() {
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = '/flight.js';
    s.onload = () => resolve(window.Flight);
    s.onerror = reject;
    document.head.append(s);
  });
}

function playIntro(Flight) {
  // Adding ?intro to the address always plays it, for checking.
  const always = new URLSearchParams(location.search).has('intro');
  try {
    if (!always && localStorage.getItem('introSeen')) return null;
    localStorage.setItem('introSeen', '1');
  } catch {}
  const box = document.createElement('div');
  box.style.cssText = 'position:fixed;inset:0;z-index:50;overflow:hidden;background:var(--cream)';
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block';
  const skip = document.createElement('button');
  skip.type = 'button';
  skip.textContent = 'Skip intro';
  skip.style.cssText = 'position:absolute;right:24px;bottom:24px;min-height:48px;padding:0 24px;border:1.5px solid var(--white);border-radius:999px;background:var(--burgundy);color:var(--white);font:inherit;font-weight:600;cursor:pointer';
  box.append(canvas, skip);
  document.body.append(box);
  document.documentElement.style.overflow = 'hidden';

  const scene = new Flight.Intro(canvas, { birds: 72 });
  const fit = () => scene.resize(innerWidth, innerHeight);
  fit();
  addEventListener('resize', fit);
  // The full intro runs from 0 to 9.5 seconds. Only the last 4 are played.
  let time = 5.5, frames = 0, done = false;
  const end = () => {
    if (done) return;
    done = true;
    removeEventListener('resize', fit);
    scene.dispose();
    box.remove();
    document.documentElement.style.overflow = '';
  };
  skip.onclick = end;
  return (dt) => {
    if (done) return;
    time += dt;
    if (time >= 9.5) return end();
    scene.render(time);
    if (++frames > 1) box.style.background = 'transparent';
  };
}

async function start() {
  const page = document.querySelector('#page');
  if (reduced || !page) return;
  const Flight = await loadFlight();
  if (!Flight?.ok) return;
  const sky = document.createElement('canvas');
  sky.setAttribute('aria-hidden', 'true');
  sky.style.cssText = 'position:fixed;left:0;top:0;width:100%;height:100vh;pointer-events:none;z-index:1';
  page.append(sky);

  const stage = new Flight.Stage();
  page.querySelectorAll('canvas[data-scene]').forEach((c) => stage.add(c));
  const flock = new Flight.Travel(sky, page);
  // flight.js assumes another order of services. Sort the stops into our page order.
  flock.st.sort((a, b) =>
    a.e[0].compareDocumentPosition(b.e[0]) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
  const fit = () => { stage.size(); flock.size(); };
  fit();
  addEventListener('resize', fit);
  document.documentElement.classList.add('birds-on');
  const intro = playIntro(Flight);

  let clock = 1.2, last = performance.now();
  const tick = (now) => {
    const dt = Math.min(0.05, Math.max(0, now - last) / 1000);
    last = now;
    clock += dt;
    intro?.(dt);
    Flight.lift.step(dt);
    stage.frame(clock, false, true); // true hides the fixed birds
    flock.frame(clock, dt);
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

document.querySelectorAll('#contact a[href^="tel:"], #contact a[href^="mailto:"]').forEach((a) =>
  a.addEventListener('click', () => {
    if (window.Flight?.lift) window.Flight.lift.filled = 1;
  }));

addEventListener('load', () => start().catch(console.error));
export {};
