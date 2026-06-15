import Link from "next/link";
import Image from "next/image";
import { createClient } from "@/lib/supabase/server";
import { CategoryForm } from "@/components/admin/CategoryForm";
import { DeleteCategoryButton } from "./DeleteCategoryButton";
import type { Category } from "@/types";

export const revalidate = 0;

export default async function AdminCategoriesPage() {
  const supabase = await createClient();

  const { data: categories } = await supabase
    .from("categories")
    .select("*")
    .order("name");

  const { data: products } = await supabase
    .from("products")
    .select("category_id");

  const countByCategory = new Map<string, number>();
  for (const p of products ?? []) {
    if (p.category_id) {
      countByCategory.set(p.category_id, (countByCategory.get(p.category_id) ?? 0) + 1);
    }
  }

  const cats = (categories as Category[]) ?? [];

  return (
    <div className="max-w-6xl mx-auto px-6 py-8 space-y-10">
      <div>
        <p className="text-xs tracking-widest uppercase text-white/30 mb-1">Gestión</p>
        <h1 className="text-2xl font-light tracking-wide">Categorías</h1>
      </div>

      <CategoryForm />

      {cats.length === 0 ? (
        <div className="text-center py-16 border border-white/8">
          <p className="text-white/30 text-sm tracking-widest uppercase">
            No hay categorías aún
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {cats.map((cat) => (
            <div key={cat.id} className="border border-white/8 overflow-hidden">
              <div className="relative aspect-[16/9] bg-[#0d0d0d]">
                {cat.image ? (
                  <Image src={cat.image} alt={cat.name} fill className="object-cover" />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-gothic text-3xl text-white/10">IC</span>
                  </div>
                )}
              </div>
              <div className="p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">{cat.name}</p>
                    <p className="text-xs text-white/30">
                      {countByCategory.get(cat.id) ?? 0} producto(s)
                    </p>
                  </div>
                  <DeleteCategoryButton id={cat.id} name={cat.name} />
                </div>
                <Link
                  href={`/admin/productos/nuevo?categoria=${cat.id}`}
                  className="inline-block text-xs tracking-widest uppercase text-sky-400 hover:text-sky-300 transition-colors"
                >
                  + Agregar producto aquí
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
