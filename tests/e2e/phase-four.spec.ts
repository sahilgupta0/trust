import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { publicationRoutes, routes } from "../../src/config/navigation";

test("renders all media routes at 320px with healthy links and assets", async ({
  page,
  request,
}) => {
  await page.setViewportSize({ width: 320, height: 880 });
  const paths = new Set<string>();
  const failures: string[] = [];
  page.on("response", (response) => {
    if (response.status() >= 400) failures.push(response.url());
  });
  page.on("pageerror", (error) => failures.push(error.message));

  for (const key of publicationRoutes) {
    const { href, label } = routes[key];
    await page.goto(href);
    const main = page.getByRole("main");
    await expect(main.getByRole("heading", { level: 1 })).toHaveText(label);
    const width = await page.evaluate(async () => {
      await document.fonts.ready;
      return document.documentElement.scrollWidth;
    });
    expect(width, href).toBeLessThanOrEqual(320);
    const links = await main
      .locator("a[href^='/'], img[src^='/'], source[src^='/']")
      .evaluateAll((elements) =>
        elements.map(
          (element) =>
            (element.getAttribute("href") ?? element.getAttribute("src"))!,
        ),
      );
    for (const link of links) paths.add(link);
  }

  const responses = await Promise.all(
    Array.from(paths, (path) => request.get(path)),
  );
  for (const response of responses)
    expect(response.status(), response.url()).toBe(200);
  expect(failures).toEqual([]);
});

test("shows honest publication states and returns 404 for unpublished detail routes", async ({
  page,
  request,
}) => {
  const main = page.getByRole("main");
  await page.goto(routes.media.href);
  for (const key of ["events", "gallery"] as const) {
    await expect(
      main.getByRole("link", { name: routes[key].label, exact: true }),
    ).toHaveAttribute("href", routes[key].href);
  }
  await page.goto(routes.events.href);
  await expect(
    main.getByRole("heading", { name: "Upcoming and Ongoing Events" }),
  ).toBeVisible();
  await expect(main.getByText("No past events are published.")).toBeVisible();
  expect(
    (await request.get(routes.events.href + "/unpublished-page")).status(),
  ).toBe(404);
});

test("shows gallery captions, a separate credits disclosure, and the selected photo", async ({
  page,
}) => {
  const photoCount = 10;
  await page.goto(routes.gallery.href);
  const gallery = page.getByRole("list", { name: "Gallery photographs" });
  const photos = gallery.getByRole("img");
  await expect(
    page.getByRole("navigation", { name: "Gallery categories" }),
  ).toHaveCount(0);
  await expect(photos).toHaveCount(photoCount);
  for (const photo of await photos.all()) {
    await photo.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        photo.evaluate((element: HTMLImageElement) => element.naturalWidth),
      )
      .toBeGreaterThan(0);
  }
  await expect(gallery.getByRole("link")).toHaveCount(photoCount);
  await expect(gallery.locator("figcaption")).toHaveCount(photoCount);

  const shrine = gallery.getByRole("link", {
    name: /View larger.*Devi shrine/,
  });
  await shrine.click();
  const viewer = page.getByRole("dialog");
  await expect(viewer.getByRole("status")).toContainText(
    `Photograph 1 of ${photoCount}`,
  );
  await expect(viewer.locator("figcaption")).toHaveText(
    "Maa Bhramari Devi shrine at Bodaganj",
  );
  await expect(viewer.getByRole("link")).toHaveCount(0);
  await page.keyboard.press("ArrowRight");
  await expect(viewer.getByRole("status")).toContainText(
    `Photograph 2 of ${photoCount}`,
  );
  await page.keyboard.press("Escape");
  await expect(viewer).toBeHidden();
  await expect(shrine).toBeFocused();

  const credits = page.locator("details").filter({ hasText: "Photo credits" });
  await expect(credits.getByRole("link", { name: /^CC BY/ })).toHaveCount(0);
  await credits.locator("summary").press("Enter");
  await expect(credits.getByRole("link", { name: /^CC BY/ })).toHaveCount(
    photoCount,
  );
  await expect(
    credits.getByRole("link", { name: "Wikimapia.org" }),
  ).toHaveCount(4);
  await expect(
    credits.getByRole("link", { name: /Wikimedia Commons for Archival view/ }),
  ).toHaveAttribute(
    "href",
    "https://commons.wikimedia.org/wiki/File:CO-JOINED_UNIQUE_TREE.jpg",
  );

  await page.goto(routes.gallery.href + "?category=nearby");
  await expect(photos).toHaveCount(photoCount);
  await expect(
    gallery.getByText("Jalpesh Shiva Temple entrance, Maynaguri"),
  ).toBeVisible();
});

test("passes mobile accessibility checks on the editorial pages", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const key of publicationRoutes) {
    await page.goto(routes[key].href);
    const audit = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(audit.violations, key).toEqual([]);
  }
});
