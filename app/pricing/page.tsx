import type { Metadata } from "next";
import Link from "next/link";

import { AnimatedSection } from "@/components/motion/animated-section";
import { buttonClasses } from "@/components/ui/button";
import { CardShell } from "@/components/ui/card-shell";
import { PageHero } from "@/components/ui/page-hero";
import { buildMetadata } from "@/lib/metadata";
import { pricingPackages } from "@/lib/site-data";

export const metadata: Metadata = buildMetadata({
  title: "Pricing",
  description:
    "Pricing for premium business websites, custom builds, booking systems, and admin dashboards for businesses in Kuwait.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <div className="pb-24">
      <PageHero
        eyebrow="Pricing"
        title="Premium pricing with room to scale up based on ambition."
        description="Our packages keep the decision simple: start with the right foundation, then add the systems and custom functionality your business needs."
      />

      <AnimatedSection className="container-shell mt-18">
        <div className="grid gap-6 xl:grid-cols-4">
          {pricingPackages.map((pkg) => (
            <CardShell
              key={pkg.name}
              className={`rounded-[1.9rem] p-8 ${pkg.highlight ? "shadow-glow" : ""}`}
            >
              <p className="text-sm uppercase tracking-[0.3em] text-accent-warm">
                {pkg.name}
              </p>
              <h2 className="mt-5 text-4xl font-semibold text-white">
                {pkg.price}
              </h2>
              <p className="mt-4 text-sm leading-7 text-fade">{pkg.description}</p>
              <ul className="mt-7 space-y-3 text-sm text-fade">
                {pkg.features.map((feature) => (
                  <li key={feature}>• {feature}</li>
                ))}
              </ul>
              <div className="mt-8">
                <Link href="/request-project" className={buttonClasses()}>
                  Choose {pkg.name}
                </Link>
              </div>
            </CardShell>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="container-shell mt-18">
        <CardShell className="rounded-[1.9rem] p-8">
          <h2 className="text-3xl font-semibold text-white">
            What&apos;s included in every package
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              "Premium responsive design",
              "Conversion-focused structure",
              "SEO-friendly page setup",
              "Fast, scalable Next.js codebase",
            ].map((item) => (
              <div
                key={item}
                className="rounded-[1.2rem] border border-white/8 bg-white/4 px-4 py-5 text-sm text-fade"
              >
                {item}
              </div>
            ))}
          </div>
        </CardShell>
      </AnimatedSection>
    </div>
  );
}
