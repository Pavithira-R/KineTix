# Development guide

How to run, check and change the project.

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Installs what the project needs |
| `npm run dev` | Runs the site at `http://localhost:4321` |
| `npm test` | Runs the tests |
| `npm run check` | Finds type errors in Astro and TypeScript files |
| `npm run build` | Builds the site into `dist` |
| `npm run preview` | Shows the built site |
| `npm run test:mobile` | Checks the built home page in Chromium with JavaScript on and off |

Run `npm test`, `npm run check` and `npm run build` before opening a pull request.

GitHub runs the same three checks on every pull request. If one fails, open **Details** beside the red cross to see why, then fix it and push again. The steps are in `.github/workflows/checks.yml`.

## Mobile navigation check

After changing the header or hero, run `npm run build` followed by `npm run test:mobile`.
Install Chromium once with `npx playwright-core install chromium` or set `CHROMIUM_PATH` to an existing Chromium executable.
This local check uses the files in `dist` and needs no preview server.
It checks the headline, hero button, link sizes and keyboard navigation at 360 × 540, 320 × 568,
375 × 667, 568 × 320 and 740 × 360.

## Where things are

| Folder | What it holds |
| --- | --- |
| `docs` | Project documents |
| `public` | Files used as they are, such as the tab icon and `share.png` |
| `public/fonts` | Font files and their licences |
| `src/components` | Sections and smaller parts of the page |
| `src/data` | Text that can change, such as the site name, services and contact details |
| `src/layouts` | `Base.astro`, the frame around every page |
| `src/pages` | One file for each address on the site |
| `src/scripts` | Code that runs in the browser |
| `src/styles` | Colours, fonts and shared styles |
| `tests` | Tests |

The other folders in [project-overview.md](project-overview.md) are added with the first file that needs them.

## Styles

- `tokens.css` holds the colours and font names. Use them as variables, such as `var(--burgundy)`.
- `fonts.css` connects the font files.
- `global.css` holds the styles every page shares. `Base.astro` loads it.
- Styles for one section go in that section's own file.

A test fails if a colour code is written outside `tokens.css`.

## Branches and pull requests

The `main` branch is protected. Every change needs a pull request and one approval from someone else.

1. Update `main` and create a branch, such as `hero-section`.
2. Make one commit for each change.
3. Push the branch and open a pull request.
4. Merge it after it is approved.

## Commit messages

Write messages as `type: short description`, for example `feat: add hero section`.

| Type | Use it for |
| --- | --- |
| `feat` | Something new on the site |
| `fix` | A corrected problem |
| `docs` | Documents only |
| `style` | Code formatting only |
| `test` | Tests only |
| `chore` | Setup and tools |
