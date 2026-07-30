alter table public.profiles add column if not exists email text;
alter table public.operations add column if not exists fulfillment_status text not null default 'pending';
alter table public.classes alter column deposit_percent set default 100;
update public.classes set deposit_percent = 100;

create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path=public as $$
begin
  insert into public.profiles(id,role,first_name,last_name,phone,email)
  values(new.id,'client',new.raw_user_meta_data->>'first_name',new.raw_user_meta_data->>'last_name',new.raw_user_meta_data->>'phone',new.email)
  on conflict(id) do update set email=excluded.email;
  return new;
end; $$;

update public.profiles p set email=u.email from auth.users u where u.id=p.id and p.email is null;

create or replace function public.log_operation_status() returns trigger language plpgsql security definer set search_path=public as $$
begin
 if old.status is distinct from new.status then
  insert into public.operation_status_history(operation_id,previous_status,new_status,changed_by)
  values(new.id,old.status,new.status,auth.uid());
 end if;
 return new;
end;$$;
drop trigger if exists operation_status_audit on public.operations;
create trigger operation_status_audit after update of status on public.operations for each row execute function public.log_operation_status();

create index if not exists operations_payment_idx on public.operations(payment_status);
create index if not exists operations_fulfillment_idx on public.operations(fulfillment_status);
