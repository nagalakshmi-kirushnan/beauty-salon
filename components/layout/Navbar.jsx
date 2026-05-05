"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { navLinks } from "@/lib/data";

const navIcons = {
  Home: "fa-house",
  Services: "fa-scissors",
  About: "fa-spa",
  Testimonials: "fa-star",
  Contact: "fa-envelope",
  "Full Services": "fa-scissors",
  "About Us": "fa-user-group",
};

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isCurrent = (href) => {
    if (href === "/") {
      return pathname === "/";
    }
    if (href.startsWith("/#")) {
      return false;
    }

    return pathname === href;
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/50 bg-white/72 backdrop-blur-xl">
      <div className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between px-6 sm:px-10 lg:px-14">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-pink-500 to-rose-500 text-sm font-bold text-white shadow-lg shadow-pink-200/80">
            LA
          </span>
          <div>
            <p className="display-font text-xl font-semibold leading-tight text-[#831843]">
              Luxe Aura
            </p>
            <p className="text-xs tracking-[0.24em] text-zinc-500">BEAUTY SALON</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`group inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ${
                isCurrent(link.href)
                  ? "bg-pink-100/90 text-pink-700 shadow-sm"
                  : "text-zinc-600 hover:bg-white hover:text-pink-700 hover:shadow-sm"
              }`}
            >
              <i
                className={`fa-solid ${navIcons[link.label]} text-[0.72rem] text-pink-500/90 transition group-hover:scale-110`}
                aria-hidden="true"
              />
              {link.label}
            </Link>
          ))}
          <Link
            href="/booking"
            className="ml-2 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-pink-200/70 transition-all duration-300 hover:-translate-y-0.5 hover:from-pink-600 hover:to-rose-500"
          >
            <i className="fa-solid fa-calendar-check text-xs" aria-hidden="true" />
            Book Now
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-pink-200/80 bg-white/80 text-pink-600 shadow-sm transition hover:border-pink-300 hover:bg-pink-50 md:hidden"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <i
            className={`fa-solid ${menuOpen ? "fa-xmark" : "fa-bars"} text-lg leading-none`}
            aria-hidden="true"
          />
        </button>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -18 }}
            transition={{ duration: 0.25 }}
            className="glass-panel border-t border-pink-100/80 md:hidden"
          >
            <nav className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-5 sm:px-10">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium text-zinc-700 transition-all duration-300 hover:bg-pink-50 hover:text-pink-700"
                >
                  <i
                    className={`fa-solid ${navIcons[link.label]} text-[0.72rem] text-pink-500/90`}
                    aria-hidden="true"
                  />
                  {link.label}
                </Link>
              ))}
              <Link
                href="/services"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium text-zinc-700 transition-all duration-300 hover:bg-pink-50 hover:text-pink-700"
              >
                <i
                  className={`fa-solid ${navIcons["Full Services"]} text-[0.72rem] text-pink-500/90`}
                  aria-hidden="true"
                />
                Full Services
              </Link>
              <Link
                href="/about"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium text-zinc-700 transition-all duration-300 hover:bg-pink-50 hover:text-pink-700"
              >
                <i
                  className={`fa-solid ${navIcons["About Us"]} text-[0.72rem] text-pink-500/90`}
                  aria-hidden="true"
                />
                About Us
              </Link>
              <Link
                href="/booking"
                onClick={() => setMenuOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 px-4 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-pink-200/70 transition-all duration-300 hover:-translate-y-0.5 hover:from-pink-600 hover:to-rose-500"
              >
                <i className="fa-solid fa-calendar-check text-xs" aria-hidden="true" />
                Book Appointment
              </Link>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
