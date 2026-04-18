import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { AdminLoginForm } from "@/components/forms/admin-login-form";
import { AnimatedSection } from "@/components/motion/animated-section";
import { CardShell } from "@/components/ui/card-shell";
import { getAdminSession } from "@/lib/auth";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Admin Login",
  description: "Secure login for the agency admin dashboard.",
  path: "/admin/login",
});

export default async function AdminLoginPage() {
  const session = await getAdminSession();
  if (session) {
    redirect("/admin");
  }

  return (
    <div className="pb-24 pt-18">
      <AnimatedSection className="container-shell">
        <div className="mx-auto max-w-xl">
          <CardShell className="rounded-[2rem] p-8 md:p-10">
            <p className="text-sm uppercase tracking-[0.32em] text-accent">
              Protected Access
            </p>
            <h1 className="mt-5 text-4xl font-semibold text-white">
              Admin login
            </h1>
            <p className="mt-4 text-sm leading-7 text-fade">
              Use your admin credentials to review project requests, update lead
              statuses, and manage the pipeline.
            </p>
            <div className="mt-8">
              <AdminLoginForm />
            </div>
          </CardShell>
        </div>
      </AnimatedSection>
    </div>
  );
}
