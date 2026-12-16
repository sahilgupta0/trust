"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { publicAssetPath, type ImageAsset } from "@/config/assets";
import { Lotus } from "@/components/ui/ornament";
import styles from "./temple-image.module.css";

type TempleImageProps = {
  asset: ImageAsset;
  sizes: string;
  ratio?: number;
  fit?: "cover" | "contain";
  priority?: boolean;
  showCaption?: boolean;
  fallback?: ReactNode;
};

export function TempleImage({
  asset,
  sizes,
  ratio = asset.width && asset.height ? asset.width / asset.height : 1,
  fit = "cover",
  priority = false,
  showCaption = false,
  fallback,
}: TempleImageProps) {
  const [failedSource, setFailedSource] = useState<string>();
  const src =
    asset.status === "approved" ? publicAssetPath(asset.src) : undefined;
  const showImage = src !== undefined && src !== failedSource;

  return (
    <figure
      className={styles.figure}
      aria-hidden={asset.alt === "" && !showCaption ? true : undefined}
    >
      <div className={styles.frame} style={{ aspectRatio: ratio }}>
        {showImage && src ? (
          <Image
            fill
            src={src}
            alt={asset.alt}
            sizes={sizes}
            preload={priority}
            style={{ objectFit: fit, objectPosition: asset.focalPoint }}
            onError={() => setFailedSource(src)}
          />
        ) : (
          <div className={styles.fallback}>{fallback ?? <Lotus />}</div>
        )}
      </div>
      {showImage && showCaption && asset.caption && (
        <figcaption>{asset.caption}</figcaption>
      )}
    </figure>
  );
}
