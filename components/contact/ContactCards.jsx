import { contactInfo } from "@/lib/data";

const contactIcons = {
  "Visit Us": "fa-location-dot",
  Call: "fa-phone",
  Email: "fa-envelope",
  Hours: "fa-clock",
};

export default function ContactCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {contactInfo.map((item) => (
        <article
          key={item.title}
          className="rounded-3xl border border-pink-100/80 bg-white/90 p-5 shadow-[0_12px_30px_rgba(178,102,146,0.12)] backdrop-blur-sm"
        >
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-pink-600">
            <i className={`fa-solid ${contactIcons[item.title]} text-[0.72rem]`} aria-hidden="true" />
            {item.title}
          </p>
          <p className="mt-3 text-sm leading-7 text-zinc-600">{item.value}</p>
        </article>
      ))}
    </div>
  );
}
