-- Registra la operación y el pago únicamente después de que Culqi aprueba el cargo.
-- Esta función solo debe ser invocada con service_role desde la Edge Function.

create or replace function public.finalize_paid_checkout(
  p_operation jsonb,
  p_charge jsonb,
  p_amount_cents integer
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_operation public.operations%rowtype;
  v_type public.operation_type;
  v_motorcycle public.motorcycles%rowtype;
  v_quantity integer;
  v_amount numeric(12,2);
begin
  if p_amount_cents is null or p_amount_cents <= 0 then
    raise exception 'Monto inválido';
  end if;

  if coalesce(p_charge->>'id', '') = '' then
    raise exception 'Cargo Culqi inválido';
  end if;

  if exists(select 1 from public.payments where provider_charge_id = p_charge->>'id') then
    select o.* into v_operation
    from public.operations o
    join public.payments p on p.operation_id = o.id
    where p.provider_charge_id = p_charge->>'id'
    limit 1;
    return to_jsonb(v_operation);
  end if;

  v_type := (p_operation->>'type')::public.operation_type;
  v_quantity := greatest(1, coalesce((p_operation->>'quantity')::integer, 1));
  v_amount := p_amount_cents::numeric / 100;

  if v_type in ('motorcycle_sale', 'motorcycle_rental') then
    select * into v_motorcycle
    from public.motorcycles
    where id = (p_operation->>'motorcycle_id')::uuid
    for update;

    if not found or v_motorcycle.status <> 'available' or v_motorcycle.stock < v_quantity then
      raise exception 'La motocicleta ya no tiene stock disponible';
    end if;
  end if;

  insert into public.operations (
    type, user_id, class_id, motorcycle_id, experience_id,
    scheduled_at, starts_at, ends_at, participants, quantity,
    customer_name, customer_email, customer_phone, customer_document,
    emergency_contact, experience_level, notes,
    subtotal, total, amount_due, status, payment_status, metadata
  ) values (
    v_type,
    (p_operation->>'user_id')::uuid,
    nullif(p_operation->>'class_id','')::uuid,
    nullif(p_operation->>'motorcycle_id','')::uuid,
    nullif(p_operation->>'experience_id','')::uuid,
    nullif(p_operation->>'scheduled_at','')::timestamptz,
    nullif(p_operation->>'starts_at','')::timestamptz,
    nullif(p_operation->>'ends_at','')::timestamptz,
    greatest(1, coalesce((p_operation->>'participants')::integer, 1)),
    v_quantity,
    p_operation->>'customer_name',
    p_operation->>'customer_email',
    nullif(p_operation->>'customer_phone',''),
    nullif(p_operation->>'customer_document',''),
    nullif(p_operation->>'emergency_contact',''),
    nullif(p_operation->>'experience_level',''),
    nullif(p_operation->>'notes',''),
    v_amount,
    v_amount,
    v_amount,
    'confirmed',
    'paid',
    coalesce(p_operation->'metadata', '{}'::jsonb)
  ) returning * into v_operation;

  insert into public.payments (
    operation_id, provider_charge_id, amount_cents, currency, status,
    card_brand, installments, provider_response, paid_at
  ) values (
    v_operation.id,
    p_charge->>'id',
    p_amount_cents,
    coalesce(p_charge->>'currency_code', 'PEN'),
    'paid',
    p_charge#>>'{source,iin,card_brand}',
    nullif(p_charge->>'installments','')::integer,
    p_charge,
    now()
  );

  if v_type = 'motorcycle_sale' then
    update public.motorcycles
    set stock = stock - v_quantity,
        status = case when stock - v_quantity <= 0 then 'unavailable' else status end
    where id = v_motorcycle.id;
  end if;

  insert into public.operation_status_history(operation_id, previous_status, new_status, changed_by, note)
  values(v_operation.id, null, 'confirmed', (p_operation->>'user_id')::uuid, 'Pago aprobado por Culqi');

  return to_jsonb(v_operation);
end;
$$;

revoke all on function public.finalize_paid_checkout(jsonb,jsonb,integer) from public, anon, authenticated;
grant execute on function public.finalize_paid_checkout(jsonb,jsonb,integer) to service_role;
