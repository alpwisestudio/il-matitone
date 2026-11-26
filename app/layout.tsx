import type { Metadata, Viewport } from "next";
import { Figtree, Fraunces } from "next/font/google";
import Script from "next/script";
import { RevealObserver } from "./reveal";
import "./globals.css";

// Serif morbido e caldo per i titoli, sans leggibile per il resto
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["SOFT", "opsz"],
});

const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Il Matitone · Cartoleria a Gallarate | Scuola, idee regalo e stampe",
  description:
    "Cartoleria in via Postcastello 8 a Gallarate. Prenoti libri e materiale scolastico su WhatsApp, trovi idee regalo e fai stampare inviti e partecipazioni.",
  // Anteprima per il titolare: non deve finire nei motori di ricerca.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#fbf6ee",
  // Serve per leggere env(safe-area-inset-bottom) nella barra in basso su iPhone
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="it" suppressHydrationWarning className={`${fraunces.variable} ${figtree.variable} antialiased`}>
      <body className="font-sans">
        {/* Le animazioni allo scroll partono solo se il JS è attivo */}
        <Script id="js-flag" strategy="beforeInteractive">
          {"document.documentElement.classList.add('js')"}
        </Script>
        {children}
        <RevealObserver />
      </body>
    </html>
  );
}
