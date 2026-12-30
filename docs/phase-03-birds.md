# Phase 03 guide: birds and intro

How to load the 3D birds and shorten the intro.

## Add the file

Copy the `.js` file from the mockup's `assets` folder to `public/flight.js`. It is about 760 KB, so it loads after the page.

It adds one object to the page, `window.Flight`:

| Part | What it does |
| --- | --- |
| `Flight.ok` | Says whether the device can show 3D |
| `Flight.Stage` | Draws the scenes inside the sections |
| `Flight.Intro` | Draws the paper tear |
| `Flight.Travel` | Draws a flock that follows scrolling (optional) |
| `Flight.lift` | Controls the birds lifting the weight |

## Load the birds

```ts
// src/scripts/birds.ts
declare global { interface Window { Flight: any } }

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

function loadFlight(): Promise<any> {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = '/flight.js';
    script.onload = () => resolve(window.Flight);
    script.onerror = reject;
    document.head.append(script);
  });
}

async function startBirds() {
  if (reduced) return;
  const Flight = await loadFlight();
  if (!Flight?.ok) return;

  const stage = new Flight.Stage();
  document.querySelectorAll('canvas[data-scene]').forEach((c) => stage.add(c));
  stage.size();
  addEventListener('resize', () => stage.size());
  document.documentElement.classList.add('birds-on');

  let clock = 0;
  let last = performance.now();
  const tick = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    clock += dt;
    Flight.lift.step(dt);
    stage.frame(clock, false, false);
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

addEventListener('load', () => startBirds().catch(() => {}));
export {};
```

Import it at the end of `Base.astro`:

```html
<script>import '../scripts/birds.ts';</script>
```

Scenes outside the screen are skipped automatically.

## Lift the weight

When a contact button is tapped, run:

```ts
if (window.Flight?.lift) window.Flight.lift.filled = 1;
```

## Team birds

Give each `perch` canvas a number from 0 to 5:

```html
<canvas data-scene="perch" data-i="0" aria-hidden="true"></canvas>
```

## Shorten the intro

The original intro runs from 0 to 9.5 seconds. Playing only 5.5 to 9.5 gives a 4-second intro that includes the paper tear.

1. Add a full-screen canvas over the page, with a Skip button.
2. Create it with `new Flight.Intro(canvas, { birds: 72 })`.
3. Call `resize(width, height)` once, and again if the window changes size.
4. On each frame, call `render(time)`, with the time going from 5.5 to 9.5.
5. At the end, or when Skip is pressed, call `dispose()` and remove the canvas.
6. Save a note in `localStorage`, so it does not play on the next visit. Use `try` and `catch`, because some browsers block it.

## If something goes wrong

| Problem | Check |
| --- | --- |
| No birds at all | `flight.js` is in `public`, and reduced motion is off |
| One scene is empty | The `data-scene` name is spelled correctly |
| Birds look stretched or tiny | The canvas has a width and height in CSS |
| Slow on a phone | Leave out `Flight.Travel` first |
