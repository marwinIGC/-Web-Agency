import { CardShell } from "@/components/ui/card-shell";
import { SectionIntro } from "@/components/ui/section-intro";

const steps = [
  {
    step: "Step 1",
    title: "We review your request",
    description:
      "We go through your requirements, selected features, budget, and timeline to understand the right scope.",
  },
  {
    step: "Step 2",
    title: "We recommend the best solution",
    description:
      "We suggest the package, structure, and build direction that best fits your business goals.",
  },
  {
    step: "Step 3",
    title: "We start your project",
    description:
      "Once aligned, we move into planning, design, and development with clear communication throughout.",
  },
];

export function RequestNextSteps() {
  return (
    <div>
      <SectionIntro
        eyebrow="What Happens Next"
        title="A clear process that keeps your project moving confidently."
        description="We keep the experience structured and professional so you always know what happens after you submit your request."
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {steps.map((step) => (
          <CardShell key={step.title} className="rounded-[1.8rem] p-7">
            <p className="text-sm uppercase tracking-[0.28em] text-accent">{step.step}</p>
            <h3 className="mt-5 text-2xl font-semibold text-white">{step.title}</h3>
            <p className="mt-4 text-sm leading-7 text-fade">{step.description}</p>
          </CardShell>
        ))}
      </div>
    </div>
  );
}
