import { ServiceNotice } from "@/components/services/service-layout";
import { routes } from "@/config/navigation";
import {
  galleryCategories,
  getPublishedGallery,
  mediaPages,
} from "@/content/media";
import { categoryFilter, type ListingParams } from "@/content/media-index";
import { templeDate } from "@/content/publication";
import { EditorialFrame } from "./editorial-frame";
import { FilterLinks } from "./filters";
import { PhotoGallery } from "./photo-gallery";

export async function GalleryPage({
  searchParams,
}: {
  searchParams: Promise<ListingParams>;
}) {
  const selected = categoryFilter(
    galleryCategories,
    (await searchParams).category,
  );
  const eligible = getPublishedGallery(templeDate(new Date()));
  const images = eligible.filter(
    ({ category }) => !selected || category === selected,
  );

  return (
    <EditorialFrame
      title={routes.gallery.label}
      summary={mediaPages.gallery.summary}
      ancestors={["media"]}
    >
      {eligible.length > 0 && (
        <FilterLinks
          path={routes.gallery.href}
          categories={galleryCategories}
          selected={selected}
          label="Gallery categories"
        />
      )}
      {images.length ? (
        <PhotoGallery key={selected ?? "all"} images={images} />
      ) : (
        <ServiceNotice>
          <p>
            {eligible.length
              ? "No photographs are published in this category."
              : mediaPages.gallery.notice}
          </p>
        </ServiceNotice>
      )}
    </EditorialFrame>
  );
}
