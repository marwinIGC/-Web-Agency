import type { Metadata } from "next";
import Link from "next/link";

import { AnimatedSection } from "@/components/motion/animated-section";
import { buttonClasses } from "@/components/ui/button";
import { CardShell } from "@/components/ui/card-shell";
import { PageHero } from "@/components/ui/page-hero";
import { buildMetadata } from "@/lib/metadata";
import { services } from "@/lib/site-data";

export const metadata: Metadata = buildMetadata({
  title: "Services",
  description:
    "Explore premium web development services for Kuwait businesses including business websites, booking systems, custom websites, dashboards, and redesigns.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <div className="pb-24">
      <PageHero
        eyebrow="Services"
        title="Built around business outcomes, not just pretty screens."
        description="Every service is designed to help businesses in Kuwait look more professional, create better first impressions, and turn visitors into enquiries."
      />

      <AnimatedSection className="container-shell mt-18">
        <div className="grid gap-6 lg:grid-cols-2">
          {services.map((service) => (
            <CardShell key={service.slug} className="rounded-[1.8rem] p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.28em] text-accent">
                    {service.shortLabel}
                  </p>
                  <h2 className="mt-4 text-3xl font-semibold text-white">
                    {service.title}
                  </h2>
                </div>
                <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.24em] text-white/70">
                  Premium Build
                </div>
              </div>
              <p className="mt-5 text-base leading-8 text-fade">
                {service.description}
              </p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {service.benefits.map((benefit) => (
                  <div
                    key={benefit}
                    className="rounded-[1.1rem] border border-white/8 bg-white/4 px-4 py-4 text-sm leading-7 text-fade"
                  >
                    {benefit}
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link href="/request-project" className={buttonClasses()}>
                  {service.cta}
                </Link>
                <Link
                  href="/contact"
                  className={buttonClasses({ variant: "secondary" })}
                >
                  Talk About Your Project
                </Link>
              </div>
            </CardShell>
          ))}
        </div>
      </AnimatedSection>
    </div>
  );
}
