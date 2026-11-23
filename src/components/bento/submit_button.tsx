"use client";

import type { ReactNode } from "react";
import { useFormStatus } from "react-dom";

export const SubmitButton = ({
  className,
  chevrons,
  children,
}: {
  className: string;
  chevrons: ReactNode;
  children: ReactNode;
}) => {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={className}>
      <span className="min-w-0">{pending ? "Envoi en cours…" : children}</span>
      {pending ? (
        <span aria-hidden="true" className="ml-auto flex shrink-0 pl-3.5">
          <span className="size-4 rounded-full border-2 border-current border-t-transparent motion-safe:animate-spin" />
        </span>
      ) : (
        chevrons
      )}
    </button>
  );
};
