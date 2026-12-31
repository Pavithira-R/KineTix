import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { beforeAll, describe, expect, it } from 'vitest';
import Footer from '../src/components/Footer.astro';
import type { Contact } from '../src/data/contact';
import { siteName } from '../src/data/site';

describe('Footer', () => {
  let container: AstroContainer;
  const render = (contact: Contact) => container.renderToString(Footer, { props: { contact } });

  beforeAll(async () => {
    container = await AstroContainer.create();
  });

  it('shows only the name when there are no contact details', async () => {
    const html = await render({});
    expect(html).toContain(siteName);
    expect(html).not.toContain('<ul');
    expect(html).not.toContain('<a');
  });

  it('links every contact detail it is given', async () => {
    const html = await render({
      phone: '+00 (0) 12-345 678',
      email: 'hello@example.com',
      instagram: 'https://example.com/instagram',
      facebook: 'https://example.com/facebook',
    });

    expect(html).toMatch(/href="tel:\+00012345678"[^>]*>\+00 \(0\) 12-345 678</);
    expect(html).toMatch(/href="mailto:hello@example.com"[^>]*>hello@example.com</);
    expect(html).toMatch(/href="https:\/\/example.com\/instagram"[^>]*>Instagram</);
    expect(html).toMatch(/href="https:\/\/example.com\/facebook"[^>]*>Facebook</);
  });

  it('leaves out only the details that are missing', async () => {
    const html = await render({ email: 'hello@example.com' });
    expect(html.match(/<li/g)).toHaveLength(1);
    expect(html).not.toContain('tel:');
  });
});
