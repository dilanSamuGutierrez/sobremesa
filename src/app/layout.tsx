import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { marca } from "@/datos/restaurante";
import "./globals.css";

const display = localFont({
  src: "../fuentes/lilita-one.woff2",
  variable: "--fuente-display",
  display: "swap",
});

const sans = localFont({
  src: "../fuentes/onest.woff2",
  variable: "--fuente-sans",
  weight: "100 900",
  display: "swap",
});

const mano = localFont({
  src: [
    { path: "../fuentes/caveat-600.woff2", weight: "600" },
    { path: "../fuentes/caveat-700.woff2", weight: "700" },
  ],
  variable: "--fuente-mano",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${marca.nombre} · ${marca.lema}`,
  description: marca.descripcion,
  openGraph: {
    title: `${marca.nombre} · ${marca.lema}`,
    description: marca.descripcion,
    locale: "es_CO",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f3ecdc",
};

// Marca <html class="js"> antes de pintar para que las entradas animadas no parpadeen.
// Si el usuario pide menos movimiento, no se oculta nada.
const scriptMovimiento = `if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('js')`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-CO" className={`${display.variable} ${sans.variable} ${mano.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: scriptMovimiento }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
