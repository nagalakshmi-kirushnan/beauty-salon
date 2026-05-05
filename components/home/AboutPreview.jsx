import Link from "next/link";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";

const highlights = [
  { label: "Years of Excellence", value: "12+" },
  { label: "Certified Experts", value: "20+" },
  { label: "Premium Products", value: "100%" },
];

export default function AboutPreview() {
  return (
    <AnimatedSection id="about" className="px-6 py-16 sm:px-10 lg:px-14">
      <div className="mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[1fr_0.9fr]">
        <div className="space-y-6">
          <SectionHeading
            align="left"
            eyebrow="About Luxe Aura"
            title="Beauty That Feels As Good As It Looks"
            description="We blend advanced beauty techniques with a warm, personalized approach so every visit feels indulgent and deeply restorative."
          />
          <p className="text-sm leading-8 text-zinc-600 sm:text-base">
            Our artists and therapists focus on what suits you best, creating a
            bespoke plan for skin, hair, makeup, and wellness. Every detail, from
            ambience to aftercare, is crafted for a premium client experience.
          </p>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-zinc-900 to-zinc-700 px-7 py-3 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:from-zinc-800 hover:to-zinc-600"
          >
            <i className="fa-solid fa-spa text-xs" aria-hidden="true" />
            Learn More
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
          {highlights.map((item) => (
            <div
              key={item.label}
              className="pink-ring rounded-3xl bg-white/88 p-6 shadow-[0_12px_30px_rgba(178,102,146,0.12)] backdrop-blur-sm"
            >
              <p className="display-font text-3xl text-pink-700">{item.value}</p>
              <p className="mt-2 text-sm text-zinc-600">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
