import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { beforeAll, describe, expect, it } from 'vitest';
import Header from '../src/components/Header.astro';
import { siteName } from '../src/data/site';

describe('Header', () => {
  let html: string;

  beforeAll(async () => {
    const container = await AstroContainer.create();
    html = await container.renderToString(Header);
  });

  it.each([
    [siteName, '/#top'],
    ['What we build', '/#build'],
    ['Work', '/#work'],
    ['Team', '/#team'],
    ['Start a project', '/#contact'],
  ])('links %s to %s', (text, href) => {
    const links = [...html.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)]
      .map((match) => ({ href: match[1], text: match[2].replace(/<[^>]+>/g, '').trim() }));

    expect(links).toContainEqual({ href, text });
  });

  it('connects the menu button to the menu', () => {
    expect(html).toMatch(/<button[^>]*aria-expanded="false"[^>]*aria-controls="main-menu"/);
    expect(html).toMatch(/<nav[^>]*id="main-menu"/);
  });
});
