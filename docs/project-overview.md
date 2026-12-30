# Project overview

The site shows what KineTix Digital builds and leads visitors to contact the team.

## Technology

| Need | Choice |
| --- | --- |
| Framework | Astro |
| Language | TypeScript |
| Styling | Plain CSS with variables |
| 3D birds | `flight.js`, reused from the design mockup |
| Node.js | 22.23.4 or newer. Odd versions such as 23 are not supported. |
| Code | Git and GitHub |
| Hosting | Netlify |

## Pages

| Address | Page |
| --- | --- |
| `/` | Portfolio |
| `/404` | Page not found |

## Features

| Section | What it does | Owner |
| --- | --- | --- |
| Header | Links to each section. On phones, a button opens the menu. | Pavithira |
| Hero | Headline, short text and a Start a project button | Pavithira |
| What we build | Four services, each with its own bird scene | Pavithira |
| Our work | One promo video, and projects with a label, picture and link | Pavithira |
| Team | Six people with name, role and photo | Saagiththika |
| Contact | Call and email buttons. Tapping one makes the birds lift the weight. | Saagiththika |
| Footer | Name and contact details | Pavithira |
| Intro | Birds tear the paper open. It lasts 4 seconds and shows on the first visit only. | Saagiththika |

Not in this version: contact form, WhatsApp button, separate project pages, blog, Tamil and Sinhala versions.

## Folders

```text
kinetix-portfolio/
├── docs/                  these documents
├── public/
│   ├── flight.js          3D birds
│   ├── fonts/
│   ├── favicon.svg
│   └── share.png          picture for shared links
├── src/
│   ├── assets/
│   │   ├── projects/      screenshots
│   │   └── team/          photos
│   ├── components/
│   │   ├── Header.astro
│   │   ├── Hero.astro
│   │   ├── Services.astro
│   │   ├── Work.astro
│   │   ├── Team.astro
│   │   ├── Contact.astro
│   │   ├── Footer.astro
│   │   └── Intro.astro
│   ├── data/
│   │   ├── services.ts
│   │   ├── projects.ts
│   │   ├── team.ts
│   │   └── contact.ts
│   ├── layouts/
│   │   └── Base.astro
│   ├── pages/
│   │   ├── index.astro
│   │   └── 404.astro
│   ├── scripts/
│   │   ├── menu.ts
│   │   ├── birds.ts
│   │   └── intro.ts
│   └── styles/
│       ├── tokens.css
│       └── global.css
├── astro.config.mjs
└── package.json
```

## Colours

| Name | Code | Use |
| --- | --- | --- |
| Burgundy | `#451322` | Hero, contact, and buttons on light sections |
| Champagne | `#E8C49A` | Bird's wing and buttons on burgundy or black |
| Cream | `#FAF6F2` | Light sections |
| Black | `#101012` | Our work, and text on light sections |
| White | `#FFFFFF` | Header text and the bird on burgundy |
| Deep gold | `#A9793F` | Bird's wing on light sections. Not for small text. |

## Fonts

- Headings: Funnel Display, 700 and 800
- Body: Funnel Sans, 400 to 600, 17 px or larger

## Page text

### Hero

- Headline: **Software that carries your business**
- Text: We build online shops, websites and management systems for growing businesses.
- Button: Start a project

### What we build

| Service | Text |
| --- | --- |
| Online shops and websites | A site that shows what you sell and takes orders, on a phone or at a desk. |
| AI assistants | An assistant that answers common questions in the languages your customers use. |
| Management systems | People, stock, payments and records in one place, with an admin panel you control yourself. |
| Mobile apps | An app for your staff or customers, built around the job they need to do. |

### Our work

| Project | Label | Text |
| --- | --- | --- |
| [Ozone Scents](https://ozone.dayaleeswaran.dev/) | Client project | An online shop for a UAE scent company, with product search, wishlist, cart and gift options. |
| [Sahaya](https://sahaya.sasivarnasarma.me/) | Competition prototype | An AI assistant that helps people prepare for government services in Sinhala, Tamil and English. |
| [Aurem Academy](https://aurem-academy.vercel.app/) | Concept project | A concept website for a tuition centre, with a class finder, timetable and three languages. Shown with sample data. |

### Team

- Heading: The people behind it
- Daya, Pavithira, Saagiththika, Salomsan, Paul, Thuva

### Contact

- Heading: Tell us what slows you down
- Buttons: Call us, Email us
