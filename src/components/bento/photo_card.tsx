import type { ReactNode } from "react";
import { Bento } from "./bento";

type photo_card_props = {
  photo: ReactNode;
  children: ReactNode;
};

export const PhotoCard = ({ photo, children }: photo_card_props) => (
  <Bento className="lg:relative lg:aspect-[4/5] lg:content-end">
    <div className="relative aspect-[3/2] overflow-hidden rounded-card lg:absolute lg:inset-0 lg:aspect-auto lg:rounded-bento">
      {photo}
    </div>
    <Bento className="text-ink max-lg:contents lg:relative lg:mt-[62.5%] lg:bg-page/55 lg:context-dark">
      {children}
    </Bento>
  </Bento>
);
