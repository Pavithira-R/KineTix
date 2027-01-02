import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { beforeAll, describe, expect, it } from 'vitest';
import ContactSection from '../src/components/Contact.astro';
import type { Contact } from '../src/data/contact';

describe('Contact', () => {
  let container: AstroContainer;
  const render = (contact: Contact) => container.renderToString(ContactSection, { props: { contact } });

  beforeAll(async () => {
    container = await AstroContainer.create();
  });

  it('is where the Start a project button goes, with a space for the birds', async () => {
    const html = await render({});
    expect(html).toMatch(/<section[^>]*id="contact"/);
    expect(html).toContain('Tell us what slows you down');
    expect(html).toMatch(/<canvas[^>]*data-scene="finale"[^>]*aria-hidden="true"/);
  });

  it('shows no empty lists or links when there are no contact details', async () => {
    const html = await render({});
    expect(html).not.toContain('<ul');
    expect(html).not.toContain('<a');
  });

  it('has call and email buttons, with the details as text to copy', async () => {
    const html = await render({ phone: '+00 (0) 12-345 678', email: 'hello@example.com' });
    expect(html).toMatch(/href="tel:\+00012345678"[^>]*>Call us</);
    expect(html).toContain('>+00 (0) 12-345 678<');
    expect(html).toMatch(/href="mailto:hello@example.com"[^>]*>Email us</);
    expect(html).toContain('>hello@example.com<');
  });

  it('shows only the social links that exist', async () => {
    const html = await render({ instagram: 'https://example.com/instagram' });
    expect(html).toMatch(/href="https:\/\/example.com\/instagram"[^>]*>Instagram</);
    expect(html).not.toContain('Facebook');
    expect(html).not.toContain('Call us');
  });
});
