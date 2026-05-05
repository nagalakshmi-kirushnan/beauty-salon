import Link from "next/link";
import ServiceCard from "@/components/cards/ServiceCard";
import PageHero from "@/components/shared/PageHero";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import { services } from "@/lib/data";

export const metadata = {
  title: "Services | Luxe Aura Salon",
  description: "Explore our premium beauty treatments and packages.",
};

const processSteps = [
  {
    title: "Consultation",
    description:
      "We understand your goals, skin and hair needs, and personal preferences.",
  },
  {
    title: "Personalized Ritual",
    description:
      "Our specialists perform your treatment with premium products and precision.",
  },
  {
    title: "Aftercare Guidance",
    description:
      "You receive a tailored aftercare plan to maintain your results at home.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Elevated Beauty Treatments For Every Occasion"
        description="Choose from our curated menu of facials, hair rituals, makeup artistry, and wellness experiences tailored for your style and comfort."
      />

      <AnimatedSection className="px-6 py-8 sm:px-10 lg:px-14">
        <div className="mx-auto w-full max-w-6xl">
          <SectionHeading
            eyebrow="Service Menu"
            title="Crafted For Lasting Confidence"
            description="Every service is designed to deliver visible results and a premium self-care experience."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.title} service={service} />
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="px-6 py-12 sm:px-10 lg:px-14">
        <div className="mx-auto w-full max-w-6xl rounded-[1.9rem] bg-white/90 p-8 pink-ring soft-shadow backdrop-blur-sm sm:p-10">
          <SectionHeading
            eyebrow="How It Works"
            align="left"
            title="A Seamless Premium Journey"
            description="From consultation to aftercare, we keep every step effortless and luxurious."
          />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {processSteps.map((step, index) => (
              <article
                key={step.title}
                className="rounded-3xl border border-pink-100 bg-pink-50/60 p-5 shadow-[0_10px_26px_rgba(178,102,146,0.12)]"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-pink-600">
                  Step {index + 1}
                </p>
                <h3 className="display-font mt-3 text-2xl text-zinc-900">{step.title}</h3>
                <p className="mt-2 text-sm leading-7 text-zinc-600">{step.description}</p>
              </article>
            ))}
          </div>
          <div className="mt-8">
            <Link
              href="/booking"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-pink-200/70 transition-all duration-300 hover:-translate-y-0.5 hover:from-pink-600 hover:to-rose-500"
            >
              <i className="fa-solid fa-calendar-check text-xs" aria-hidden="true" />
              Book a Service
            </Link>
          </div>
        </div>
      </AnimatedSection>
    </>
  );
}
