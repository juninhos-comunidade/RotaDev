-- ============================================================
-- RotaDev — Schema do banco de dados (Supabase / PostgreSQL)
-- ============================================================
-- Autenticação: Firebase (o "dono" de cada linha é o UID do Firebase, do tipo TEXT).
-- Acesso: via backend FastAPI usando a chave service_role (ignora o RLS).
-- RLS: habilitado e SEM políticas para anon/authenticated => bloqueia todo
--      acesso direto de fora. Apenas a service_role (servidor) consegue ler/gravar.
--
-- Como aplicar: cole este arquivo inteiro no SQL Editor do Supabase e rode.
-- É idempotente o suficiente para rodar novamente (usa IF NOT EXISTS / ON CONFLICT).
-- ============================================================

-- Extensão para gerar UUIDs (já vem habilitada na maioria dos projetos Supabase).
create extension if not exists "pgcrypto";

-- ------------------------------------------------------------
-- Função utilitária: atualiza updated_at automaticamente
-- ------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ------------------------------------------------------------
-- 1) profiles — perfil do usuário (espelha o usuário do Firebase)
-- ------------------------------------------------------------
create table if not exists public.profiles (
  id          text primary key,              -- UID do Firebase
  email       text,
  display_name text,
  avatar_url  text,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- ------------------------------------------------------------
-- 2) onboarding — respostas do onboarding (1 por usuário)
-- ------------------------------------------------------------
create table if not exists public.onboarding (
  user_id        text primary key references public.profiles(id) on delete cascade,
  level          text,
  goal           text,
  areas          text[]  not null default '{}',
  technologies   text[]  not null default '{}',
  study_time     text,
  learning_style text,
  extra_context  text,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

drop trigger if exists trg_onboarding_updated_at on public.onboarding;
create trigger trg_onboarding_updated_at
  before update on public.onboarding
  for each row execute function public.set_updated_at();

-- ------------------------------------------------------------
-- 3) trails — trilhas geradas
-- ------------------------------------------------------------
create table if not exists public.trails (
  id            uuid primary key default gen_random_uuid(),
  user_id       text not null references public.profiles(id) on delete cascade,
  title         text not null,
  description   text,
  level         text,
  study_time    text,
  technologies  text[] not null default '{}',
  total_weeks   integer,
  generated_by  text not null default 'ai',   -- 'ai' | 'fallback'
  final_project jsonb,                         -- { title, description }
  is_active     boolean not null default true, -- trilha atual do usuário
  created_at    timestamptz not null default now()
);

create index if not exists idx_trails_user_id on public.trails(user_id);
create index if not exists idx_trails_active   on public.trails(user_id, is_active);

-- ------------------------------------------------------------
-- 4) trail_modules — cronograma semana a semana
-- ------------------------------------------------------------
create table if not exists public.trail_modules (
  id         uuid primary key default gen_random_uuid(),
  trail_id   uuid not null references public.trails(id) on delete cascade,
  week       integer not null,
  title      text not null,
  goal       text,
  topics     text[] not null default '{}',
  contents   jsonb  not null default '[]',   -- [{ title, type, url }]
  project    text,
  completed  boolean not null default false,
  created_at timestamptz not null default now(),
  unique (trail_id, week)
);

create index if not exists idx_trail_modules_trail_id on public.trail_modules(trail_id);

-- ------------------------------------------------------------
-- 5) trail_projects — projetos práticos detalhados
-- ------------------------------------------------------------
create table if not exists public.trail_projects (
  id           uuid primary key default gen_random_uuid(),
  trail_id     uuid not null references public.trails(id) on delete cascade,
  position     integer not null default 0,
  title        text not null,
  description  text,
  difficulty   text,
  technologies text[] not null default '{}',
  objective    text,
  requirements text[] not null default '{}',
  steps        text[] not null default '{}',
  deliverables text[] not null default '{}',
  bonus        text[] not null default '{}',
  created_at   timestamptz not null default now()
);

create index if not exists idx_trail_projects_trail_id on public.trail_projects(trail_id);

-- ------------------------------------------------------------
-- 6) badges — catálogo de conquistas
-- ------------------------------------------------------------
create table if not exists public.badges (
  code        text primary key,
  title       text not null,
  description text,1
  icon        text
);

-- ------------------------------------------------------------
-- 7) user_badges — conquistas desbloqueadas por usuário
-- ------------------------------------------------------------
create table if not exists public.user_badges (
  id         uuid primary key default gen_random_uuid(),
  user_id    text not null references public.profiles(id) on delete cascade,
  badge_code text not null references public.badges(code) on delete cascade,
  earned_at  timestamptz not null default now(),
  unique (user_id, badge_code)
);

create index if not exists idx_user_badges_user_id on public.user_badges(user_id);

-- ============================================================
-- Seed — badges padrão da plataforma
-- ============================================================
insert into public.badges (code, title, description, icon) values
  ('first_route',     'Primeira Rota',  'Você gerou sua primeira trilha.',      '🧭'),
  ('first_step',      'Primeiro Passo', 'Você concluiu sua primeira etapa.',    '🌱'),
  ('five_steps',      'Dev Constante',  'Você concluiu 5 etapas.',              '🔥'),
  ('trail_completed', 'Rota Finalizada','Você finalizou 100% de uma trilha.',   '🏆')
on conflict (code) do update
  set title = excluded.title,
      description = excluded.description,
      icon = excluded.icon;

-- ============================================================
-- RLS — Row Level Security
-- ============================================================
-- Habilita RLS em todas as tabelas. Sem políticas para anon/authenticated,
-- o acesso direto fica BLOQUEADO. A service_role (backend) ignora o RLS.
-- ------------------------------------------------------------
alter table public.profiles       enable row level security;
alter table public.onboarding     enable row level security;
alter table public.trails         enable row level security;
alter table public.trail_modules  enable row level security;
alter table public.trail_projects enable row level security;
alter table public.badges         enable row level security;
alter table public.user_badges    enable row level security;

-- Badges é um catálogo público (somente leitura) — liberamos SELECT para todos.
drop policy if exists "badges_select_all" on public.badges;
create policy "badges_select_all"
  on public.badges
  for select
  to anon, authenticated
  using (true);

-- ------------------------------------------------------------
-- (OPCIONAL) Políticas por-usuário para acesso DIRETO do frontend.
-- Use SOMENTE se migrar para "Third-party Auth (Firebase)" no Supabase,
-- onde auth.jwt()->>'sub' é o UID do Firebase. Descomente se for o caso.
-- ------------------------------------------------------------
-- create policy "profiles_owner" on public.profiles
--   for all to authenticated
--   using  ( (auth.jwt() ->> 'sub') = id )
--   with check ( (auth.jwt() ->> 'sub') = id );
--
-- create policy "onboarding_owner" on public.onboarding
--   for all to authenticated
--   using  ( (auth.jwt() ->> 'sub') = user_id )
--   with check ( (auth.jwt() ->> 'sub') = user_id );
--
-- create policy "trails_owner" on public.trails
--   for all to authenticated
--   using  ( (auth.jwt() ->> 'sub') = user_id )
--   with check ( (auth.jwt() ->> 'sub') = user_id );
--
-- create policy "trail_modules_owner" on public.trail_modules
--   for all to authenticated
--   using  ( exists (select 1 from public.trails t
--                    where t.id = trail_id and t.user_id = (auth.jwt() ->> 'sub')) )
--   with check ( exists (select 1 from public.trails t
--                    where t.id = trail_id and t.user_id = (auth.jwt() ->> 'sub')) );
--
-- create policy "trail_projects_owner" on public.trail_projects
--   for all to authenticated
--   using  ( exists (select 1 from public.trails t
--                    where t.id = trail_id and t.user_id = (auth.jwt() ->> 'sub')) )
--   with check ( exists (select 1 from public.trails t
--                    where t.id = trail_id and t.user_id = (auth.jwt() ->> 'sub')) );
--
-- create policy "user_badges_owner" on public.user_badges
--   for all to authenticated
--   using  ( (auth.jwt() ->> 'sub') = user_id )
--   with check ( (auth.jwt() ->> 'sub') = user_id );

-- ============================================================
-- Fim do schema
-- ============================================================
