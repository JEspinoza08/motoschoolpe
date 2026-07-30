# Flujo Culqi sin operaciones pendientes

## Nuevo comportamiento

1. El cliente completa y valida sus datos.
2. Se abre Culqi sin crear filas en Supabase.
3. Culqi genera el token y la Edge Function recalcula el precio desde las tablas reales.
4. Si Culqi rechaza el pago, no se inserta nada en `operations` ni `payments`.
5. Si Culqi aprueba, `finalize_paid_checkout` registra en una transacción:
   - operación `confirmed`;
   - pago `paid`;
   - historial de estado;
   - descuento de stock en ventas de motos.

## Instalación

Ejecutar en SQL Editor:

`supabase/migrations/202607290005_paid_only_checkout.sql`

Redesplegar:

```bash
supabase functions deploy create-culqi-payment
supabase functions deploy create-booking
supabase functions deploy create-commerce-operation
```

Las dos últimas funciones quedan deshabilitadas intencionalmente para impedir que código antiguo cree operaciones pendientes.
