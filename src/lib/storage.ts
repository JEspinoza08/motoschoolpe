import { supabase } from "@/lib/supabase";

export async function uploadCatalogImage(file: File, folder: "classes" | "motorcycles" | "experiences") {
  if (!file.type.startsWith("image/")) throw new Error("Selecciona un archivo de imagen válido");
  if (file.size > 6 * 1024 * 1024) throw new Error("La imagen no debe superar los 6 MB");
  const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
  const path = `${folder}/${crypto.randomUUID()}.${ext}`;
  const { error } = await supabase.storage.from("catalog-images").upload(path, file, {
    cacheControl: "3600",
    upsert: false,
    contentType: file.type,
  });
  if (error) throw error;
  return supabase.storage.from("catalog-images").getPublicUrl(path).data.publicUrl;
}
