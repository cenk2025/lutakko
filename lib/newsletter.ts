import type { Lang } from '@/data/content';
import { supabase } from '@/lib/supabase';

const ALREADY_SUBSCRIBED = '23505'; // Postgres unique_violation on email_lc

/**
 * Adds an address to `newsletter_subscribers`. Visitors may only insert, so
 * nothing is read back. A repeat sign-up counts as success: telling the
 * visitor otherwise would reveal who is on the list.
 */
export async function subscribe(email: string, lang: Lang): Promise<boolean> {
  if (!supabase) return false;
  const { error } = await supabase
    .from('newsletter_subscribers')
    .insert({ email: email.trim(), lang, source: 'footer' });
  return !error || error.code === ALREADY_SUBSCRIBED;
}
