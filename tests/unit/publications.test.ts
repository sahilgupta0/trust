import {
  mkdtempSync,
  mkdirSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { approvedImage, assets, publicAssetPath } from "@/config/assets";
import {
  publicationFiles,
  type PublicationFile,
} from "@/config/publication-files";
import type { ContentBlock } from "@/content/blocks";
import {
  events,
  galleryItems,
  getPublishedGallery,
  type TempleEvent,
} from "@/content/media";
import { eventIndex, eventStatus } from "@/content/media-index";
import { isPublicationSlug, templeClock } from "@/content/publication";
import {
  fileSize,
  getPublicFile,
  resolvePublicationFile,
} from "@/lib/publication-files";

const today = "2026-12-06";
const event: TempleEvent = {
  slug: "fixture",
  title: "Temple event",
  summary: "A report for visitors",
  publishedOn: "2026-12-05",
  status: "published",
  body: [],
  startsOn: today,
  startsAt: "10:00",
  endsAt: "12:00",
  state: "scheduled",
};

afterEach(() => vi.unstubAllEnvs());

describe("public asset paths", () => {
  it("adds the GitHub Pages base path when configured", () => {
    const src = "/images/gallery/temple/temple-roof-and-banyan.webp";
    expect(publicAssetPath(src)).toBe(src);

    vi.stubEnv("NEXT_PUBLIC_BASE_PATH", "/trust");
    expect(publicAssetPath(src)).toBe(`/trust${src}`);
  });
});

describe("editorial listings", () => {
  it("uses India time for events and preserves explicit schedule changes", () => {
    const local = (time: string) => templeClock(new Date(`${today}T${time}Z`));
    expect(eventStatus(event, local("04:29:00"))).toBe("upcoming");
    expect(eventStatus(event, local("04:30:00"))).toBe("ongoing");
    expect(eventStatus(event, local("06:30:00"))).toBe("completed");
    const dated = eventIndex(
      [
        { ...event, slug: "cancelled", state: "cancelled" },
        { ...event, slug: "postponed", state: "postponed" },
        { ...event, slug: "past", startsOn: "2026-12-01" },
        { ...event, slug: "multi-day", startsOn: "2026-12-05", endsOn: today },
        { ...event, slug: "draft", status: "draft" },
        { ...event, slug: "future-publication", publishedOn: "2026-12-07" },
        { ...event, slug: "invalid/slug" },
      ],
      new Date(`${today}T05:00:00Z`),
    );
    expect(dated.upcoming.map(({ item }) => item.slug)).toEqual(["multi-day"]);
    expect(dated.past.map(({ item }) => item.slug)).toEqual(["past"]);
    expect(dated.changed.map(({ status }) => status)).toEqual([
      "postponed",
      "cancelled",
    ]);
  });

  it("excludes decorative, missing and draft assets from the gallery", () => {
    expect(
      getPublishedGallery(today, [
        {
          id: "ornament",
          image: "siteIcon",
          category: "temple",
          publishedOn: today,
          status: "published",
        },
        {
          id: "unavailable",
          image: "temple",
          category: "temple",
          publishedOn: today,
          status: "published",
        },
        {
          id: "draft",
          image: "temple",
          category: "temple",
          publishedOn: today,
          status: "draft",
        },
      ]),
    ).toEqual([]);
  });
});

it("resolves only existing, approved files of the right kind inside the correct public directory", () => {
  const root = mkdtempSync(join(tmpdir(), "peeth-files-"));
  const file: PublicationFile = {
    src: "/documents/guides/guide.txt",
    kind: "document",
    status: "approved",
    copyright: "Fixture",
    downloadable: false,
  };
  try {
    mkdirSync(join(root, "documents", "guides"), { recursive: true });
    mkdirSync(join(root, "audio"));
    writeFileSync(
      join(root, "documents", "guides", "guide.txt"),
      "A test file.",
    );
    writeFileSync(join(root, "audio", "recording.wav"), "fixture");
    symlinkSync(
      join(root, "audio", "recording.wav"),
      join(root, "documents", "linked.txt"),
    );
    expect(resolvePublicationFile(file, root)).toMatchObject({
      bytes: 12,
      label: "TXT",
      kind: "document",
      downloadable: false,
    });
    expect(fileSize(1536)).toMatch(/^1.5 KB$/);
    for (const src of [
      "/documents/missing.txt",
      "/documents/linked.txt",
      "/documents/../audio/recording.wav",
      "/documents/%2e%2e/audio/recording.wav",
      "/audio/recording.wav",
    ] as const) {
      expect(
        resolvePublicationFile({ ...file, src }, root),
        src,
      ).toBeUndefined();
    }
    expect(
      resolvePublicationFile({ ...file, status: "pending" }, root),
    ).toBeUndefined();
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

function checkBlocks(blocks: readonly ContentBlock[]) {
  for (const block of blocks) {
    if (block.kind === "file")
      expect(getPublicFile(block.file, "document"), block.file).toBeDefined();
    if (block.kind === "image")
      expect(approvedImage(assets[block.asset]), block.asset).toBeDefined();
    if (block.kind === "table") {
      expect(block.headers.length).toBeGreaterThan(0);
      expect(
        block.rows.every((row) => row.length === block.headers.length),
      ).toBe(true);
    }
  }
}

it("validates registered files and the assets, dates and slugs of published content", () => {
  for (const [id, asset] of Object.entries(publicationFiles)) {
    if (asset.status === "approved") {
      expect(asset.copyright.trim(), id).not.toBe("");
      expect(getPublicFile(id), id).toBeDefined();
    }
  }

  const slugs = events.map(({ slug }) => slug);
  expect(new Set(slugs).size).toBe(slugs.length);
  for (const slug of slugs) expect(isPublicationSlug(slug), slug).toBe(true);

  for (const { publishedOn, status } of [...events, ...galleryItems]) {
    if (status === "published")
      expect(
        new Date(`${publishedOn}T00:00:00Z`).toISOString().slice(0, 10),
      ).toBe(publishedOn);
  }
  for (const item of events.filter(({ status }) => status === "published")) {
    checkBlocks(item.body);
    if (item.image)
      expect(approvedImage(assets[item.image]), item.image).toBeDefined();
  }
  for (const {
    photos,
    startsOn,
    endsOn = startsOn,
    startsAt,
    endsAt,
    programme,
    status,
  } of events) {
    if (status !== "published") continue;
    for (const date of [startsOn, endsOn])
      expect(new Date(`${date}T00:00:00Z`).toISOString().slice(0, 10)).toBe(
        date,
      );
    expect(endsOn >= startsOn).toBe(true);
    for (const time of [
      startsAt,
      endsAt,
      ...(programme ?? []).map(({ time }) => time),
    ].filter(Boolean)) {
      expect(time).toMatch(/^(?:[01]\d|2[0-3]):[0-5]\d$/);
    }
    if (startsOn === endsOn && startsAt && endsAt)
      expect(endsAt > startsAt).toBe(true);
    for (const image of photos ?? [])
      expect(approvedImage(assets[image]), image).toBeDefined();
  }
  const liveGallery = galleryItems.filter(
    ({ status }) => status === "published",
  );
  expect(getPublishedGallery("9999-12-31")).toHaveLength(liveGallery.length);
});
