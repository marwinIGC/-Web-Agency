import Link from "next/link";

import { CardShell } from "@/components/ui/card-shell";
import type { LeadRecord } from "@/lib/types";

function uniqueValues(values: (string | null)[]) {
  return Array.from(new Set(values.filter(Boolean))) as string[];
}

export function DashboardFilters({
  leads,
  selectedService,
  selectedPackage,
}: {
  leads: LeadRecord[];
  selectedService: string;
  selectedPackage: string;
}) {
  const serviceOptions = uniqueValues(leads.map((lead) => lead.service_type));
  const packageOptions = uniqueValues(leads.map((lead) => lead.package_name));

  return (
    <CardShell className="rounded-[1.8rem] p-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-white/40">Filter by service</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/admin"
              className={`rounded-full px-4 py-2 text-sm ${!selectedService ? "bg-accent/14 text-accent" : "bg-white/5 text-white/70"}`}
            >
              All
            </Link>
            {serviceOptions.map((service) => (
              <Link
                key={service}
                href={`/admin?service=${encodeURIComponent(service)}`}
                className={`rounded-full px-4 py-2 text-sm ${selectedService === service ? "bg-accent/14 text-accent" : "bg-white/5 text-white/70"}`}
              >
                {service}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-white/40">Filter by package</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href={selectedService ? `/admin?service=${encodeURIComponent(selectedService)}` : "/admin"}
              className={`rounded-full px-4 py-2 text-sm ${!selectedPackage ? "bg-accent-warm/14 text-accent-warm" : "bg-white/5 text-white/70"}`}
            >
              All
            </Link>
            {packageOptions.map((pkg) => {
              const params = new URLSearchParams();
              if (selectedService) params.set("service", selectedService);
              params.set("package", pkg);
              return (
                <Link
                  key={pkg}
                  href={`/admin?${params.toString()}`}
                  className={`rounded-full px-4 py-2 text-sm ${selectedPackage === pkg ? "bg-accent-warm/14 text-accent-warm" : "bg-white/5 text-white/70"}`}
                >
                  {pkg}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </CardShell>
  );
}
