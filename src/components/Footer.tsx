import Link from "next/link";

export function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid rgba(125,211,252,0.12)",
        marginTop: "80px",
        background: "linear-gradient(180deg, rgba(125,211,252,0.04) 0%, transparent 40%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

          {/* Marca */}
          <div className="space-y-4">
            <span className="font-gothic text-2xl text-white" style={{ letterSpacing: "0.04em" }}>
              Ice Crystals
            </span>
            <p className="text-sm font-light leading-relaxed" style={{ color: "rgba(255,255,255,0.4)" }}>
              Joyería urbana premium. Cadenas y accesorios
              de alta calidad para quienes marcan tendencia.
            </p>
          </div>

          {/* Navegación */}
          <div className="space-y-4">
            <h4 className="text-[11px] font-semibold tracking-[0.25em] uppercase text-white">
              Navegación
            </h4>
            <ul className="space-y-3">
              {[
                { href: "/", label: "Inicio" },
                { href: "/tienda", label: "Tienda" },
                { href: "/carrito", label: "Carrito" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm font-light transition-colors duration-200 hover:text-white"
                    style={{ color: "rgba(255,255,255,0.4)" }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div className="space-y-4">
            <h4 className="text-[11px] font-semibold tracking-[0.25em] uppercase text-white">
              Contacto
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://wa.me/4917622738005"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-light transition-colors duration-200 hover:text-white flex items-center gap-2"
                  style={{ color: "rgba(255,255,255,0.4)" }}
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 flex-shrink-0 fill-current" style={{ color: "#25D366" }}>
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  +49 176 22738005
                </a>
              </li>
              <li>
                <span className="text-sm font-light" style={{ color: "rgba(255,255,255,0.4)" }}>
                  Consultas por Instagram o WhatsApp
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div
          className="mt-14 pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(125,211,252,0.1)" }}
        >
          <p className="text-xs font-light" style={{ color: "rgba(255,255,255,0.2)" }}>
            © {new Date().getFullYear()} Ice Crystals. Todos los derechos reservados.
          </p>
          <p className="text-xs font-light" style={{ color: "rgba(255,255,255,0.15)" }}>
            Pago seguro con Mercado Pago
          </p>
        </div>
      </div>
    </footer>
  );
}
