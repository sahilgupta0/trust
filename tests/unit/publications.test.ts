import {
  mkdtempSync,
  mkdirSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { approvedImage, assets } from "@/config/assets";
import {
  publicationFiles,
  type PublicationFile,
} from "@/config/publication-files";
import { site } from "@/config/site";
import type { ContentBlock } from "@/content/blocks";
import {
  archiveEntries,
  archiveStatus,
  customPages,
  isCustomPageSlug,
  publicCustomPages,
} from "@/content/information";
import {
  announcements,
  devotionalDownloads,
  events,
  galleryItems,
  getPublishedGallery,
  type Announcement,
  type TempleEvent,
} from "@/content/media";
import {
  eventIndex,
  eventStatus,
  newsIndex,
  queryHref,
} from "@/content/media-index";
import { policies } from "@/content/policies";
import { isPublicationSlug, templeClock } from "@/content/publication";
import {
  fileSize,
  getPublicFile,
  resolvePublicationFile,
} from "@/lib/publication-files";
import { prepareVolunteerDraft } from "@/lib/volunteer-draft";

const today = "2026-12-06";
const article: Announcement = {
  slug: "fixture",
  title: "Community update",
  summary: "A report for visitors",
  publishedOn: "2026-12-05",
  status: "published",
  category: "community",
  body: [],
};
const event: TempleEvent = {
  ...article,
  startsOn: today,
  startsAt: "10:00",
  endsAt: "12:00",
  state: "scheduled",
};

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

  it("features a marked announcement once, filters, sorts and paginates safely", () => {
    const items: Announcement[] = [
      {
        ...article,
        slug: "featured",
        featured: true,
        publishedOn: "2026-12-01",
      },
      { ...article, slug: "middle", category: "temple-notices" },
      { ...article, slug: "latest", publishedOn: today },
      { ...article, slug: "draft", status: "draft" },
      { ...article, slug: "future", publishedOn: "2026-12-07" },
    ];
    const first = newsIndex(items, today, {}, 2);
    expect(first.featured?.slug).toBe("featured");
    expect(first.items.map(({ slug }) => slug)).toEqual(["latest"]);
    expect(first.total).toBe(3);
    const second = newsIndex(items, today, { page: "99" }, 2);
    expect(second.page).toBe(2);
    expect(second.featured).toBeUndefined();
    expect(second.items.map(({ slug }) => slug)).toEqual(["middle"]);
    const filtered = newsIndex(items, today, {
      category: "temple-notices",
      q: "  VISITORS ",
    });
    expect(filtered.items.map(({ slug }) => slug)).toEqual(["middle"]);
    expect(
      newsIndex(items, today, { category: "constructor", page: ["9", "1"] })
        .page,
    ).toBe(1);
    expect(
      queryHref("/news", { category: "community", q: "rail & road" }),
    ).toBe("/news?category=community&q=rail+%26+road");
  });

  it("reserves institutional routes and gates custom pages by publication date", () => {
    for (const slug of [
      "reports-tenders",
      "privacy-policy",
      "terms-and-conditions",
      "volunteer",
      "donation-policy",
      "../other",
      "UPPER",
      "bad--name",
    ]) {
      expect(isCustomPageSlug(slug), slug).toBe(false);
    }
    const record = {
      slug: "visitor-information",
      title: "Visitor information",
      summary: "",
      publishedOn: today,
      status: "published",
      blocks: [],
    } as const;
    expect(
      publicCustomPages(today, [
        record,
        { ...record, slug: "privacy-policy" },
        { ...record, slug: "draft", status: "draft" },
        { ...record, slug: "later", publishedOn: "2026-12-07" },
      ]),
    ).toEqual([record]);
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

  it("keeps tender deadlines inclusive and preserves a withdrawn tender", () => {
    const tender = {
      id: "fixture",
      title: "Fixture",
      description: "",
      file: "doc",
      category: "tenders",
      publishedOn: today,
      status: "published",
      deadline: today,
    } as const;
    expect(archiveStatus(tender, today)).toBe("Open");
    expect(archiveStatus(tender, "2026-12-07")).toBe("Closed");
    expect(archiveStatus({ ...tender, state: "withdrawn" }, "2026-12-07")).toBe(
      "Withdrawn",
    );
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

  for (const collection of [events, announcements, customPages]) {
    const slugs = collection.map(({ slug }) => slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(isPublicationSlug(slug), slug).toBe(true);
  }
  for (const entry of customPages)
    expect(isCustomPageSlug(entry.slug), entry.slug).toBe(true);

  for (const collection of [
    events,
    announcements,
    customPages,
    galleryItems,
    devotionalDownloads,
    archiveEntries,
  ]) {
    for (const { publishedOn, status } of collection) {
      if (status === "published")
        expect(
          new Date(`${publishedOn}T00:00:00Z`).toISOString().slice(0, 10),
        ).toBe(publishedOn);
    }
  }
  for (const item of [...announcements, ...events].filter(
    ({ status }) => status === "published",
  )) {
    checkBlocks(item.body);
    if (item.image)
      expect(approvedImage(assets[item.image]), item.image).toBeDefined();
    for (const slug of item.relatedNews ?? [])
      expect(announcements.some((entry) => entry.slug === slug)).toBe(true);
  }
  for (const { attachments, status } of announcements) {
    if (status === "published")
      for (const entry of attachments ?? [])
        expect(getPublicFile(entry.file, "document"), entry.file).toBeDefined();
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
  for (const { file, status } of devotionalDownloads) {
    if (status === "published") expect(getPublicFile(file), file).toBeDefined();
  }
  for (const { file, status, deadline } of archiveEntries) {
    if (status !== "published") continue;
    expect(getPublicFile(file, "document"), file).toBeDefined();
    if (deadline)
      expect(new Date(`${deadline}T00:00:00Z`).toISOString().slice(0, 10)).toBe(
        deadline,
      );
  }
  const liveGallery = galleryItems.filter(
    ({ status }) => status === "published",
  );
  expect(getPublishedGallery("9999-12-31")).toHaveLength(liveGallery.length);
  for (const entry of customPages)
    if (entry.status === "published") checkBlocks(entry.blocks);
  for (const policy of Object.values(policies)) checkBlocks(policy.blocks);
});

it("requires consent for a volunteer email draft and encodes a fixed recipient", () => {
  const details = {
    name: "Test Volunteer",
    email: "visitor@example.com",
    phone: "",
    interest: "Information & visitor guidance",
    availability: "Weekends",
    experience: "",
    message: "",
    consent: false,
  };
  expect(prepareVolunteerDraft(details).kind).toBe("invalid");
  const result = prepareVolunteerDraft({ ...details, consent: true });
  if (result.kind !== "ready") throw new Error("Expected an email draft");
  const url = new URL(result.href);
  expect(url.protocol + url.pathname).toBe(site.emailHref);
  expect(url.searchParams.get("body")).toContain(
    "Area of interest: Information & visitor guidance",
  );
  expect(url.searchParams.get("body")).not.toContain("Phone:");
});
