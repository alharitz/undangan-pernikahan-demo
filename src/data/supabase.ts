import { createClient } from '@supabase/supabase-js';
import type { WishMessage } from './weddingData';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim();

export const supabase =
  supabaseUrl && supabasePublishableKey ? createClient(supabaseUrl, supabasePublishableKey) : null;

export interface SupabaseWishRow {
  id: string | number;
  sender: string;
  message: string;
  created_at: string;
}

function formatWishTime(createdAt: string) {
  const date = new Date(createdAt);
  if (Number.isNaN(date.getTime())) return 'Baru saja';
  return date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
}

export function toWishMessage(row: SupabaseWishRow): WishMessage {
  return {
    id: String(row.id),
    sender: row.sender,
    time: formatWishTime(row.created_at),
    message: row.message,
    tone: 'primary',
  };
}
