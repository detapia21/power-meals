import Services from "@/components/sections/Services";
import AboutUs from "@/components/sections/AboutUs";
import Contact from "@/components/sections/Contact";
import Hero from "@/components/sections/Hero";
import Benefits from "@/components/sections/Benefits";
import Plans from "@/components/sections/Plans";
import Menu from "@/components/sections/Menu";
import Gallery from "@/components/sections/Gallery";
import Order from "@/components/sections/Order";
import { SITE_URL, WHATSAPP_NUMBER, EMAIL, INSTAGRAM_URL, FACEBOOK_URL } from "@/lib/site";

// Datos del negocio para Google (aparecen en búsquedas locales).
// No se ven en la página.
const businessData = {
  "@context": "https://schema.org",
  "@type": "FoodEstablishment",
  name: "Power Meals",
  description: "Meal prep saludable en Tecate, B.C. Comidas balanceadas y listas para comer.",
  url: SITE_URL,
  image: `${SITE_URL}/opengraph-image.jpg`,
  logo: `${SITE_URL}/logo.jpg`,
  telephone: `+${WHATSAPP_NUMBER}`,
  email: EMAIL,
  servesCuisine: "Comida saludable",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Calle Culiacán 161, Col. Morelos",
    addressLocality: "Tecate",
    addressRegion: "B.C.",
    addressCountry: "MX",
  },
  areaServed: "Tecate, Baja California",
  sameAs: [INSTAGRAM_URL, FACEBOOK_URL],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessData) }}
      />
      <Hero/>
      <AboutUs/>
      <Benefits/>
      <Plans/>
      <Gallery/>
      <Menu/>
      <Services/>
      <Order/>
      <Contact/>
    </>
  );
}
