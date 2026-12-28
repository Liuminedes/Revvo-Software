import { Inter, Michroma } from "next/font/google";
import "./globals.css";
import { META } from "./content";
import { SITE_URL } from "./config";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });
const michroma = Michroma({ weight: "400", subsets: ["latin"], display: "swap", variable: "--font-michroma" });

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: META.title,
  description: META.description,
  keywords: ["CRM para concesionarios", "catálogo web de vehículos", "software para compraventas de carros", "inventario de vehículos", "vitrina de carros online", "Revvo"],
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "es_CO", url: "/", siteName: "Revvo by Vyntra Orbit", title: META.title, description: META.description },
  twitter: { card: "summary_large_image", title: META.title, description: META.description },
  robots: { index: true, follow: true },
};

const APP_LD = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Revvo",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  url: SITE_URL,
  description: META.description,
  areaServed: "Latinoamérica",
  publisher: { "@type": "Organization", name: "Vyntra Orbit", url: "https://vyntraorbit.com" },
};

// Aplica el tema guardado antes de pintar, para que no parpadee al recargar en modo oscuro.
const themeScript = `try{if(localStorage.getItem("revvo-theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="es-CO" className={`${inter.variable} ${michroma.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(APP_LD) }} />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}
