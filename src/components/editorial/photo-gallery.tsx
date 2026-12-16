"use client";

import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { useId, useRef, useState, type MouseEvent } from "react";
import { publicAssetPath } from "@/config/assets";
import { TempleImage } from "@/components/media/temple-image";
import type { PublicPhotograph } from "@/content/media";
import styles from "./photo-gallery.module.css";

export function PhotoGallery({
  images,
}: {
  images: readonly PublicPhotograph[];
}) {
  const titleId = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLAnchorElement>(null);
  const [active, setActive] = useState(0);
  const image = images[active]?.image;

  function showImage(event: MouseEvent<HTMLAnchorElement>, index: number) {
    if (
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      !dialog.current?.showModal
    )
      return;
    event.preventDefault();
    opener.current = event.currentTarget;
    setActive(index);
    dialog.current.showModal();
    closeButton.current?.focus();
  }

  function step(delta: number) {
    setActive((index) => (index + delta + images.length) % images.length);
  }

  return (
    <>
      <ul className={styles.grid} aria-label="Gallery photographs">
        {images.map(({ id, image }, index) => (
          <li key={id}>
            <a
              href={publicAssetPath(image.src)}
              className={styles.photoLink}
              aria-label={`View larger: ${image.caption}`}
              onClick={(event) => showImage(event, index)}
            >
              <TempleImage
                asset={image}
                sizes="(min-width: 77rem) 23rem, (min-width: 56rem) 30vw, (min-width: 32rem) 45vw, 90vw"
                ratio={4 / 3}
                fit="contain"
                showCaption
              />
              <Maximize2
                className={styles.enlarge}
                size={18}
                aria-hidden="true"
              />
            </a>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-labelledby={titleId}
        onClose={() => opener.current?.focus()}
        onKeyDown={(event) => {
          if (images.length < 2) return;
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            step(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
      >
        <div className={styles.dialogBar}>
          <h2 id={titleId}>Gallery Photograph</h2>
          <button
            ref={closeButton}
            type="button"
            aria-label="Close gallery"
            onClick={() => dialog.current?.close()}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        {image && (
          <div className={styles.dialogPhoto}>
            <TempleImage
              asset={image}
              sizes="(min-width: 64rem) 55rem, 90vw"
              ratio={4 / 3}
              fit="contain"
              showCaption
            />
          </div>
        )}
        {images.length > 1 && (
          <div className={styles.dialogBar}>
            <button
              type="button"
              aria-label="Previous photograph"
              onClick={() => step(-1)}
            >
              <ChevronLeft size={22} aria-hidden="true" />
            </button>
            <p role="status" aria-atomic="true">
              Photograph {active + 1} of {images.length}
              <span className={styles.visuallyHidden}>: {image?.caption}</span>
            </p>
            <button
              type="button"
              aria-label="Next photograph"
              onClick={() => step(1)}
            >
              <ChevronRight size={22} aria-hidden="true" />
            </button>
          </div>
        )}
      </dialog>
    </>
  );
}
