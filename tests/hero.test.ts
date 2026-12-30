import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { beforeAll, describe, expect, it } from 'vitest';
import Hero from '../src/components/Hero.astro';

describe('Hero', () => {
  let html: string;

  beforeAll(async () => {
    const container = await AstroContainer.create();
    html = await container.renderToString(Hero);
  });

  it('is where the logo link goes', () => {
    expect(html).toMatch(/<section[^>]*id="top"/);
  });

  it('shows the agreed headline', () => {
    expect(html).toMatch(/<h1[^>]*>Software that carries your business<\/h1>/);
  });

  it('has a button to the contact section', () => {
    expect(html).toMatch(/<a[^>]*href="#contact"[^>]*>Start a project<\/a>/);
  });

  it('has a still bird and a space for the 3D bird', () => {
    expect(html).toMatch(/<svg[^>]*class="still-bird"/);
    expect(html).toMatch(/<canvas[^>]*data-scene="hero"[^>]*aria-hidden="true"/);
  });
});
