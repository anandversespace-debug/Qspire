"use client";

import * as React from "react";
import Image from "next/image";
import { ImagePlaceholder } from "@/components/shared/ImagePlaceholder";
import { cn } from "@/lib/utils";

interface ServiceBannerImageProps {
  src?: string;
  alt: string;
  label: string;
  hint?: string;
  aspectRatio?: "16/9" | "4/3" | "4/5";
  priority?: boolean;
  sizes?: string;
  className?: string;
}

export function ServiceBannerImage({
  src,
  alt,
  label,
  hint = "16:9 Service Visual",
  aspectRatio = "16/9",
  priority = false,
  sizes = "(max-width: 1024px) 100vw, 800px",
  className,
}: ServiceBannerImageProps) {
  const [hasError, setHasError] = React.useState(false);

  if (!src || hasError) {
    return (
      <ImagePlaceholder
        label={label}
        hint={hint}
        aspectRatio={aspectRatio}
        variant="service"
        className={className}
      />
    );
  }

  const aspectClass =
    aspectRatio === "4/5"
      ? "aspect-[4/5]"
      : aspectRatio === "4/3"
      ? "aspect-[4/3]"
      : "aspect-video";

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]",
        aspectClass,
        className
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
        onError={() => setHasError(true)}
      />
    </div>
  );
}
