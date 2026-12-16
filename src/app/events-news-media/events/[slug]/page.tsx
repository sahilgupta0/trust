import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { EventDetail } from "@/components/editorial/details";
import { events, publicEditorialRecords } from "@/content/media";
import { templeDate } from "@/content/publication";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

const loadEvent = cache((slug: string) => {
  const now = new Date();
  const item = publicEditorialRecords(events, templeDate(now)).find(
    (entry) => entry.slug === slug,
  );
  if (!item) notFound();
  return { item, now };
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { item } = loadEvent((await params).slug);
  return { title: item.title, description: item.summary };
}

export default async function Page({ params }: Props) {
  const { item, now } = loadEvent((await params).slug);
  return <EventDetail item={item} now={now} />;
}
