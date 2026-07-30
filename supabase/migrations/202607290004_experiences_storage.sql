-- Catálogo multimedia para clases, motocicletas y experiencias.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('catalog-images', 'catalog-images', true, 6291456, array['image/jpeg','image/png','image/webp'])
on conflict (id) do update set public = true, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

-- Lectura pública para mostrar las imágenes en toda la tienda.
drop policy if exists "catalog images public read" on storage.objects;
create policy "catalog images public read" on storage.objects for select
using (bucket_id = 'catalog-images');

-- Solamente administradores pueden subir, reemplazar o eliminar imágenes.
drop policy if exists "catalog images admin insert" on storage.objects;
create policy "catalog images admin insert" on storage.objects for insert to authenticated
with check (bucket_id = 'catalog-images' and public.is_admin());

drop policy if exists "catalog images admin update" on storage.objects;
create policy "catalog images admin update" on storage.objects for update to authenticated
using (bucket_id = 'catalog-images' and public.is_admin())
with check (bucket_id = 'catalog-images' and public.is_admin());

drop policy if exists "catalog images admin delete" on storage.objects;
create policy "catalog images admin delete" on storage.objects for delete to authenticated
using (bucket_id = 'catalog-images' and public.is_admin());

create index if not exists experiences_active_start_idx on public.experiences(active, starts_at);
