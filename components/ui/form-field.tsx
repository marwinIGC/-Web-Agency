import type { ReactNode } from "react";

type FormFieldProps = {
  label: string;
  htmlFor?: string;
  error?: string[];
  children: ReactNode;
};

export function FormField({ label, htmlFor, error, children }: FormFieldProps) {
  return (
    <label className="block space-y-3" htmlFor={htmlFor}>
      <span className="block text-sm font-medium text-white/88">{label}</span>
      {children}
      {error?.length ? (
        <span className="block text-xs text-danger">{error[0]}</span>
      ) : null}
    </label>
  );
}
