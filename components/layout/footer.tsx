import Image from "next/image";
import Link from "next/link";

import { navItems, siteConfig } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="border-t border-white/8 py-10">
      <div className="container-shell grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
        <div>
          <div className="flex flex-col gap-5">
            <div className="inline-flex w-fit rounded-[1.6rem] border border-white/10 bg-white/[0.03] p-3">
              <Image
                src="/logo.png"
                alt={`${siteConfig.name} logo`}
                width={1024}
                height={1024}
                className="h-auto w-[148px] object-contain"
              />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.34em] text-accent">
                {siteConfig.name}
              </p>
              <p className="mt-1 text-xs text-white/55">{siteConfig.tagline}</p>
            </div>
          </div>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-fade">
            Premium websites, booking systems, dashboards, and redesigns for
            businesses in Kuwait that want to look more modern and win more trust.
          </p>
        </div>
        <div className="flex flex-wrap gap-4">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm text-white/70 transition hover:text-white">
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
