# Phase 02 guide: sections

How to build each section. The final text is in [project-overview.md](project-overview.md).

## Put the page together

```astro
---
// src/pages/index.astro
import Base from '../layouts/Base.astro';
import Header from '../components/Header.astro';
import Hero from '../components/Hero.astro';
import Services from '../components/Services.astro';
import Work from '../components/Work.astro';
import Team from '../components/Team.astro';
import Contact from '../components/Contact.astro';
import Footer from '../components/Footer.astro';
import { siteName } from '../data/site';
---
<Base title={siteName}>
  <Header />
  <main>
    <Hero />
    <Services />
    <Work />
    <Team />
    <Contact />
  </main>
  <Footer />
</Base>
```

## Header (Pavithira)

- Show the logo, What we build, Work, Team and Start a project.
- On phones, show a menu button instead of the links.
- Close the menu when a link is chosen or Escape is pressed.

## Hero (Pavithira)

- Keep the headline and button visible on a phone without scrolling.
- Start a project moves to `#contact`.
- Add a still picture of the bird behind the `hero` canvas.

## What we build (Pavithira)

- Read the four services from `services.ts`.
- Put the picture and text side by side on desktop, and stack them on phones.

## Our work (Pavithira)

```ts
// src/data/projects.ts
import ozone from '../assets/projects/ozone.png';

export const projects = [
  {
    name: 'Ozone Scents',
    label: 'Client project',
    text: 'An online shop for a UAE scent company, with product search, wishlist, cart and gift options.',
    image: ozone,
    link: 'https://ozone.dayaleeswaran.dev/',
    button: 'Visit the shop',
  },
  // Add Sahaya and Aurem Academy in the same way
];
```

- Show each screenshot with Astro's `<Image />` component from `astro:assets`.
- Always show the label, so visitors know which projects are prototypes.
- Leave Ozone's hotel-named products out of the screenshots.

## Team (Saagiththika)

- Read the people from `team.ts`.
- Show six columns on wide screens and two on phones.
- If a role or photo is missing, show only the name.

## Contact (Saagiththika)

- Use `tel:` for the phone button and `mailto:` for the email button.
- Show the number and address as text too, so people can copy them.
- Show Instagram and Facebook only when their links exist.

## Leave space for the birds (both)

```html
<canvas data-scene="hero" aria-hidden="true"></canvas>
```

Set the width and height in CSS, using the sizes in [phase-02-contract.md](phase-02-contract.md).
