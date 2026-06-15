import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ClearCartAndWhatsApp } from "./ClearCartAndWhatsApp";

interface Props {
  searchParams: Promise<{ order_id?: string; payment_id?: string }>;
}

async function ExitoContent({ searchParams }: Props) {
  const { order_id } = await searchParams;

  let productNames = "";
  if (order_id) {
    const supabase = await createClient();
    const { data: order } = await supabase
      .from("orders")
      .select("product_names, total")
      .eq("id", order_id)
      .single();
    if (order) {
      productNames = order.product_names;
    }
  }

  const waMessage = productNames
    ? `Hola! Te compré: ${productNames}. Tenemos que coordinar el envío o la entrega.`
    : "Hola! Acabo de realizar una compra en Ice Crystals. Tenemos que coordinar el envío o la entrega.";

  const waUrl = `https://wa.me/4917622738005?text=${encodeURIComponent(waMessage)}`;

  return (
    <div className="max-w-lg mx-auto px-4 py-24 text-center space-y-10">
      {/* Icon */}
      <div className="flex items-center justify-center">
        <div className="w-20 h-20 rounded-full border border-sky-400/30 flex items-center justify-center">
          <svg className="w-8 h-8 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
          </svg>
        </div>
      </div>

      <div className="space-y-3">
        <h1 className="text-3xl font-light tracking-wider">¡Pago recibido!</h1>
        <p className="text-sm text-white/50 leading-relaxed max-w-sm mx-auto">
          Tu pago fue procesado exitosamente.
          {productNames && (
            <span className="block mt-1 text-white/70">
              <span className="font-medium text-sky-300">{productNames}</span>
            </span>
          )}
        </p>
      </div>

      <div className="border border-white/8 bg-[#0a0a0a] p-6 space-y-4">
        <p className="text-xs tracking-widest uppercase text-white/40">Siguiente paso</p>
        <p className="text-sm text-white/60 leading-relaxed">
          Para coordinar el <strong className="text-white">envío o entrega</strong>, contactate por
          WhatsApp y te respondemos lo antes posible.
        </p>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-3 w-full py-4 bg-[#25D366] text-black text-sm font-medium tracking-widest uppercase hover:bg-[#20bd5a] transition-colors"
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          Seguir mi compra por WhatsApp
        </a>
      </div>

      <ClearCartAndWhatsApp />
    </div>
  );
}

export default function PagoExitoPage(props: Props) {
  return (
    <>
      <Header />
      <main className="pt-16 min-h-screen">
        <Suspense fallback={<div className="text-center py-24 text-white/30">Cargando...</div>}>
          <ExitoContent {...props} />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
