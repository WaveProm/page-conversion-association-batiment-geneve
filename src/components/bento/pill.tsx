import type { ReactNode } from "react";
import { Card } from "./bento";
import { Icon, type icon_name } from "./bootstrap_icon";

type pill_props = {
  icon: icon_name;
  action?: ReactNode;
  children: ReactNode;
};

export const Pill = ({ icon, action, children }: pill_props) => (
  <Card
    as="li"
    className="flex flex-wrap items-center gap-3 p-gutter sm:flex-nowrap"
  >
    <span className="flex size-11 shrink-0 items-center justify-center rounded-control border-y border-t-line border-b-line-low bg-card bg-(image:--card-sheen) text-glyph-sm">
      <Icon name={icon} />
    </span>
    <div className="min-w-0 flex-1 pr-2 text-base leading-snug">{children}</div>
    {action !== undefined && <div className="w-full sm:w-auto">{action}</div>}
  </Card>
);
