-- Sổ tài sản: chạy toàn bộ file này trong Supabase > SQL Editor.

create table if not exists public.assets (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null default auth.uid() references auth.users(id) on delete cascade,
  type          text not null check (type in ('crypto','stock','bank','receivable','loan','savings','debt')),
  name          text not null,       -- tên tài khoản / tên người nợ / người vay
  symbol        text,                 -- BTC, ETH… / FPT, HPG…
  quantity      numeric default 0,    -- số coin / số cổ phiếu
  avg_cost      numeric default 0,    -- crypto: USD/coin; chứng khoán: VND/cp
  manual_price  numeric,              -- giá nhập tay (nếu không muốn lấy giá thị trường)
  amount        numeric default 0,    -- ngân hàng: số dư; tiền sẵn CK (symbol trống); nợ / cho vay / quỹ: số tiền
  status        text,                 -- Chưa trả | Đang vay | Đã trả …
  initial_amount numeric,             -- quỹ tiết kiệm: tiền gửi ban đầu
  monthly_amount numeric,             -- quỹ tiết kiệm: góp mỗi tháng
  term_months   int,                  -- quỹ tiết kiệm: kỳ hạn
  last_contrib  date,                 -- quỹ tiết kiệm: lần góp gần nhất
  currency      text default 'VND',
  interest_rate numeric,              -- %/năm
  counterparty  text,                 -- ngân hàng giữ quỹ, chủ nợ…
  start_date    date,
  due_date      date,
  note          text,
  archived      boolean not null default false,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);
create index if not exists assets_user_idx on public.assets(user_id);

create table if not exists public.snapshots (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  day        date not null,
  total      numeric not null,   -- tài sản ròng
  crypto     numeric default 0,
  stock      numeric default 0,
  bank       numeric default 0,
  debt       numeric default 0,
  loan       numeric default 0,
  receivable numeric default 0,  -- người khác nợ bạn
  savings    numeric default 0,  -- quỹ tiết kiệm cho con
  liquid     numeric default 0,  -- dòng tiền đang chủ động (crypto + CK + ngân hàng)
  usd_vnd    numeric,
  created_at timestamptz not null default now(),
  unique (user_id, day)
);

create table if not exists public.logs (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  asset_id   uuid,
  action     text not null,      -- create | update | delete
  title      text,
  delta      numeric,            -- thay đổi giá trị (VND) do thao tác này
  created_at timestamptz not null default now()
);
create index if not exists logs_user_idx on public.logs(user_id, created_at desc);

create table if not exists public.trades (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  day        date not null,
  channel    text not null check (channel in ('crypto','stock')),
  side       text not null check (side in ('buy','sell')),
  symbol     text not null,
  quantity   numeric not null,
  price      numeric not null,     -- crypto: USDT; chứng khoán: VND
  fee        numeric default 0,
  total      numeric,
  pnl        numeric,              -- lãi/lỗ đã chốt khi bán
  note       text,
  created_at timestamptz not null default now()
);
create index if not exists trades_user_idx on public.trades(user_id, day desc);

-- Bảo mật theo dòng: mỗi người chỉ thấy dữ liệu của mình
alter table public.assets    enable row level security;
alter table public.snapshots enable row level security;
alter table public.logs      enable row level security;
alter table public.trades    enable row level security;

drop policy if exists "own assets" on public.assets;
create policy "own assets" on public.assets
  for all using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

drop policy if exists "own snapshots" on public.snapshots;
create policy "own snapshots" on public.snapshots
  for all using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

drop policy if exists "own logs" on public.logs;
create policy "own logs" on public.logs
  for all using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

drop policy if exists "own trades" on public.trades;
create policy "own trades" on public.trades
  for all using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

-- Chỉ chủ sở hữu được tạo tài khoản (tắt đăng ký với mọi email khác)
create schema if not exists private;
create or replace function private.only_owner_signup()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if lower(new.email) <> 'tranduong230300@gmail.com' then
    raise exception 'Đăng ký tài khoản mới đã bị tắt';
  end if;
  if new.email_confirmed_at is null then new.email_confirmed_at := now(); end if;
  return new;
end; $$;
revoke all on function private.only_owner_signup() from public, anon, authenticated;
drop trigger if exists only_owner_signup on auth.users;
create trigger only_owner_signup before insert on auth.users
  for each row execute function private.only_owner_signup();

-- Nạp/rút tiền (tiền sẵn chứng khoán) lưu chung bảng trades
alter table public.trades drop constraint if exists trades_side_check;
alter table public.trades add constraint trades_side_check check (side in ('buy','sell','deposit','withdraw'));
alter table public.trades alter column symbol drop not null;
alter table public.trades alter column quantity drop not null;
alter table public.trades alter column price drop not null;
alter table public.trades add column if not exists account text;

-- Nút cộng nhanh cho tài khoản ngân hàng (VD: nhận lãi hằng tháng) và logo tuỳ chọn
alter table public.assets add column if not exists quick_amount numeric;
alter table public.assets add column if not exists quick_label text;
alter table public.assets add column if not exists logo_url text;

-- Giờ chốt sổ + giá trị cổ phiếu (không gồm tiền sẵn)
alter table public.snapshots add column if not exists taken_at timestamptz;
alter table public.snapshots add column if not exists stock_value numeric;
-- Sổ thu chi: xem supabase/cashflows.sql
