import type { Metadata } from "next";
import { IBM_Plex_Mono, VT323 } from "next/font/google";
import localFont from "next/font/local";
import { profile } from "@/data/profile";
import "./globals.css";
import "./story.css";
import "./intro.css";

// Títulos: letra de píxeles japonesa, como las computadoras de la época de Lain.
// Va recortada (ver app/fonts/LEEME.txt): la fuente japonesa completa pesa mucho.
const display = localFont({
  variable: "--font-display",
  src: "./fonts/dotgothic16.woff2",
});

// Texto: monoespaciada de terminal, pero cómoda de leer.
const body = IBM_Plex_Mono({
  variable: "--font-body",
  weight: ["400", "500", "700"],
  subsets: ["latin"],
});

const vt323 = VT323({
  variable: "--font-vt323",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${profile.name} — ${profile.role}`,
  description: `${profile.tagline} Proyectos, sobre mí y contacto.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const fonts = [display, body, vt323].map((f) => f.variable).join(" ");
  return (
    // El script de la intro añade data-intro a <html> antes de que arranque React.
    <html
      lang="es"
      data-scroll-behavior="smooth"
      className={`${fonts} antialiased`}
      suppressHydrationWarning
    >
      <body>{children}</body>
    </html>
  );
}
