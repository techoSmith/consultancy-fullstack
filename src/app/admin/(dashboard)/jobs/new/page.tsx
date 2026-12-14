import Link from "next/link";
import { AdminCard, AdminPageHeader } from "@/components/admin/ui";
import { JobForm, type JobFormValues } from "@/components/admin/job-form";
import { Icon } from "@/components/ui/icon";

export const metadata = { title: "New job posting" };

const blankValues: JobFormValues = {
  title: "",
  slug: "",
  clientName: "",
  discloseClient: false,
  industry: "",
  location: "",
  workMode: "On-site",
  experienceMin: "",
  experienceMax: "",
  employmentType: "Full-time",
  salaryRange: "",
  summary: "",
  description: "",
  responsibilities: "",
  skills: "",
  status: "DRAFT",
  featured: false,
  closesAt: "",
};

export default function NewJobPage() {
  return (
    <>
      <AdminPageHeader
        eyebrow="Content"
        title="New job posting"
        description="Draft the role first and publish it once the requirement is confirmed. Only published roles appear on the public jobs page."
        actions={
          <Link
            href="/admin/jobs"
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3.5 text-[0.8rem] font-semibold text-navy transition-colors hover:bg-slate-50"
          >
            <Icon name="ArrowLeft" size={14} />
            All postings
          </Link>
        }
      />

      <div className="px-5 py-6 sm:px-8">
        <AdminCard>
          <div className="p-5 sm:p-6">
            <JobForm values={blankValues} />
          </div>
        </AdminCard>
      </div>
    </>
  );
}
