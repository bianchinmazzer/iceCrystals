"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { createClient } from "@/lib/supabase/client";
import { uploadImage } from "@/lib/upload";
import { slugify } from "@/lib/formatters";
import type { Product, Category } from "@/types";

interface Props {
  product?: Product;
  initialCategoryId?: string;
}

export function ProductForm({ product, initialCategoryId }: Props) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const isEditing = !!product;

  const [name, setName] = useState(product?.name ?? "");
  const [description, setDescription] = useState(product?.description ?? "");
  const [price, setPrice] = useState(product?.price?.toString() ?? "");
  const [stock, setStock] = useState(product?.stock?.toString() ?? "0");
  const [categoryId, setCategoryId] = useState(product?.category_id ?? initialCategoryId ?? "");
  const [categories, setCategories] = useState<Category[]>([]);
  const [active, setActive] = useState(product?.active ?? true);
  const [featured, setFeatured] = useState(product?.featured ?? false);
  const [images, setImages] = useState<string[]>(product?.images ?? []);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const supabase = createClient();
    supabase
      .from("categories")
      .select("*")
      .order("name")
      .then(({ data }) => setCategories((data as Category[]) ?? []));
  }, []);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setUploading(true);
    setError(null);
    const newUrls: string[] = [];

    for (const file of Array.from(files)) {
      try {
        const url = await uploadImage(file, "products");
        newUrls.push(url);
      } catch (err) {
        setError(err instanceof Error ? err.message : `Error al subir ${file.name}`);
      }
    }

    setImages((prev) => [...prev, ...newUrls]);
    setUploading(false);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const removeImage = (url: string) => {
    setImages((prev) => prev.filter((u) => u !== url));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const supabase = createClient();
    const slug = slugify(name);
    const selectedCategory = categories.find((c) => c.id === categoryId);

    const payload = {
      name,
      slug,
      description: description || null,
      price: parseFloat(price),
      stock: parseInt(stock),
      category_id: categoryId || null,
      category: selectedCategory?.slug ?? "",
      active,
      featured,
      images,
    };

    if (isEditing) {
      const { error: updateError } = await supabase
        .from("products")
        .update(payload)
        .eq("id", product!.id);
      if (updateError) {
        setError(updateError.message);
        setSaving(false);
        return;
      }
    } else {
      const { error: insertError } = await supabase.from("products").insert(payload);
      if (insertError) {
        setError(insertError.message);
        setSaving(false);
        return;
      }
    }

    router.push("/admin");
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
      {/* Name */}
      <div className="space-y-1.5">
        <label className="text-xs tracking-widest uppercase text-white/40">Nombre *</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full bg-[#0a0a0a] border border-white/10 px-4 py-3 text-sm text-white focus:outline-none focus:border-sky-400/50 transition-colors"
          placeholder="Cadena Cuban Link 60cm"
        />
      </div>

      {/* Description */}
      <div className="space-y-1.5">
        <label className="text-xs tracking-widest uppercase text-white/40">Descripción</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          className="w-full bg-[#0a0a0a] border border-white/10 px-4 py-3 text-sm text-white resize-none focus:outline-none focus:border-sky-400/50 transition-colors"
          placeholder="Descripción del producto..."
        />
      </div>

      {/* Price + Stock */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-xs tracking-widest uppercase text-white/40">Precio (ARS) *</label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
            min="0"
            step="0.01"
            className="w-full bg-[#0a0a0a] border border-white/10 px-4 py-3 text-sm text-white focus:outline-none focus:border-sky-400/50 transition-colors"
            placeholder="15000"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs tracking-widest uppercase text-white/40">Stock</label>
          <input
            type="number"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            min="0"
            className="w-full bg-[#0a0a0a] border border-white/10 px-4 py-3 text-sm text-white focus:outline-none focus:border-sky-400/50 transition-colors"
            placeholder="10"
          />
        </div>
      </div>

      {/* Category */}
      <div className="space-y-1.5">
        <label className="text-xs tracking-widest uppercase text-white/40">Categoría</label>
        {categories.length === 0 ? (
          <p className="text-xs text-white/30">
            No hay categorías.{" "}
            <a href="/admin/categorias" className="text-sky-400 hover:text-sky-300">
              Creá una primero →
            </a>
          </p>
        ) : (
          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="w-full bg-[#0a0a0a] border border-white/10 px-4 py-3 text-sm text-white focus:outline-none focus:border-sky-400/50 transition-colors"
          >
            <option value="">Sin categoría</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        )}
      </div>

      {/* Images */}
      <div className="space-y-3">
        <label className="text-xs tracking-widest uppercase text-white/40">Fotos</label>
        <div
          onClick={() => fileInputRef.current?.click()}
          className="border border-dashed border-white/15 p-6 text-center cursor-pointer hover:border-white/30 transition-colors"
        >
          <p className="text-xs text-white/30 tracking-widest uppercase">
            {uploading ? "Subiendo..." : "Click para subir fotos"}
          </p>
          <p className="text-xs text-white/15 mt-1">JPG, PNG, WEBP</p>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={handleImageUpload}
          disabled={uploading}
        />
        {images.length > 0 && (
          <div className="grid grid-cols-4 gap-2">
            {images.map((url, i) => (
              <div key={i} className="relative aspect-square group">
                <Image src={url} alt={`Imagen ${i + 1}`} fill className="object-cover" />
                <button
                  type="button"
                  onClick={() => removeImage(url)}
                  className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center text-xs text-white transition-opacity"
                >
                  Eliminar
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Toggles */}
      <div className="flex items-center gap-8 pt-2">
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={active}
            onChange={(e) => setActive(e.target.checked)}
            className="w-4 h-4 accent-sky-400"
          />
          <span className="text-xs tracking-widest uppercase text-white/50">Activo</span>
        </label>
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={featured}
            onChange={(e) => setFeatured(e.target.checked)}
            className="w-4 h-4 accent-sky-400"
          />
          <span className="text-xs tracking-widest uppercase text-white/50">Destacado</span>
        </label>
      </div>

      {error && <p className="text-red-400 text-xs">{error}</p>}

      <div className="flex gap-4 pt-2">
        <button
          type="submit"
          disabled={saving || uploading}
          className="px-8 py-3 bg-white text-black text-xs font-medium tracking-widest uppercase hover:bg-sky-100 transition-colors disabled:opacity-50"
        >
          {saving ? "Guardando..." : isEditing ? "Guardar cambios" : "Crear producto"}
        </button>
        <button
          type="button"
          onClick={() => router.back()}
          className="px-8 py-3 border border-white/10 text-white/50 text-xs tracking-widest uppercase hover:border-white/30 transition-colors"
        >
          Cancelar
        </button>
      </div>
    </form>
  );
}
