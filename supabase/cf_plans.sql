-- Thu chi: khoản định kỳ + ngân sách theo danh mục (chạy sau cashflows.sql)
create table if not exists public.cf_recurring (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null default auth.uid() references auth.users(id) on delete cascade,
  kind        text not null check (kind in ('expense','income')),
  amount      numeric not null check (amount > 0),
  category    text,
  account_id  uuid references public.assets(id) on delete set null,
  dom         int not null default 1 check (dom between 1 and 31),   -- ngày trong tháng
  note        text,
  active      boolean not null default true,
  created_at  timestamptz not null default now()
);
create index if not exists cf_recurring_user_idx on public.cf_recurring(user_id);
create index if not exists cf_recurring_account_idx on public.cf_recurring(account_id);
alter table public.cf_recurring enable row level security;
drop policy if exists "own cf_recurring" on public.cf_recurring;
create policy "own cf_recurring" on public.cf_recurring
  for all using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

create table if not exists public.cf_budgets (
  user_id     uuid not null default auth.uid() references auth.users(id) on delete cascade,
  category    text not null,
  amount      numeric not null check (amount > 0),
  updated_at  timestamptz not null default now(),
  primary key (user_id, category)
);
alter table public.cf_budgets enable row level security;
drop policy if exists "own cf_budgets" on public.cf_budgets;
create policy "own cf_budgets" on public.cf_budgets
  for all using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

-- khoản thu/chi được ghi từ khoản định kỳ nào (để biết tháng này đã ghi chưa)
alter table public.cashflows add column if not exists recurring_id uuid references public.cf_recurring(id) on delete set null;
create index if not exists cashflows_recurring_idx on public.cashflows(recurring_id);
