export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}) {
  const alignClass =
    align === "left" ? "items-start text-left" : "items-center text-center";

  return (
    <div className={`flex flex-col gap-3 ${alignClass}`}>
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-pink-600/95">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="display-font text-3xl text-zinc-900 sm:text-4xl">{title}</h2>
      {description ? (
        <p className="max-w-2xl text-sm leading-8 text-zinc-600 sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}
