import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { beforeAll, describe, expect, it } from 'vitest';
import NotFound from '../src/pages/404.astro';

describe('Page not found', () => {
  let html: string;

  beforeAll(async () => {
    const container = await AstroContainer.create();
    html = await container.renderToString(NotFound);
  });

  it('says what happened', () => {
    expect(html).toMatch(/<h1[^>]*>Page not found<\/h1>/);
  });

  it('has a button to the home page', () => {
    expect(html).toMatch(/<a href="\/"[^>]*>Go to the home page<\/a>/);
  });

  it('sends every section link to the home page', () => {
    const sectionLinks = [...html.matchAll(/href="([^"]*#[^"]*)"/g)].map((match) => match[1]);
    expect(sectionLinks.length).toBeGreaterThan(0);
    for (const link of sectionLinks) expect(link).toMatch(/^\/#/);
  });
});
