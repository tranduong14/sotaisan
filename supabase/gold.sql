-- Vàng: mỗi dòng là một lần mua (lô). purpose: invest = tính vào tài sản, reserved = để dành, chỉ theo dõi
create table if not exists public.gold_lots (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null default auth.uid() references auth.users(id) on delete cascade,
  purpose     text not null default 'invest' check (purpose in ('invest','reserved')),
  product     text not null default 'N24K',   -- mã giá PNJ: N24K nhẫn trơn 9999, SJC, 24K…
  name        text,
  qty         numeric not null check (qty > 0), -- chỉ
  buy_price   numeric not null check (buy_price >= 0), -- VND / chỉ
  buy_day     date not null,
  shop        text,
  note        text,
  status      text not null default 'holding' check (status in ('holding','sold','given')),
  sell_price  numeric,
  sell_day    date,
  created_at  timestamptz not null default now()
);
create index if not exists gold_lots_user_idx on public.gold_lots(user_id);
alter table public.gold_lots enable row level security;
drop policy if exists "own gold_lots" on public.gold_lots;
create policy "own gold_lots" on public.gold_lots
  for all using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
alter table public.snapshots add column if not exists gold numeric default 0;
