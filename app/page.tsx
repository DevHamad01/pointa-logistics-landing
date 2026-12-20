import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import CoreFeatures from "@/components/sections/CoreFeatures";
import LoadPlanning from "@/components/sections/LoadPlanning";
import Platform from "@/components/sections/Platform";
import UseCases from "@/components/sections/UseCases";
import Faq from "@/components/sections/Faq";
import Testimonials from "@/components/sections/Testimonials";
import Cta from "@/components/sections/Cta";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <CoreFeatures />
        <LoadPlanning />
        <Platform />
        <UseCases />
        <Faq />
        <Testimonials />
        <Cta />
      </main>
      <Footer />
    </>
  );
}
