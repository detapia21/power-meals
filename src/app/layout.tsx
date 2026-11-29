import type { Metadata } from "next";
import "./globals.css";
import  Navigation  from "@/components/Navigation";
import Footer from "@/components/Footer";
import { SITE_URL } from "@/lib/site";

const description = "Meal prep saludable en Tecate, B.C. Comidas balanceadas, listas para comer, con entregas los domingos y miércoles. Come bien, vive mejor.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Power Meals | Meal prep saludable en Tecate",
  description: description,
  // Cómo se ve el enlace al compartirlo en WhatsApp, Facebook, etc.
  // La imagen sale de src/app/opengraph-image.jpg
  openGraph: {
    title: "Power Meals | Meal prep saludable en Tecate",
    description: description,
    url: "/",
    siteName: "Power Meals",
    locale: "es_MX",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="pt-16">
        <Navigation/>
        {children}
        <Footer/>
      </body>
    </html>
  );
}
