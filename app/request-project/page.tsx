import type { Metadata } from "next";

import { ProjectRequestForm } from "@/components/forms/project-request-form";
import { AnimatedSection } from "@/components/motion/animated-section";
import { CardShell } from "@/components/ui/card-shell";
import { RequestCapabilityGrid } from "@/components/request-project/request-capability-grid";
import { RequestHighlight } from "@/components/request-project/request-highlight";
import { RequestProjectHero } from "@/components/request-project/request-project-hero";
import { RequestNextSteps } from "@/components/request-project/request-next-steps";
import { RequestTrustSection } from "@/components/request-project/request-trust-section";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Request a Project",
  description:
    "Send your website, booking system, redesign, or dashboard request and store the lead securely in Supabase.",
  path: "/request-project",
});

export default function RequestProjectPage() {
  return (
    <div className="pb-24">
      <RequestProjectHero />

      <AnimatedSection className="container-shell mt-24">
        <RequestCapabilityGrid />
      </AnimatedSection>

      <AnimatedSection className="container-shell mt-24">
        <RequestHighlight />
      </AnimatedSection>

      <AnimatedSection className="container-shell mt-18">
        <div className="grid gap-6 lg:grid-cols-[0.74fr_1.26fr]">
          <CardShell className="rounded-[2rem] p-8">
            <p className="text-sm uppercase tracking-[0.3em] text-accent">
              Why clients choose this route
            </p>
            <h2 className="mt-5 text-3xl font-semibold text-white">
              A stronger brief leads to a better build.
            </h2>
            <p className="mt-4 text-sm leading-7 text-fade">
              This form is structured to help us understand the real scope of
              your project, the features that matter, and the business outcome
              you want, so we can recommend the right solution instead of
              guessing.
            </p>
            <div className="mt-8 grid gap-4">
              {[
                "Business websites that feel premium and trustworthy",
                "Custom systems built around your operational needs",
                "Professional communication from first contact to launch",
              ].map((point) => (
                <div
                  key={point}
                  className="rounded-[1.3rem] border border-white/8 bg-white/[0.03] px-5 py-4 text-sm text-white/78"
                >
                  {point}
                </div>
              ))}
            </div>
          </CardShell>
          <ProjectRequestForm />
        </div>
      </AnimatedSection>

      <AnimatedSection className="container-shell mt-24">
        <RequestNextSteps />
      </AnimatedSection>

      <AnimatedSection className="container-shell mt-24">
        <RequestTrustSection />
      </AnimatedSection>
    </div>
  );
}
