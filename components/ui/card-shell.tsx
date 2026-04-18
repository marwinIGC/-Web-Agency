import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export function CardShell({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("glass-panel surface-line", className)} {...props} />;
}
