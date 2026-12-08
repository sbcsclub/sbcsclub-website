import Image from "next/future/image";
import React from "react";
import type { Photo as PhotoData } from "../data/photos";
import { withBase } from "../lib/base";

interface PicProps {
  photo: PhotoData;
  /** How wide the photo renders at each breakpoint */
  sizes: string;
  priority?: boolean;
  /** Load right away without preloading (photos on the first screen that aren't the main one) */
  eager?: boolean;
  className?: string;
  /** "" when the photo sits inside a link or button that already names it */
  alt?: string;
}

/** A club photo, served at the right size by Next's image optimizer, cropped by CSS (object-fit). */
export default function Pic({ photo, sizes, priority, eager, className, alt }: PicProps) {
  return (
    <Image
      src={withBase(photo.src)}
      alt={alt ?? photo.alt}
      width={photo.width}
      height={photo.height}
      sizes={sizes}
      priority={priority}
      loading={priority ? undefined : eager ? "eager" : undefined}
      placeholder={photo.blurDataURL ? "blur" : "empty"}
      blurDataURL={photo.blurDataURL}
      className={className}
      style={{ objectPosition: photo.position ?? "50% 50%" }}
    />
  );
}
