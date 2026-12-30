export type Service = {
  name: string;
  text: string;
  /** The bird scene drawn beside the text. */
  scene: 'software' | 'systems' | 'manage' | 'ui';
};

export const services: Service[] = [
  {
    name: 'Online shops and websites',
    text: 'A site that shows what you sell and takes orders, on a phone or at a desk.',
    scene: 'software',
  },
  {
    name: 'AI assistants',
    text: 'An assistant that answers common questions in the languages your customers use.',
    scene: 'systems',
  },
  {
    name: 'Management systems',
    text: 'People, stock, payments and records in one place, with an admin panel you control yourself.',
    scene: 'manage',
  },
  {
    name: 'Mobile apps',
    text: 'An app for your staff or customers, built around the job they need to do.',
    scene: 'ui',
  },
];
