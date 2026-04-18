import { cn } from "@/lib/utils";

const styles = {
  new: "bg-accent/12 text-accent",
  contacted: "bg-success/12 text-success",
  proposal_sent: "bg-accent-warm/12 text-accent-warm",
  closed: "bg-white/10 text-white/70",
} as const;

export function StatusBadge({ status }: { status: keyof typeof styles | string }) {
  const safeStatus = (status in styles ? status : "new") as keyof typeof styles;
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-3 py-1 text-xs uppercase tracking-[0.18em]",
        styles[safeStatus],
      )}
    >
      {safeStatus.replace("_", " ")}
    </span>
  );
}
