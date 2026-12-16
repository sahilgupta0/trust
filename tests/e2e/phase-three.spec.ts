import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { routes } from "../../src/config/navigation";
import { site } from "../../src/config/site";

const serviceRoutes = [
  "timings",
  "pujas",
  "donations",
  "visit",
  "faqs",
] as const;
const rules = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

test("renders and links the five service pages at 320px", async ({
  page,
  request,
}) => {
  await page.setViewportSize({ width: 320, height: 900 });
  const paths = new Set<string>();
  for (const key of serviceRoutes) {
    const { href, label } = routes[key];
    await page.goto(href);
    const main = page.getByRole("main");
    await expect(main.getByRole("heading", { level: 1 })).toHaveText(label);
    if (key !== "faqs") {
      await expect(
        main.getByRole("heading", { level: 2 }).first(),
      ).toBeVisible();
    }
    const width = await page.evaluate(async () => {
      await document.fonts.ready;
      return document.documentElement.scrollWidth;
    });
    expect(width, href).toBeLessThanOrEqual(320);
    const links = await main
      .locator("a[href^='/']")
      .evaluateAll((items) => items.map((item) => item.getAttribute("href")!));
    for (const link of links) paths.add(link);
  }
  const responses = await Promise.all(
    Array.from(paths, (path) => request.get(path)),
  );
  for (const response of responses)
    expect(response.status(), response.url()).toBe(200);
});

test("publishes the regular opening hours and puja observances", async ({
  page,
}) => {
  const main = page.getByRole("main");
  await page.goto(routes.timings.href);
  await expect(
    main.getByRole("row", { name: "Temple opening hours 10:00 AM to 6:00 PM" }),
  ).toBeVisible();
  await main.getByRole("link", { name: routes.pujas.label }).click();
  await expect(
    main.getByText("Daily puja is performed for Maa Bhramari Devi."),
  ).toBeVisible();
  await expect(main.getByText("Tuesdays and Saturdays")).toBeVisible();
  await expect(
    main.getByText("Major puja and seva take place on these days."),
  ).toBeVisible();
  await expect(
    main.getByText(/Prasad is distributed on the full moon/),
  ).toBeVisible();
  await expect(
    main.getByText("Special puja is held during Navaratri."),
  ).toBeVisible();
  await expect(
    main.getByRole("link", { name: /Siliguri Times report/ }),
  ).toHaveAttribute("href", /^https:\/\/siliguritimes\.com\//);
});

test("combines the visitor information on one page and redirects the former travel page", async ({
  page,
}) => {
  await page.goto(routes.visit.href);
  const main = page.getByRole("main");
  await expect(main.getByRole("heading", { level: 2 })).toHaveText([
    "Pilgrim Guide",
    "Temple Location",
    "Travel by Road, Rail or Air",
    "Visitor Guidelines",
    "Accessibility and Facilities",
    "Bhakt Niwas",
    "Visiting Jalpesh Shiva Temple",
  ]);
  await expect(main.getByText(/Check Bhakt Niwas availability/)).toBeVisible();
  await expect(main.locator("form, a[href^='mailto:']")).toHaveCount(0);
  await main.getByRole("link", { name: "How to Reach" }).click();
  await expect(page).toHaveURL(routes.visit.href + "#travel-options");
  await page.goto(routes.visit.href + "/how-to-reach");
  await expect(page).toHaveURL(routes.visit.href + "#travel-options");
});

test("opens the temple listing and directions in new tabs", async ({
  page,
  context,
}) => {
  await context.route("https://www.google.com/maps/**", (route) =>
    route.fulfill({
      contentType: "text/html",
      body: "<title>Test maps destination</title>",
    }),
  );
  await page.goto(routes.visit.href);
  const main = page.getByRole("main");
  await expect(main.getByText(site.mapLocation.plusCode)).toBeVisible();
  await expect(main.getByText(/Belakoba \(BLK\)/)).toBeVisible();
  await expect(main.getByText(/Bagdogra Airport \(IXB\)/)).toBeVisible();
  const mapLinks = page.locator('a[href^="https://www.google.com/maps/"]');
  const mapsCount = await mapLinks.count();
  expect(mapsCount).toBe(9);
  for (const link of await mapLinks.all()) {
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", /noopener/);
    const url = new URL((await link.getAttribute("href"))!);
    expect(url.searchParams.get("api")).toBe("1");
    if (url.pathname === "/maps/search/") {
      expect(url.searchParams.get("query_place_id")).toBe(
        site.mapLocation.placeId,
      );
      expect(url.searchParams.get("query")).toBe(site.mapLocation.name);
    } else {
      expect(url.pathname).toBe("/maps/dir/");
      expect(url.searchParams.get("destination_place_id")).toBe(
        site.mapLocation.placeId,
      );
      expect(url.searchParams.get("destination")).toBe(site.mapLocation.name);
      expect(url.searchParams.get("travelmode")).toBe("driving");
    }
  }
  for (const name of [
    /Temple on Google Maps/,
    "Directions from Belakoba Station",
  ]) {
    const link = main.getByRole("link", { name });
    const destination = await link.getAttribute("href");
    const [popup] = await Promise.all([
      page.waitForEvent("popup"),
      link.click(),
    ]);
    await expect(popup).toHaveURL(destination!);
    await expect(page).toHaveURL(routes.visit.href);
    await popup.close();
  }
});

test("offers a direct email link when JavaScript is disabled", async ({
  browser,
  baseURL,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    baseURL,
  });
  try {
    const page = await context.newPage();
    await page.goto(routes.visit.href);
    const main = page.getByRole("main");
    await expect(
      page.getByRole("contentinfo").getByRole("link", { name: site.email }),
    ).toHaveAttribute("href", site.emailHref);
    await expect(main.locator("form")).toHaveCount(0);
  } finally {
    await context.close();
  }
});

test("shows 16 FAQ questions and opens only one answer at a time by keyboard or mouse", async ({
  page,
}) => {
  await page.goto(routes.faqs.href);
  const main = page.getByRole("main");
  const questions = main.locator("details > summary");
  const openAnswers = main.locator("details[open]");
  await expect(questions).toHaveCount(16);
  await expect(main.getByText("Browse by Topic")).toHaveCount(0);
  await expect(main.getByRole("heading", { level: 2 })).toHaveCount(0);
  await expect(openAnswers).toHaveCount(0);

  const hoursQuestion = questions.filter({
    hasText: "What are the temple opening hours?",
  });
  const hoursAnswer = main.getByText(
    "The temple is open daily from 10:00 AM to 6:00 PM IST.",
  );
  await hoursQuestion.press("Enter");
  await expect(hoursAnswer).toBeVisible();
  await expect(openAnswers).toHaveCount(1);
  await expect(hoursQuestion).toBeFocused();
  await hoursQuestion.press("Space");
  await expect(hoursAnswer).toBeHidden();
  await expect(openAnswers).toHaveCount(0);

  await questions.filter({ hasText: "When is prasad distributed?" }).click();
  await expect(
    main.getByText("Prasad is distributed on the full moon", { exact: false }),
  ).toBeVisible();

  for (const [question, answer] of [
    [
      "How can I arrange a particular puja or take part in seva?",
      "the date of your visit",
    ],
    [
      "Can I visit Jalpesh Shiva Temple on the same trip?",
      "West Bengal Tourism",
    ],
    [
      "When was the Trust established, and how is it registered?",
      site.registrationNumber,
    ],
  ]) {
    await questions.getByText(question, { exact: true }).click();
    await expect(main.getByText(answer, { exact: false })).toBeVisible();
    await expect(openAnswers).toHaveCount(1);
  }
});

test("passes accessible mobile checks on the service pages", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const { href } of [
    routes.visit,
    routes.timings,
    routes.pujas,
    routes.donations,
    routes.faqs,
  ]) {
    await page.goto(href);
    const audit = await new AxeBuilder({ page }).withTags(rules).analyze();
    expect(audit.violations, href).toEqual([]);
  }
});
