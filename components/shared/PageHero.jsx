import AnimatedSection from "@/components/ui/AnimatedSection";

export default function PageHero({ eyebrow, title, description }) {
  return (
    <section className="relative overflow-hidden px-6 pt-14 pb-10 sm:px-10 lg:px-14">
      <div className="pointer-events-none absolute -left-28 top-6 h-52 w-52 rounded-full bg-pink-200/35 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-16 h-64 w-64 rounded-full bg-sky-200/25 blur-3xl" />

      <AnimatedSection className="mx-auto w-full max-w-6xl rounded-[2rem] bg-white/82 p-10 pink-ring soft-shadow backdrop-blur-sm sm:p-14">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-pink-600/95">
            {eyebrow}
          </p>
          <h1 className="display-font mt-4 text-4xl leading-tight text-zinc-900 sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 text-base leading-8 text-zinc-600">{description}</p>
        </div>
      </AnimatedSection>
    </section>
  );
}
