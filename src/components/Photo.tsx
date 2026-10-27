import clsx from "clsx";
import Image from "next/future/image";
import React from "react";
import type { Photo as PhotoData } from "../data/photos";

interface PhotoProps {
  photo: PhotoData;
  /** The `sizes` attribute: how wide the photo renders at each breakpoint */
  sizes: string;
  /** Tailwind aspect class for cropping, e.g. "aspect-[4/3]". Omit to show the whole photo. */
  aspect?: string;
  priority?: boolean;
  className?: string;
  imgClassName?: string;
  /** Overrides the alt text, e.g. "" when the photo sits inside a labeled button */
  alt?: string;
}

export default function Photo({ photo, sizes, aspect, priority, className, imgClassName, alt }: PhotoProps) {
  const altText = alt ?? photo.alt;
  const placeholder = photo.blurDataURL ? "blur" : "empty";

  if (!aspect) {
    return (
      <Image
        src={photo.src}
        alt={altText}
        width={photo.width}
        height={photo.height}
        sizes={sizes}
        priority={priority}
        placeholder={placeholder}
        blurDataURL={photo.blurDataURL}
        className={clsx("h-auto w-full", imgClassName, className)}
      />
    );
  }

  return (
    <div className={clsx("relative overflow-hidden bg-ink-3", aspect, className)}>
      <Image
        src={photo.src}
        alt={altText}
        fill
        sizes={sizes}
        priority={priority}
        placeholder={placeholder}
        blurDataURL={photo.blurDataURL}
        className={clsx("object-cover", imgClassName)}
        style={{ objectPosition: photo.position ?? "50% 50%" }}
      />
    </div>
  );
}
