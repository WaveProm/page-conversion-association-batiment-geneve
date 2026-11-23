import type { ReactNode } from "react";
import type { kept_image } from "@/lib/kept_images";
import type { kept_video } from "@/lib/kept_videos";
import { LoopingVideo } from "./looping_video";
import { Photo } from "./photo";

type split_visual =
  | { image: kept_image; alt: string; position?: string }
  | { video: kept_video };

export const SplitSection = (
  props: { id?: string; children: ReactNode } & split_visual,
) => (
  <section
    id={props.id}
    className="lg:flex lg:min-h-svh lg:items-center lg:py-20"
  >
    <div className="grid w-full lg:grid-cols-2">
      {"video" in props ? (
        <div className="relative aspect-video overflow-hidden lg:aspect-auto lg:min-h-[calc(100svh-10rem)]">
          <LoopingVideo src={props.video.src} poster={props.video.poster} />
        </div>
      ) : (
        <div
          className={`relative overflow-hidden lg:aspect-auto lg:min-h-[calc(100svh-10rem)] ${props.image.aspect}`}
        >
          <Photo
            image={props.image}
            alt={props.alt}
            sizes="(min-width: 1024px) 50vw, 100vw"
            position={props.position ?? "object-center"}
          />
        </div>
      )}
      <div className="mx-auto flex w-full max-w-2xl flex-col justify-center px-4 py-12 sm:px-6 lg:mx-0 lg:max-w-none lg:py-0 lg:pr-[11%] lg:pl-[10%]">
        {props.children}
      </div>
    </div>
  </section>
);

export const SectionTitle = ({ children }: { children: ReactNode }) => (
  <h2 className="mb-4 text-[1.625rem] leading-tight font-medium tracking-tight text-balance sm:text-[2rem]">
    {children}
  </h2>
);
