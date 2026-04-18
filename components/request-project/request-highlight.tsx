import { CardShell } from "@/components/ui/card-shell";

export function RequestHighlight() {
  return (
    <CardShell className="rounded-[2.2rem] px-6 py-10 text-center md:px-10 md:py-14">
      <p className="text-sm uppercase tracking-[0.34em] text-accent-warm">
        Built Around Your Vision
      </p>
      <h2 className="text-balance mx-auto mt-5 max-w-4xl text-3xl font-semibold text-white sm:text-4xl">
        If you can imagine it, we can build it — professionally and ready to scale.
      </h2>
      <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-fade">
        Our role is not to force your project into a template. We shape the right
        solution around your goals, your business model, and the way you want
        customers to experience your brand online.
      </p>
    </CardShell>
  );
}
