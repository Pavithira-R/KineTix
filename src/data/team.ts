import type { ImageMetadata } from 'astro';

export type Member = {
  name: string;
  role?: string;
  photo?: ImageMetadata;
};

// Leave out a role or photo until that person has agreed to it. The page then shows only the name.
export const team: Member[] = [
  { name: 'Daya' },
  { name: 'Pavithira' },
  { name: 'Saagiththika' },
  { name: 'Salomsan' },
  { name: 'Paul' },
  { name: 'Thuva' },
];
