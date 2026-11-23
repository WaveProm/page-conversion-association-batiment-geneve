import type { ReactNode } from "react";

type title_block_props = {
  title: ReactNode;
  children?: ReactNode;
};

export const SectionTitle = ({ title, children }: title_block_props) => (
  <hgroup className="mb-3 [&>p]:mt-1 [&>p]:text-body [&>p]:leading-snug [&>p]:text-muted">
    <h2 className="text-2xl font-medium tracking-tight sm:text-title-sm">
      {title}
    </h2>
    {children}
  </hgroup>
);

export const ItemTitle = ({ title, children }: title_block_props) => (
  <hgroup className="[&>p]:mt-1 [&>p]:text-body [&>p]:leading-snug [&>p]:text-muted">
    <h3 className="text-xl font-medium tracking-tight sm:text-item-sm">
      {title}
    </h3>
    {children}
  </hgroup>
);
