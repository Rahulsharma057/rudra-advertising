import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollTop from "@/components/common/ScrollTop";
import WhatsappButton from "@/components/common/WhatsappButton";
import HeroSection from "@/sections/home/HeroSections";
import ServicesSection from "@/sections/home/ServicesSection";
import AboutSection from "@/sections/home/AboutSection";
import StatsSection from "@/sections/home/StatsSection";
import PortfolioSection from "@/sections/home/PortfolioSection";
import TestimonialsSection from "@/sections/home/TestimonialsSection";
import ContactSection from "@/sections/home/ContactSection";
import ReelsSection from "@/sections/home/ReelsSection";
import BrandsSection from "@/sections/home/BrandsSection";
import WhyChooseUs from "@/sections/home/WhyChooseUs";
import CTASection from "@/sections/home/CTASection";
export default function Home() {
  return (
    <>

<HeroSection />

<BrandsSection />

<ServicesSection />

<PortfolioSection />


<WhyChooseUs />
<StatsSection />
<AboutSection />


<TestimonialsSection />

<CTASection />

<ContactSection />


      <WhatsappButton />
<ScrollTop />
    </>
  );
}