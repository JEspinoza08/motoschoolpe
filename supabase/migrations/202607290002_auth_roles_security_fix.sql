-- Corrección de seguridad y permisos para perfiles admin/cliente.
-- Ejecuta este archivo después de 202607290001_motoschool_full_schema.sql.

-- Permite que un administrador gestione perfiles y que un usuario cree su
-- perfil únicamente para sí mismo si el trigger de Auth todavía no terminó.
drop policy if exists "profile own insert" on public.profiles;
create policy "profile own insert"
on public.profiles for insert
to authenticated
with check (id = auth.uid() and role = 'client');

drop policy if exists "admin profiles update" on public.profiles;
create policy "admin profiles update"
on public.profiles for update
to authenticated
using (public.is_admin())
with check (public.is_admin());

-- Evita que un cliente se cambie a sí mismo el rol desde el navegador.
create or replace function public.protect_profile_role()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.role is distinct from old.role and not public.is_admin() then
    raise exception 'No tienes permiso para modificar el rol';
  end if;
  return new;
end;
$$;

drop trigger if exists protect_profile_role_trigger on public.profiles;
create trigger protect_profile_role_trigger
before update on public.profiles
for each row execute function public.protect_profile_role();

-- Permisos explícitos para las operaciones usadas por el frontend.
grant usage on schema public to anon, authenticated;
grant select on public.classes, public.experiences, public.motorcycles to anon, authenticated;
grant select, insert, update on public.profiles to authenticated;
grant select, insert, update on public.operations to authenticated;
grant select on public.payments, public.operation_status_history to authenticated;
grant insert, update, delete on public.classes, public.experiences, public.motorcycles to authenticated;

-- Asegura que is_admin no dependa de permisos RLS del invocador.
alter function public.is_admin() owner to postgres;
grant execute on function public.is_admin() to authenticated;
