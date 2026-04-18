import type { Metadata } from "next";

import { ContactForm } from "@/components/forms/contact-form";
import { AnimatedSection } from "@/components/motion/animated-section";
import { CardShell } from "@/components/ui/card-shell";
import { PageHero } from "@/components/ui/page-hero";
import { buildMetadata } from "@/lib/metadata";
import { siteConfig } from "@/lib/site-data";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description:
    "Contact our Kuwait web development business by email, phone, WhatsApp, or premium enquiry form.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="pb-24">
      <PageHero
        eyebrow="Contact"
        title="Start the conversation in the channel that feels easiest."
        description="Whether you need a new website, a redesign, a booking system, or a dashboard, we keep communication clear and professional from the first message."
      />

      <AnimatedSection className="container-shell mt-18">
        <div className="grid gap-6 lg:grid-cols-[0.72fr_1.28fr]">
          <div className="space-y-6">
            <CardShell className="rounded-[1.8rem] p-7">
              <p className="text-sm uppercase tracking-[0.3em] text-accent">
                WhatsApp
              </p>
              <h2 className="mt-4 text-2xl font-semibold text-white">
                Fastest way to discuss your idea
              </h2>
              <a
                href={siteConfig.whatsAppUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex rounded-full border border-accent/40 bg-accent/10 px-5 py-3 text-sm font-medium text-white transition hover:bg-accent/18"
              >
                Message on WhatsApp
              </a>
            </CardShell>

            <CardShell className="rounded-[1.8rem] p-7">
              <p className="text-sm uppercase tracking-[0.3em] text-accent-warm">
                Direct Details
              </p>
              <div className="mt-5 space-y-4 text-sm leading-7 text-fade">
                <p>Email: {siteConfig.email}</p>
                <p>Phone: {siteConfig.phone}</p>
                <p>Location: Kuwait</p>
              </div>
            </CardShell>
          </div>

          <ContactForm />
        </div>
      </AnimatedSection>
    </div>
  );
}
