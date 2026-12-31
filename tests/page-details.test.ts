import { existsSync, readFileSync } from 'node:fs';
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { describe, expect, it } from 'vitest';
import { siteName } from '../src/data/site';
import Base from '../src/layouts/Base.astro';

const render = async (site?: string) => {
  const container = await AstroContainer.create({ astroConfig: { site } });
  return container.renderToString(Base, { props: { title: 'Test title', description: 'Test text' } });
};

describe('page details', () => {
  it('has the title and description for search and shared links', async () => {
    const html = await render();
    expect(html).toContain('<meta name="description" content="Test text">');
    expect(html).toContain(`<meta property="og:site_name" content="${siteName}">`);
    expect(html).toContain('<meta property="og:title" content="Test title">');
    expect(html).toContain('<meta property="og:description" content="Test text">');
  });

  it('uses the full address of the sharing picture', async () => {
    const html = await render('https://example.com');
    expect(html).toContain('<meta property="og:image" content="https://example.com/share.png">');
  });

  it('leaves out the sharing picture when the address of the site is not known', async () => {
    expect(await render()).not.toContain('og:image');
  });

  it('has the tab icon and a sharing picture of 1200 x 630', async () => {
    expect(await render()).toContain('href="/favicon.svg"');
    expect(existsSync('public/favicon.svg')).toBe(true);

    const png = readFileSync('public/share.png');
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630]);
  });
});
