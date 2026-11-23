"use client";

import { useEffect, useRef } from "react";
import { keep_playing } from "@/lib/background_video";

export const LoopingVideo = ({
  src,
  poster,
}: {
  src: string;
  poster: string;
}) => {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (video.current) return keep_playing(video.current);
  }, []);

  return (
    <video
      ref={video}
      src={src}
      poster={poster}
      muted
      autoPlay
      loop
      playsInline
      preload="auto"
      className="absolute inset-0 size-full object-cover"
    />
  );
};
