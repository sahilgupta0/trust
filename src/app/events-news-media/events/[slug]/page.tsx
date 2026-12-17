import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { EventDetail } from "@/components/editorial/details";
import { approvedImage, assets, publicAssetPath } from "@/config/assets";
import { createPageMetadata, siteKeywords } from "@/config/seo";
import { site } from "@/config/site";
import { eventHref, events, publicEditorialRecords } from "@/content/media";
import { templeDate } from "@/content/publication";

export const dynamicParams = false;

type Props = { params: Promise<{ slug: string }> };

const noPublishedEventsSlug = "__no-published-events__";

export function generateStaticParams() {
  const today = templeDate(new Date());
  const slugs = publicEditorialRecords(events, today).map(({ slug }) => ({
    slug,
  }));
  return slugs.length ? slugs : [{ slug: noPublishedEventsSlug }];
}

const loadEvent = cache((slug: string) => {
  if (slug === noPublishedEventsSlug) notFound();
  const now = new Date();
  const item = publicEditorialRecords(events, templeDate(now)).find(
    (entry) => entry.slug === slug,
  );
  if (!item) notFound();
  return { item, now };
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { item } = loadEvent((await params).slug);
  const eventImage = item.image && approvedImage(assets[item.image]);
  return createPageMetadata({
    title: item.title,
    description: item.summary,
    path: eventHref(item.slug),
    keywords: [...siteKeywords, item.title, "Temple Festival", "Observance"],
    ogType: "article",
    image: eventImage
      ? {
          url: `${site.url}${publicAssetPath(eventImage.src)}`,
          width: eventImage.width,
          height: eventImage.height,
          alt: eventImage.alt,
        }
      : undefined,
  });
}

export default async function Page({ params }: Props) {
  const { item, now } = loadEvent((await params).slug);
  return <EventDetail item={item} now={now} />;
}
