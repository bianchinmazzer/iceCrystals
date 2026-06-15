import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ProductForm } from "@/components/admin/ProductForm";
import type { Product } from "@/types";

interface Props {
  params: Promise<{ id: string }>;
}

export const revalidate = 0;

export default async function EditarProductoPage({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: product } = await supabase
    .from("products")
    .select("*")
    .eq("id", id)
    .single();

  if (!product) notFound();

  return (
    <div className="max-w-3xl mx-auto px-6 py-8">
      <div className="mb-8">
        <p className="text-xs tracking-widest uppercase text-white/30 mb-1">Productos</p>
        <h1 className="text-2xl font-light tracking-wide">Editar Producto</h1>
      </div>
      <ProductForm product={product as Product} />
    </div>
  );
}
