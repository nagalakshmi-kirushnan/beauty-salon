import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/shared/PageHero";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";

export const metadata = {
  title: "About | Luxe Aura Salon",
  description: "Learn about our salon vision, values, and beauty specialists.",
};

const values = [
  {
    title: "Personalized Care",
    description:
      "No one-size-fits-all services. Every treatment is adapted to your style and skin profile.",
  },
  {
    title: "Premium Standards",
    description:
      "We use trusted, high-quality products and proven techniques for safe, lasting results.",
  },
  {
    title: "Calm Luxury",
    description:
      "From ambience to service flow, every detail is designed to make you feel relaxed and seen.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Where Artistry Meets Care"
        description="Luxe Aura Salon was built to offer an elevated beauty space where expert skill, warm hospitality, and intentional design come together."
      />

      <AnimatedSection className="px-6 py-10 sm:px-10 lg:px-14">
        <div className="mx-auto grid w-full max-w-6xl gap-8 lg:grid-cols-[1fr_0.9fr]">
          <div className="rounded-[1.9rem] bg-white/90 p-8 pink-ring soft-shadow backdrop-blur-sm sm:p-10">
            <SectionHeading
              align="left"
              eyebrow="Our Story"
              title="A Modern Salon Built On Trust"
              description="We started with one mission: create a premium beauty destination where women feel confident, celebrated, and beautifully themselves."
            />
            <p className="mt-5 text-sm leading-8 text-zinc-600 sm:text-base">
              Over the years, our team has worked with brides, professionals, and
              beauty enthusiasts looking for both artistry and consistency. We
              blend trend-aware styling with timeless elegance so your look feels
              fresh today and beautiful in every memory tomorrow.
            </p>
            <div className="mt-7">
              <Link
                href="/booking"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-pink-200/70 transition-all duration-300 hover:-translate-y-0.5 hover:from-pink-600 hover:to-rose-500"
              >
                <i className="fa-solid fa-calendar-check text-xs" aria-hidden="true" />
                Start Your Journey
              </Link>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[1.9rem] pink-ring soft-shadow">
            <Image
              src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1000&q=80"
              alt="Salon team preparing client"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 45vw"
            />
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="px-6 py-6 sm:px-10 lg:px-14">
        <div className="mx-auto grid w-full max-w-6xl gap-4 md:grid-cols-3">
          {values.map((value) => (
            <article key={value.title} className="rounded-3xl bg-white/90 p-6 pink-ring shadow-[0_12px_30px_rgba(178,102,146,0.12)] backdrop-blur-sm">
              <h3 className="display-font text-2xl text-zinc-900">{value.title}</h3>
              <p className="mt-3 text-sm leading-7 text-zinc-600">{value.description}</p>
            </article>
          ))}
        </div>
      </AnimatedSection>
    </>
  );
}
