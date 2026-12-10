-- Таблица для брифов с сайта.
-- Выполни один раз в Supabase: SQL Editor → New query → вставить → Run.

create table if not exists public.briefs (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  name        text not null check (char_length(name) between 1 and 100),
  contact     text not null check (char_length(contact) between 3 and 100),
  business    text not null check (char_length(business) between 1 and 1000),
  city        text check (char_length(city) <= 100),
  goals       text[] not null default '{}',
  clients     text check (char_length(clients) <= 1000),
  advantage   text check (char_length(advantage) <= 1000),
  assets      text[] not null default '{}',
  sections    text[] not null default '{}',
  references_ text check (char_length(references_) <= 1000),
  domain      text check (char_length(domain) <= 200),
  deadline    text check (char_length(deadline) <= 200),
  budget      text check (char_length(budget) <= 100),
  comment     text check (char_length(comment) <= 2000)
);

-- RLS: без него любой с anon-ключом мог бы читать чужие брифы.
alter table public.briefs enable row level security;

-- Снаружи можно ТОЛЬКО добавить бриф. Читать, менять и удалять нельзя:
-- политик на select/update/delete нет, значит RLS это запрещает.
-- Сам ты смотришь брифы в Supabase → Table Editor (там RLS не мешает).
drop policy if exists "anon can insert briefs" on public.briefs;
create policy "anon can insert briefs"
  on public.briefs
  for insert
  to anon
  with check (true);
