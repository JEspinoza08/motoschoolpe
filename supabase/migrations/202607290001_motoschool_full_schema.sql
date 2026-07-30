create extension if not exists pgcrypto;

create type public.app_role as enum ('admin','client');
create type public.operation_status as enum ('pending','confirmed','in_progress','completed','cancelled');
create type public.payment_status as enum ('pending','paid','failed','refunded');
create type public.operation_type as enum ('class_booking','motorcycle_sale','motorcycle_rental','experience_booking');

create table public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 role public.app_role not null default 'client',
 first_name text, last_name text, phone text, document text,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.classes (
 id uuid primary key default gen_random_uuid(), slug text unique not null, name text not null,
 description text, level text, duration_minutes int not null default 60, modality text,
 price numeric(10,2) not null check(price>=0), deposit_percent int not null default 30 check(deposit_percent between 0 and 100),
 capacity int not null default 8, image_url text, active boolean not null default true,
 created_at timestamptz default now(), updated_at timestamptz default now()
);
create table public.experiences (
 id uuid primary key default gen_random_uuid(), slug text unique not null, name text not null, description text,
 location text, starts_at timestamptz, ends_at timestamptz, price numeric(10,2) not null default 0,
 capacity int not null default 20, image_url text, active boolean not null default true,
 created_at timestamptz default now(), updated_at timestamptz default now()
);
create table public.motorcycles (
 id uuid primary key default gen_random_uuid(), slug text unique not null, brand text not null, model text not null,
 year int, displacement_cc int, description text, image_url text,
 sale_price numeric(12,2), rental_daily_price numeric(10,2), security_deposit numeric(10,2) default 0,
 available_for_sale boolean default false, available_for_rent boolean default false,
 stock int not null default 1 check(stock>=0), status text not null default 'available',
 created_at timestamptz default now(), updated_at timestamptz default now()
);
create table public.operations (
 id uuid primary key default gen_random_uuid(), code text unique not null default ('MS-'||upper(substr(replace(gen_random_uuid()::text,'-',''),1,8))),
 type public.operation_type not null, user_id uuid references auth.users(id) on delete set null,
 class_id uuid references public.classes(id) on delete restrict,
 motorcycle_id uuid references public.motorcycles(id) on delete restrict,
 experience_id uuid references public.experiences(id) on delete restrict,
 scheduled_at timestamptz, starts_at timestamptz, ends_at timestamptz,
 participants int not null default 1 check(participants>0), quantity int not null default 1 check(quantity>0),
 customer_name text not null, customer_email text not null, customer_phone text, customer_document text,
 emergency_contact text, experience_level text, notes text,
 subtotal numeric(12,2) not null default 0, total numeric(12,2) not null default 0,
 amount_due numeric(12,2) not null default 0, status public.operation_status not null default 'pending',
 payment_status public.payment_status not null default 'pending', metadata jsonb not null default '{}'::jsonb,
 created_at timestamptz default now(), updated_at timestamptz default now()
);
create table public.payments (
 id uuid primary key default gen_random_uuid(), operation_id uuid not null references public.operations(id) on delete cascade,
 provider text not null default 'culqi', provider_charge_id text unique, amount_cents int not null check(amount_cents>0),
 currency text not null default 'PEN', status public.payment_status not null default 'pending',
 card_brand text, installments int, decline_code text, provider_response jsonb not null default '{}'::jsonb,
 paid_at timestamptz, created_at timestamptz default now()
);
create table public.operation_status_history (
 id bigint generated always as identity primary key, operation_id uuid not null references public.operations(id) on delete cascade,
 previous_status public.operation_status, new_status public.operation_status not null, changed_by uuid references auth.users(id),
 note text, created_at timestamptz default now()
);

create or replace function public.is_admin() returns boolean language sql stable security definer set search_path=public as $$
 select exists(select 1 from public.profiles where id=auth.uid() and role='admin');
$$;
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path=public as $$
begin insert into public.profiles(id,role,first_name,last_name,phone)
 values(new.id,'client',new.raw_user_meta_data->>'first_name',new.raw_user_meta_data->>'last_name',new.raw_user_meta_data->>'phone')
 on conflict(id) do nothing; return new; end; $$;
create trigger on_auth_user_created after insert on auth.users for each row execute procedure public.handle_new_user();

create or replace function public.touch_updated_at() returns trigger language plpgsql as $$begin new.updated_at=now();return new;end$$;
create trigger profiles_touch before update on public.profiles for each row execute function public.touch_updated_at();
create trigger classes_touch before update on public.classes for each row execute function public.touch_updated_at();
create trigger experiences_touch before update on public.experiences for each row execute function public.touch_updated_at();
create trigger motorcycles_touch before update on public.motorcycles for each row execute function public.touch_updated_at();
create trigger operations_touch before update on public.operations for each row execute function public.touch_updated_at();

alter table public.profiles enable row level security;
alter table public.classes enable row level security;
alter table public.experiences enable row level security;
alter table public.motorcycles enable row level security;
alter table public.operations enable row level security;
alter table public.payments enable row level security;
alter table public.operation_status_history enable row level security;

create policy "profile own read" on public.profiles for select to authenticated using(id=auth.uid() or public.is_admin());
create policy "profile own update" on public.profiles for update to authenticated using(id=auth.uid()) with check(id=auth.uid());
create policy "catalog classes public" on public.classes for select using(active or public.is_admin());
create policy "catalog experiences public" on public.experiences for select using(active or public.is_admin());
create policy "catalog motorcycles public" on public.motorcycles for select using(status='available' or public.is_admin());
create policy "admin classes all" on public.classes for all to authenticated using(public.is_admin()) with check(public.is_admin());
create policy "admin experiences all" on public.experiences for all to authenticated using(public.is_admin()) with check(public.is_admin());
create policy "admin motorcycles all" on public.motorcycles for all to authenticated using(public.is_admin()) with check(public.is_admin());
create policy "operations own read" on public.operations for select to authenticated using(user_id=auth.uid() or public.is_admin());
create policy "operations own insert" on public.operations for insert to authenticated with check(user_id=auth.uid());
create policy "admin operations update" on public.operations for update to authenticated using(public.is_admin()) with check(public.is_admin());
create policy "payments own read" on public.payments for select to authenticated using(public.is_admin() or exists(select 1 from public.operations o where o.id=operation_id and o.user_id=auth.uid()));
create policy "admin history read" on public.operation_status_history for select to authenticated using(public.is_admin() or exists(select 1 from public.operations o where o.id=operation_id and o.user_id=auth.uid()));

create index operations_user_idx on public.operations(user_id);
create index operations_type_status_idx on public.operations(type,status);
create index operations_scheduled_idx on public.operations(scheduled_at);
create index payments_operation_idx on public.payments(operation_id);

insert into public.classes(slug,name,description,level,duration_minutes,modality,price,deposit_percent,capacity) values
('iniciacion-offroad','Iniciación Off-Road','Fundamentos de conducción y seguridad.','Inicial',90,'Presencial',180,30,8),
('control-intermedio','Control Intermedio','Técnica, curvas y control sobre terreno irregular.','Intermedio',120,'Presencial',250,30,6),
('entrenamiento-avanzado','Entrenamiento Avanzado','Sesión intensiva para riders con experiencia.','Avanzado',150,'Presencial',350,30,4)
on conflict(slug) do nothing;
insert into public.experiences(slug,name,description,location,price,capacity) values
('ruta-offroad-grupal','Ruta Off-Road Grupal','Experiencia guiada para la comunidad motera.','Por confirmar',280,16),
('experiencia-privada','Experiencia Privada','Sesión personalizada para grupos.','Por confirmar',650,8)
on conflict(slug) do nothing;
insert into public.motorcycles(slug,brand,model,year,displacement_cc,sale_price,rental_daily_price,available_for_sale,available_for_rent,stock) values
('enduro-250-demo','MotoSchool','Enduro 250 Demo',2026,250,18500,480,true,true,2),
('trail-200-demo','MotoSchool','Trail 200 Demo',2026,200,12900,350,true,true,3)
on conflict(slug) do nothing;

-- Después de crear el usuario admin en Authentication, ejecuta:
-- update public.profiles set role='admin' where id=(select id from auth.users where email='admin@tudominio.com');
