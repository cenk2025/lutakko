import type { Lang } from '@/data/content';

// VOON IQ runs the newsletter for both sites (repo cenk2025/vooniq, app/api/newsletter).
// It emails a confirmation link, and adds the address to the Lutakko list in Resend
// only after the link is clicked. Issues are sent from voon.fi/uutiskirje-admin.html.
const SUBSCRIBE_URL = 'https://voon.fi/api/newsletter/subscribe';

/** `website` is the honeypot field: people leave it empty, bots fill it in. */
export async function subscribe(email: string, lang: Lang, website: string): Promise<boolean> {
  const response = await fetch(SUBSCRIBE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ list: 'lutakko', email: email.trim(), locale: lang, consent: true, website }),
  });
  return response.ok;
}
