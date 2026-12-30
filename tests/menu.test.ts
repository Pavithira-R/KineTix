// @vitest-environment happy-dom
import { beforeEach, describe, expect, it } from 'vitest';
import { setupMenu } from '../src/scripts/menu';

describe('phone menu', () => {
  let button: HTMLButtonElement;
  let menu: HTMLElement;
  let link: HTMLAnchorElement;

  const expectOpen = (open: boolean) => {
    expect(button.getAttribute('aria-expanded')).toBe(String(open));
    expect(menu.hasAttribute('data-open')).toBe(open);
  };

  beforeEach(() => {
    document.body.innerHTML = `
      <header>
        <button aria-expanded="false" data-menu-button>Menu</button>
        <nav data-menu><a href="#work">Work</a></nav>
      </header>`;
    button = document.querySelector('button')!;
    menu = document.querySelector('nav')!;
    link = document.querySelector('a')!;
    setupMenu(document.querySelector('header')!);
  });

  it('opens and closes with the button', () => {
    expectOpen(false);
    button.click();
    expectOpen(true);
    button.click();
    expectOpen(false);
  });

  it('closes when a link is chosen', () => {
    button.click();
    link.click();
    expectOpen(false);
  });

  it('closes with Escape and returns to the button', () => {
    button.click();
    link.focus();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expectOpen(false);
    expect(document.activeElement).toBe(button);
  });

  it('leaves the focus alone when Escape is pressed with the menu closed', () => {
    link.focus();
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    expect(document.activeElement).toBe(link);
  });
});
