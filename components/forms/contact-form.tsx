"use client";

import { useActionState } from "react";

import { SubmitButton } from "@/components/forms/submit-button";
import { CardShell } from "@/components/ui/card-shell";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { submitContactLead } from "@/lib/actions/leads";

const initialFormState = {
  success: false,
  message: "",
  errors: {},
};

export function ContactForm() {
  const [state, formAction] = useActionState(submitContactLead, initialFormState);

  if (state.success) {
    return (
      <CardShell className="rounded-[1.8rem] p-8">
        <p className="text-sm uppercase tracking-[0.32em] text-success">
          Message Sent
        </p>
        <h2 className="mt-5 text-3xl font-semibold text-white">
          Thanks for reaching out.
        </h2>
        <p className="mt-4 text-sm leading-7 text-fade">{state.message}</p>
      </CardShell>
    );
  }

  return (
    <CardShell className="rounded-[1.8rem] p-7 md:p-8">
      <form action={formAction} className="grid gap-5 md:grid-cols-2">
        <FormField label="Name" htmlFor="name" error={state.errors?.name}>
          <Input id="name" name="name" placeholder="Your full name" required />
        </FormField>
        <FormField label="Business Name" htmlFor="businessName">
          <Input id="businessName" name="businessName" placeholder="Your business name" />
        </FormField>
        <FormField label="Phone Number" htmlFor="phone" error={state.errors?.phone}>
          <Input id="phone" name="phone" placeholder="+965 ..." required />
        </FormField>
        <FormField label="Email" htmlFor="email" error={state.errors?.email}>
          <Input id="email" name="email" placeholder="you@business.com" type="email" required />
        </FormField>
        <div className="md:col-span-2">
          <FormField label="What do you need?" htmlFor="projectDetails" error={state.errors?.projectDetails}>
            <Textarea
              id="projectDetails"
              name="projectDetails"
              placeholder="Tell us what you want to build or improve."
              required
            />
          </FormField>
        </div>
        {state.message && !state.success ? (
          <p className="md:col-span-2 text-sm text-danger">{state.message}</p>
        ) : null}
        <div className="md:col-span-2">
          <SubmitButton idleLabel="Send Message" pendingLabel="Sending Message..." />
        </div>
      </form>
    </CardShell>
  );
}
