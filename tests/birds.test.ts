// @vitest-environment happy-dom
import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';

describe('flock and intro', () => {
  let reduced: boolean;
  let tick: FrameRequestCallback | undefined;
  let listeners: [string, EventListenerOrEventListenerObject][];
  const append = vi.fn();
  const stageFrame = vi.fn();
  const flockFrame = vi.fn();
  const createIntro = vi.fn();
  const resizeIntro = vi.fn();
  const renderIntro = vi.fn();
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
    vi.resetAllMocks();
    reduced = false;
    tick = undefined;
    listeners = [];
    lift.filled = 0;
    localStorage.clear();
    document.documentElement.className = '';
    document.documentElement.style.overflow = '';
    document.body.innerHTML = `<div id="page"><canvas data-scene="hero"></canvas>
      <section id="contact"><a href="mailto:hello@example.com">Email us</a></section></div>`;
    vi.stubGlobal('matchMedia', () => ({ matches: reduced }));
    vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => { tick = callback; return 1; });
    vi.stubGlobal('cancelAnimationFrame', () => { tick = undefined; });
    vi.stubGlobal('addEventListener', (type: string, run: EventListener) => listeners.push([type, run]));
    vi.stubGlobal('removeEventListener', (type: string, run: EventListener) => {
      listeners = listeners.filter(([event, callback]) => event !== type || callback !== run);
    });
    vi.stubGlobal('Flight', {
      ok: true,
      lift,
      Stage: class { add = vi.fn(); size = vi.fn(); frame = stageFrame; dispose = vi.fn(); },
      Travel: class { st = []; size = vi.fn(); frame = flockFrame; dispose = vi.fn(); },
      Intro: class {
        constructor() { createIntro(); }
        resize = resizeIntro;
        render = renderIntro;
        dispose = dispose;
      },
    });
    vi.spyOn(document.head, 'append').mockImplementation(((script: HTMLScriptElement) => {
      append();
      script.onload?.(new Event('load'));
    }) as never);
  });

  afterEach(() => {
    document.documentElement.style.overflow = '';
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it.each(['constructor', 'first render', 'resize', 'flock frame'])(
    'restores the static page if the %s fails',
    async (failure) => {
      const fail = () => { throw new Error('WebGL unavailable'); };
      vi.spyOn(console, 'error').mockImplementation(() => {});
      document.documentElement.style.overflow = 'auto';
      if (failure === 'constructor') createIntro.mockImplementationOnce(fail);
      if (failure === 'first render') renderIntro.mockImplementationOnce(fail);
      if (failure === 'flock frame') flockFrame.mockImplementationOnce(fail);
      await open();
      if (failure === 'resize') {
        resizeIntro.mockImplementationOnce(fail);
        dispose.mockImplementationOnce(fail);
        for (const [event, handler] of listeners) {
          if (event === 'resize') (handler as EventListener)(new Event('resize'));
        }
      } else if (failure !== 'constructor') {
        tick!(performance.now());
      }

      expect(document.body.children).toHaveLength(1);
      expect(tick).toBeUndefined();
      expect(document.documentElement.style.overflow).toBe('auto');
      expect(document.documentElement.classList.contains('birds-on')).toBe(false);
      expect(document.querySelector('#page > canvas:not([data-scene])')).toBeNull();
      expect(document.querySelector<HTMLCanvasElement>('[data-scene]')!.style.visibility).toBe('hidden');
      expect(listeners.some(([type]) => type === 'resize')).toBe(false);
      expect(document.querySelector<HTMLElement>('#page')!.inert).toBeFalsy();
      expect(dispose).toHaveBeenCalledTimes(failure === 'constructor' ? 0 : 1);
      const link = document.querySelector<HTMLAnchorElement>('#contact a')!;
      link.focus();
      expect(document.activeElement).toBe(link);
    },
  );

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

  it('restores scrolling when the intro ends and keeps the flock running', async () => {
    document.documentElement.style.overflow = 'auto';
    await open();
    expect(document.documentElement.style.overflow).toBe('hidden');
    const start = performance.now();
    for (let frame = 1; frame <= 90; frame++) tick!(start + frame * 50);
    expect(skip()).toBeUndefined();
    expect(dispose).toHaveBeenCalledOnce();
    expect(document.documentElement.style.overflow).toBe('auto');
    expect(flockFrame).toHaveBeenCalledTimes(90);
    expect(document.documentElement.classList.contains('birds-on')).toBe(true);
  });

  it('ends the intro after four real seconds at 10 frames per second', async () => {
    await open();
    const start = performance.now() + 16;
    for (let ms = 0; ms < 4000; ms += 100) tick!(start + ms);
    expect(skip()).toBeDefined();
    expect(renderIntro).toHaveBeenCalledTimes(40);
    expect(renderIntro.mock.calls[0]![0]).toBe(5.5);
    expect(renderIntro.mock.lastCall![0]).toBeCloseTo(9.4);
    tick!(start + 4001);
    expect(skip()).toBeUndefined();
    expect(dispose).toHaveBeenCalledOnce();
    for (const [, dt] of flockFrame.mock.calls) expect(dt).toBeLessThanOrEqual(0.05);
  });

  it.each(['missing', 'unsupported', 'download failure'])('keeps the static page if the library is unavailable: %s', async (reason) => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    if (reason === 'missing') vi.stubGlobal('Flight', undefined);
    if (reason === 'unsupported') vi.stubGlobal('Flight', { ok: false });
    if (reason === 'download failure') {
      vi.mocked(document.head.append).mockImplementation(((script: HTMLScriptElement) => {
        script.onerror?.(new Event('error'));
      }) as never);
    }
    await open();
    expect(tick).toBeUndefined();
    expect(skip()).toBeUndefined();
    expect(document.querySelector('#page > canvas:not([data-scene])')).toBeNull();
    expect(document.documentElement.classList.contains('birds-on')).toBe(false);
    expect(error).toHaveBeenCalledTimes(reason === 'download failure' ? 1 : 0);
  });

  it('keeps the keyboard on Skip during the intro, then gives the page back', async () => {
    await open();
    const page = document.querySelector<HTMLElement>('#page')!;
    expect(document.activeElement).toBe(skip());
    expect(page.inert).toBe(true);
    skip()!.click();
    expect(page.inert).toBe(false);
    expect(document.activeElement).toBe(page);
  });

  it('returns to the link that was in use when the intro ends by itself', async () => {
    const link = document.querySelector<HTMLAnchorElement>('#contact a')!;
    link.focus();
    await open();
    expect(document.activeElement).toBe(skip());
    for (let now = performance.now(), i = 0; i < 100 && skip(); i++) tick!((now += 50));
    expect(skip()).toBeUndefined();
    expect(document.activeElement).toBe(link);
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
