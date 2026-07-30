import { ImagePlus, X } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function ImageUploader({ value, file, onFile, onClear, label = "Fotografía" }: {
  value?: string | null;
  file?: File | null;
  onFile: (file: File | null) => void;
  onClear?: () => void;
  label?: string;
}) {
  const preview = file ? URL.createObjectURL(file) : value || "";
  return <div className="space-y-2 md:col-span-2">
    <Label>{label}</Label>
    <label className="flex min-h-32 cursor-pointer items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-border bg-muted/40 transition hover:border-primary/60">
      {preview ? <img src={preview} alt="Vista previa" className="h-44 w-full object-cover" /> : <div className="flex flex-col items-center gap-2 p-6 text-center text-muted-foreground"><ImagePlus className="h-7 w-7"/><span className="text-sm font-medium">Haz clic para seleccionar una imagen</span><small>JPG, PNG o WEBP · máximo 6 MB</small></div>}
      <input type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={e=>onFile(e.target.files?.[0]||null)} />
    </label>
    {(file || value) && <Button type="button" size="sm" variant="ghost" onClick={()=>{onFile(null);onClear?.()}}><X className="mr-2 h-4 w-4"/>Quitar imagen</Button>}
  </div>;
}
