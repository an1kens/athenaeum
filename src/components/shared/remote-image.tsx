"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Skeleton } from "@/components/ui/skeleton";

type RemoteImageProps = Omit<
  React.ImgHTMLAttributes<HTMLImageElement>,
  "src" | "alt"
> & {
  src: string;
  alt: string;
  fill?: boolean;
  priority?: boolean;
};

export function RemoteImage({
  src,
  alt,
  className,
  priority,
  fill = true,
  loading,
  decoding,
  onLoad,
  ...props
}: RemoteImageProps) {
  const [loaded, setLoaded] = useState(false);

  if (!src) {
    return (
      <div
        className={cn(
          "relative bg-brown-deep",
          fill && "h-full w-full",
          className
        )}
      />
    );
  }

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-brown-deep",
        fill && "h-full w-full",
        className
      )}
    >
      {!loaded && <Skeleton className="absolute inset-0" />}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading={loading ?? (priority ? "eager" : "lazy")}
        decoding={decoding ?? "async"}
        className={cn(
          fill
            ? "absolute inset-0 h-full w-full object-cover"
            : "h-full w-full object-cover",
          "transition-opacity duration-500",
          loaded ? "opacity-100" : "opacity-0"
        )}
        onLoad={(e) => {
          setLoaded(true);
          onLoad?.(e);
        }}
        onError={(e) => {
          const img = e.currentTarget;
          if (img.dataset.fallbackApplied) return;
          const match = img.src.match(
            /\/wikipedia\/commons\/thumb\/([a-f0-9])\/([a-f0-9]{2})\/(.+?)\/\d+px-.+$/i
          );
          if (!match) return;
          img.dataset.fallbackApplied = "1";
          img.src = `https://upload.wikimedia.org/wikipedia/commons/${match[1]}/${match[2]}/${match[3]}`;
        }}
        {...props}
      />
    </div>
  );
}
