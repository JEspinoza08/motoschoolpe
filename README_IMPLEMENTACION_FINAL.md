# MotoSchool — implementación funcional

## 1. Base de datos
Ejecuta, en este orden, los archivos de `supabase/migrations` que aún no hayas aplicado. Para esta entrega es obligatorio ejecutar:

```text
202607290003_full_functionality.sql
```

Este archivo agrega correo al perfil, estado logístico de operaciones, pago total en clases e historial automático de estados.

## 2. Edge Functions
Vuelve a desplegar las tres funciones porque fueron actualizadas:

```bash
supabase functions deploy create-booking
supabase functions deploy create-commerce-operation
supabase functions deploy create-culqi-payment
```

Secrets requeridos:

```bash
supabase secrets set CULQI_SECRET_KEY=sk_test_xxx
```

Supabase ya proporciona `SUPABASE_URL`, `SUPABASE_ANON_KEY` y `SUPABASE_SERVICE_ROLE_KEY` a las funciones desplegadas.

## 3. Frontend
Crea `.env` desde `.env.example`:

```env
VITE_SUPABASE_URL=https://TU-PROYECTO.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=TU_LLAVE_PUBLICABLE
VITE_CULQI_PUBLIC_KEY=pk_test_xxx
```

Después:

```bash
npm install
npm run dev
```

## Flujos implementados
- Clases: selección desde catálogo → detalle → reserva → pago completo Culqi → confirmación automática.
- Perfil: progreso calculado solo con clases completadas.
- Motos: página individual, compra o renta según disponibilidad y stock.
- Admin resumen: métricas y gráfico obtenidos de Supabase.
- Reservas: solo se puede completar una reserva pagada; una completada no muestra acciones.
- Operaciones: consolidado de clases, ventas, rentas y experiencias; ventas/rentas tienen flujo logístico.
- CRUD de motos y clases conectado a Supabase.
- Clientes: datos reales, conteo de clases completadas y filtros por nombre/nivel.

## Actualización 004: experiencias, tema claro e imágenes

Ejecuta `supabase/migrations/202607290004_experiences_storage.sql` en el SQL Editor. Esta migración crea el bucket público `catalog-images` y permite que solamente usuarios administradores suban fotografías desde los formularios de Clases, Motos y Experiencias.

La página de Experiencias, su detalle, el home y el nuevo módulo `/admin/experiencias` consumen datos reales de Supabase. El flujo de reserva de experiencias reutiliza `create-commerce-operation` y Culqi.
