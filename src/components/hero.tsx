import type { ReactNode } from "react";
import type { kept_image } from "@/lib/kept_images";
import styles from "./card.module.css";
import heroStyles from "./hero.module.css";
import { Photo } from "./photo";

export const Hero = ({
  image,
  alt,
  position,
  heading,
  proof,
  actions,
  details,
}: {
  image: kept_image;
  alt: string;
  position: string;
  heading: ReactNode;
  proof: ReactNode;
  actions: ReactNode;
  details: ReactNode;
}) => (
  <section
    className={`${styles.root} ${styles.dark} relative overflow-hidden bg-ink`}
  >
    <Photo image={image} alt={alt} sizes="100vw" position={position} preload />
    <div aria-hidden="true" className="absolute inset-0 bg-ink/60" />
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
      <a
        href="/"
        className="w-fit text-[15px] leading-tight font-semibold tracking-tight text-white"
      >
        Association
        <br />
        Bâtiment Genève
      </a>
      <div>
        {heading}
        <div
          className={`${styles.bento} mt-6 w-full max-w-xl text-(--card-ink) max-sm:contents!`}
        >
          <div className={`${styles.bento} mb-2 sm:contents!`}>{proof}</div>
          <div className="grid gap-(--card-gutter)">{actions}</div>
        </div>
        <p className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[13px] text-white/75">
          {details}
        </p>
      </div>
    </div>
  </section>
);

export const HeroTitle = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) => (
  <hgroup className="max-w-4xl text-[clamp(1.125rem,5vw,1.5rem)] leading-snug tracking-tight text-white/85 sm:text-2xl lg:text-[2rem]">
    <h1 className="mb-3 text-[clamp(1.875rem,8.5vw,2.5rem)] leading-[1.08] font-medium text-balance text-white sm:mb-4 sm:text-[2.75rem] lg:text-[3.5rem]">
      {title}
    </h1>
    {children}
  </hgroup>
);
