import { PhotoCredits } from "@/components/media/photo-credits";
import { ServiceNotice } from "@/components/services/service-layout";
import { routes } from "@/config/navigation";
import { getPublishedGallery, mediaPages } from "@/content/media";
import { templeDate } from "@/content/publication";
import { EditorialFrame } from "./editorial-frame";
import { PhotoGallery } from "./photo-gallery";

export function GalleryPage() {
  const images = getPublishedGallery(templeDate(new Date()));

  return (
    <EditorialFrame
      title={routes.gallery.label}
      currentHref={routes.gallery.href}
      summary={mediaPages.gallery.summary}
    >
      {images.length ? (
        <>
          <PhotoGallery images={images} />
          <PhotoCredits photos={images} />
        </>
      ) : (
        <ServiceNotice>
          <p>{mediaPages.gallery.notice}</p>
        </ServiceNotice>
      )}
    </EditorialFrame>
  );
}
