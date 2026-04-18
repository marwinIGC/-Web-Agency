import { ShieldCheck } from "lucide-react";

import { CardShell } from "@/components/ui/card-shell";
import { SectionIntro } from "@/components/ui/section-intro";
import { requestTrustPoints } from "@/lib/site-data";

export function RequestTrustSection() {
  return (
    <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
      <SectionIntro
        eyebrow="Trust"
        title="A premium build process that helps businesses feel confident from the start."
        description="The project request page should do more than collect form entries. It should reassure serious clients that they are dealing with a team that thinks clearly, builds properly, and communicates well."
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {requestTrustPoints.map((point) => (
          <CardShell key={point} className="rounded-[1.5rem] p-5">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-accent">
              <ShieldCheck size={20} />
            </div>
            <p className="mt-5 text-base font-medium text-white">{point}</p>
          </CardShell>
        ))}
      </div>
    </div>
  );
}
