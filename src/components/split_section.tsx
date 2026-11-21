import type { ReactNode } from "react";
import type { kept_image } from "@/lib/kept_images";
import { Photo } from "./photo";

export const SplitSection = ({
  id,
  image,
  alt,
  position = "object-center",
  children,
}: {
  id?: string;
  image: kept_image;
  alt: string;
  position?: string;
  children: ReactNode;
}) => (
  <section id={id} className="lg:flex lg:min-h-svh lg:items-center lg:py-20">
    <div className="grid w-full lg:grid-cols-2">
      <div
        className={`relative overflow-hidden lg:aspect-auto lg:min-h-[calc(100svh-10rem)] ${image.aspect}`}
      >
        <Photo
          image={image}
          alt={alt}
          sizes="(min-width: 1024px) 50vw, 100vw"
          position={position}
        />
      </div>
      <div className="mx-auto flex w-full max-w-2xl flex-col justify-center px-4 py-12 sm:px-6 lg:mx-0 lg:max-w-none lg:py-0 lg:pr-[11%] lg:pl-[10%]">
        {children}
      </div>
    </div>
  </section>
);

export const SectionTitle = ({ children }: { children: ReactNode }) => (
  <h2 className="mb-4 text-[1.625rem] leading-tight font-medium tracking-tight text-balance sm:text-[2rem]">
    {children}
  </h2>
);
