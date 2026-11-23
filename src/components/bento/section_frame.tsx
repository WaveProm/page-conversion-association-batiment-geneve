import type { ReactNode } from "react";

type section_frame_props = {
  id?: string;
  media?: ReactNode;
  children: ReactNode;
};

export const SectionFrame = ({ id, media, children }: section_frame_props) =>
  media === undefined ? (
    <section
      id={id}
      className="mx-auto flex w-full max-w-page flex-col gap-12 px-side py-12 sm:px-side-sm lg:gap-16 lg:py-20"
    >
      {children}
    </section>
  ) : (
    <section id={id} className="lg:flex lg:min-h-svh lg:items-center lg:py-20">
      <div className="grid w-full lg:grid-cols-2">
        <div className="relative aspect-[3/2] overflow-hidden lg:aspect-auto lg:max-h-[62.5vw] lg:min-h-[50vw]">
          {media}
        </div>
        <div className="mx-auto w-full max-w-2xl px-side py-12 sm:px-side-sm lg:mx-0 lg:flex lg:max-w-none lg:flex-col lg:justify-center lg:py-0 lg:pr-split-end lg:pl-split-start">
          {children}
        </div>
      </div>
    </section>
  );
