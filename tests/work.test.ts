import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { beforeAll, describe, expect, it } from 'vitest';
import Work from '../src/components/Work.astro';
import { projects } from '../src/data/projects';

const picture = { src: '/example.png', width: 1600, height: 1000, format: 'png' } as const;

describe('Our work', () => {
  let container: AstroContainer;
  let cards: string[];
  let html: string;

  beforeAll(async () => {
    container = await AstroContainer.create();
    html = await container.renderToString(Work);
    cards = html.match(/<li[\s\S]*?<\/li>/g) ?? [];
  });

  it('is where the menu link goes', () => {
    expect(html).toMatch(/<section[^>]*id="work"/);
  });

  it('has a space for the bird scene', () => {
    expect(html).toMatch(/<canvas[^>]*data-scene="work"[^>]*aria-hidden="true"/);
  });

  it('uses the agreed label and link for each project', () => {
    expect(projects.map(({ name, label, link }) => [name, label, link])).toEqual([
      ['Ozone Scents', 'Client project', 'https://ozone.dayaleeswaran.dev/'],
      ['Sahaya', 'Competition prototype', 'https://sahaya.sasivarnasarma.me/'],
      ['Aurem Academy', 'Concept project', 'https://aurem-academy.vercel.app/'],
    ]);
  });

  it('shows everything about each project on its own card', () => {
    expect(cards).toHaveLength(projects.length);
    projects.forEach((project, i) => {
      for (const part of [project.name, project.label, project.text, project.button]) {
        expect(cards[i]).toContain(`>${part}<`);
      }
      expect(cards[i]).toContain(`href="${project.link}"`);
    });
  });

  it('shows a picture when there is one, and a bird panel when there is not', async () => {
    const [first, second] = projects;
    const mixed = await container.renderToString(Work, {
      props: { projects: [{ ...first, image: picture }, { ...second, image: undefined }] },
    });
    const [withPicture, without] = mixed.match(/<li[\s\S]*?<\/li>/g)!;

    expect(withPicture).toContain(`alt="Home page of ${first.name}"`);
    expect(withPicture).not.toContain('data-placeholder');
    expect(without).toContain('data-placeholder');
    expect(without).not.toContain('<img');
  });

  it('keeps a place for the promo video', () => {
    expect(html).toContain('Promo video coming soon');
  });
});
