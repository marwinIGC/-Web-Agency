import Link from "next/link";

import { AnimatedSection } from "@/components/motion/animated-section";
import { Button, buttonClasses } from "@/components/ui/button";
import { CardShell } from "@/components/ui/card-shell";
import { PageHero } from "@/components/ui/page-hero";
import { SectionIntro } from "@/components/ui/section-intro";
import {
  homeReasons,
  portfolioProjects,
  pricingPackages,
  services,
  testimonials,
  trustItems,
} from "@/lib/site-data";

export default function HomePage() {
  return (
    <div className="pb-24">
      <PageHero
        eyebrow="Premium Web Development in Kuwait"
        title="Websites and systems that make your business look sharper and win more clients."
        description="We design and build premium business websites, booking systems, dashboards, and redesigns for ambitious Kuwait businesses that want to feel modern, credible, and conversion-ready."
        actions={
          <>
            <Button href="/request-project" size="lg">
              Request a Website
            </Button>
            <Link
              href="/contact"
              className={buttonClasses({ variant: "secondary", size: "lg" })}
            >
              Book a Consultation
            </Link>
          </>
        }
        stats={[
          { label: "Built for conversion", value: "Strategy-first UX" },
          { label: "Response speed", value: "Fast project turnaround" },
          { label: "Ideal clients", value: "Kuwait businesses" },
        ]}
      />

      <section className="container-shell mt-8">
        <CardShell className="grid gap-5 rounded-[2rem] p-6 md:grid-cols-4 md:p-8">
          {trustItems.map((item) => (
            <div key={item.title} className="space-y-2">
              <p className="text-sm uppercase tracking-[0.32em] text-accent">
                {item.title}
              </p>
              <p className="text-sm leading-7 text-fade">{item.description}</p>
            </div>
          ))}
        </CardShell>
      </section>

      <AnimatedSection className="container-shell mt-24">
        <SectionIntro
          eyebrow="Services"
          title="Everything needed to modernize how your business looks and operates online."
          description="Every service is built to help businesses in Kuwait attract better leads, reduce manual work, and present a more premium brand."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {services.slice(0, 3).map((service) => (
            <CardShell
              key={service.slug}
              className="surface-line rounded-[1.75rem] p-7 transition duration-300 hover:-translate-y-1"
            >
              <p className="text-sm uppercase tracking-[0.3em] text-accent-warm">
                {service.shortLabel}
              </p>
              <h3 className="mt-5 text-2xl font-semibold text-white">
                {service.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-fade">
                {service.description}
              </p>
              <ul className="mt-6 space-y-3 text-sm text-fade">
                {service.benefits.slice(0, 3).map((benefit) => (
                  <li key={benefit}>• {benefit}</li>
                ))}
              </ul>
            </CardShell>
          ))}
        </div>
        <div className="mt-8">
          <Link href="/services" className={buttonClasses({ variant: "ghost" })}>
            Explore All Services
          </Link>
        </div>
      </AnimatedSection>

      <AnimatedSection className="container-shell mt-24">
        <SectionIntro
          eyebrow="Featured Work"
          title="Case-study style presentation that feels credible before the first call."
          description="These featured concepts show how we position each project around trust, speed, and a premium customer experience."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {portfolioProjects.slice(0, 3).map((project) => (
            <CardShell
              key={project.title}
              className="overflow-hidden rounded-[1.8rem] p-0"
            >
              <div className="border-b border-white/8 bg-gradient-to-br from-white/8 to-white/0 p-6">
                <p className="text-xs uppercase tracking-[0.3em] text-accent">
                  {project.category}
                </p>
                <h3 className="mt-4 text-2xl font-semibold text-white">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-fade">
                  {project.summary}
                </p>
              </div>
              <div className="p-6">
                <div className="rounded-[1.4rem] border border-white/10 bg-[#080d1b] p-4">
                  <div className="rounded-[1.2rem] border border-white/8 bg-gradient-to-br from-[#102149] via-[#0b1533] to-[#060916] px-5 py-8">
                    <div className="flex items-center justify-between text-xs uppercase tracking-[0.24em] text-white/45">
                      <span>{project.metricLabel}</span>
                      <span>{project.metricValue}</span>
                    </div>
                    <div className="mt-8 grid gap-3">
                      <div className="h-3 rounded-full bg-white/12" />
                      <div className="h-3 w-4/5 rounded-full bg-accent/60" />
                      <div className="h-24 rounded-[1rem] bg-white/6" />
                    </div>
                  </div>
                </div>
              </div>
            </CardShell>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="container-shell mt-24">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionIntro
            eyebrow="Why Choose Us"
            title="Premium design is only useful when it helps your business grow."
            description="We combine clear strategy, polished visuals, and serious attention to detail so your business can look established, trustworthy, and easy to contact."
          />
          <div className="grid gap-5 sm:grid-cols-2">
            {homeReasons.map((reason) => (
              <CardShell key={reason.title} className="rounded-[1.5rem] p-6">
                <h3 className="text-lg font-semibold text-white">{reason.title}</h3>
                <p className="mt-3 text-sm leading-7 text-fade">
                  {reason.description}
                </p>
              </CardShell>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection className="container-shell mt-24">
        <SectionIntro
          eyebrow="Pricing"
          title="Clear packages for businesses that want confidence before they commit."
          description="Our pricing is built to make professional websites accessible while leaving room for premium execution, custom functionality, and growth."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-4">
          {pricingPackages.map((pkg) => (
            <CardShell
              key={pkg.name}
              className={`rounded-[1.7rem] p-7 ${pkg.highlight ? "shadow-glow" : ""}`}
            >
              <p className="text-sm uppercase tracking-[0.3em] text-accent">
                {pkg.name}
              </p>
              <div className="mt-6 text-4xl font-semibold text-white">
                {pkg.price}
              </div>
              <p className="mt-2 text-sm leading-7 text-fade">{pkg.description}</p>
              <ul className="mt-6 space-y-3 text-sm text-fade">
                {pkg.features.map((feature) => (
                  <li key={feature}>• {feature}</li>
                ))}
              </ul>
            </CardShell>
          ))}
        </div>
        <div className="mt-8">
          <Link href="/pricing" className={buttonClasses({ variant: "ghost" })}>
            View Full Pricing
          </Link>
        </div>
      </AnimatedSection>

      <AnimatedSection className="container-shell mt-24">
        <SectionIntro
          eyebrow="Testimonials"
          title="Designed to sound expensive, operate smoothly, and feel easy to trust."
          description="The right site changes how prospects perceive your business before a conversation even starts."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <CardShell key={testimonial.name} className="rounded-[1.7rem] p-7">
              <p className="text-lg leading-8 text-white/90">
                “{testimonial.quote}”
              </p>
              <div className="mt-8">
                <p className="font-semibold text-white">{testimonial.name}</p>
                <p className="mt-1 text-sm text-fade">{testimonial.role}</p>
              </div>
            </CardShell>
          ))}
        </div>
      </AnimatedSection>

      <AnimatedSection className="container-shell mt-24">
        <CardShell className="rounded-[2rem] px-6 py-10 md:px-10 md:py-12">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.34em] text-accent">
                Final CTA
              </p>
              <h2 className="mt-5 max-w-3xl text-3xl font-semibold text-white sm:text-4xl">
                Ready for a website that makes your business feel more premium and more trustworthy?
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-8 text-fade">
                Let&apos;s build something that helps you look more established,
                attract better leads, and move faster than your competition.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row lg:flex-col">
              <Button href="/request-project">Request a Website</Button>
              <Link
                href="/contact"
                className={buttonClasses({ variant: "secondary" })}
              >
                Book a Consultation
              </Link>
            </div>
          </div>
        </CardShell>
      </AnimatedSection>
    </div>
  );
}
