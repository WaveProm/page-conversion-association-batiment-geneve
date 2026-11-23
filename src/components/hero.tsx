import Image from "next/image";
import type { ReactNode } from "react";
import type { kept_video } from "@/lib/kept_videos";
import styles from "./card.module.css";
import heroStyles from "./hero.module.css";
import { LoopingVideo } from "./looping_video";

export const Hero = ({
  video,
  heading,
  proof,
  actions,
  details,
  large_logo = false,
}: {
  video: kept_video;
  heading: ReactNode;
  proof: ReactNode;
  actions: ReactNode;
  details?: ReactNode;
  large_logo?: boolean;
}) => (
  <section
    className={`${styles.root} ${styles.dark} relative overflow-hidden bg-ink`}
  >
    <LoopingVideo src={video.src} poster={video.poster} />
    <div aria-hidden="true" className="absolute inset-0 bg-black/50" />
    <div
      aria-hidden="true"
      className={`${heroStyles.blur} pointer-events-none absolute inset-x-0 bottom-0 h-[20%] *:absolute *:inset-0`}
    >
      <div />
      <div />
      <div />
      <div />
      <div />
      <div />
      <div />
      <div />
    </div>
    <div className="relative mx-auto flex min-h-[calc(100svh-1px)] w-full max-w-[1440px] flex-col justify-between gap-12 px-4 pt-6 pb-12 sm:min-h-svh sm:px-6 lg:pb-16">
      <a href="/" className="w-fit">
        <Image
          src="/logo_abg_horizontal_inverse.svg"
          alt="Association Bâtiment Genève"
          width={1080}
          height={212}
          preload
          className={
            large_logo ? "h-13.5 w-auto sm:h-16.5" : "h-9 w-auto sm:h-11"
          }
        />
      </a>
      <div>
        {heading}
        <div
          className={`${styles.bento} mt-6 w-full max-w-xl text-(--card-ink) max-sm:contents!`}
        >
          <div className={`${styles.bento} mb-2 sm:contents!`}>{proof}</div>
          <div className="grid gap-(--card-gutter)">{actions}</div>
        </div>
        {details !== undefined && (
          <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[13px] text-white/75">
            {details}
          </p>
        )}
      </div>
    </div>
  </section>
);

export const HeroTitle = ({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: ReactNode;
  title: ReactNode;
  children?: ReactNode;
}) => (
  <hgroup className="max-w-4xl text-[clamp(1.125rem,5vw,1.5rem)] leading-snug tracking-tight text-white/85 sm:text-2xl lg:text-[2rem]">
    {eyebrow && <p className="mb-2 sm:mb-3">{eyebrow}</p>}
    <h1 className="mb-3 text-[clamp(1.875rem,8.5vw,2.5rem)] leading-[1.08] font-medium text-balance text-white sm:mb-4 sm:text-[2.75rem] lg:text-[3.5rem]">
      {title}
    </h1>
    {children}
  </hgroup>
);
