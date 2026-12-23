-- ============================================================
-- N.stars — shaxsiy kabinet bazasi (Supabase)
-- Hammasini nusxalab, Supabase -> SQL Editor ga qo'ying va RUN bosing.
-- Qayta ishga tushirsangiz ham ma'lumotlar o'chmaydi.
-- ============================================================

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  balance bigint not null default 0 check (balance >= 0),
  invite_code text not null unique,
  referred_by uuid references public.profiles (id),
  referral_paid boolean not null default false,
  is_admin boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id text primary key,
  name text not null,
  price bigint not null check (price > 0)
);

create table if not exists public.topups (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles (id) on delete cascade,
  amount bigint not null,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now(),
  decided_at timestamptz
);

create table if not exists public.orders (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles (id) on delete cascade,
  product_id text not null,
  product_name text not null,
  price bigint not null,
  recipient text not null default '',
  paid_from_balance boolean not null,
  status text not null default 'pending' check (status in ('pending', 'done', 'cancelled')),
  created_at timestamptz not null default now(),
  decided_at timestamptz
);

-- Balansdagi har bir o'zgarish shu yerda qoladi
create table if not exists public.ledger (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles (id) on delete cascade,
  amount bigint not null,
  kind text not null check (kind in ('topup', 'order', 'refund', 'referral')),
  ref_id bigint,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select coalesce((select p.is_admin from public.profiles p where p.id = auth.uid()), false)
$$;

-- Yangi foydalanuvchi ro'yxatdan o'tganda profil ochiladi
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  code text;
  inviter uuid;
begin
  loop
    code := upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8));
    exit when not exists (select 1 from public.profiles where invite_code = code);
  end loop;
  select id into inviter from public.profiles
   where invite_code = upper(trim(coalesce(new.raw_user_meta_data ->> 'invite_code', '')));
  insert into public.profiles (id, email, invite_code, referred_by)
  values (new.id, coalesce(new.email, ''), code, inviter);
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute function public.handle_new_user();

-- Ro'yxatdan keyin taklif kodini kiritish (faqat birinchi to'ldirishgacha)
create or replace function public.apply_invite_code(p_code text) returns void
language plpgsql security definer set search_path = '' as $$
declare
  me public.profiles;
  inviter public.profiles;
begin
  select * into me from public.profiles where id = auth.uid() for update;
  if me.id is null then raise exception 'not_signed_in'; end if;
  if me.referred_by is not null then raise exception 'already_invited'; end if;
  if exists (select 1 from public.topups where user_id = me.id and status = 'approved') then
    raise exception 'too_late';
  end if;
  select * into inviter from public.profiles where invite_code = upper(trim(p_code));
  if inviter.id is null then raise exception 'bad_code'; end if;
  if inviter.id = me.id or inviter.referred_by = me.id then raise exception 'own_code'; end if;
  update public.profiles set referred_by = inviter.id where id = me.id;
end $$;

-- Balans to'ldirish so'rovi (pul hali qo'shilmaydi)
create or replace function public.create_topup(p_amount bigint) returns bigint
language plpgsql security definer set search_path = '' as $$
declare
  new_id bigint;
begin
  perform 1 from public.profiles where id = auth.uid() for update;
  if not found then raise exception 'not_signed_in'; end if;
  -- eng kam summa: do'st bonusi uchun aldashning oldini oladi
  if p_amount is null or p_amount < 5000 or p_amount > 10000000 then raise exception 'bad_amount'; end if;
  if (select count(*) from public.topups where user_id = auth.uid() and status = 'pending') >= 3 then
    raise exception 'too_many_pending';
  end if;
  insert into public.topups (user_id, amount) values (auth.uid(), p_amount) returning id into new_id;
  return new_id;
end $$;

-- Buyurtma. Narx har doim products jadvalidan olinadi, brauzerdan emas.
create or replace function public.create_order(p_product text, p_recipient text, p_pay boolean) returns bigint
language plpgsql security definer set search_path = '' as $$
declare
  me public.profiles;
  item public.products;
  new_id bigint;
begin
  select * into me from public.profiles where id = auth.uid() for update;
  if me.id is null then raise exception 'not_signed_in'; end if;
  if p_pay is null then raise exception 'bad_request'; end if;
  select * into item from public.products where id = p_product;
  if item.id is null then raise exception 'unknown_product'; end if;
  if (select count(*) from public.orders where user_id = me.id and status = 'pending') >= 10 then
    raise exception 'too_many_pending';
  end if;
  if p_pay and me.balance < item.price then raise exception 'not_enough'; end if;
  insert into public.orders (user_id, product_id, product_name, price, recipient, paid_from_balance)
  values (me.id, item.id, item.name, item.price, left(trim(coalesce(p_recipient, '')), 64), p_pay)
  returning id into new_id;
  if p_pay then
    update public.profiles set balance = balance - item.price where id = me.id;
    insert into public.ledger (user_id, amount, kind, ref_id) values (me.id, -item.price, 'order', new_id);
  end if;
  return new_id;
end $$;

-- ADMIN: to'ldirishni tasdiqlash yoki rad etish
create or replace function public.admin_decide_topup(p_id bigint, p_approve boolean) returns void
language plpgsql security definer set search_path = '' as $$
declare
  req public.topups;
  member public.profiles;
begin
  if not public.is_admin() then raise exception 'forbidden'; end if;
  if p_approve is null then raise exception 'bad_request'; end if;
  select * into req from public.topups where id = p_id for update;
  if req.id is null or req.status <> 'pending' then raise exception 'already_decided'; end if;
  update public.topups set status = case when p_approve then 'approved' else 'rejected' end, decided_at = now()
   where id = p_id;
  if not p_approve then return; end if;
  select * into member from public.profiles where id = req.user_id for update;
  update public.profiles set balance = balance + req.amount where id = req.user_id;
  insert into public.ledger (user_id, amount, kind, ref_id) values (req.user_id, req.amount, 'topup', req.id);
  -- do'st bonusi: taklif qilingan odamning birinchi tasdiqlangan to'ldirishi
  if member.referred_by is not null and not member.referral_paid then
    update public.profiles set referral_paid = true where id = member.id;
    update public.profiles set balance = balance + 150 where id = member.referred_by;
    insert into public.ledger (user_id, amount, kind, ref_id) values (member.referred_by, 150, 'referral', req.id);
  end if;
end $$;

-- ADMIN: buyurtmani bajarildi / bekor qilindi deb belgilash
create or replace function public.admin_decide_order(p_id bigint, p_done boolean) returns void
language plpgsql security definer set search_path = '' as $$
declare
  item public.orders;
begin
  if not public.is_admin() then raise exception 'forbidden'; end if;
  if p_done is null then raise exception 'bad_request'; end if;
  select * into item from public.orders where id = p_id for update;
  if item.id is null or item.status <> 'pending' then raise exception 'already_decided'; end if;
  update public.orders set status = case when p_done then 'done' else 'cancelled' end, decided_at = now()
   where id = p_id;
  -- balansdan to'langan buyurtma bekor bo'lsa, pul qaytadi
  if not p_done and item.paid_from_balance then
    update public.profiles set balance = balance + item.price where id = item.user_id;
    insert into public.ledger (user_id, amount, kind, ref_id) values (item.user_id, item.price, 'refund', item.id);
  end if;
end $$;

-- Taklif qilgan do'stlar (email yashirilgan holda)
create or replace function public.my_friends() returns table (email text, joined timestamptz, paid boolean)
language sql stable security definer set search_path = '' as $$
  select left(p.email, 2) || '***@' || split_part(p.email, '@', 2), p.created_at, p.referral_paid
    from public.profiles p where p.referred_by = auth.uid() order by p.created_at desc
$$;

-- ------------------------------------------------------------
-- Xavfsizlik: foydalanuvchi faqat o'zinikini O'QIYDI.
-- Jadvallarga to'g'ridan-to'g'ri yozib bo'lmaydi.
-- ------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.products enable row level security;
alter table public.topups enable row level security;
alter table public.orders enable row level security;
alter table public.ledger enable row level security;

revoke all on public.profiles, public.products, public.topups, public.orders, public.ledger from anon, authenticated;
grant select on public.profiles, public.products, public.topups, public.orders, public.ledger to authenticated;

drop policy if exists "own profile" on public.profiles;
create policy "own profile" on public.profiles for select to authenticated using (id = auth.uid() or public.is_admin());
drop policy if exists "read products" on public.products;
create policy "read products" on public.products for select to authenticated using (true);
drop policy if exists "own topups" on public.topups;
create policy "own topups" on public.topups for select to authenticated using (user_id = auth.uid() or public.is_admin());
drop policy if exists "own orders" on public.orders;
create policy "own orders" on public.orders for select to authenticated using (user_id = auth.uid() or public.is_admin());
drop policy if exists "own ledger" on public.ledger;
create policy "own ledger" on public.ledger for select to authenticated using (user_id = auth.uid() or public.is_admin());

revoke execute on all functions in schema public from public, anon;
grant execute on function public.is_admin(), public.apply_invite_code(text), public.create_topup(bigint),
  public.create_order(text, text, boolean), public.admin_decide_topup(bigint, boolean),
  public.admin_decide_order(bigint, boolean), public.my_friends() to authenticated;

-- ------------------------------------------------------------
-- Mahsulot narxlari (saytda narx o'zgarsa, shu yerda ham o'zgartiring)
-- ------------------------------------------------------------
insert into public.products (id, name, price) values
  ('stars-50', '50 Stars', 12000),
  ('stars-75', '75 Stars', 17600),
  ('stars-100', '100 Stars', 23000),
  ('stars-150', '150 Stars', 33590),
  ('stars-200', '200 Stars', 44390),
  ('stars-250', '250 Stars', 55590),
  ('stars-350', '350 Stars', 77790),
  ('stars-500', '500 Stars', 110190),
  ('gift-heart', 'Telegram Gifts — Heart', 6000),
  ('gift-bear', 'Telegram Gifts — Teddy bear', 6000),
  ('gift-box', 'Telegram Gifts — Gift box', 8000),
  ('gift-rose', 'Telegram Gifts — Rose', 8000),
  ('gift-cake', 'Telegram Gifts — Cake', 13000),
  ('gift-bouquet', 'Telegram Gifts — Bouquet', 13000),
  ('gift-rocket', 'Telegram Gifts — Rocket', 13000),
  ('gift-champagne', 'Telegram Gifts — Champagne', 13000),
  ('gift-trophy', 'Telegram Gifts — Trophy', 25000),
  ('gift-ring', 'Telegram Gifts — Ring', 25000),
  ('gift-diamond', 'Telegram Gifts — Diamond', 25000),
  ('premium-3', 'Telegram Premium — 3 months', 159690),
  ('premium-6', 'Telegram Premium — 6 months', 214690),
  ('premium-12', 'Telegram Premium — 12 months', 393390),
  ('standoff-100', '100 GOLD', 15000),
  ('standoff-300', '300 GOLD', 38000),
  ('standoff-500', '500 GOLD', 64000),
  ('standoff-750', '750 GOLD', 94000),
  ('standoff-1000', '1 000 GOLD', 124000),
  ('standoff-1500', '1 500 GOLD', 184000),
  ('standoff-2000', '2 000 GOLD', 244000),
  ('standoff-3000', '3 000 GOLD', 334000),
  ('standoff-5000', '5 000 GOLD', 554000),
  ('standoff-10000', '10 000 GOLD', 1110000)
on conflict (id) do update set name = excluded.name, price = excluded.price;