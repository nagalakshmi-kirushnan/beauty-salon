export default function Loading() {
  return (
    <div className="flex min-h-[55vh] items-center justify-center px-6">
      <div className="flex flex-col items-center gap-4">
        <div className="relative h-16 w-16">
          <span className="absolute inset-0 animate-ping rounded-full bg-pink-200/70" />
          <span className="absolute inset-1 animate-spin rounded-full border-4 border-pink-100 border-t-pink-500" />
        </div>
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-pink-600">
          Loading Beauty Experience
        </p>
      </div>
    </div>
  );
}
