import { supabase } from './supabase';
import type { BookingKind, BookingStatus } from '@/data/dashboard';

export interface Booking {
  id: string;
  user_id: string;
  kind: BookingKind;
  item_key: string;
  starts_at: string;
  ends_at: string;
  party_size: number;
  notes: string | null;
  /** Free-text title for custom calendar events (null for system bookings). */
  title: string | null;
  /** User wants an email reminder one hour before the event. */
  remind_email: boolean;
  /** Set by the reminder worker once email has been sent. */
  notification_sent_at: string | null;
  status: BookingStatus;
  created_at: string;
  cancelled_at: string | null;
}

export interface NewBooking {
  kind: BookingKind;
  item_key: string;
  starts_at: string;
  ends_at: string;
  party_size: number;
  notes?: string | null;
  title?: string | null;
  remind_email?: boolean;
}

export async function listBookings(): Promise<Booking[]> {
  if (!supabase) throw new Error('supabase-not-configured');
  const { data, error } = await supabase
    .from('bookings')
    .select('*')
    .order('starts_at', { ascending: false });
  if (error) throw error;
  return (data ?? []) as Booking[];
}

export async function createBooking(input: NewBooking): Promise<Booking> {
  if (!supabase) throw new Error('supabase-not-configured');
  const { data: u } = await supabase.auth.getUser();
  if (!u.user) throw new Error('not-signed-in');

  const { data, error } = await supabase
    .from('bookings')
    .insert({
      user_id: u.user.id,
      kind: input.kind,
      item_key: input.item_key,
      starts_at: input.starts_at,
      ends_at: input.ends_at,
      party_size: input.party_size,
      notes: input.notes ?? null,
      title: input.title ?? null,
      remind_email: input.remind_email ?? false,
    })
    .select('*')
    .single();
  if (error) throw error;
  return data as Booking;
}

/**
 * PostgREST answers an UPDATE/DELETE that RLS filters out with 200 + zero
 * rows, not an error. Ask for the affected ids back and fail loudly when
 * nothing changed (e.g. an expired session sent the request as anon).
 */
export class BookingNotChangedError extends Error {
  constructor() {
    super('booking-not-changed');
    this.name = 'BookingNotChangedError';
  }
}

async function ensureSession(): Promise<void> {
  if (!supabase) throw new Error('supabase-not-configured');
  const { data } = await supabase.auth.getSession();
  if (!data.session) throw new Error('not-signed-in');
  // Refresh a token that is about to expire before writing.
  const expiresAt = (data.session.expires_at ?? 0) * 1000;
  if (expiresAt - Date.now() < 60_000) {
    const { error } = await supabase.auth.refreshSession();
    if (error) throw new Error('not-signed-in');
  }
}

export async function cancelBooking(id: string): Promise<void> {
  if (!supabase) throw new Error('supabase-not-configured');
  await ensureSession();
  const { data, error } = await supabase
    .from('bookings')
    .update({ status: 'cancelled', cancelled_at: new Date().toISOString() })
    .eq('id', id)
    .select('id');
  if (error) throw error;
  if (!data || data.length === 0) throw new BookingNotChangedError();
}

export async function deleteBooking(id: string): Promise<void> {
  if (!supabase) throw new Error('supabase-not-configured');
  await ensureSession();
  const { data, error } = await supabase.from('bookings').delete().eq('id', id).select('id');
  if (error) throw error;
  if (!data || data.length === 0) throw new BookingNotChangedError();
}
