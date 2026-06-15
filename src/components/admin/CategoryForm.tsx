"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { createClient } from "@/lib/supabase/client";
import { uploadImage } from "@/lib/upload";
import { slugify } from "@/lib/formatters";

export function CategoryForm() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError(null);
    try {
      const url = await uploadImage(file, "categories");
      setImage(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al subir la imagen");
    }
    setUploading(false);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const supabase = createClient();
    const { error: insertError } = await supabase.from("categories").insert({
      name,
      slug: slugify(name),
      image,
    });

    if (insertError) {
      setError(insertError.message);
      setSaving(false);
      return;
    }

    setName("");
    setImage(null);
    setSaving(false);
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit} className="border border-white/8 p-6 space-y-4">
      <p className="text-xs tracking-widest uppercase text-white/30">Nueva categoría</p>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 space-y-1.5">
          <label className="text-xs tracking-widest uppercase text-white/40">Nombre *</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full bg-[#0a0a0a] border border-white/10 px-4 py-3 text-sm text-white focus:outline-none focus:border-sky-400/50 transition-colors"
            placeholder="Cadenas"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs tracking-widest uppercase text-white/40">Foto</label>
          <div
            onClick={() => fileInputRef.current?.click()}
            className="relative w-24 h-24 border border-dashed border-white/15 flex items-center justify-center cursor-pointer hover:border-white/30 transition-colors overflow-hidden"
          >
            {image ? (
              <Image src={image} alt="Categoría" fill className="object-cover" />
            ) : (
              <span className="text-[10px] text-white/30 text-center px-1">
                {uploading ? "Subiendo..." : "Subir"}
              </span>
            )}
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleImageUpload}
            disabled={uploading}
          />
        </div>
      </div>

      {error && <p className="text-red-400 text-xs">{error}</p>}

      <button
        type="submit"
        disabled={saving || uploading}
        className="px-6 py-2.5 bg-white text-black text-xs font-medium tracking-widest uppercase hover:bg-sky-100 transition-colors disabled:opacity-50"
      >
        {saving ? "Creando..." : "Crear categoría"}
      </button>
    </form>
  );
}
