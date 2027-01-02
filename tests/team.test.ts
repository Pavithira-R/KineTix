import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { beforeAll, describe, expect, it } from 'vitest';
import Team from '../src/components/Team.astro';
import { team, type Member } from '../src/data/team';

const photo = { src: '/example.png', width: 900, height: 1200, format: 'png' } as const;

describe('Team', () => {
  let container: AstroContainer;
  const render = (members?: Member[]) => container.renderToString(Team, { props: { team: members } });

  beforeAll(async () => {
    container = await AstroContainer.create();
  });

  it('is where the menu link goes', async () => {
    expect(await render()).toMatch(/<section[^>]*id="team"/);
  });

  it('shows the six agreed people in order', async () => {
    const names = [...(await render()).matchAll(/<h3[^>]*>([^<]+)<\/h3>/g)].map((match) => match[1]);
    expect(names).toEqual(['Daya', 'Pavithira', 'Saagiththika', 'Salomsan', 'Paul', 'Thuva']);
  });

  it('has a numbered bird space for each person', async () => {
    const canvases = (await render()).match(/<canvas[^>]*>/g) ?? [];
    expect(canvases).toHaveLength(team.length);
    canvases.forEach((canvas, i) => {
      expect(canvas).toContain('data-scene="perch"');
      expect(canvas).toContain(`data-i="${i}"`);
      expect(canvas).toContain('aria-hidden="true"');
    });
  });

  it('shows only the name when the role and photo are missing', async () => {
    const html = await render([{ name: 'Example' }]);
    expect(html).toContain('>Example<');
    expect(html).not.toContain('<img');
    expect(html).not.toMatch(/<p[\s>]/);
  });

  it('shows the role and a described photo when they are given', async () => {
    const html = await render([{ name: 'Example', role: 'Designer', photo }]);
    expect(html).toContain('>Designer<');
    expect(html).toContain('alt="Portrait of Example"');
  });
});
