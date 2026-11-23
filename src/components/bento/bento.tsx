import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type bento_props = {
  as?: "div" | "ol" | "ul";
  className?: string;
  children: ReactNode;
};

type card_props = {
  as?: "div" | "li";
  className?: string;
  children: ReactNode;
};

export const Bento = ({
  as: Frame = "div",
  className,
  children,
}: bento_props) => (
  <Frame
    className={cn(
      "grid gap-gutter rounded-bento bg-frame p-gutter shadow-bento backdrop-blur-bento backdrop-saturate-120",
      className,
    )}
  >
    {children}
  </Frame>
);

export const Card = ({
  as: Compartment = "div",
  className,
  children,
}: card_props) => (
  <Compartment
    className={cn(
      "min-w-0 rounded-card border-y border-t-line border-b-line-low bg-card bg-(image:--card-sheen)",
      className,
    )}
  >
    {children}
  </Compartment>
);
