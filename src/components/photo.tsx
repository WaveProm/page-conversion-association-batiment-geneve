import Image from "next/image";
import type { kept_image } from "@/lib/kept_images";

export const Photo = ({
  image,
  alt,
  sizes,
  position = "object-center",
  preload = false,
}: {
  image: kept_image;
  alt: string;
  sizes: string;
  position?: string;
  preload?: boolean;
}) => (
  <>
    <Image
      src={image.src}
      alt={alt}
      fill
      sizes={sizes}
      quality={100}
      preload={preload}
      className={`object-cover ${position}`}
    />
    <div
      aria-hidden="true"
      className={`absolute inset-x-0 bottom-0 h-2/5 bg-linear-to-t to-transparent opacity-80 ${image.mask}`}
    />
  </>
);
