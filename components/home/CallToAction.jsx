import Link from "next/link";
import AnimatedSection from "@/components/ui/AnimatedSection";

export default function CallToAction() {
  return (
    <AnimatedSection className="px-6 py-16 sm:px-10 lg:px-14">
      <div className="mx-auto w-full max-w-6xl overflow-hidden rounded-[2rem] bg-gradient-to-r from-pink-500 via-rose-500 to-sky-400 px-8 py-12 text-white shadow-[0_24px_55px_rgba(203,92,154,0.32)] sm:px-12">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-pink-100">
          Ready For Your Glow-Up
        </p>
        <h2 className="display-font mt-3 text-4xl leading-tight sm:text-5xl">
          Reserve Your Personalized Beauty Session Today
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-8 text-pink-50 sm:text-base">
          Book a treatment with our specialists and enjoy a luxury beauty
          experience designed exclusively for you.
        </p>
        <div className="mt-8">
          <Link
            href="/booking"
            className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-3 text-sm font-semibold text-pink-700 shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-pink-50"
          >
            <i className="fa-solid fa-calendar-check text-xs" aria-hidden="true" />
            Book Your Appointment
          </Link>
        </div>
      </div>
    </AnimatedSection>
  );
}
