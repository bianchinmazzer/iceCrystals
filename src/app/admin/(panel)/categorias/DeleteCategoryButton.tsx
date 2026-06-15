"use client";

import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function DeleteCategoryButton({ id, name }: { id: string; name: string }) {
  const router = useRouter();

  const handleDelete = async () => {
    if (!confirm(`¿Eliminar la categoría "${name}"? Los productos quedarán sin categoría.`)) return;

    const supabase = createClient();
    await supabase.from("categories").delete().eq("id", id);
    router.refresh();
  };

  return (
    <button
      onClick={handleDelete}
      className="text-xs tracking-widest uppercase text-red-400/50 hover:text-red-400 transition-colors"
    >
      Eliminar
    </button>
  );
}
