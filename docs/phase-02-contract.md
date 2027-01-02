# Phase 02 contract: sections

After this phase, a visitor can read everything and contact KineTix, even with no 3D birds.

## Owners

| Section | File | Owner |
| --- | --- | --- |
| Header | `Header.astro`, `menu.ts` | Pavithira |
| Hero | `Hero.astro` | Pavithira |
| What we build | `Services.astro` | Pavithira |
| Our work | `Work.astro` | Pavithira |
| Footer | `Footer.astro` | Pavithira |
| Team | `Team.astro` | Saagiththika |
| Contact | `Contact.astro` | Saagiththika |

## Section order and links

| Order | Section | Link |
| --- | --- | --- |
| 1 | Hero | `#top` |
| 2 | What we build | `#build` |
| 3 | Our work | `#work` |
| 4 | Team | `#team` |
| 5 | Contact | `#contact` |

## Data shapes

Text that can change lives in `src/data`, not inside the components.

```ts
import type { ImageMetadata } from 'astro';

type Service = { name: string; text: string; scene: string };

type Project = {
  name: string;
  label: 'Client project' | 'Competition prototype' | 'Concept project';
  text: string;
  image?: ImageMetadata;
  link: string;
  button: string;
};

type Member = { name: string; role?: string; photo?: ImageMetadata };

type Contact = {
  phone?: string;
  email?: string;
  instagram?: string;
  facebook?: string;
};
```

A field marked `?` can be missing. The page then leaves that part out and shows no empty box. A project without an image shows a bird panel.

## Promo video

Our work has one promo video above the project cards. A placeholder keeps its place until the video is ready.

- MP4, 16:9, 1920 x 1080, about 30 to 45 seconds
- Loads only when a visitor presses play, and has a still picture before that
- Makes sense without sound, with captions if anyone speaks

## Bird areas

Pavithira and Saagiththika leave these canvases empty in this phase. The sizes come from the mockup.

| Scene | Section | Width | Height |
| --- | --- | --- | --- |
| `hero` | Hero, laptop | 68% of the page, from 420 to 1100 px | Full hero height |
| `hero` | Hero, phone and tablet | Full column | The space above the text, at least 140 px |
| `software` | Online shops and websites | Full column | 340 to 540 px |
| `systems` | AI assistants | Full column | 340 to 540 px |
| `manage` | Management systems | Full column | 340 to 540 px |
| `ui` | Mobile apps | Full column | 340 to 540 px |
| `work` | Our work | Up to 640 px | 220 px |
| `perch` | Team, once per person | Full column | 118 px |
| `finale` | Contact | Full column | At least 480 px |

## Agreed rules

- Every section works at 360, 768 and 1440 px, with no sideways scrolling.
- Buttons and links are at least 44 px high.
- Every picture has a text description.
- Project cards are straight, not tilted.
- A still bird shows in the hero until the 3D bird is ready.

## Depends on

| Work | Waits for |
| --- | --- |
| All sections | Colours and fonts from Phase 01 |
| Team | Roles, photos and each person's permission |
| Contact | A phone number or email |
| Birds in Phase 03 | All sections merged |

## Done when

- [ ] All sections are merged and in the right order
- [ ] All menu, project and contact links work
- [ ] The menu works by mouse, touch and keyboard
- [ ] The page looks finished with the bird areas empty
