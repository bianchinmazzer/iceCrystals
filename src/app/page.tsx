import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { ProductCard } from "@/components/ProductCard";
import { CategoryCard } from "@/components/CategoryCard";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import type { Product, Category } from "@/types";

export const revalidate = 60;

export default async function HomePage() {
  const supabase = await createClient();
  const { data: featured } = await supabase
    .from("products")
    .select("*")
    .eq("active", true)
    .eq("featured", true)
    .order("created_at", { ascending: false })
    .limit(4);

  const { data: categoriesData } = await supabase
    .from("categories")
    .select("*")
    .order("name");
  const categories = (categoriesData as Category[]) ?? [];

  return (
    <>
      <Header />
      <main>

        {/* ── HERO ── */}
        <section
          className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center overflow-hidden"
          style={{ paddingTop: "64px" }}
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 80% 50% at 50% 60%, rgba(125,211,252,0.06) 0%, transparent 70%)",
            }}
          />

          <div className="relative max-w-4xl mx-auto space-y-8">
            <div className="flex items-center justify-center gap-4">
              <div className="h-px w-12" style={{ background: "rgba(255,255,255,0.18)" }} />
              <span className="text-[11px] font-medium tracking-[0.35em] uppercase text-white/40">
                Joyería Urbana Premium
              </span>
              <div className="h-px w-12" style={{ background: "rgba(255,255,255,0.18)" }} />
            </div>

            <h1
              className="font-gothic ice-gradient"
              style={{ fontSize: "clamp(60px, 11vw, 130px)", lineHeight: 1.05 }}
            >
              Ice Crystals
            </h1>

            <p className="text-base md:text-lg text-white/50 max-w-xl mx-auto font-light leading-relaxed">
              Cadenas y accesorios que definen tu estilo.
              <br />
              Calidad que se siente, brillo que se nota.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <Link
                href="/tienda"
                className="inline-flex items-center gap-3 bg-white text-black text-[12px] font-semibold tracking-[0.2em] uppercase px-10 py-4 hover:bg-sky-50 transition-colors duration-200"
              >
                Ver Colección <span>→</span>
              </Link>
              <a
                href="https://wa.me/4917622738005"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-[12px] font-medium tracking-[0.2em] uppercase px-10 py-4 transition-colors duration-200 hover:text-white"
                style={{ border: "1px solid rgba(255,255,255,0.18)", color: "rgba(255,255,255,0.55)" }}
              >
                WhatsApp
              </a>
            </div>
          </div>

          <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
            <div className="h-10 w-px" style={{ background: "linear-gradient(to bottom, transparent, rgba(255,255,255,0.18))" }} />
          </div>
        </section>

        {/* ── CATEGORÍAS ── */}
        {categories.length > 0 && (
          <section className="max-w-7xl mx-auto px-6 py-24">
            <div className="flex items-end justify-between mb-12">
              <div>
                <p className="text-[11px] font-medium tracking-[0.3em] uppercase mb-2" style={{ color: "rgba(255,255,255,0.3)" }}>
                  Explorá por estilo
                </p>
                <h2 className="text-2xl md:text-3xl font-light tracking-wide">Categorías</h2>
              </div>
              <Link
                href="/tienda"
                className="text-[11px] font-medium tracking-[0.2em] uppercase hidden sm:flex items-center gap-2 transition-colors hover:text-white"
                style={{ color: "rgba(255,255,255,0.35)" }}
              >
                Ver todo →
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {categories.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>
          </section>
        )}

        {/* ── DESTACADOS ── */}
        {featured && featured.length > 0 && (
          <section className="max-w-7xl mx-auto px-6 py-24">
            <div className="flex items-end justify-between mb-12">
              <div>
                <p className="text-[11px] font-medium tracking-[0.3em] uppercase mb-2" style={{ color: "rgba(255,255,255,0.3)" }}>
                  Selección especial
                </p>
                <h2 className="text-2xl md:text-3xl font-light tracking-wide">Productos destacados</h2>
              </div>
              <Link
                href="/tienda"
                className="text-[11px] font-medium tracking-[0.2em] uppercase hidden sm:flex items-center gap-2 transition-colors hover:text-white"
                style={{ color: "rgba(255,255,255,0.35)" }}
              >
                Ver todo →
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {(featured as Product[]).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        )}

        {/* ── BANNER ── */}
        <section
          className="py-32 text-center"
          style={{
            borderTop: "1px solid rgba(125,211,252,0.1)",
            borderBottom: "1px solid rgba(125,211,252,0.1)",
            background: "radial-gradient(ellipse 70% 80% at 50% 50%, rgba(56,189,248,0.06), transparent 70%)",
          }}
        >
          <div className="max-w-2xl mx-auto px-6 space-y-6">
            <p className="text-[11px] font-medium tracking-[0.35em] uppercase" style={{ color: "rgba(255,255,255,0.25)" }}>
              Ice Crystals
            </p>
            <h2 className="font-gothic ice-gradient" style={{ fontSize: "clamp(44px, 8vw, 88px)", lineHeight: 1.1 }}>
              Stay Iced
            </h2>
            <p className="text-sm font-light tracking-wide" style={{ color: "rgba(255,255,255,0.35)" }}>
              Cada pieza, una declaración
            </p>
            <Link
              href="/tienda"
              className="inline-block text-[11px] font-medium tracking-[0.2em] uppercase transition-colors hover:text-white pb-0.5"
              style={{ color: "rgba(255,255,255,0.45)", borderBottom: "1px solid rgba(255,255,255,0.2)" }}
            >
              Explorar colección →
            </Link>
          </div>
        </section>

        {/* ── FEATURES ── */}
        <section className="max-w-7xl mx-auto px-6 py-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                num: "01",
                title: "Calidad Premium",
                desc: "Materiales de alta calidad seleccionados. Cada pieza está hecha para durar y brillar.",
              },
              {
                num: "02",
                title: "Envío a Todo el País",
                desc: "Coordinamos envío o entrega personal por WhatsApp después de tu compra.",
              },
              {
                num: "03",
                title: "Pago Seguro",
                desc: "Pagá con Mercado Pago, 100% seguro. Todas las tarjetas y medios de pago aceptados.",
              },
            ].map((item) => (
              <div
                key={item.num}
                className="ice-panel ice-hover p-8 space-y-4"
              >
                <p className="text-[11px] font-medium tracking-widest" style={{ color: "rgba(125,211,252,0.6)" }}>
                  {item.num}
                </p>
                <h3 className="text-[15px] font-semibold tracking-wide text-white">{item.title}</h3>
                <p className="text-sm leading-relaxed font-light" style={{ color: "rgba(255,255,255,0.4)" }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
