"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function AdminNav() {
  const router = useRouter();

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-[#080808] border-b border-white/8 h-14 flex items-center px-6 justify-between">
      <div className="flex items-center gap-8">
        <Link href="/admin" className="font-gothic text-lg" style={{
          background: "linear-gradient(135deg, #e0f2fe 0%, #7dd3fc 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}>
          Ice Crystals
        </Link>
        <div className="flex items-center gap-6">
          <Link href="/admin" className="text-xs tracking-widest uppercase text-white/50 hover:text-white transition-colors">
            Productos
          </Link>
          <Link href="/admin/categorias" className="text-xs tracking-widest uppercase text-white/50 hover:text-white transition-colors">
            Categorías
          </Link>
          <Link href="/admin/pedidos" className="text-xs tracking-widest uppercase text-white/50 hover:text-white transition-colors">
            Pedidos
          </Link>
          <Link href="/" target="_blank" className="text-xs tracking-widest uppercase text-white/30 hover:text-white/60 transition-colors">
            Ver tienda ↗
          </Link>
        </div>
      </div>
      <button
        onClick={handleLogout}
        className="text-xs tracking-widest uppercase text-white/30 hover:text-white/60 transition-colors"
      >
        Salir
      </button>
    </nav>
  );
}
