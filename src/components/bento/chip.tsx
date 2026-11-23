import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Card } from "./bento";
import { Icon, type icon_name } from "./bootstrap_icon";

type chips_props = {
  className?: string;
  children: ReactNode;
};

export const Chips = ({ className, children }: chips_props) => (
  <ul
    className={cn(
      "flex flex-wrap gap-control text-label leading-snug font-light tabular-nums sm:text-body",
      className,
    )}
  >
    {children}
  </ul>
);

type chip_props = {
  icon: icon_name;
  children: ReactNode;
};

export const Chip = ({ icon, children }: chip_props) => (
  <Card
    as="li"
    className="flex items-center gap-[0.4em] px-3 py-1.5 text-balance"
  >
    <span className="flex text-[1.125em] text-star">
      <Icon name={icon} />
    </span>
    <span>{children}</span>
  </Card>
);
