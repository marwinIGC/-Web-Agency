import type { ReactNode } from "react";

import { CardShell } from "@/components/ui/card-shell";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  actions?: ReactNode;
  stats?: { label: string; value: string }[];
};

export function PageHero({
  eyebrow,
  title,
  description,
  actions,
  stats,
}: PageHeroProps) {
  return (
    <section className="container-shell pt-14">
      <CardShell className="section-grid overflow-hidden rounded-[2.25rem] px-6 py-10 md:px-10 md:py-14">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="text-sm uppercase tracking-[0.38em] text-accent">
              {eyebrow}
            </p>
            <h1 className="text-balance mt-6 max-w-4xl text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
              {title}
            </h1>
            <p className="mt-6 max-w-3xl text-base leading-8 text-fade">
              {description}
            </p>
            {actions ? <div className="mt-9 flex flex-wrap gap-4">{actions}</div> : null}
          </div>

          {stats ? (
            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-[1.4rem] border border-white/8 bg-white/[0.03] px-5 py-5"
                >
                  <p className="text-xs uppercase tracking-[0.24em] text-white/40">
                    {stat.label}
                  </p>
                  <p className="mt-4 text-lg font-medium text-white">{stat.value}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-[1.8rem] border border-white/8 bg-gradient-to-br from-white/7 to-white/3 p-5">
              <div className="rounded-[1.5rem] border border-white/8 bg-[#081020]/80 p-5">
                <div className="h-3 w-20 rounded-full bg-accent/75" />
                <div className="mt-5 h-24 rounded-[1.2rem] bg-white/6" />
                <div className="mt-4 grid grid-cols-2 gap-4">
                  <div className="h-24 rounded-[1.2rem] bg-white/6" />
                  <div className="h-24 rounded-[1.2rem] bg-white/6" />
                </div>
                <div className="mt-4 h-12 rounded-full bg-accent-strong/35" />
              </div>
            </div>
          )}
        </div>
      </CardShell>
    </section>
  );
}
