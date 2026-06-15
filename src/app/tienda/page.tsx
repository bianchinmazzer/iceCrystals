import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { ProductCard } from "@/components/ProductCard";
import { CategoryCard } from "@/components/CategoryCard";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import type { Product, Category } from "@/types";

export const revalidate = 60;

interface Props {
  searchParams: Promise<{ cat?: string }>;
}

export default async function TiendaPage({ searchParams }: Props) {
  const { cat } = await searchParams;
  const supabase = await createClient();

  const { data: categoriesData } = await supabase
    .from("categories")
    .select("*")
    .order("name");
  const categories = (categoriesData as Category[]) ?? [];

  const activeCategory = cat ? categories.find((c) => c.slug === cat) : undefined;

  let query = supabase
    .from("products")
    .select("*")
    .eq("active", true)
    .order("created_at", { ascending: false });

  if (activeCategory) {
    query = query.eq("category_id", activeCategory.id);
  }

  const { data: products } = await query;

  return (
    <>
      <Header />
      <main style={{ paddingTop: "64px" }}>
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="mb-14">
            <p className="text-[11px] font-medium tracking-[0.35em] uppercase mb-3" style={{ color: "rgba(255,255,255,0.3)" }}>
              {activeCategory ? "Categoría" : "Colección completa"}
            </p>
            <h1 className="text-3xl md:text-4xl font-light tracking-wide text-white">
              {activeCategory ? activeCategory.name : "Tienda"}
            </h1>
          </div>

          {/* Categorías */}
          {categories.length > 0 && (
            <div className="mb-16">
              <div className="flex items-center gap-3 mb-8 flex-wrap">
                <Link
                  href="/tienda"
                  className={`text-[11px] font-medium tracking-[0.2em] uppercase px-4 py-2 transition-colors ${
                    !activeCategory ? "bg-white text-black" : "text-white/50 hover:text-white"
                  }`}
                  style={!activeCategory ? {} : { border: "1px solid rgba(255,255,255,0.15)" }}
                >
                  Ver todos
                </Link>
                {categories.map((c) => (
                  <Link
                    key={c.id}
                    href={`/tienda?cat=${c.slug}`}
                    className={`text-[11px] font-medium tracking-[0.2em] uppercase px-4 py-2 transition-colors ${
                      activeCategory?.id === c.id ? "bg-white text-black" : "text-white/50 hover:text-white"
                    }`}
                    style={activeCategory?.id === c.id ? {} : { border: "1px solid rgba(255,255,255,0.15)" }}
                  >
                    {c.name}
                  </Link>
                ))}
              </div>

              {!activeCategory && (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-10">
                  {categories.map((c) => (
                    <CategoryCard key={c.id} category={c} />
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Productos */}
          {activeCategory && (
            <h2 className="text-xl font-light tracking-wide text-white mb-8">Productos</h2>
          )}

          {!products || products.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-32" style={{ border: "1px solid rgba(255,255,255,0.06)" }}>
              <p className="text-sm font-light tracking-[0.2em] uppercase" style={{ color: "rgba(255,255,255,0.25)" }}>
                {activeCategory ? "No hay productos en esta categoría" : "Próximamente nuevos productos"}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-10">
              {(products as Product[]).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
