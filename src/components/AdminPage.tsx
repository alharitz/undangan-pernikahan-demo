import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react';
import type { Session } from '@supabase/supabase-js';
import { supabase, type RsvpRow } from '../data/supabase';
import { loadRsvps, readRsvpInput } from '../data/rsvps';

type EditValues = Pick<RsvpRow, 'name' | 'guest_count' | 'attendance'>;

const emptyEdit: EditValues = { name: '', guest_count: 1, attendance: 'yes' };

function formatDate(value: string) {
  return new Intl.DateTimeFormat('id-ID', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value));
}

export function AdminPage() {
  const [session, setSession] = useState<Session | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [accessLoading, setAccessLoading] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [accessError, setAccessError] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const isSupabaseConfigured = supabase !== null;
  const [rows, setRows] = useState<RsvpRow[]>([]);
  const [loadError, setLoadError] = useState('');
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValues, setEditValues] = useState<EditValues>(emptyEdit);
  const [message, setMessage] = useState('');
  const loadAbortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (!supabase) {
      setAuthLoading(false);
      return;
    }

    let mounted = true;
    void supabase.auth.getSession().then(({ data }) => {
      if (mounted) {
        setSession(data.session);
        setAuthLoading(false);
      }
    });
    const { data } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setAuthLoading(false);
    });
    return () => {
      mounted = false;
      data.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!supabase || !session) {
      setIsAdmin(false);
      setAccessLoading(false);
      return;
    }

    let active = true;
    setAccessLoading(true);
    setAccessError('');
    void supabase.rpc('is_rsvp_admin').then(({ data, error }) => {
      if (!active) return;
      setIsAdmin(data === true);
      setAccessError(error?.message ?? '');
      setAccessLoading(false);
    });
    return () => {
      active = false;
    };
  }, [session]);

  const loadRows = useCallback(async () => {
    const client = supabase;
    if (!client || !session || !isAdmin) return;
    loadAbortRef.current?.abort();
    const controller = new AbortController();
    loadAbortRef.current = controller;
    setLoading(true);
    const result = await loadRsvps(client, controller.signal);
    if (controller.signal.aborted) return;
    if (result.error) {
      setLoadError(result.error.message);
      setRows([]);
    } else {
      setLoadError('');
      setRows(result.rows);
    }
    setLoading(false);
  }, [isAdmin, session]);

  useEffect(() => {
    const client = supabase;
    if (!client || !session || !isAdmin) return;
    void loadRows();
    const channel = client
      .channel('admin-rsvps')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'rsvps' }, () => {
        void loadRows();
      })
      .subscribe();
    return () => {
      void client.removeChannel(channel);
      loadAbortRef.current?.abort();
    };
  }, [isAdmin, loadRows, session]);

  const stats = useMemo(() => {
    const attending = rows.filter((row) => row.attendance === 'yes');
    return {
      responses: rows.length,
      attending: attending.length,
      guests: attending.reduce((total, row) => total + row.guest_count, 0),
      declining: rows.filter((row) => row.attendance === 'no').length,
    };
  }, [rows]);

  const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!supabase) return;
    setAuthError('');
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setAuthError(error.message);
  };

  const beginEdit = (row: RsvpRow) => {
    setEditingId(row.id);
    setEditValues({ name: row.name, guest_count: row.guest_count, attendance: row.attendance });
    setMessage('');
  };

  const saveEdit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!supabase || !editingId) return;
    if (!window.confirm('Save these RSVP changes?')) return;
    setMessage('');
    const parsed = readRsvpInput(editValues.name, String(editValues.guest_count), editValues.attendance);
    if ('error' in parsed) {
      setMessage(parsed.error ?? 'Enter valid RSVP details.');
      return;
    }
    const { error } = await supabase
      .from('rsvps')
      .update(parsed.values)
      .eq('id', editingId);
    if (error) {
      setMessage(error.message);
      return;
    }
    setEditingId(null);
    setMessage('RSVP updated.');
    await loadRows();
  };

  const deleteRow = async (row: RsvpRow) => {
    if (!supabase || !window.confirm(`Delete RSVP from ${row.name}?`)) return;
    const { error } = await supabase.from('rsvps').delete().eq('id', row.id);
    setMessage(error ? error.message : 'RSVP deleted.');
    if (!error) await loadRows();
  };

  if (!isSupabaseConfigured) {
    return <AdminShell><Notice title="Supabase is not configured">Add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY to your environment before opening the admin panel.</Notice></AdminShell>;
  }

  if (authLoading) {
    return <AdminShell><p className="text-center text-stone-600">Checking your session...</p></AdminShell>;
  }

  if (!session) {
    return (
      <AdminShell>
        <div className="mx-auto max-w-md rounded-lg border border-[#d4af37]/40 bg-[#fffaf0] p-8 shadow-xl">
          <p className="mb-2 text-xs uppercase tracking-[0.25em] text-[#6b1d16]">Wedding invitation</p>
          <h1 className="mb-6 font-serif text-3xl text-[#4a0407]">Admin sign in</h1>
          <form onSubmit={handleLogin} className="space-y-4">
            <label className="block text-sm text-stone-700">Email<input className="mt-1 min-h-11 w-full border border-stone-300 bg-white px-3" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} /></label>
            <label className="block text-sm text-stone-700">Password<input className="mt-1 min-h-11 w-full border border-stone-300 bg-white px-3" type="password" required value={password} onChange={(event) => setPassword(event.target.value)} /></label>
            {authError && <p role="alert" className="text-sm text-red-700">{authError}</p>}
            <button className="min-h-11 w-full bg-[#4a0407] px-4 font-medium text-white hover:bg-[#6b1d16]" type="submit">Sign in</button>
          </form>
          <a className="mt-6 inline-block text-sm text-[#6b1d16] underline" href="/">Back to invitation</a>
        </div>
      </AdminShell>
    );
  }

  if (accessLoading) {
    return <AdminShell><p className="text-center text-stone-600">Checking admin access...</p></AdminShell>;
  }

  if (!isAdmin) {
    return (
      <AdminShell>
        <Notice title="Admin access required">
          {accessError || 'This account is not listed as an RSVP administrator.'}
        </Notice>
        <button
          className="mx-auto mt-4 block text-sm text-[#6b1d16] underline"
          onClick={() => void supabase?.auth.signOut()}
        >
          Sign out
        </button>
      </AdminShell>
    );
  }

  return (
    <AdminShell>
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div><p className="text-xs uppercase tracking-[0.25em] text-[#6b1d16]">Wedding invitation</p><h1 className="font-serif text-4xl text-[#4a0407]">RSVP dashboard</h1><p className="mt-1 text-sm text-stone-600">Signed in as {session.user.email}</p></div>
        <button className="min-h-10 border border-[#4a0407] px-4 text-sm text-[#4a0407] hover:bg-[#4a0407] hover:text-white" onClick={() => void supabase?.auth.signOut()}>Log out</button>
      </header>

      <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Total responses" value={stats.responses} />
        <Stat label="Attending responses" value={stats.attending} />
        <Stat label="Guests attending" value={stats.guests} />
        <Stat label="Not attending" value={stats.declining} />
      </div>

      {loadError && <Notice title="Could not load RSVP data">{loadError}</Notice>}
      {message && <p role="status" className="mb-4 rounded border border-[#d4af37]/50 bg-[#fffaf0] px-4 py-3 text-sm text-[#4a0407]">{message}</p>}
      <section className="overflow-hidden rounded-lg border border-[#d4af37]/40 bg-[#fffaf0] shadow-lg">
        <div className="flex items-center justify-between border-b border-stone-200 px-4 py-4"><h2 className="font-serif text-2xl text-[#4a0407]">Responses</h2>{loading && <span className="text-sm text-stone-500">Refreshing...</span>}</div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm"><thead className="bg-[#f3e5d0] text-xs uppercase tracking-wide text-[#4a0407]"><tr><th className="px-4 py-3">Name</th><th className="px-4 py-3">Guests</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Submitted</th><th className="px-4 py-3"><span className="sr-only">Actions</span></th></tr></thead><tbody className="divide-y divide-stone-200">{rows.map((row) => <tr key={row.id}><td className="px-4 py-3 font-medium text-stone-800">{row.name}</td><td className="px-4 py-3 tabular-nums">{row.guest_count}</td><td className="px-4 py-3"><span className={row.attendance === 'yes' ? 'text-green-800' : 'text-stone-600'}>{row.attendance === 'yes' ? 'Attending' : 'Not attending'}</span></td><td className="px-4 py-3 text-stone-600">{formatDate(row.created_at)}</td><td className="px-4 py-3 text-right"><button className="mr-3 text-[#6b1d16] underline" onClick={() => beginEdit(row)}>Edit</button><button className="text-red-700 underline" onClick={() => void deleteRow(row)}>Delete</button></td></tr>)}</tbody></table>
        </div>
        {!rows.length && !loading && <p className="px-4 py-8 text-center text-stone-600">No RSVP responses yet.</p>}
      </section>

      {editingId && <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4"><form onSubmit={saveEdit} className="w-full max-w-md space-y-4 rounded-lg bg-[#fffaf0] p-6 shadow-2xl"><h2 className="font-serif text-2xl text-[#4a0407]">Edit RSVP</h2><label className="block text-sm">Name<input className="mt-1 min-h-11 w-full border border-stone-300 bg-white px-3" required value={editValues.name} onChange={(event) => setEditValues({ ...editValues, name: event.target.value })} /></label><label className="block text-sm">Guests<input className="mt-1 min-h-11 w-full border border-stone-300 bg-white px-3" type="number" min="1" max="5" required={editValues.attendance === 'yes'} disabled={editValues.attendance === 'no'} value={editValues.guest_count} onChange={(event) => setEditValues({ ...editValues, guest_count: Number(event.target.value) })} /></label><fieldset><legend className="mb-2 text-sm">Attendance</legend><label className="mr-5"><input type="radio" checked={editValues.attendance === 'yes'} onChange={() => setEditValues({ ...editValues, attendance: 'yes' })} /> Yes</label><label><input type="radio" checked={editValues.attendance === 'no'} onChange={() => setEditValues({ ...editValues, attendance: 'no' })} /> No</label></fieldset><div className="flex justify-end gap-3"><button type="button" className="min-h-10 px-4 text-sm text-stone-700" onClick={() => setEditingId(null)}>Cancel</button><button type="submit" className="min-h-10 bg-[#4a0407] px-4 text-sm text-white">Save changes</button></div></form></div>}
    </AdminShell>
  );
}

function AdminShell({ children }: { children: ReactNode }) {
  return <main className="min-h-screen bg-[#f3e5d0] px-4 py-8 text-stone-800 sm:px-8"><div className="mx-auto max-w-6xl">{children}</div></main>;
}

function Notice({ title, children }: { title: string; children: ReactNode }) {
  return <div className="mx-auto max-w-xl rounded-lg border border-[#d4af37]/50 bg-[#fffaf0] p-6 text-center shadow-lg"><h1 className="mb-2 font-serif text-2xl text-[#4a0407]">{title}</h1><p className="text-sm text-stone-600">{children}</p><a className="mt-5 inline-block text-sm text-[#6b1d16] underline" href="/">Back to invitation</a></div>;
}

function Stat({ label, value }: { label: string; value: number }) {
  return <article className="rounded-lg border border-[#d4af37]/40 bg-[#fffaf0] p-4 shadow"><p className="text-xs uppercase tracking-wide text-stone-600">{label}</p><p className="mt-2 font-serif text-3xl text-[#4a0407]">{value}</p></article>;
}
