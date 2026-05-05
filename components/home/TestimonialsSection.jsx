"use client";

import { motion } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import { testimonials } from "@/lib/data";

export default function TestimonialsSection() {
  return (
    <AnimatedSection id="testimonials" className="px-6 py-16 sm:px-10 lg:px-14">
      <div className="mx-auto w-full max-w-6xl">
        <SectionHeading
          eyebrow="Client Love"
          title="Trusted by Women Who Value Elegance"
          description="A few kind words from clients who chose Luxe Aura for their self-care and milestone moments."
        />

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.article
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              whileHover={{ y: -6 }}
              className="pink-ring rounded-3xl bg-white/90 p-7 shadow-[0_14px_34px_rgba(178,102,146,0.14)] backdrop-blur-sm"
            >
              <p className="text-base leading-8 text-zinc-600">
                &ldquo;{testimonial.quote}&rdquo;
              </p>
              <div className="mt-5 border-t border-pink-100 pt-5">
                <p className="display-font text-xl text-zinc-900">{testimonial.name}</p>
                <p className="mt-1 text-sm text-pink-700">{testimonial.service}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
