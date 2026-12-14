export default function AdminLoading() {
  return (
    <div className="px-5 py-6 sm:px-8" role="status" aria-live="polite">
      <span className="sr-only">Loading</span>
      <div className="h-8 w-56 animate-pulse rounded bg-slate-200" />
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="h-24 animate-pulse rounded-lg bg-slate-200" />
        ))}
      </div>
      <div className="mt-5 h-64 animate-pulse rounded-lg bg-slate-200" />
    </div>
  );
}
