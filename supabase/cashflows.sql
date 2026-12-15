-- Sổ thu chi: mỗi khoản thu/chi/chuyển khoản tự cập nhật số dư tài khoản (bảng assets)
create table if not exists public.cashflows (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null default auth.uid() references auth.users(id) on delete cascade,
  day           date not null,
  kind          text not null check (kind in ('expense','income','transfer')),
  amount        numeric not null check (amount > 0),
  category      text,
  account_id    uuid references public.assets(id) on delete set null,  -- chi từ / thu vào / chuyển từ
  to_account_id uuid references public.assets(id) on delete set null,  -- chuyển đến
  scope         text not null default 'personal' check (scope in ('personal','business')),
  note          text,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  check (kind <> 'transfer' or (to_account_id is not null and to_account_id <> account_id))
);
create index if not exists cashflows_user_day_idx on public.cashflows(user_id, day desc);
create index if not exists cashflows_account_idx on public.cashflows(account_id);
create index if not exists cashflows_to_account_idx on public.cashflows(to_account_id);

alter table public.cashflows enable row level security;
drop policy if exists "own cashflows" on public.cashflows;
create policy "own cashflows" on public.cashflows
  for all using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

-- Cộng/trừ số dư. Chạy với quyền người dùng nên RLS vẫn áp dụng cho bảng assets.
create or replace function public.cashflow_apply()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if tg_op in ('UPDATE','DELETE') then
    if old.kind = 'expense' then
      update public.assets set amount = coalesce(amount,0) + old.amount, updated_at = now() where id = old.account_id;
    elsif old.kind = 'income' then
      update public.assets set amount = coalesce(amount,0) - old.amount, updated_at = now() where id = old.account_id;
    else
      update public.assets set amount = coalesce(amount,0) + old.amount, updated_at = now() where id = old.account_id;
      update public.assets set amount = coalesce(amount,0) - old.amount, updated_at = now() where id = old.to_account_id;
    end if;
  end if;
  if tg_op in ('INSERT','UPDATE') then
    if new.kind = 'expense' then
      update public.assets set amount = coalesce(amount,0) - new.amount, updated_at = now() where id = new.account_id;
    elsif new.kind = 'income' then
      update public.assets set amount = coalesce(amount,0) + new.amount, updated_at = now() where id = new.account_id;
    else
      update public.assets set amount = coalesce(amount,0) - new.amount, updated_at = now() where id = new.account_id;
      update public.assets set amount = coalesce(amount,0) + new.amount, updated_at = now() where id = new.to_account_id;
    end if;
  end if;
  return coalesce(new, old);
end;
$$;

drop trigger if exists cashflow_apply on public.cashflows;
create trigger cashflow_apply
  after insert or update or delete on public.cashflows
  for each row execute function public.cashflow_apply();
