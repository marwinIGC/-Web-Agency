"use client";

import {
  BriefcaseBusiness,
  CalendarDays,
  LayoutDashboard,
  RefreshCw,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { motion } from "framer-motion";

import { CardShell } from "@/components/ui/card-shell";
import { SectionIntro } from "@/components/ui/section-intro";
import { requestBuildOptions } from "@/lib/site-data";

const iconMap = {
  briefcase: BriefcaseBusiness,
  calendar: CalendarDays,
  "shopping-bag": ShoppingBag,
  sparkles: Sparkles,
  "layout-dashboard": LayoutDashboard,
  "refresh-cw": RefreshCw,
};

export function RequestCapabilityGrid() {
  return (
    <div>
      <SectionIntro
        eyebrow="What We Can Build For You"
        title="A premium solution for the exact kind of business growth you want."
        description="We handle everything from elegant brochure websites to more advanced web systems, always with modern design, fast performance, and a professional user experience."
      />
      <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {requestBuildOptions.map((item, index) => {
          const Icon = iconMap[item.icon as keyof typeof iconMap];
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: index * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -8 }}
            >
              <CardShell className="h-full rounded-[1.8rem] p-7 transition duration-300 hover:border-accent/35 hover:shadow-[0_22px_80px_rgba(104,168,255,0.18)]">
                <div className="flex h-13 w-13 items-center justify-center rounded-2xl border border-accent/22 bg-accent/10 text-accent">
                  <Icon size={22} />
                </div>
                <h3 className="mt-6 text-2xl font-semibold text-white">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-fade">{item.description}</p>
              </CardShell>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
