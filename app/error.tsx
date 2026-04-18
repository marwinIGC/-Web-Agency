"use client";

import { buttonClasses } from "@/components/ui/button";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="container-shell py-24">
      <div className="glass-panel rounded-[2rem] p-8">
        <p className="text-sm uppercase tracking-[0.32em] text-danger">
          Something went wrong
        </p>
        <h1 className="mt-5 text-3xl font-semibold text-white">
          We hit an unexpected issue while loading this page.
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-fade">
          Try refreshing the page or loading the section again. If the issue
          continues, we should inspect the related data or environment setup.
        </p>
        <button
          type="button"
          onClick={() => reset()}
          className={`${buttonClasses()} mt-8`}
        >
          Try Again
        </button>
      </div>
    </div>
  );
}
