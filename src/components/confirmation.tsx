import type { ReactNode } from "react";
import type { kept_image } from "@/lib/kept_images";
import { cn } from "@/lib/utils";
import styles from "./card.module.css";
import { Photo } from "./photo";

export const Confirmation = ({
  photo,
  title,
  lead,
  children,
}: {
  photo?: { image: kept_image; alt: string };
  title: string;
  lead?: ReactNode;
  children: ReactNode;
}) => (
  <main
    className={cn(
      styles.root,
      "relative flex min-h-svh overflow-hidden",
      photo ? [styles.dark, "bg-ink"] : "bg-page",
    )}
  >
    {photo && (
      <>
        <Photo image={photo.image} alt={photo.alt} sizes="100vw" preload />
        <div aria-hidden="true" className="absolute inset-0 bg-ink/65" />
      </>
    )}
    <div className="relative mx-auto flex w-full max-w-[1440px] flex-col justify-between gap-12 px-4 pt-6 pb-12 sm:px-6 lg:pb-16">
      <p className="w-fit text-[15px] leading-tight font-semibold tracking-tight text-(--card-ink)">
        Association
        <br />
        Bâtiment Genève
      </p>
      <div className="max-w-xl">
        <h1 className="text-[clamp(2rem,9vw,3.5rem)] leading-[1.08] font-medium tracking-tight text-balance text-(--card-ink)">
          {title}
        </h1>
        {lead && (
          <p className="mt-3 text-lg leading-snug text-(--card-ink)/85 sm:text-xl">
            {lead}
          </p>
        )}
        <div className={`${styles.bento} mt-6`}>{children}</div>
      </div>
    </div>
  </main>
);
