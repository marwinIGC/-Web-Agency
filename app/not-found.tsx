import Link from "next/link";

import { buttonClasses } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container-shell py-24">
      <div className="glass-panel rounded-[2rem] p-8">
        <p className="text-sm uppercase tracking-[0.32em] text-accent">
          Not Found
        </p>
        <h1 className="mt-5 text-4xl font-semibold text-white">
          This page doesn&apos;t exist.
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-fade">
          The link may be outdated, or the route may have moved. Head back to
          the homepage or start a project request instead.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/" className={buttonClasses()}>
            Back to Home
          </Link>
          <Link href="/request-project" className={buttonClasses({ variant: "secondary" })}>
            Request a Project
          </Link>
        </div>
      </div>
    </div>
  );
}
