"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { align_with_backdrop } from "@/lib/align_with_backdrop";
import type { bento_photo } from "@/lib/kept_images";
import styles from "./glass_copy.module.css";

export const GlassCopy = ({ src, width, height }: bento_photo) => {
  const copy_ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const copy = copy_ref.current;
    if (copy === null) return;
    return align_with_backdrop(copy);
  }, []);

  return (
    <Image
      ref={copy_ref}
      src={src}
      alt=""
      aria-hidden="true"
      width={width}
      height={height}
      unoptimized
      className={styles.copy}
    />
  );
};
