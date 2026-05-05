"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/ui/AnimatedSection";
import SectionHeading from "@/components/ui/SectionHeading";
import { galleryImages } from "@/lib/data";

export default function GallerySection() {
  return (
    <AnimatedSection className="px-6 py-16 sm:px-10 lg:px-14">
      <div className="mx-auto w-full max-w-6xl">
        <SectionHeading
          eyebrow="Our Space"
          title="Inside The Luxe Aura Experience"
          description="A quick look at the premium ambience, artistry, and care that define every visit."
        />

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
          {galleryImages.map((image, index) => (
            <motion.div
              key={image.src}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              whileHover={{ scale: 1.03 }}
              className="relative aspect-square overflow-hidden rounded-3xl shadow-[0_14px_34px_rgba(178,102,146,0.14)]"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition duration-500 hover:scale-110"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
