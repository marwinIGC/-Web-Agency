"use client";

import { motion } from "framer-motion";
import Link from "next/link";

import { buttonClasses } from "@/components/ui/button";
import { CardShell } from "@/components/ui/card-shell";

const floatingCards = [
  {
    title: "Strategy-led build",
    value: "Premium design, clear structure, serious business positioning",
  },
  {
    title: "Built to scale",
    value: "From simple websites to advanced internal systems",
  },
  {
    title: "Conversion-first",
    value: "Designed to impress visitors and turn them into leads",
  },
];

export function RequestProjectHero() {
  return (
    <section className="container-shell pt-14">
      <CardShell className="section-grid overflow-hidden rounded-[2.5rem] px-6 py-10 md:px-10 md:py-14">
        <div className="grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-sm uppercase tracking-[0.38em] text-accent">
              Request a Project
            </p>
            <h1 className="text-balance mt-6 max-w-4xl text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
              Build exactly what your business needs — from simple websites to advanced custom systems.
            </h1>
            <p className="mt-6 max-w-3xl text-base leading-8 text-fade">
              We design and build professional digital experiences for businesses
              in Kuwait, whether you need a conversion-focused company website,
              booking system, online store, dashboard, or a more advanced custom
              platform tailored to how your business actually works.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="#project-form" className={buttonClasses()}>
                Start Your Request
              </Link>
              <Link href="/portfolio" className={buttonClasses({ variant: "secondary" })}>
                View Our Work
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="absolute inset-0 rounded-[2rem] bg-accent/10 blur-3xl" />
            <div className="relative rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/8 via-white/4 to-transparent p-5">
              <div className="rounded-[1.7rem] border border-white/8 bg-[#081020]/82 p-5">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.28em] text-white/45">
                  <span>Premium request flow</span>
                  <span>Ready to scope</span>
                </div>
                <div className="mt-6 grid gap-4">
                  {floatingCards.map((card, index) => (
                    <motion.div
                      key={card.title}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.55,
                        delay: 0.16 + index * 0.12,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="rounded-[1.3rem] border border-white/8 bg-white/[0.04] px-5 py-5"
                    >
                      <p className="text-xs uppercase tracking-[0.24em] text-accent">
                        {card.title}
                      </p>
                      <p className="mt-3 text-sm leading-7 text-white/80">{card.value}</p>
                    </motion.div>
                  ))}
                </div>
                <div className="mt-5 h-12 rounded-full bg-gradient-to-r from-accent/45 to-accent-warm/35" />
              </div>
            </div>
          </motion.div>
        </div>
      </CardShell>
    </section>
  );
}
