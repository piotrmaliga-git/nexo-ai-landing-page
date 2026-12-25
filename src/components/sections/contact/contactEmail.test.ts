import { afterEach, describe, expect, it, vi } from 'vitest';

import { ContactEmailError, sendContactEmail } from './contactEmail';

function configure() {
  vi.stubEnv('VITE_EMAILJS_TEMPLATE_ID', 'template_test');
  vi.stubEnv('VITE_EMAILJS_PUBLIC_KEY', 'public_test');
}

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe('EmailJS delivery', () => {
  it.each(['VITE_EMAILJS_TEMPLATE_ID', 'VITE_EMAILJS_PUBLIC_KEY'])(
    'rejects missing %s without making a request',
    async (key) => {
      configure();
      vi.stubEnv(key, ' ');
      const fetchMock = vi.fn<typeof fetch>();
      vi.stubGlobal('fetch', fetchMock);
      await expect(sendContactEmail('person@gmail.com', 'Title', 'Message')).rejects.toMatchObject({
        reason: 'unconfigured',
      });
      expect(fetchMock).not.toHaveBeenCalled();
    },
  );

  it.each(['person@gmail.com', 'person@yahoo.com', 'person@outlook.com', 'person@company.com'])(
    'sends %s with the service, configured IDs, and trimmed template fields',
    async (email) => {
      configure();
      const fetchMock = vi.fn<typeof fetch>().mockResolvedValue(new Response('OK'));
      vi.stubGlobal('fetch', fetchMock);
      await sendContactEmail(` ${email} `, ' Title ', ' Message ');
      expect(fetchMock).toHaveBeenCalledWith(
        'https://api.emailjs.com/api/v1.0/email/send',
        expect.objectContaining({
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            service_id: 'service_fbcf74h',
            template_id: 'template_test',
            user_id: 'public_test',
            template_params: { email, title: 'Title', message: 'Message' },
          }),
          signal: expect.any(AbortSignal),
        }),
      );
    },
  );

  it('rejects a service error instead of reporting success', async () => {
    configure();
    vi.stubGlobal('fetch', vi.fn<typeof fetch>().mockResolvedValue(new Response('Rejected', { status: 422 })));
    await expect(sendContactEmail('person@gmail.com', 'Title', 'Message')).rejects.toEqual(
      new ContactEmailError('send-failed'),
    );
  });

  it.each([new TypeError('Network error'), new DOMException('Timed out', 'TimeoutError')])(
    'propagates request failures',
    async (error) => {
      configure();
      vi.stubGlobal('fetch', vi.fn<typeof fetch>().mockRejectedValue(error));
      await expect(sendContactEmail('person@gmail.com', 'Title', 'Message')).rejects.toBe(error);
    },
  );
});
