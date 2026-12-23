import type { InputHTMLAttributes } from "react";

type FormState = "default" | "error" | "success";

export type FormFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  message?: string;
  state?: FormState;
};

const stateClasses: Record<FormState, string> = {
  default: "border-border focus-visible:ring-ring",
  error: "border-danger focus-visible:ring-danger",
  success: "border-success focus-visible:ring-success",
};

export function FormField({ label, message, state = "default", id, className = "", ...props }: FormFieldProps) {
  const inputId = id ?? props.name ?? label.toLowerCase().replace(/\s+/g, "-");
  const messageId = `${inputId}-message`;
  return (
    <div className="block">
      <label htmlFor={inputId} className="mb-1.5 block text-sm font-medium text-foreground">
        {label}
      </label>
      <input
        id={inputId}
        aria-invalid={state === "error"}
        aria-describedby={message ? messageId : undefined}
        className={`h-10 w-full rounded-[var(--radius-md)] border bg-surface px-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-50 ${stateClasses[state]} ${className}`}
        {...props}
      />
      {message ? (
        <p
          id={messageId}
          className={`mt-1 text-xs ${state === "error" ? "text-danger" : state === "success" ? "text-success" : "text-muted-foreground"}`}
        >
          {message}
        </p>
      ) : null}
    </div>
  );
}
