import type { ReactNode } from "react";
import { Card } from "./bento";

type quote_props = {
  author: string;
  children: ReactNode;
};

export const Quote = ({ author, children }: quote_props) => (
  <Card className="p-5 sm:p-6">
    <figure>
      <blockquote className="text-lg leading-snug tracking-tight sm:text-xl">
        {children}
      </blockquote>
      <figcaption className="mt-3 text-label text-muted">{author}</figcaption>
    </figure>
  </Card>
);
