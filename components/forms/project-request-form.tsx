"use client";

import { useActionState } from "react";
import { Sparkles } from "lucide-react";

import { SubmitButton } from "@/components/forms/submit-button";
import { CheckboxCard } from "@/components/ui/checkbox-card";
import { CardShell } from "@/components/ui/card-shell";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { submitProjectRequest } from "@/lib/actions/leads";
import {
  requestBudgetOptions,
  requestFeatureOptions,
  requestTimelineOptions,
  services,
} from "@/lib/site-data";

const initialFormState = {
  success: false,
  message: "",
  errors: {},
};

export function ProjectRequestForm() {
  const [state, formAction] = useActionState(submitProjectRequest, initialFormState);

  if (state.success) {
    return (
      <CardShell className="rounded-[1.8rem] p-8">
        <p className="text-sm uppercase tracking-[0.32em] text-success">
          Request Received
        </p>
        <h2 className="mt-5 text-3xl font-semibold text-white">
          Your project request has been sent.
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-fade">
          {state.message}
        </p>
      </CardShell>
    );
  }

  return (
    <CardShell id="project-form" className="rounded-[2rem] p-7 md:p-8">
      <div className="mb-8 flex items-start justify-between gap-4 border-b border-white/8 pb-6">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-accent">
            Project Request Form
          </p>
          <h2 className="mt-4 text-3xl font-semibold text-white">
            Tell us what you want to build
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-fade">
            Share the key details and we’ll recommend the strongest direction
            for your business, brand, and functionality needs.
          </p>
        </div>
        <div className="hidden h-12 w-12 items-center justify-center rounded-2xl border border-accent/20 bg-accent/10 text-accent md:flex">
          <Sparkles size={20} />
        </div>
      </div>
      <form action={formAction} className="grid gap-5 md:grid-cols-2">
        <FormField label="Name" htmlFor="name" error={state.errors?.name}>
          <Input id="name" name="name" placeholder="Your full name" required />
        </FormField>
        <FormField
          label="Business Name"
          htmlFor="businessName"
          error={state.errors?.businessName}
        >
          <Input
            id="businessName"
            name="businessName"
            placeholder="Your business name"
            required
          />
        </FormField>
        <FormField label="Phone Number" htmlFor="phone" error={state.errors?.phone}>
          <Input id="phone" name="phone" placeholder="+965 ..." required />
        </FormField>
        <FormField label="Email" htmlFor="email" error={state.errors?.email}>
          <Input id="email" name="email" placeholder="you@business.com" type="email" required />
        </FormField>
        <FormField
          label="Service Type"
          htmlFor="serviceType"
          error={state.errors?.serviceType}
        >
          <Select id="serviceType" name="serviceType" required defaultValue="">
            <option value="" disabled>
              Select a service
            </option>
            {services.map((service) => (
              <option key={service.slug} value={service.title}>
                {service.title}
              </option>
            ))}
          </Select>
        </FormField>
        <FormField label="Package" htmlFor="packageName" error={state.errors?.packageName}>
          <Select id="packageName" name="packageName" required defaultValue="">
            <option value="" disabled>
              Select a package
            </option>
            <option value="Basic">Basic</option>
            <option value="Standard">Standard</option>
            <option value="Premium">Premium</option>
          </Select>
        </FormField>

        <div className="md:col-span-2">
          <FormField label="Features">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {requestFeatureOptions.map((feature) => (
                <CheckboxCard
                  key={feature}
                  id={`feature-${feature.toLowerCase().replace(/\s+/g, "-")}`}
                  name="features"
                  value={feature}
                  label={feature}
                />
              ))}
            </div>
          </FormField>
        </div>

        <FormField label="Budget Range" htmlFor="budget" error={state.errors?.budget}>
          <Select id="budget" name="budget" required defaultValue="">
            <option value="" disabled>
              Select budget range
            </option>
            {requestBudgetOptions.map((budget) => (
              <option key={budget} value={budget}>
                {budget}
              </option>
            ))}
          </Select>
        </FormField>

        <FormField label="Timeline" htmlFor="timeline" error={state.errors?.timeline}>
          <Select id="timeline" name="timeline" required defaultValue="">
            <option value="" disabled>
              Select preferred timeline
            </option>
            {requestTimelineOptions.map((timeline) => (
              <option key={timeline} value={timeline}>
                {timeline}
              </option>
            ))}
          </Select>
        </FormField>
        <div className="md:col-span-2">
          <FormField
            label="Project Details"
            htmlFor="projectDetails"
            error={state.errors?.projectDetails}
          >
            <Textarea
              id="projectDetails"
              name="projectDetails"
              placeholder="Tell us about your business, what you need, and what success looks like."
              required
            />
          </FormField>
        </div>
        {state.message && !state.success ? (
          <p className="md:col-span-2 text-sm text-danger">{state.message}</p>
        ) : null}
        <div className="md:col-span-2">
          <SubmitButton
            idleLabel="Send Project Request"
            pendingLabel="Sending Request..."
          />
        </div>
      </form>
    </CardShell>
  );
}
