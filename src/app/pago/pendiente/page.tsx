import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function PagoPendientePage() {
  const waUrl = `https://wa.me/4917622738005?text=${encodeURIComponent("Hola! Realicé una compra en Ice Crystals pero el pago quedó pendiente. ¿Me podés ayudar?")}`;

  return (
    <>
      <Header />
      <main className="pt-16 min-h-screen">
        <div className="max-w-lg mx-auto px-4 py-24 text-center space-y-10">
          <div className="flex items-center justify-center">
            <div className="w-20 h-20 rounded-full border border-amber-400/30 flex items-center justify-center">
              <svg className="w-8 h-8 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <div className="space-y-3">
            <h1 className="text-3xl font-light tracking-wider">Pago pendiente</h1>
            <p className="text-sm text-white/50 leading-relaxed max-w-sm mx-auto">
              Tu pago está siendo procesado. Te notificaremos cuando se confirme. También podés
              contactarnos por WhatsApp para más información.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 py-4 bg-[#25D366] text-black text-sm font-medium tracking-widest uppercase hover:bg-[#20bd5a] transition-colors"
            >
              Consultar por WhatsApp
            </a>
            <Link
              href="/"
              className="py-4 border border-white/15 text-white/60 text-sm font-medium tracking-widest uppercase hover:border-white/40 hover:text-white transition-colors"
            >
              Volver al inicio
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
