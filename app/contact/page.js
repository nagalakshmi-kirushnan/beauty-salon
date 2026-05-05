import ContactCards from "@/components/contact/ContactCards";
import ContactForm from "@/components/forms/ContactForm";
import PageHero from "@/components/shared/PageHero";
import AnimatedSection from "@/components/ui/AnimatedSection";

export const metadata = {
  title: "Contact | Luxe Aura Salon",
  description: "Contact Luxe Aura Salon for appointments and consultations.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's Plan Your Next Beauty Visit"
        description="Reach out for appointment support, package inquiries, or custom bridal consultation requests."
      />

      <AnimatedSection className="px-6 py-10 sm:px-10 lg:px-14">
        <div className="mx-auto grid w-full max-w-6xl gap-8 lg:grid-cols-[1fr_0.95fr]">
          <div className="space-y-6">
            <ContactCards />
            <div className="rounded-3xl bg-gradient-to-r from-zinc-900 to-zinc-700 p-7 text-zinc-100 shadow-[0_18px_40px_rgba(56,41,58,0.35)]">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-pink-200">
                <i className="fa-solid fa-headset text-xs" aria-hidden="true" />
                Premium Assistance
              </p>
              <p className="mt-3 text-sm leading-8">
                Our team typically responds within a few hours during business
                time. For urgent bookings, call us directly.
              </p>
            </div>
          </div>

          <ContactForm />
        </div>
      </AnimatedSection>
    </>
  );
}
