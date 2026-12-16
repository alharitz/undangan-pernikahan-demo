-- RSVP storage and admin-only management for the wedding invitation.
-- After creating an Auth user, add its UUID to public.admin_users to grant dashboard access.

create extension if not exists pgcrypto;

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default timezone('utc', now())
);

comment on table public.admin_users is 'Auth users allowed to manage RSVP responses';

alter table public.admin_users enable row level security;
revoke all on table public.admin_users from anon, authenticated;

create or replace function public.is_rsvp_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_rsvp_admin() from public;
grant execute on function public.is_rsvp_admin() to anon, authenticated;

create table if not exists public.rsvps (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  guest_count integer not null,
  attendance text not null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now()),
  constraint rsvps_name_length check (char_length(btrim(name)) between 1 and 120),
  constraint rsvps_attendance_value check (attendance in ('yes', 'no')),
  constraint rsvps_guest_count_value check (
    (attendance = 'yes' and guest_count between 1 and 5)
    or (attendance = 'no' and guest_count = 0)
  )
);

create or replace function public.set_rsvp_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

drop trigger if exists set_rsvps_updated_at on public.rsvps;
create trigger set_rsvps_updated_at
before update on public.rsvps
for each row execute function public.set_rsvp_updated_at();

alter table public.rsvps enable row level security;

-- Public guests may submit a validated response. There are deliberately no public
-- SELECT, UPDATE, or DELETE policies, so the anon role cannot read or manage data.
drop policy if exists "Guests can submit validated RSVPs" on public.rsvps;
create policy "Guests can submit validated RSVPs"
on public.rsvps
for insert
to anon, authenticated
with check (
  char_length(btrim(name)) between 1 and 120
  and attendance in ('yes', 'no')
  and (
    (attendance = 'yes' and guest_count between 1 and 5)
    or (attendance = 'no' and guest_count = 0)
  )
);

drop policy if exists "Admins can view RSVPs" on public.rsvps;
create policy "Admins can view RSVPs"
on public.rsvps
for select
to authenticated
using (public.is_rsvp_admin());

drop policy if exists "Admins can update RSVPs" on public.rsvps;
create policy "Admins can update RSVPs"
on public.rsvps
for update
to authenticated
using (public.is_rsvp_admin())
with check (
  public.is_rsvp_admin()
  and char_length(btrim(name)) between 1 and 120
  and attendance in ('yes', 'no')
  and (
    (attendance = 'yes' and guest_count between 1 and 5)
    or (attendance = 'no' and guest_count = 0)
  )
);

drop policy if exists "Admins can delete RSVPs" on public.rsvps;
create policy "Admins can delete RSVPs"
on public.rsvps
for delete
to authenticated
using (public.is_rsvp_admin());

-- The admin allow-list is intentionally managed outside the browser client.
-- Run this once for each dashboard operator:
-- insert into public.admin_users (user_id) values ('AUTH_USER_UUID');
-- Keep the browser API insert-only for guests. RLS remains the final authorization layer.
revoke all on table public.rsvps from anon, authenticated;
grant insert (name, guest_count, attendance) on table public.rsvps to anon, authenticated;
grant select, update, delete on table public.rsvps to authenticated;

-- Make changes available to Supabase Realtime listeners. The guard keeps this
-- migration safe to run repeatedly in local and hosted environments.
do $$
begin
  if not exists (
    select 1
    from pg_publication p
    join pg_publication_rel pr on pr.prpubid = p.oid
    join pg_class c on c.oid = pr.prrelid
    join pg_namespace n on n.oid = c.relnamespace
    where p.pubname = 'supabase_realtime'
      and n.nspname = 'public'
      and c.relname = 'rsvps'
  ) then
    alter publication supabase_realtime add table public.rsvps;
  end if;
exception
  when undefined_object then null;
end
$$;
