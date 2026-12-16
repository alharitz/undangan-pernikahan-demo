import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { WishMessage } from './weddingData';

export type RsvpInput = {
  name: string;
  guest_count: number;
  attendance: 'yes' | 'no';
};

export type RsvpRow = RsvpInput & {
  id: string;
  created_at: string;
  updated_at: string;
};

export interface SupabaseWishRow {
  id: string | number;
  sender: string;
  message: string;
  created_at: string;
}

export type Database = {
  public: {
    Tables: {
      wishes: {
        Row: SupabaseWishRow;
        Insert: { sender: string; message: string };
        Update: Partial<Database['public']['Tables']['wishes']['Insert']>;
        Relationships: [];
      };
      rsvps: {
        Row: RsvpRow;
        Insert: RsvpInput;
        Update: Partial<RsvpInput>;
        Relationships: [];
      };
      admin_users: {
        Row: { user_id: string; created_at: string };
        Insert: { user_id: string; created_at?: string };
        Update: Partial<Database['public']['Tables']['admin_users']['Insert']>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: {
      is_rsvp_admin: { Args: never; Returns: boolean };
    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};

function createSupabaseClient() {
  const url = import.meta.env.VITE_SUPABASE_URL?.trim();
  const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY?.trim();
  if (!url || !key) return null;

  try {
    return createClient(url, key, { db: { timeout: 15_000 } });
  } catch {
    return null;
  }
}

export const supabase = createSupabaseClient();
export const isSupabaseConfigured = supabase !== null;
export type Supabase = SupabaseClient;
export type RsvpClient = NonNullable<typeof supabase>;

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
