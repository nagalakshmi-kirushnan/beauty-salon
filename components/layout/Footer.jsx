import Link from "next/link";

const quickLinks = [
  { label: "Home", href: "/", icon: "fa-house" },
  { label: "Services", href: "/services", icon: "fa-scissors" },
  { label: "Booking", href: "/booking", icon: "fa-calendar-check" },
  { label: "About", href: "/about", icon: "fa-spa" },
  { label: "Contact", href: "/contact", icon: "fa-envelope" },
];

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-pink-100/80 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-14 sm:px-10 lg:grid-cols-3 lg:px-14">
        <div>
          <p className="display-font text-2xl text-[#831843]">Luxe Aura Salon</p>
          <p className="mt-3 max-w-xs text-sm leading-7 text-zinc-600">
            Premium beauty rituals, personalized care, and an elegant experience
            designed to help you glow with confidence.
          </p>
          <div className="mt-6 flex items-center gap-3">
            <a
              href="#"
              aria-label="Instagram"
              className="icon-pill inline-flex h-10 w-10 items-center justify-center rounded-full text-pink-600 hover:-translate-y-0.5 hover:text-pink-700"
            >
              <i className="fa-brands fa-instagram text-base" aria-hidden="true" />
            </a>
            <a
              href="#"
              aria-label="Facebook"
              className="icon-pill inline-flex h-10 w-10 items-center justify-center rounded-full text-pink-600 hover:-translate-y-0.5 hover:text-pink-700"
            >
              <i className="fa-brands fa-facebook-f text-sm" aria-hidden="true" />
            </a>
            <a
              href="#"
              aria-label="YouTube"
              className="icon-pill inline-flex h-10 w-10 items-center justify-center rounded-full text-pink-600 hover:-translate-y-0.5 hover:text-pink-700"
            >
              <i className="fa-brands fa-youtube text-base" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-500">
            Quick Links
          </p>
          <div className="mt-4 flex flex-col gap-3">
            {quickLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="inline-flex items-center gap-2 text-sm text-zinc-600 transition-all duration-300 hover:translate-x-1 hover:text-pink-600"
              >
                <i className={`fa-solid ${item.icon} text-[0.7rem] text-pink-500`} aria-hidden="true" />
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-500">
            Contact
          </p>
          <div className="mt-4 space-y-3 text-sm text-zinc-600">
            <p className="inline-flex items-start gap-2">
              <i className="fa-solid fa-location-dot mt-1 text-pink-500" aria-hidden="true" />
              24 Rose Avenue, Downtown Boulevard
            </p>
            <p className="inline-flex items-center gap-2">
              <i className="fa-solid fa-phone text-pink-500" aria-hidden="true" />
              +1 (555) 410-2030
            </p>
            <p className="inline-flex items-center gap-2">
              <i className="fa-solid fa-envelope text-pink-500" aria-hidden="true" />
              hello@luxeaurasalon.com
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-pink-100/90 py-5 text-center text-xs tracking-[0.16em] text-zinc-500">
        COPYRIGHT 2026 LUXE AURA SALON. ALL RIGHTS RESERVED.
      </div>
    </footer>
  );
}
