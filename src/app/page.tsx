import Services from "@/components/sections/Services";
import AboutUs from "@/components/sections/AboutUs";
import Contact from "@/components/sections/Contact";
import Hero from "@/components/sections/Hero";
import Benefits from "@/components/sections/Benefits";
import Plans from "@/components/sections/Plans";
import Menu from "@/components/sections/Menu";

export default function Home() {
  return (
    <>
      <Hero/>
      <AboutUs/>
      <Benefits/>
      <Plans/>
      <Menu/>
      <Services/>
      <Contact/>  
    </>
  );
}
