import Image from "next/image";
import type { bento_photo, veiled_photo } from "@/lib/kept_images";
import { cn } from "@/lib/utils";
import styles from "./photo.module.css";

type photo_props = {
  photo: bento_photo;
  sizes: string;
  crop?: string;
};

const Photo = ({ photo, sizes, crop }: photo_props) => (
  <Image
    src={photo.src}
    alt=""
    fill
    sizes={sizes}
    quality={100}
    className={cn("object-cover", crop)}
  />
);

type veil_props = {
  photo: veiled_photo;
  kind: "scene" | "card";
};

const Veil = ({ photo, kind }: veil_props) => (
  <div
    aria-hidden="true"
    className={`${styles[kind]} ${photo.veil} absolute inset-0 max-lg:hidden`}
  />
);

type scene_photo_props = {
  photo: veiled_photo;
  crop?: string;
};

export const ScenePhoto = ({ photo, crop }: scene_photo_props) => (
  <>
    <Photo photo={photo} sizes="100vw" crop={crop} />
    <Veil photo={photo} kind="scene" />
  </>
);

type split_photo_props = {
  photo: bento_photo;
  crop?: string;
};

export const SplitPhoto = ({ photo, crop }: split_photo_props) => (
  <Photo photo={photo} sizes="(min-width: 64rem) 50vw, 100vw" crop={crop} />
);

type card_photo_props = {
  photo: veiled_photo;
  sizes: string;
  crop?: string;
};

export const CardPhoto = ({ photo, sizes, crop }: card_photo_props) => (
  <>
    <Photo photo={photo} sizes={sizes} crop={crop} />
    <Veil photo={photo} kind="card" />
  </>
);
