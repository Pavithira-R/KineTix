import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (path: string) => readFileSync(path, 'utf8');

describe('colours', () => {
  const tokens = read('src/styles/tokens.css');

  it.each([
    ['--burgundy', '#451322'],
    ['--champagne', '#E8C49A'],
    ['--cream', '#FAF6F2'],
    ['--black', '#101012'],
    ['--white', '#FFFFFF'],
    ['--deep-gold', '#A9793F'],
  ])('%s is %s', (name, value) => {
    expect(tokens).toContain(`${name}: ${value};`);
  });

  it('are written only in tokens.css', () => {
    const files = readdirSync('src', { recursive: true, encoding: 'utf8' })
      .filter((file) => /\.(astro|css)$/.test(file) && !file.endsWith('tokens.css'));

    expect(files.length).toBeGreaterThan(0);
    for (const file of files) {
      expect(read(`src/${file}`), file).not.toMatch(/:[^;{}]*#[0-9a-f]{3,8}\b/i);
    }
  });
});

describe('fonts', () => {
  const urls = [...read('src/styles/fonts.css').matchAll(/url\(([^)]+)\)/g)].map((match) => match[1]);

  it('have a file for every address in fonts.css', () => {
    expect(urls.length).toBeGreaterThan(0);
    for (const url of urls) {
      expect(existsSync(`public${url}`), url).toBe(true);
    }
  });
});
