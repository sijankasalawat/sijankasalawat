import { contact } from '../data/profile';

export type ContactMessage = {
  name: string;
  email: string;
  subject?: string;
  message: string;
  /** Honeypot — real visitors leave this empty. */
  botcheck?: boolean;
};

export type SendResult = {
  ok: boolean;
  message?: string;
  /** The email service hasn't been activated by the site owner yet. */
  needsActivation?: boolean;
};

/** Pre-filled mailto: link so a visitor can still send the message from their own email app. */
export function mailtoFor(msg: ContactMessage) {
  const subject = `Portfolio: ${(msg.subject || 'New message').trim()}`;
  const body = `${msg.message.trim()}\n\n— ${msg.name.trim()} (${msg.email.trim()})`;
  return `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

// Optional: set VITE_WEB3FORMS_KEY in .env to send through Web3Forms (see .env.example).
// Without a key, messages go through FormSubmit, which emails them straight to contact.email.
// FormSubmit sends a one-time activation email to that inbox on the first submission —
// click "Activate Form" in it and every later message is delivered.
const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined;

export async function sendContactMessage(msg: ContactMessage): Promise<SendResult> {
  const name = msg.name.trim();
  const email = msg.email.trim();
  const subject = `Portfolio: ${(msg.subject ?? 'New message').trim()}`;
  const message = msg.message.trim();

  try {
    if (WEB3FORMS_KEY) {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject,
          from_name: 'Portfolio contact form',
          name,
          email,
          replyto: email,
          message,
          botcheck: msg.botcheck ?? false,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) return { ok: false, message: data.message || `Request failed (${res.status})` };
      return { ok: true };
    }

    const res = await fetch(`https://formsubmit.co/ajax/${contact.email}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name,
        email,
        message,
        _subject: subject,
        _replyto: email,
        _template: 'table',
        _captcha: 'false',
        _honey: msg.botcheck ? 'bot' : '',
      }),
    });
    const data = await res.json().catch(() => ({}));
    // FormSubmit returns success as the string "true"/"false".
    if (!res.ok || String(data.success) !== 'true') {
      const message = data.message || `Request failed (${res.status})`;
      return { ok: false, message, needsActivation: /activat/i.test(message) };
    }
    return { ok: true };
  } catch (err) {
    return { ok: false, message: err instanceof Error ? err.message : 'Network error' };
  }
}
