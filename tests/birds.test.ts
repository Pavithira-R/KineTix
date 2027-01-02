// @vitest-environment happy-dom
import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';

describe('flock and intro', () => {
  let reduced: boolean;
  let tick: FrameRequestCallback | undefined;
  let listeners: [string, EventListenerOrEventListenerObject][];
  const append = vi.fn();
  const stageFrame = vi.fn();
  const flockFrame = vi.fn();
  const dispose = vi.fn();
  const lift = { filled: 0, step: vi.fn() };
  const skip = () => [...document.querySelectorAll('button')].find((b) => b.textContent === 'Skip intro');

  const open = async () => {
    vi.resetModules();
    await import('../src/scripts/birds');
    const load = listeners.filter(([type]) => type === 'load').at(-1)![1] as EventListener;
    load(new Event('load'));
    await new Promise((resolve) => setTimeout(resolve));
  };

  beforeEach(() => {
    vi.clearAllMocks();
    reduced = false;
    tick = undefined;
    listeners = [];
    lift.filled = 0;
    localStorage.clear();
    document.documentElement.className = '';
    document.body.innerHTML = `<div id="page"><canvas data-scene="hero"></canvas>
      <section id="contact"><a href="mailto:hello@example.com">Email us</a></section></div>`;
    vi.stubGlobal('matchMedia', () => ({ matches: reduced }));
    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => { tick = callback; return 1; });
    vi.stubGlobal('addEventListener', (type: string, run: EventListener) => listeners.push([type, run]));
    vi.stubGlobal('Flight', {
      ok: true,
      lift,
      Stage: class { add = vi.fn(); size = vi.fn(); frame = stageFrame; },
      Travel: class { st = []; size = vi.fn(); frame = flockFrame; },
      Intro: class { resize = vi.fn(); render = vi.fn(); dispose = dispose; },
    });
    vi.spyOn(document.head, 'append').mockImplementation(((script: HTMLScriptElement) => {
      append();
      script.onload?.(new Event('load'));
    }) as never);
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('flies one flock and hides the fixed birds', async () => {
    await open();
    tick?.(performance.now());
    expect(stageFrame).toHaveBeenCalledWith(expect.any(Number), false, true);
    expect(flockFrame).toHaveBeenCalledOnce();
    expect(document.documentElement.classList.contains('birds-on')).toBe(true);
  });

  it('plays the intro on the first visit only, and Skip removes it', async () => {
    await open();
    expect(skip()).toBeDefined();
    skip()!.click();
    expect(skip()).toBeUndefined();
    expect(dispose).toHaveBeenCalledOnce();
    expect(document.documentElement.style.overflow).toBe('');
    await open();
    expect(skip()).toBeUndefined();
  });

  it('downloads nothing with reduced motion on, or on a page without the flock', async () => {
    reduced = true;
    await open();
    reduced = false;
    document.body.innerHTML = '';
    await open();
    expect(append).not.toHaveBeenCalled();
  });

  it('lifts the weight when a contact link is used', async () => {
    await open();
    document.querySelector<HTMLElement>('a[href^="mailto:"]')!.click();
    expect(lift.filled).toBe(1);
  });
});
