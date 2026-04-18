import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: Variant;
  size?: Size;
  className?: string;
} = {}) {
  return cn(
    "inline-flex items-center justify-center rounded-full font-medium transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60",
    size === "lg" ? "h-13 px-7 text-sm" : "h-12 px-6 text-sm",
    variant === "primary" &&
      "bg-gradient-to-r from-accent to-accent-strong text-slate-950 shadow-[0_14px_40px_rgba(104,168,255,0.35)] hover:-translate-y-0.5 hover:shadow-[0_18px_46px_rgba(104,168,255,0.42)]",
    variant === "secondary" &&
      "border border-white/12 bg-white/6 text-white hover:border-white/24 hover:bg-white/10",
    variant === "ghost" &&
      "border border-transparent bg-transparent text-white/80 hover:border-white/10 hover:bg-white/4 hover:text-white",
    className,
  );
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  href?: never;
};

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  href: string;
};

export function Button(props: ButtonProps | ButtonLinkProps) {
  const { children, variant, size, className } = props;

  if ("href" in props && props.href) {
    const { href, ...rest } = props;
    return (
      <Link href={href} className={buttonClasses({ variant, size, className })} {...rest}>
        {children}
      </Link>
    );
  }

  const { type = "button", ...rest } = props as ButtonProps;
  return (
    <button type={type} className={buttonClasses({ variant, size, className })} {...rest}>
      {children}
    </button>
  );
}
