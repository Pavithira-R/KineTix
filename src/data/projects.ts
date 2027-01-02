import type { ImageMetadata } from 'astro';

export type Project = {
  name: string;
  label: 'Client project' | 'Competition prototype' | 'Concept project';
  text: string;
  /** A bird panel shows until the picture is ready. */
  image?: ImageMetadata;
  link: string;
  button: string;
};

export const projects: Project[] = [
  {
    name: 'Ozone Scents',
    label: 'Client project',
    text: 'An online shop for a UAE scent company, with product search, wishlist, cart and gift options.',
    link: 'https://ozone.dayaleeswaran.dev/',
    button: 'Visit the shop',
  },
  {
    name: 'Sahaya',
    label: 'Competition prototype',
    text: 'An AI assistant that helps people prepare for government services in Sinhala, Tamil and English.',
    link: 'https://sahaya.sasivarnasarma.me/',
    button: 'Try the prototype',
  },
  {
    name: 'Aurem Academy',
    label: 'Concept project',
    text: 'A concept website for a tuition centre, with a class finder, timetable and three languages. Shown with sample data.',
    link: 'https://aurem-academy.vercel.app/',
    button: 'See the concept',
  },
];
