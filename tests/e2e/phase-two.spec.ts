import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { institutionalRoutes, routes } from "../../src/config/navigation";
import { site } from "../../src/config/site";

test("presents homepage sections in order and offers six valid visitor shortcuts", async ({
  page,
  request,
}) => {
  await page.goto("/");
  const main = page.getByRole("main");
  await expect(main.getByRole("heading", { level: 2 })).toHaveText([
    "Welcome to the Peeth",
    "Darshan and Daily Worship",
    routes.trust.label,
    "Festivals and Upcoming Events",
    "Puja and Seva",
    "Contribute to the Service of Maa Bhramari Devi",
    routes.news.label,
    routes.gallery.label,
    "Seek the Blessings of Maa",
    "Location and Contact",
  ]);

  const shortcuts = main.getByRole("navigation", {
    name: "Essential visit information",
  });
  await expect(shortcuts.getByRole("link")).toHaveText([
    routes.timings.label,
    "Puja & Seva",
    "Donate",
    routes.visit.label,
    "Upcoming Events",
    routes.contact.label,
  ]);
  const paths = await main
    .locator("a[href^='/']")
    .evaluateAll((links) =>
      Array.from(new Set(links.map((link) => link.getAttribute("href")!))),
    );
  const responses = await Promise.all(paths.map((href) => request.get(href)));
  for (const response of responses)
    expect(response.status(), response.url()).toBe(200);
});

test("offers clear fallbacks while images, schedules and published updates are unavailable", async ({
  page,
}) => {
  await page.goto("/");
  const main = page.getByRole("main");
  await expect(
    main.getByRole("heading", { name: site.displayName }),
  ).toBeVisible();
  await expect(
    main.getByRole("heading", { name: "Important Notices" }),
  ).toHaveCount(0);
  await expect(
    main.getByRole("button", { name: "Next photograph" }),
  ).toHaveCount(0);
  await expect(
    main.getByText(
      "Please contact the Trust for current darshan and worship timings",
    ),
  ).toBeVisible();
  await expect(
    main.getByText("There are currently no published events."),
  ).toBeVisible();
  await expect(
    main.getByText("There are currently no published announcements."),
  ).toBeVisible();
  await expect(
    main.getByText("There are currently no published photographs."),
  ).toBeVisible();
  await expect(
    main.getByRole("link", { name: "Email the Trust" }),
  ).toHaveAttribute("href", site.emailHref);
  await expect(
    main.getByRole("link", { name: "Search address on map" }),
  ).toHaveAttribute("href", site.mapSearchUrl);
  await expect(main.locator("form, iframe")).toHaveCount(0);
});

test("links the About index to the canonical history and identifies religious traditions and references", async ({
  page,
  request,
}) => {
  await page.goto(routes.about.href);
  await page
    .getByRole("main")
    .getByRole("link", { name: routes.history.label })
    .click();
  await expect(page).toHaveURL(routes.history.href);
  const main = page.getByRole("main");
  await expect(
    main.getByText(
      "According to the Shakti Peeth tradition, Trisrota is associated with Mata Sati’s left foot.",
      { exact: false },
    ),
  ).toBeVisible();
  await expect(
    main.getByText("near Jalpeshvar and Satkura", { exact: false }),
  ).toBeVisible();
  await expect(
    main.getByRole("heading", { name: "Bhairava Ishvara" }),
  ).toBeVisible();
  await expect(
    main.getByRole("heading", { name: "Magh Purnima at Bodaganj" }),
  ).toBeVisible();
  await expect(
    main
      .getByRole("region", { name: "Sources and Further Reading" })
      .getByRole("link"),
  ).toHaveCount(5);
  const contents = main.getByRole("navigation", { name: "On this page" });
  await contents
    .getByRole("link", { name: "Sources and further reading" })
    .click();
  await expect(page).toHaveURL(routes.history.href + "#references");
  expect((await request.get("/about/history")).status()).toBe(404);
});

test("shows the approved Trust identity and clearly marks pending institutional details", async ({
  page,
}) => {
  await page.goto(routes.trust.href);
  const main = page.getByRole("main");
  await expect(main.getByText(site.name, { exact: true })).toBeVisible();
  await expect(
    main.getByText(site.registrationNumber, { exact: true }),
  ).toBeVisible();
  await expect(
    main.getByText(String(site.established), { exact: true }),
  ).toBeVisible();
  await expect(main.getByText(site.address, { exact: true })).toBeVisible();
  await expect(
    main.getByText(
      "The Trust’s mission, vision and objectives will be shared after approval.",
    ),
  ).toBeVisible();
  await main
    .getByRole("link", { name: routes.trustees.label, exact: true })
    .click();
  await expect(page).toHaveURL(routes.trustees.href);
  await expect(
    main.getByText(
      "Trustee profiles will be shared after approval by the Trust.",
      { exact: false },
    ),
  ).toBeVisible();
  await expect(
    main
      .getByRole("navigation", { name: "Breadcrumb" })
      .getByRole("link", { name: routes.about.label }),
  ).toBeVisible();
});

test("fits the five institutional pages at 320px and passes their automated accessibility checks", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 900 });
  for (const key of institutionalRoutes) {
    const { href, label } = routes[key];
    await page.goto(href);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(label);
    await page.evaluate(() => document.fonts.ready);
    const width = await page.evaluate(
      () => document.documentElement.scrollWidth,
    );
    expect(width, href).toBeLessThanOrEqual(320);
    const audit = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(audit.violations, href).toEqual([]);
  }
});
