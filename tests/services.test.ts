import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { beforeAll, describe, expect, it } from 'vitest';
import Services from '../src/components/Services.astro';
import { services } from '../src/data/services';

describe('What we build', () => {
  let html: string;

  beforeAll(async () => {
    const container = await AstroContainer.create();
    html = await container.renderToString(Services);
  });

  it('is where the menu link goes', () => {
    expect(html).toMatch(/<section[^>]*id="build"/);
  });

  it('lists the four agreed services in order, each with its bird scene', () => {
    expect(services.map(({ name, scene }) => [name, scene])).toEqual([
      ['Online shops and websites', 'software'],
      ['AI assistants', 'systems'],
      ['Management systems', 'manage'],
      ['Mobile apps', 'ui'],
    ]);
  });

  it('shows the name and text of every service', () => {
    for (const { name, text } of services) {
      expect(html).toMatch(new RegExp(`<h3[^>]*>${name}</h3>`));
      expect(html).toContain(text);
    }
  });

  it('has a space for every bird scene', () => {
    const scenes = [...html.matchAll(/<canvas[^>]*data-scene="([^"]+)"[^>]*aria-hidden="true"/g)];
    expect(scenes.map((match) => match[1])).toEqual(services.map(({ scene }) => scene));
  });

  it('has a still drawing for every scene', () => {
    const drawings = [...html.matchAll(/<svg[^>]*class="still-scene"[^>]*>([\s\S]*?)<\/svg>/g)];
    expect(drawings).toHaveLength(services.length);
    for (const drawing of drawings) expect(drawing[1]).toContain('<g');
  });
});
