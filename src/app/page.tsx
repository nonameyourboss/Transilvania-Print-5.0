import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import ServicesSection from "@/components/ServicesSection";
import ProductsSection from "@/components/ProductsSection";
import AboutSection from "@/components/AboutSection";
import Process from "@/components/Process";
import ContactSection from "@/components/ContactSection";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex flex-col bg-white">
      <Hero />
      <Categories />
      <ServicesSection />
      <ProductsSection />
      <AboutSection />
      <Process />
      <ContactSection />
      <CTA />
      <Footer />
    </main>
  );
}
