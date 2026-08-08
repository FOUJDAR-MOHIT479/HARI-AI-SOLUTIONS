import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Problems from "@/components/Problems";
import HariFramework from "@/components/HariFramework";
import Solutions from "@/components/Solutions";
import WhyHari from "@/components/WhyHari";
import WhoWeHelp from "@/components/WhoWeHelp";
import Founder from "@/components/Founder";
import BusinessImpact from "@/components/BusinessImpact";
import WhyChoose from "@/components/WhyChoose";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import RevealOnScroll from "@/components/RevealOnScroll";

export default function Home() {
  return (
    <main id="top" className="min-h-screen bg-[#0B0F19] text-white">
      <Navbar />
      <Hero />
      <Problems />
      <HariFramework />
      <Solutions />
      <WhyHari />
      <WhoWeHelp />
      <Founder />
      <BusinessImpact />
      <WhyChoose />
      <CTA />
      <Footer />
      <RevealOnScroll />
    </main>
  );
}
