import type { ReactNode } from "react";
import type { bento_photo } from "@/lib/kept_images";
import scene from "./event_scene.module.css";
import { GlassCopy } from "./glass_copy";

type glass_surface_props = {
  copy: bento_photo;
  children: ReactNode;
};

export const GlassBento = ({ copy, children }: glass_surface_props) => (
  <div
    className={`${scene.hairline} ${scene.soft} ${scene.frost} ${scene.veil} w-full rounded-(--radius-bento) p-(--pad-bento) lg:max-w-md`}
  >
    <GlassCopy {...copy} />
    {children}
  </div>
);

type glass_pill_props = {
  copy: bento_photo;
  mark: ReactNode;
  action?: ReactNode;
  children: ReactNode;
};

export const GlassPill = ({
  copy,
  mark,
  action,
  children,
}: glass_pill_props) => (
  <li
    className={`${scene.hairline} ${scene.soft} ${scene.frost} flex flex-wrap items-start gap-3 rounded-(--radius-card) sm:flex-nowrap sm:items-center lg:flex-wrap p-(--pad-card)`}
  >
    <GlassCopy {...copy} />
    <span
      className={`${scene.hairline} ${scene.soft} ${scene.box} flex size-[calc(2*var(--radius-box))] shrink-0 items-center justify-center rounded-(--radius-box) text-[17px]`}
    >
      {mark}
    </span>
    <div className="flex min-h-[calc(2*var(--radius-box))] min-w-0 flex-1 flex-col justify-center text-base leading-[1.3] tracking-[-0.015em]">
      {children}
    </div>
    {action}
  </li>
);
