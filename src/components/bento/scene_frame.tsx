import type { ReactNode } from "react";

type scene_frame_props = {
  id?: string;
  photo: ReactNode;
  children: ReactNode;
};

export const SceneFrame = ({ id, photo, children }: scene_frame_props) => (
  <section
    id={id}
    className="relative overflow-hidden bg-page text-ink context-dark lg:flex lg:min-h-svh lg:items-center"
  >
    <div className="relative aspect-[3/2] overflow-hidden lg:absolute lg:inset-0 lg:aspect-auto">
      {photo}
    </div>
    <div className="relative mx-auto w-full max-w-page px-side py-12 sm:px-side-sm lg:py-20">
      <div className="max-w-2xl lg:w-[max(45%,30rem)]">{children}</div>
    </div>
  </section>
);
