"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { RemoteImage } from "@/components/shared/remote-image";

interface ArtworkImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  fill?: boolean;
  zoomable?: boolean;
}

export function ArtworkImage({
  src,
  alt,
  className,
  priority,
  fill = true,
  zoomable = false,
}: ArtworkImageProps) {
  const [zoomed, setZoomed] = useState(false);

  return (
    <div
      className={cn(
        "relative overflow-hidden",
        fill && "h-full w-full",
        zoomable && "cursor-zoom-in",
        className
      )}
      onClick={() => zoomable && setZoomed(!zoomed)}
    >
      <motion.div
        className="relative h-full w-full"
        animate={{ scale: zoomed ? 1.8 : 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <RemoteImage src={src} alt={alt} fill={fill} priority={priority} />
      </motion.div>
    </div>
  );
}
