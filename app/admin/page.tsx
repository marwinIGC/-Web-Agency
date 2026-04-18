import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";

import { DashboardFilters } from "@/components/dashboard/dashboard-filters";
import { LeadsTable } from "@/components/dashboard/leads-table";
import { AnimatedSection } from "@/components/motion/animated-section";
import { buttonClasses } from "@/components/ui/button";
import { CardShell } from "@/components/ui/card-shell";
import { logoutAdmin } from "@/lib/actions/admin";
import { getAdminSession } from "@/lib/auth";
import { buildMetadata } from "@/lib/metadata";
import { getLeads } from "@/lib/supabase/admin";
import { hasSupabaseConfig } from "@/lib/supabase/shared";

export const metadata: Metadata = buildMetadata({
  title: "Admin Dashboard",
  description: "Protected dashboard for managing project requests and lead statuses.",
  path: "/admin",
});

type SearchParams = Promise<{
  service?: string;
  package?: string;
}>;

export default async function AdminPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const resolvedSearchParams = await searchParams;
  const serviceFilter = resolvedSearchParams.service ?? "";
  const packageFilter = resolvedSearchParams.package ?? "";

  const configReady = hasSupabaseConfig();
  const leads = configReady
    ? await getLeads({ service: serviceFilter, packageName: packageFilter })
    : [];

  return (
    <div className="pb-24 pt-10">
      <AnimatedSection className="container-shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.32em] text-accent">
              Admin Dashboard
            </p>
            <h1 className="mt-4 text-4xl font-semibold text-white">
              Lead pipeline
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-8 text-fade">
              Review project requests, track follow-up progress, and filter by
              service or package so nothing important gets missed.
            </p>
          </div>
          <form action={logoutAdmin}>
            <button type="submit" className={buttonClasses({ variant: "secondary" })}>
              Log Out
            </button>
          </form>
        </div>
      </AnimatedSection>

      <AnimatedSection className="container-shell mt-10">
        {!configReady ? (
          <CardShell className="rounded-[1.8rem] p-7">
            <h2 className="text-2xl font-semibold text-white">
              Supabase is not configured yet
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-fade">
              Add your Supabase environment variables to start storing and viewing
              leads in production. The dashboard UI is ready and will begin
              showing data as soon as the database is connected.
            </p>
            <div className="mt-6">
              <Link href="/request-project" className={buttonClasses()}>
                View Public Lead Form
              </Link>
            </div>
          </CardShell>
        ) : (
          <>
            <DashboardFilters
              leads={leads}
              selectedService={serviceFilter}
              selectedPackage={packageFilter}
            />
            <LeadsTable leads={leads} />
          </>
        )}
      </AnimatedSection>
    </div>
  );
}
