import { AdminCard, AdminEmptyState, AdminNotice, AdminPageHeader } from "@/components/admin/ui";
import { TestimonialForm } from "@/components/admin/testimonial-form";
import { ConfirmSubmit } from "@/components/admin/confirm-submit";
import { deleteTestimonialAction } from "@/app/admin/actions";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Testimonials" };

export default async function TestimonialsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const user = await getSessionUser();

  const testimonials = await prisma.testimonial
    .findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }] })
    .catch(() => []);

  return (
    <>
      <AdminPageHeader
        eyebrow="Content"
        title="Testimonials"
        description="Feedback published on the homepage. Only add quotes that have been given with written permission — nothing here should be invented."
      />

      <AdminNotice
        notice={typeof params.notice === "string" ? params.notice : undefined}
        error={typeof params.error === "string" ? params.error : undefined}
      />

      <div className="grid gap-5 px-5 py-6 sm:px-8 lg:grid-cols-[1fr_22rem]">
        <AdminCard title={`Published and draft quotes (${testimonials.length})`}>
          {testimonials.length === 0 ? (
            <AdminEmptyState
              title="No testimonials yet"
              message="The homepage shows a clear notice until real, permitted feedback is added here. Sample quotes are deliberately not provided."
            />
          ) : (
            <ul className="divide-y divide-slate-100">
              {testimonials.map((testimonial) => (
                <li key={testimonial.id} className="px-5 py-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[0.86rem] font-semibold text-navy">{testimonial.author}</p>
                      <p className="text-[0.74rem] text-ink-muted">
                        {[testimonial.role, testimonial.company].filter(Boolean).join(", ") || "Role not stated"}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className={
                          testimonial.published
                            ? "inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-1 text-[0.66rem] font-semibold uppercase tracking-[0.08em] text-emerald-700 ring-1 ring-emerald-200"
                            : "inline-flex items-center rounded-full bg-slate-100 px-2.5 py-1 text-[0.66rem] font-semibold uppercase tracking-[0.08em] text-slate-600 ring-1 ring-slate-200"
                        }
                      >
                        {testimonial.published ? "Published" : "Hidden"}
                      </span>
                      {user?.role === "ADMIN" && (
                        <form action={deleteTestimonialAction}>
                          <input type="hidden" name="id" value={testimonial.id} />
                          <input type="hidden" name="returnTo" value="/admin/testimonials" />
                          <ConfirmSubmit message="Delete this testimonial?">
                            Delete
                          </ConfirmSubmit>
                        </form>
                      )}
                    </div>
                  </div>
                  <p className="mt-2.5 whitespace-pre-line text-[0.83rem] leading-relaxed text-ink-soft">
                    “{testimonial.quote}”
                  </p>
                  <p className="mt-2 text-[0.7rem] text-ink-muted">
                    Added {formatDate(testimonial.createdAt)} · order {testimonial.sortOrder}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </AdminCard>

        <AdminCard title="Add a testimonial">
          <div className="p-5">
            <TestimonialForm />
          </div>
        </AdminCard>
      </div>
    </>
  );
}
