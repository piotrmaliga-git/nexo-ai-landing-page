export class ContactEmailError extends Error {
  constructor(public readonly reason: 'unconfigured' | 'send-failed') {
    super(reason);
    this.name = 'ContactEmailError';
  }
}

export async function sendContactEmail(email: string, title: string, message: string): Promise<void> {
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim();
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();
  if (!templateId || !publicKey) {
    throw new ContactEmailError('unconfigured');
  }

  const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      service_id: 'service_fbcf74h',
      template_id: templateId,
      user_id: publicKey,
      template_params: { email: email.trim(), title: title.trim(), message: message.trim() },
    }),
    signal: AbortSignal.timeout(15000),
  });

  if (!response.ok) {
    throw new ContactEmailError('send-failed');
  }
}
