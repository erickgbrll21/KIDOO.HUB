create table public.lead_tentativas (
  id bigint generated always as identity primary key,
  ip_hash text not null,
  criado_em timestamptz not null default now()
);
create index on public.lead_tentativas (ip_hash, criado_em desc);
alter table public.lead_tentativas enable row level security;
revoke all on table public.lead_tentativas from anon, authenticated;
