import AboutPreview from "@/components/home/AboutPreview";
import CallToAction from "@/components/home/CallToAction";
import GallerySection from "@/components/home/GallerySection";
import HeroSection from "@/components/home/HeroSection";
import ServicesPreview from "@/components/home/ServicesPreview";
import TestimonialsSection from "@/components/home/TestimonialsSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesPreview />
      <AboutPreview />
      <TestimonialsSection />
      <GallerySection />
      <CallToAction />
    </>
  );
}
