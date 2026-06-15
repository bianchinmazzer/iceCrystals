import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function PagoFalloPage() {
  return (
    <>
      <Header />
      <main className="pt-16 min-h-screen">
        <div className="max-w-lg mx-auto px-4 py-24 text-center space-y-10">
          <div className="flex items-center justify-center">
            <div className="w-20 h-20 rounded-full border border-red-400/30 flex items-center justify-center">
              <svg className="w-8 h-8 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
          </div>
          <div className="space-y-3">
            <h1 className="text-3xl font-light tracking-wider">Pago fallido</h1>
            <p className="text-sm text-white/50 leading-relaxed max-w-sm mx-auto">
              Hubo un problema con tu pago. Podés intentarlo nuevamente o contactarnos por WhatsApp.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <Link
              href="/checkout"
              className="py-4 bg-white text-black text-sm font-medium tracking-widest uppercase hover:bg-sky-100 transition-colors"
            >
              Intentar nuevamente
            </Link>
            <a
              href="https://wa.me/4917622738005?text=Hola! Tuve un problema con el pago en Ice Crystals, ¿me podés ayudar?"
              target="_blank"
              rel="noopener noreferrer"
              className="py-4 border border-white/15 text-white/60 text-sm font-medium tracking-widest uppercase hover:border-white/40 hover:text-white transition-colors"
            >
              Contactar por WhatsApp
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
