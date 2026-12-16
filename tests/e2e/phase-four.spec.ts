import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { publicationRoutes, routes } from "../../src/config/navigation";
import { site } from "../../src/config/site";

test("renders all media and information routes at 320px with healthy links and assets", async ({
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
  for (const key of ["events", "news", "gallery", "downloads"] as const) {
    await expect(
      main.getByRole("link", { name: routes[key].label, exact: true }),
    ).toHaveAttribute("href", routes[key].href);
  }
  await page.goto(routes.events.href);
  await expect(
    main.getByRole("heading", { name: "Upcoming and Ongoing Events" }),
  ).toBeVisible();
  await expect(main.getByText("No past events are published.")).toBeVisible();
  await page.goto(routes.gallery.href + "?category=history");
  await expect(
    main.getByText("There are currently no published photographs."),
  ).toBeVisible();
  await expect(main.getByRole("img")).toHaveCount(0);
  await page.goto(routes.downloads.href);
  await expect(
    main.getByText(
      "There are currently no published audio recordings or downloads.",
    ),
  ).toBeVisible();
  await expect(main.locator("audio, a[download]")).toHaveCount(0);
  await page.goto(routes.reports.href);
  await expect(
    main.getByText("There are currently no published reports or tenders."),
  ).toBeVisible();
  await expect(main.locator("a[download]")).toHaveCount(0);

  for (const key of ["events", "news", "more"] as const) {
    expect(
      (await request.get(routes[key].href + "/unpublished-page")).status(),
      key,
    ).toBe(404);
  }
});

test("labels each policy as draft and keeps the current policy templates navigable", async ({
  page,
}) => {
  for (const [key, heading] of [
    ["privacy", "Retention and Security"],
    ["terms", "Donations and Online Services"],
    ["donationPolicy", "Refunds and Cancellations"],
  ] as const) {
    await page.goto(routes[key].href);
    const main = page.getByRole("main");
    await expect(
      main.getByText("Draft for Trust and legal review"),
    ).toBeVisible();
    await expect(main.getByRole("heading", { name: heading })).toBeVisible();
    await expect(
      main
        .getByRole("navigation", { name: "Breadcrumb" })
        .getByRole("link", { name: routes.more.label }),
    ).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      /noindex/,
    );
  }
});

test("validates a volunteer email draft and leaves delivery to the visitor", async ({
  page,
}) => {
  await page.goto(routes.volunteer.href);
  const form = page.getByRole("form", { name: "Prepare a volunteering email" });
  const submit = form.getByRole("button", { name: "Prepare Volunteer Email" });
  const posts: string[] = [];
  page.on("request", (request) => {
    if (request.method() !== "GET") posts.push(request.url());
  });
  await submit.click();
  await expect(form.getByLabel("Area of interest")).toHaveAttribute(
    "aria-invalid",
    "true",
  );
  await expect(form.getByLabel("Phone", { exact: false })).toHaveCount(0);
  await expect(page.locator(":focus")).toContainText("Check these details");
  await form.getByLabel("Full name").fill("Test Visitor");
  await form.getByLabel("Email", { exact: true }).fill("visitor@example.com");
  await form.getByLabel("Area of interest").fill("Visitor information");
  await form.getByLabel("Availability").fill("Weekends");
  await form.getByRole("checkbox").check();
  await submit.click();
  await expect(form.getByRole("status")).toContainText("review and send it");
  const href = await form
    .getByRole("link", { name: "Open Draft in Email App" })
    .getAttribute("href");
  const uri = new URL(href!);
  expect(uri.protocol + uri.pathname).toBe(site.emailHref);
  expect(uri.searchParams.get("subject")).toBe("Volunteering interest");
  expect(uri.searchParams.get("body")).toContain(
    "Area of interest: Visitor information",
  );
  expect(posts).toEqual([]);
  expect(
    await page.evaluate(() => [localStorage.length, sessionStorage.length]),
  ).toEqual([0, 0]);
});

test("provides a direct volunteering email link without JavaScript", async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    baseURL,
  });
  try {
    const page = await context.newPage();
    await page.goto(routes.volunteer.href);
    const main = page.getByRole("main");
    await expect(main.getByRole("link", { name: site.email })).toHaveAttribute(
      "href",
      site.emailHref,
    );
    await expect(main.locator("form")).toHaveCount(0);
  } finally {
    await context.close();
  }
});

test("passes mobile accessibility checks on the editorial and public information pages", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const key of [
    "media",
    "events",
    "news",
    "gallery",
    "downloads",
    "more",
    "reports",
    "volunteer",
    "privacy",
    "terms",
    "donationPolicy",
  ] as const) {
    await page.goto(routes[key].href);
    if (key === "volunteer")
      await page
        .getByRole("button", { name: "Prepare Volunteer Email" })
        .click();
    const audit = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(audit.violations, key).toEqual([]);
  }
});
