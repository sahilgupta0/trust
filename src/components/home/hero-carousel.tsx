"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { PageContainer } from "@/components/layout/page-layout";
import { TempleImage } from "@/components/media/temple-image";
import { ButtonLink } from "@/components/ui/links";
import type { ApprovedImage } from "@/config/assets";
import { routes, type RouteKey } from "@/config/navigation";
import styles from "./hero-carousel.module.css";

type HeroCarouselProps = {
  slides: readonly {
    id: string;
    image: ApprovedImage;
    heading: string;
    summary?: string;
    action?: RouteKey;
  }[];
};

export function HeroCarousel({ slides }: HeroCarouselProps) {
  const [active, setActive] = useState(0);
  const slide = slides[active];
  if (!slide) return null;

  function advance(direction: -1 | 1) {
    setActive(
      (current) => (current + direction + slides.length) % slides.length,
    );
  }

  return (
    <div
      role="group"
      aria-label="Temple photographs"
      aria-roledescription={slides.length > 1 ? "carousel" : undefined}
      className={styles.carousel}
    >
      <TempleImage
        asset={slide.image}
        sizes="100vw"
        ratio={21 / 9}
        priority={active === 0}
      />
      <PageContainer className={styles.captionBand}>
        <div className={styles.caption}>
          <p className={styles.heading}>{slide.heading}</p>
          {slide.summary && <p>{slide.summary}</p>}
          {slide.image.caption && (
            <p className={styles.credit}>{slide.image.caption}</p>
          )}
          {slide.action && (
            <ButtonLink href={routes[slide.action].href} variant="outline">
              {routes[slide.action].label}
            </ButtonLink>
          )}
        </div>
        {slides.length > 1 && (
          <div className={styles.controls}>
            <button
              type="button"
              aria-label="Previous photograph"
              onClick={() => advance(-1)}
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            {slides.map(({ id, heading }, index) => (
              <button
                key={id}
                type="button"
                aria-label={`Show photograph ${index + 1}: ${heading}`}
                aria-current={index === active ? "true" : undefined}
                onClick={() => setActive(index)}
              >
                <span aria-hidden="true" className={styles.dot} />
              </button>
            ))}
            <button
              type="button"
              aria-label="Next photograph"
              onClick={() => advance(1)}
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
            <p
              className={styles.status}
              role="status"
              aria-atomic="true"
            >{`Photograph ${active + 1} of ${slides.length}: ${slide.heading}`}</p>
          </div>
        )}
      </PageContainer>
    </div>
  );
}
