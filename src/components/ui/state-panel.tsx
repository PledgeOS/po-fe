import type { ReactNode } from "react";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";

type StateAction = {
  label: string;
  onClick?: () => void;
  href?: string;
};

type BaseProps = {
  title: string;
  message?: string;
  action?: StateAction;
  className?: string;
  children?: ReactNode;
};

function Action({ action }: { action?: StateAction }) {
  if (!action) return null;
  if (action.href) {
    return (
      <a
        href={action.href}
        className="inline-flex h-10 items-center justify-center rounded-[var(--radius-md)] bg-brand px-4 text-sm font-medium text-brand-foreground hover:opacity-90"
      >
        {action.label}
      </a>
    );
  }
  return (
    <Button onClick={action.onClick} variant="primary">
      {action.label}
    </Button>
  );
}

export function LoadingState({
  title = "Loading",
  message = "Please wait while we load this content.",
  className = "",
}: Partial<BaseProps>) {
  return (
    <div className={`rounded-[var(--radius-lg)] border border-border bg-surface p-8 ${className}`} role="status" aria-live="polite" aria-busy="true">
      <div className="flex items-center gap-3">
        <span className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-border border-t-brand" aria-hidden="true" />
        <div>
          <p className="text-sm font-medium text-foreground">{title}</p>
          <p className="mt-1 text-sm text-muted-foreground">{message}</p>
        </div>
      </div>
    </div>
  );
}

export function EmptyState({
  title = "Nothing here yet",
  message = "There is no data to display right now.",
  action,
  className = "",
  children,
}: Partial<BaseProps>) {
  return (
    <div className={`rounded-[var(--radius-lg)] border border-dashed border-border bg-surface p-8 text-center ${className}`}>
      <h3 className="text-base font-semibold text-foreground">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">{message}</p>
      {children ? <div className="mt-4">{children}</div> : null}
      {action ? (
        <div className="mt-5 flex justify-center">
          <Action action={action} />
        </div>
      ) : null}
    </div>
  );
}

export function ErrorState({
  title = "Something went wrong",
  message = "We could not load this content. Please try again.",
  action,
  className = "",
}: Partial<BaseProps>) {
  return (
    <div className={className}>
      <Alert tone="danger" title={title}>
        <p>{message}</p>
        {action ? (
          <div className="mt-3">
            <Action action={action} />
          </div>
        ) : null}
      </Alert>
    </div>
  );
}

export function UnauthorizedState({
  title = "Access denied",
  message = "You do not have permission to view this page.",
  action = { label: "Sign in", href: "/sign-in" },
  className = "",
}: Partial<BaseProps>) {
  return (
    <div className={`rounded-[var(--radius-lg)] border border-border bg-surface p-8 text-center ${className}`} role="alert">
      <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300">
        <span aria-hidden="true">!</span>
      </div>
      <h3 className="text-base font-semibold text-foreground">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">{message}</p>
      <div className="mt-5 flex justify-center">
        <Action action={action} />
      </div>
    </div>
  );
}
