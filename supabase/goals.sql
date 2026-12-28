-- Mục tiêu theo năm (chạy sau schema.sql). Tiến độ được tính trong app từ số liệu sẵn có, chỉ 'custom' nhập tay.
create table if not exists public.goals (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null default auth.uid() references auth.users(id) on delete cascade,
  year         int not null check (year between 2020 and 2100),
  kind         text not null check (kind in ('net','emergency','save','collect','payoff','child','invest','custom')),
  name         text not null,
  target       numeric not null check (target > 0),
  start_value  numeric,                    -- mốc xuất phát; để trống = lấy theo lần chốt sổ đầu năm
  current      numeric,                    -- chỉ dùng cho 'custom': số đã có, nhập tay
  account_ids  uuid[] not null default '{}', -- chỉ dùng cho 'emergency': các tài khoản giữ quỹ
  due          date not null,
  note         text,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);
create index if not exists goals_user_year_idx on public.goals(user_id, year);
alter table public.goals enable row level security;
drop policy if exists "own goals" on public.goals;
create policy "own goals" on public.goals
  for all using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

-- Mục tiêu ngoài tài chính (kind = 'life'): nhóm, đơn vị, bước cộng nhanh
alter table public.goals add column if not exists area text not null default 'finance';
alter table public.goals add column if not exists unit text;
alter table public.goals add column if not exists step numeric;
alter table public.goals drop constraint if exists goals_area_check;
alter table public.goals add constraint goals_area_check check (area in ('finance','health','family','work','learn','fun','social'));
alter table public.goals drop constraint if exists goals_kind_check;
alter table public.goals add constraint goals_kind_check check (kind in ('net','emergency','save','collect','payoff','child','invest','custom','life'));
