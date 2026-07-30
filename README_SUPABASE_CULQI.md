# MotoSchool — Supabase + Culqi

## 1. Crear Supabase
1. Crea un proyecto en Supabase.
2. Abre SQL Editor y ejecuta `supabase/migrations/202607290001_motoschool_full_schema.sql`.
3. En Authentication crea primero el usuario cliente desde la web o Dashboard.
4. Crea el usuario administrador y luego ejecuta:
```sql
update public.profiles set role='admin'
where id=(select id from auth.users where email='TU_CORREO_ADMIN');
```

## 2. Variables frontend
Copia `.env.example` como `.env` y completa:
```env
VITE_SUPABASE_URL=...
VITE_SUPABASE_PUBLISHABLE_KEY=...
VITE_CULQI_PUBLIC_KEY=pk_test_...
```

## 3. Supabase CLI y funciones
```bash
npm install
npx supabase login
npx supabase link --project-ref TU_PROJECT_REF
npx supabase secrets set CULQI_SECRET_KEY=sk_test_xxx
npx supabase functions deploy create-booking
npx supabase functions deploy create-commerce-operation
npx supabase functions deploy create-culqi-payment
```
`SUPABASE_URL`, `SUPABASE_ANON_KEY` y `SUPABASE_SERVICE_ROLE_KEY` están disponibles automáticamente dentro de Edge Functions.

## 4. Flujo
- El frontend genera el token con Culqi Checkout usando únicamente la llave pública.
- `create-culqi-payment` valida usuario, operación y monto contra Supabase.
- La llave secreta Culqi vive solo como secret de Edge Functions.
- Al aprobar el cargo se crea `payments` y se actualiza `operations` a `paid/confirmed`.
- `/admin` exige usuario autenticado con `profiles.role='admin'`.
- RLS vuelve a comprobar permisos en la base de datos.

## 5. Monitoreo
- `operations`: reservas de clases, ventas, rentas y experiencias.
- `payments`: cargos Culqi y respuestas del proveedor.
- `operation_status_history`: historial de estados (tabla preparada).
- Catálogos: `classes`, `motorcycles`, `experiences`.

## Importante
Prueba primero con llaves `pk_test_` y `sk_test_`. No subas `.env` ni la llave secreta a GitHub/Vercel.


## Corrección de perfiles y acceso administrativo

Después de la migración principal ejecuta también:

```text
supabase/migrations/202607290002_auth_roles_security_fix.sql
```

Esta migración permite cargar correctamente el perfil, bloquea la escalación de rol desde el cliente y habilita la gestión administrativa.

El login ahora redirige automáticamente:

- `role = admin` → `/admin`
- `role = client` → `/mi-cuenta`

El navbar muestra la sesión real, el nombre del usuario, el botón de panel administrativo para administradores y la opción de cerrar sesión.
