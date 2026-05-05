import Link from "next/link";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import ServiceCard from "@/components/cards/ServiceCard";
import { services } from "@/lib/data";

export default function ServicesPreview() {
  const featuredServices = services.slice(0, 3);

  return (
    <AnimatedSection id="services" className="px-6 py-16 sm:px-10 lg:px-14">
      <div className="mx-auto w-full max-w-6xl">
        <SectionHeading
          eyebrow="Our Signature Services"
          title="Luxury Treatments, Thoughtfully Curated"
          description="From glow facials to bridal artistry, every service is designed with premium products and expert care."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {featuredServices.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-white/90 px-7 py-3 text-sm font-semibold text-pink-700 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-pink-300 hover:bg-pink-50"
          >
            <i className="fa-solid fa-scissors text-xs" aria-hidden="true" />
            View All Services
          </Link>
        </div>
      </div>
    </AnimatedSection>
  );
}
