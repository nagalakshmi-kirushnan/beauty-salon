"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden px-6 pb-16 pt-14 sm:px-10 lg:px-14">
      <div className="pointer-events-none absolute -left-24 top-6 h-64 w-64 rounded-full bg-pink-300/30 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-0 h-72 w-72 rounded-full bg-sky-200/30 blur-3xl" />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.75 }}
          className="space-y-8"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-pink-600">
            Premium Beauty Experience
          </p>
          <h1 className="display-font text-5xl leading-tight text-zinc-900 sm:text-6xl">
            Glow Like Never Before
            <i
              className="fa-solid fa-wand-magic-sparkles ml-3 text-2xl text-pink-500 sm:text-3xl"
              aria-hidden="true"
            />
          </h1>
          <p className="max-w-xl text-base leading-8 text-zinc-600 sm:text-lg">
            Discover signature beauty treatments crafted by expert artists in a
            calm, luxurious space built for confidence, comfort, and timeless glow.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Link
              href="/booking"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 px-8 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-pink-200/70 transition-all duration-300 hover:-translate-y-0.5 hover:from-pink-600 hover:to-rose-500"
            >
              <i className="fa-solid fa-calendar-check text-xs" aria-hidden="true" />
              Book Appointment
            </Link>
            <Link
              href="/#services"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-pink-200 bg-white/80 px-8 py-3 text-center text-sm font-semibold text-pink-700 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-pink-300 hover:bg-pink-50"
            >
              <i className="fa-solid fa-scissors text-xs" aria-hidden="true" />
              Explore Services
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.12 }}
          className="relative"
        >
          <div className="soft-shadow pink-ring overflow-hidden rounded-[2rem] bg-white/88 p-3 backdrop-blur-sm">
            <div className="relative h-[420px] overflow-hidden rounded-[1.5rem]">
              <Image
                src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80"
                alt="Premium salon hair and makeup styling"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 45vw"
              />
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.45 }}
            className="glass-panel pink-ring absolute -bottom-8 -left-6 rounded-2xl px-5 py-4"
          >
            <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-zinc-500">
              <i className="fa-solid fa-heart text-[0.68rem] text-pink-500" aria-hidden="true" />
              Clients
            </p>
            <p className="display-font text-3xl text-zinc-900">2,500+</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
