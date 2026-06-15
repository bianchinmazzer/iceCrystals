import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { CartDrawer } from "@/components/CartDrawer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Ice Crystals — Cadenas & Accesorios",
  description: "Joyería urbana premium. Cadenas, colgantes y accesorios de alta calidad.",
  openGraph: {
    title: "Ice Crystals",
    description: "Joyería urbana premium.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=UnifrakturMaguntia&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={`${inter.className} bg-black text-white antialiased`}>
        {children}
        <CartDrawer />
      </body>
    </html>
  );
}
