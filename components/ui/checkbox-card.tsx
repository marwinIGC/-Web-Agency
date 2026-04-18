import type { InputHTMLAttributes } from "react";

import { cn } from "@/lib/utils";

type CheckboxCardProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
};

export function CheckboxCard({
  label,
  className,
  ...props
}: CheckboxCardProps) {
  return (
    <label className="block cursor-pointer">
      <input {...props} type="checkbox" className="peer sr-only" />
      <span
        className={cn(
          "flex min-h-14 items-center rounded-[1.2rem] border border-white/10 bg-white/[0.04] px-4 py-4 text-sm text-white/80 transition",
          "peer-checked:border-accent/45 peer-checked:bg-accent/12 peer-checked:text-white",
          "peer-focus-visible:border-accent/55 peer-hover:border-white/18",
          className,
        )}
      >
        {label}
      </span>
    </label>
  );
}
