import { Container } from "@/components/ui/section";

export default function Loading() {
  return (
    <div className="bg-white" role="status" aria-live="polite">
      <span className="sr-only">Loading page</span>
      <div className="h-44 animate-pulse bg-navy md:h-52" aria-hidden="true" />
      <Container className="py-14">
        <div className="grid gap-10 lg:grid-cols-[1fr_20rem]">
          <div className="space-y-4" aria-hidden="true">
            <div className="h-4 w-24 animate-pulse rounded bg-slate-100" />
            <div className="h-7 w-3/4 animate-pulse rounded bg-slate-100" />
            <div className="h-4 w-full animate-pulse rounded bg-slate-100" />
            <div className="h-4 w-5/6 animate-pulse rounded bg-slate-100" />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="h-28 animate-pulse rounded-lg bg-slate-100" />
              ))}
            </div>
          </div>
          <div className="hidden space-y-4 lg:block" aria-hidden="true">
            <div className="h-48 animate-pulse rounded-lg bg-slate-100" />
            <div className="h-32 animate-pulse rounded-lg bg-slate-100" />
          </div>
        </div>
      </Container>
    </div>
  );
}
