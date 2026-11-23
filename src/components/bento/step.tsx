import type { ReactNode } from "react";
import { Card } from "./bento";
import { ItemTitle } from "./title_block";

type step_props = {
  mark: string;
  title: ReactNode;
  children: ReactNode;
};

export const Step = ({ mark, title, children }: step_props) => (
  <Card
    as="li"
    className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 p-5 sm:gap-x-5 sm:p-6"
  >
    <span className="pt-0.5 text-2xl leading-none font-light text-muted tabular-nums">
      {mark}
    </span>
    <ItemTitle title={title}>
      <p>{children}</p>
    </ItemTitle>
  </Card>
);
