import BookingForm from "@/components/forms/BookingForm";
import PageHero from "@/components/shared/PageHero";
import AnimatedSection from "@/components/ui/AnimatedSection";

export const metadata = {
  title: "Booking | Luxe Aura Salon",
  description: "Book your next salon appointment online.",
};

const bookingHighlights = [
  "Same-week appointments available",
  "Expert stylists and skin specialists",
  "Luxury ambience and premium products",
];

export default function BookingPage() {
  return (
    <>
      <PageHero
        eyebrow="Book Appointment"
        title="Your Glow Session Starts Here"
        description="Reserve your preferred treatment, date, and time. Our team will confirm and prepare a personalized experience for your visit."
      />

      <AnimatedSection className="px-6 py-10 sm:px-10 lg:px-14">
        <div className="mx-auto grid w-full max-w-6xl gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="rounded-[1.9rem] bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-700 p-8 text-white shadow-[0_20px_45px_rgba(56,41,58,0.35)] sm:p-10">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-pink-200">
              <i className="fa-solid fa-crown text-xs" aria-hidden="true" />
              Why Book With Us
            </p>
            <h2 className="display-font mt-4 text-4xl leading-tight">
              Personal Care, Premium Results
            </h2>
            <p className="mt-5 text-sm leading-8 text-zinc-300">
              Every appointment includes a short consultation so your treatment is
              matched to your preferences, skin profile, and event needs.
            </p>

            <ul className="mt-8 space-y-3">
              {bookingHighlights.map((item) => (
                <li
                  key={item}
                  className="inline-flex w-full items-center gap-3 rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-zinc-100"
                >
                  <i className="fa-solid fa-circle-check text-pink-200" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <BookingForm />
        </div>
      </AnimatedSection>
    </>
  );
}
