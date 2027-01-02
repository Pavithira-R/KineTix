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

function dispose(scene) {
  try {
    scene?.dispose();
  } catch (error) {
    console.error(error);
  }
}

/** Goes back to where the visitor was, or to the start of the page or linked section. */
function returnFocus(page, previous) {
  if (previous && page.contains(previous)) return previous.focus({ preventScroll: true });
  const target = document.getElementById(location.hash.slice(1)) ?? page;
  target.tabIndex = -1;
  target.style.outline = 'none';
  target.focus({ preventScroll: true });
}

function playIntro(Flight, page, endIntro) {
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
  skip.style.cssText = 'position:absolute;right:24px;bottom:24px;min-height:48px;padding:0 24px;border:1.5px solid var(--white);border-radius:999px;background:var(--burgundy);color:var(--white);font:inherit;font-weight:600;cursor:pointer;box-shadow:0 0 0 3px var(--white);outline-color:var(--burgundy)';
  box.append(canvas, skip);

  const scene = new Flight.Intro(canvas, { birds: 72 });
  const root = document.documentElement;
  const previousOverflow = root.style.overflow;
  skip.onclick = endIntro;
  document.body.append(box);
  root.style.overflow = 'hidden';
  // Only Skip can be reached while the intro covers the page.
  const previousFocus = document.activeElement;
  page.inert = true;
  skip.focus();

  // The full intro runs from 0 to 9.5 seconds. Only the last 4 are played.
  let time = 5.5, frames = 0;
  return {
    resize() {
      scene.resize(innerWidth, innerHeight);
    },
    frame(dt) {
      time += dt;
      if (time >= 9.5) return endIntro();
      scene.render(time);
      if (++frames > 1) box.style.background = 'transparent';
    },
    end() {
      box.remove();
      root.style.overflow = previousOverflow;
      page.inert = false;
      returnFocus(page, previousFocus);
      dispose(scene);
    },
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

  const canvases = page.querySelectorAll('canvas[data-scene]');
  let stage, flock, intro, frameId;
  const endIntro = () => {
    intro?.end();
    intro = null;
  };

  function stop(error) {
    if (frameId !== undefined) cancelAnimationFrame(frameId);
    removeEventListener('resize', fit);
    endIntro();
    sky.remove();
    document.documentElement.classList.remove('birds-on');
    canvases.forEach((canvas) => { canvas.style.visibility = 'hidden'; });
    dispose(flock);
    dispose(stage);
    console.error(error);
  }

  function fit() {
    try {
      stage.size();
      flock.size();
      intro?.resize();
    } catch (error) {
      stop(error);
    }
  }

  let clock = 1.2, last = performance.now();
  const tick = (now) => {
    try {
      const dt = Math.min(0.05, Math.max(0, now - last) / 1000);
      last = now;
      clock += dt;
      intro?.frame(dt);
      Flight.lift.step(dt);
      stage.frame(clock, false, true); // true hides the fixed birds
      flock.frame(clock, dt);
      frameId = requestAnimationFrame(tick);
    } catch (error) {
      stop(error);
    }
  };

  try {
    stage = new Flight.Stage();
    canvases.forEach((c) => stage.add(c));
    flock = new Flight.Travel(sky, page);
    // flight.js assumes another order of services. Sort the stops into our page order.
    flock.st.sort((a, b) =>
      a.e[0].compareDocumentPosition(b.e[0]) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
    intro = playIntro(Flight, page, endIntro);
    addEventListener('resize', fit);
    document.documentElement.classList.add('birds-on');
    frameId = requestAnimationFrame(tick);
    fit();
  } catch (error) {
    stop(error);
  }
}

document.querySelectorAll('#contact a[href^="tel:"], #contact a[href^="mailto:"]').forEach((a) =>
  a.addEventListener('click', () => {
    if (window.Flight?.lift) window.Flight.lift.filled = 1;
  }));

addEventListener('load', () => start().catch(console.error));
export {};
