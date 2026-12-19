-- No user, location, diet, card, or itinerary data belongs in this sandbox.
create table public.pj_activity_test_orders (
  id uuid primary key default gen_random_uuid(),
  client_ref uuid not null unique,
  item smallint not null check (item in (0,1,2)),
  qty smallint not null check (qty between 1 and 100),
  amount integer not null check (amount = qty * (case item when 0 then 10000 when 1 then 12000 when 2 then 5000 end)),
  state text not null default 'ready' check (state in ('ready','checking','approved')),
  payment_ref text unique,
  created_at timestamptz not null default now(),
  check ((state='ready') = (payment_ref is null))
);
alter table public.pj_activity_test_orders enable row level security;
revoke all on public.pj_activity_test_orders from public, anon, authenticated, service_role;
grant select, insert on public.pj_activity_test_orders to service_role;
grant update (state,payment_ref) on public.pj_activity_test_orders to service_role;
