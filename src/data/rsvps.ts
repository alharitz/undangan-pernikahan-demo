import type { RsvpClient, RsvpInput, RsvpRow } from './supabase';

export const RSVP_NAME_LIMIT = 120;
export const RSVP_GUEST_LIMIT = 5;

export type RsvpParseResult =
  | { error: string; values?: never }
  | { values: RsvpInput; error?: never };

export function readRsvpInput(
  name: string,
  guests: string,
  attendance: RsvpInput['attendance'],
): RsvpParseResult {
  const trimmedName = name.trim();
  if (!trimmedName) return { error: 'Enter your name to send an RSVP.' };
  if (trimmedName.length > RSVP_NAME_LIMIT) return { error: 'Use 120 characters or fewer for the name.' };
  if (attendance !== 'yes' && attendance !== 'no') return { error: 'Choose an attendance status.' };

  const guestCount = attendance === 'yes' ? Number(guests) : 0;
  if (attendance === 'yes' && (!Number.isInteger(guestCount) || guestCount < 1 || guestCount > RSVP_GUEST_LIMIT)) {
    return { error: 'Choose between 1 and 5 guests.' };
  }

  const values: RsvpInput = { name: trimmedName, guest_count: guestCount, attendance };
  return { values };
}

export async function loadRsvps(client: RsvpClient, signal: AbortSignal) {
  const rows: RsvpRow[] = [];
  const pageSize = 500;
  let total: number | null = null;

  while (total === null || rows.length < total) {
    const offset = rows.length;
    const { data, error, count } = await client
      .from('rsvps')
      .select('id, name, guest_count, attendance, created_at, updated_at', { count: offset === 0 ? 'exact' : undefined })
      .order('created_at', { ascending: false })
      .order('id', { ascending: false })
      .range(offset, offset + pageSize - 1)
      .abortSignal(signal);

    if (error) return { error };
    if (!data?.length) break;
    if (offset === 0) total = count;
    rows.push(...data);
    if (data.length < pageSize || count === null || count === undefined) break;
  }

  return { rows };
}
