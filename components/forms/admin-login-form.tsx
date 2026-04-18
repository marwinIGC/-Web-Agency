"use client";

import { useActionState } from "react";

import { SubmitButton } from "@/components/forms/submit-button";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { authenticateAdmin } from "@/lib/actions/admin";

const initialAuthState: {
  message: string;
  errors: Record<string, string[] | undefined>;
} = {
  message: "",
  errors: {},
};

export function AdminLoginForm() {
  const [state, formAction] = useActionState(authenticateAdmin, initialAuthState);

  return (
    <form action={formAction} className="space-y-5">
      <FormField label="Email" htmlFor="email" error={state.errors?.email}>
        <Input id="email" name="email" type="email" placeholder="admin@yourbusiness.com" required />
      </FormField>
      <FormField label="Password" htmlFor="password" error={state.errors?.password}>
        <Input id="password" name="password" type="password" placeholder="Your admin password" required />
      </FormField>
      {state.message ? <p className="text-sm text-danger">{state.message}</p> : null}
      <SubmitButton idleLabel="Enter Dashboard" pendingLabel="Signing In..." />
    </form>
  );
}
