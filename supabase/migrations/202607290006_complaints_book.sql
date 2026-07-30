-- Libro de Reclamaciones virtual - MotoSchool Perú
-- Ejecutar en Supabase SQL Editor o mediante `supabase db push`.

create sequence if not exists public.complaints_book_number_seq start 1;

create table if not exists public.complaints_book (
  id uuid primary key default gen_random_uuid(),
  claim_number bigint not null default nextval('public.complaints_book_number_seq'),
  claim_code text not null,

  consumer_type text not null default 'adulto' check (consumer_type in ('adulto','menor')),
  guardian_name text,
  full_name text not null,
  document_type text not null check (document_type in ('DNI','CE','Pasaporte','RUC')),
  document_number text not null,
  address text not null,
  phone text,
  email text not null,

  item_type text not null check (item_type in ('producto','servicio')),
  item_description text not null,
  amount numeric(12,2) check (amount is null or amount >= 0),

  claim_type text not null check (claim_type in ('reclamo','queja')),
  detail text not null,
  request text not null,
  source text not null default 'web',

  status text not null default 'recibido' check (status in ('recibido','en_revision','respondido','cerrado')),
  provider_response text,
  responded_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint guardian_required_for_minor check (
    consumer_type <> 'menor' or nullif(trim(guardian_name), '') is not null
  ),
  constraint complaints_book_claim_number_unique unique (claim_number),
  constraint complaints_book_claim_code_unique unique (claim_code)
);

create or replace function public.set_complaints_book_code()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if new.claim_number is null then
    new.claim_number := nextval('public.complaints_book_number_seq');
  end if;
  if new.claim_code is null or trim(new.claim_code) = '' then
    new.claim_code := 'LR-' || to_char(coalesce(new.created_at, now()) at time zone 'America/Lima', 'YYYY') || '-' || lpad(new.claim_number::text, 6, '0');
  end if;
  return new;
end;
$$;

drop trigger if exists complaints_book_set_code on public.complaints_book;
create trigger complaints_book_set_code
before insert on public.complaints_book
for each row execute function public.set_complaints_book_code();

create index if not exists complaints_book_created_at_idx on public.complaints_book(created_at desc);
create index if not exists complaints_book_status_idx on public.complaints_book(status);
create index if not exists complaints_book_email_idx on public.complaints_book(lower(email));

drop trigger if exists complaints_book_touch on public.complaints_book;
create trigger complaints_book_touch
before update on public.complaints_book
for each row execute function public.touch_updated_at();

alter table public.complaints_book enable row level security;

-- El formulario público usa una función controlada y no accede directamente a la tabla.
revoke all on public.complaints_book from anon;
revoke all on public.complaints_book from authenticated;
revoke all on sequence public.complaints_book_number_seq from anon;
revoke all on sequence public.complaints_book_number_seq from authenticated;

drop policy if exists "admins can read complaints" on public.complaints_book;
create policy "admins can read complaints"
on public.complaints_book
for select
to authenticated
using (public.is_admin());

drop policy if exists "admins can update complaints" on public.complaints_book;
create policy "admins can update complaints"
on public.complaints_book
for update
to authenticated
using (public.is_admin())
with check (public.is_admin());

grant select, update on public.complaints_book to authenticated;

create or replace function public.submit_complaint(payload jsonb)
returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  new_code text;
  amount_value numeric(12,2);
begin
  if coalesce(trim(payload->>'full_name'), '') = ''
    or coalesce(trim(payload->>'document_number'), '') = ''
    or coalesce(trim(payload->>'address'), '') = ''
    or coalesce(trim(payload->>'email'), '') = ''
    or coalesce(trim(payload->>'item_description'), '') = ''
    or coalesce(trim(payload->>'detail'), '') = ''
    or coalesce(trim(payload->>'request'), '') = '' then
    raise exception 'Faltan campos obligatorios';
  end if;

  if payload->>'consumer_type' = 'menor' and coalesce(trim(payload->>'guardian_name'), '') = '' then
    raise exception 'Se requiere representante para un consumidor menor de edad';
  end if;

  if nullif(payload->>'amount', '') is not null then
    amount_value := (payload->>'amount')::numeric;
  end if;

  insert into public.complaints_book (
    consumer_type, guardian_name, full_name, document_type, document_number,
    address, phone, email, item_type, item_description, amount, claim_type,
    detail, request, source
  ) values (
    coalesce(payload->>'consumer_type', 'adulto'), nullif(trim(payload->>'guardian_name'), ''),
    trim(payload->>'full_name'), coalesce(payload->>'document_type', 'DNI'),
    trim(payload->>'document_number'), trim(payload->>'address'),
    nullif(trim(payload->>'phone'), ''), lower(trim(payload->>'email')),
    coalesce(payload->>'item_type', 'servicio'), trim(payload->>'item_description'),
    amount_value, coalesce(payload->>'claim_type', 'reclamo'),
    trim(payload->>'detail'), trim(payload->>'request'), coalesce(payload->>'source', 'web')
  )
  returning claim_code into new_code;

  return new_code;
end;
$$;

revoke all on function public.submit_complaint(jsonb) from public;
grant execute on function public.submit_complaint(jsonb) to anon, authenticated;

comment on table public.complaints_book is 'Registros del Libro de Reclamaciones virtual.';
comment on column public.complaints_book.claim_type is 'reclamo: disconformidad con producto/servicio; queja: malestar por atención.';
