"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { buttonClasses } from "@/components/ui/button";
import { navItems, siteConfig } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-[#060816]/72 backdrop-blur-2xl">
      <div className="container-shell flex h-20 items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-4">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-1 shadow-glow">
            <Image
              src="/logo.png"
              alt={`${siteConfig.name} logo`}
              width={1024}
              height={1024}
              className="h-11 w-11 rounded-[0.9rem] scale-[1.7] object-cover object-[50%_23%]"
              priority
            />
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-accent">
              Kuwait
            </p>
            <p className="mt-1 text-xs text-white/55">Web Agency</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 rounded-full border border-white/8 bg-white/4 px-3 py-2 lg:flex">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-4 py-2 text-sm transition",
                  active ? "bg-white/10 text-white" : "text-white/66 hover:text-white",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/contact" className={buttonClasses({ variant: "secondary" })}>
            Book a Consultation
          </Link>
          <Link href="/request-project" className={buttonClasses()}>
            Request a Website
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/6 text-white lg:hidden"
          onClick={() => setOpen((current) => !current)}
          aria-label="Toggle navigation"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="border-t border-white/8 bg-[#070c17]/92 lg:hidden"
          >
            <div className="container-shell flex flex-col gap-3 py-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-2xl px-4 py-3 text-sm transition",
                    pathname === item.href
                      ? "bg-white/10 text-white"
                      : "bg-white/4 text-white/70",
                  )}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
