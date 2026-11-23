import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { SubmitButton } from "./submit_button";

type button_props = {
  tone?: "principal" | "secondary" | "brand";
  href?: string;
  children: ReactNode;
};

export const Button = ({
  tone = "principal",
  href,
  children,
}: button_props) => {
  const className = cn(
    "flex min-h-14 min-w-0 cursor-pointer items-center rounded-card border px-4 py-3.5 text-left text-button leading-snug font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:min-h-11 sm:py-2.5 sm:text-body",
    {
      principal: "border-selected bg-selected text-on-selected",
      secondary: "border-line-low bg-wash tabular-nums",
      brand: "border-logo-red bg-logo-red text-white",
    }[tone],
  );
  const chevrons = (
    <span
      aria-hidden="true"
      className="ml-auto flex shrink-0 gap-0.5 pl-3.5 text-glyph leading-none font-light sm:text-glyph-sm"
    >
      <span className="opacity-30">&rsaquo;</span>
      <span className="opacity-30">&rsaquo;</span>
      <span className="opacity-30">&rsaquo;</span>
    </span>
  );
  return href === undefined ? (
    <SubmitButton className={className} chevrons={chevrons}>
      {children}
    </SubmitButton>
  ) : (
    <a href={href} className={className}>
      <span className="min-w-0">{children}</span>
      {chevrons}
    </a>
  );
};
