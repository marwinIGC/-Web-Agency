import type { Metadata } from "next";
import Link from "next/link";

import { AnimatedSection } from "@/components/motion/animated-section";
import { buttonClasses } from "@/components/ui/button";
import { CardShell } from "@/components/ui/card-shell";
import { PageHero } from "@/components/ui/page-hero";
import { buildMetadata } from "@/lib/metadata";
import { portfolioProjects } from "@/lib/site-data";

export const metadata: Metadata = buildMetadata({
  title: "Portfolio",
  description:
    "View premium portfolio concepts and case-study style project presentations for websites, booking systems, dashboards, and redesigns.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <div className="pb-24">
      <PageHero
        eyebrow="Portfolio"
        title="Work that feels premium before a visitor reads a single sentence."
        description="Our portfolio presentation is built to show strategy, polish, and commercial thinking. Every concept is framed around trust, speed, and measurable outcomes."
      />

      <AnimatedSection className="container-shell mt-18">
        <div className="grid gap-6">
          {portfolioProjects.map((project, index) => (
            <CardShell
              key={project.title}
              className="grid gap-0 overflow-hidden rounded-[2rem] lg:grid-cols-[1.1fr_0.9fr]"
            >
              <div className="p-8 md:p-10">
                <p className="text-sm uppercase tracking-[0.3em] text-accent">
                  {project.category}
                </p>
                <h2 className="mt-5 text-3xl font-semibold text-white">
                  {project.title}
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-8 text-fade">
                  {project.summary}
                </p>
                <div className="mt-8 grid gap-4 sm:grid-cols-3">
                  <div className="rounded-[1.2rem] border border-white/8 bg-white/4 p-4">
                    <p className="text-xs uppercase tracking-[0.22em] text-white/45">
                      Focus
                    </p>
                    <p className="mt-3 text-sm text-white">{project.focus}</p>
                  </div>
                  <div className="rounded-[1.2rem] border border-white/8 bg-white/4 p-4">
                    <p className="text-xs uppercase tracking-[0.22em] text-white/45">
                      Result
                    </p>
                    <p className="mt-3 text-sm text-white">{project.metricValue}</p>
                  </div>
                  <div className="rounded-[1.2rem] border border-white/8 bg-white/4 p-4">
                    <p className="text-xs uppercase tracking-[0.22em] text-white/45">
                      Delivery
                    </p>
                    <p className="mt-3 text-sm text-white">{project.delivery}</p>
                  </div>
                </div>
                <div className="mt-8">
                  <Link href="/request-project" className={buttonClasses()}>
                    Build Something Similar
                  </Link>
                </div>
              </div>
              <div className="border-t border-white/8 bg-gradient-to-br from-[#0d1632] to-[#060917] p-8 lg:border-t-0 lg:border-l">
                <div className="rounded-[1.5rem] border border-white/8 bg-[#071020] p-4">
                  <div className="rounded-[1.4rem] border border-white/8 bg-white/[0.03] p-5">
                    <div className="flex items-center justify-between text-xs uppercase tracking-[0.25em] text-white/50">
                      <span>Featured UI</span>
                      <span>0{index + 1}</span>
                    </div>
                    <div className="mt-6 rounded-[1.2rem] border border-white/8 bg-gradient-to-b from-white/8 to-white/2 p-5">
                      <div className="h-3 w-20 rounded-full bg-accent/70" />
                      <div className="mt-4 grid gap-3">
                        <div className="h-16 rounded-[1rem] bg-white/6" />
                        <div className="grid grid-cols-2 gap-3">
                          <div className="h-28 rounded-[1rem] bg-white/6" />
                          <div className="h-28 rounded-[1rem] bg-white/6" />
                        </div>
                        <div className="h-11 rounded-full bg-accent-strong/40" />
                      </div>
                    </div>
                    <div className="mt-5 flex items-center justify-between text-xs uppercase tracking-[0.22em] text-white/45">
                      <span>{project.metricLabel}</span>
                      <span>{project.metricValue}</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardShell>
          ))}
        </div>
      </AnimatedSection>
    </div>
  );
}
