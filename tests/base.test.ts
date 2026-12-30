import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { beforeAll, describe, expect, it } from 'vitest';
import Base from '../src/layouts/Base.astro';

describe('Base layout', () => {
  let html: string;

  beforeAll(async () => {
    const container = await AstroContainer.create();
    html = await container.renderToString(Base, {
      props: { title: 'Test title' },
      slots: { default: '<main>Page content</main>' },
    });
  });

  it('sets the page language', () => {
    expect(html).toMatch(/<html[^>]*lang="en"/);
  });

  it('has the viewport tag that phones need', () => {
    expect(html).toContain('content="width=device-width, initial-scale=1"');
  });

  it('shows the given title', () => {
    expect(html).toContain('<title>Test title</title>');
  });

  it('shows the page content', () => {
    expect(html).toContain('<main>Page content</main>');
  });
});
