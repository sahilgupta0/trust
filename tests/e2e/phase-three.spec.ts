import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { routes } from "../../src/config/navigation";
import { site } from "../../src/config/site";

const serviceRoutes = [
  "worship",
  "timings",
  "pujas",
  "sevas",
  "donations",
  "purposes",
  "donate",
  "receipts",
  "visit",
  "guide",
  "guidelines",
  "travel",
  "accommodation",
  "location",
  "contact",
  "enquiry",
  "faqs",
] as const;
const rules = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

test("renders and links the seventeen service pages at 320px", async ({
  page,
  request,
}) => {
  await page.setViewportSize({ width: 320, height: 900 });
  const paths = new Set<string>();
  for (const key of serviceRoutes) {
    const { href, label } = routes[key];
    await page.goto(href);
    const main = page.getByRole("main");
    await expect(main.getByRole("heading", { level: 1 })).toHaveText(
      key === "donate" ? "Donate Online" : label,
    );
    await expect(main.getByRole("heading", { level: 2 }).first()).toBeVisible();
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

test("shows unconfirmed darshan and room arrangements and routes enquiries by category", async ({
  page,
}) => {
  await page.goto(routes.timings.href);
  const main = page.getByRole("main");
  await expect(
    main.getByText("India Standard Time (Asia/Kolkata)", { exact: false }),
  ).toBeVisible();
  await expect(
    main.getByText(
      "Please contact the Trust for current darshan and worship timings before travelling.",
    ),
  ).toBeVisible();
  await main.getByRole("link", { name: "Ask About Darshan Timings" }).click();
  await expect(main.getByLabel("Enquiry category")).toHaveValue("darshan");

  await page.goto(routes.pujas.href);
  await main
    .getByRole("link", { name: "Enquire About Puja", exact: true })
    .click();
  await expect(main.getByLabel("Enquiry category")).toHaveValue("puja");

  await page.goto(routes.accommodation.href);
  await expect(
    main.getByText(
      "Please contact the Trust for the latest information regarding accommodation arrangements.",
    ),
  ).toBeVisible();
  await expect(main.locator("form")).toHaveCount(0);
  await main.getByRole("link", { name: "Enquire About Accommodation" }).click();
  await expect(main.getByLabel("Enquiry category")).toHaveValue(
    "accommodation",
  );
});

test("offers address-based road directions for each verified regional arrival point", async ({
  page,
}) => {
  await page.goto(routes.travel.href);
  const main = page.getByRole("main");
  const sections = ["By Road", "By Train", "By Air"];
  await expect(
    main.getByRole("heading", { level: 2 }).allTextContents(),
  ).resolves.toEqual([...sections, "Related information"]);
  for (const name of [
    "Jalpaiguri",
    "Siliguri",
    "New Jalpaiguri Junction",
    "Jalpaiguri Road Station",
    "Bagdogra Airport",
  ]) {
    const href = await main
      .getByRole("link", { name: "Directions from " + name, exact: true })
      .getAttribute("href");
    const url = new URL(href!);
    expect(url.searchParams.get("destination")).toBe(site.address);
    expect(url.searchParams.get("origin")).toBeTruthy();
  }
  await expect(main.locator("iframe")).toHaveCount(0);
});

test("prepares an email draft after validation and does not submit or persist form data", async ({
  page,
}) => {
  await page.goto(routes.enquiry.href + "?category=seva");
  const form = page.getByRole("form", { name: "Prepare an enquiry email" });
  const submit = form.getByRole("button", { name: "Prepare Email Draft" });
  const outgoing: string[] = [];
  page.on("request", (request) => {
    if (request.method() !== "GET") outgoing.push(request.method());
  });
  await expect(form.getByLabel("Enquiry category")).toHaveValue("seva");
  await submit.click();
  await expect(form.getByLabel("Full name")).toHaveAttribute(
    "aria-invalid",
    "true",
  );
  await expect(
    form.getByText("Your draft is ready.", { exact: false }),
  ).toHaveCount(0);
  await expect(page.locator(":focus")).toContainText("Check these details");

  await form.getByLabel("Full name").fill("Test Visitor");
  await form.getByLabel("Email", { exact: true }).fill("visitor@example.com");
  await form.getByLabel("Subject").fill("Question about seva");
  await form.getByLabel("Message").fill("Can I enquire about seva?");
  await form.getByRole("checkbox").check();
  await submit.click();
  await expect(form.getByRole("status")).toContainText(
    "Open your email app to review and send it.",
  );
  await expect(page.locator(":focus")).toContainText("Open Draft in Email App");
  const href = await form
    .getByRole("link", { name: "Open Draft in Email App" })
    .getAttribute("href");
  const url = new URL(href!);
  expect(url.protocol + url.pathname).toBe(site.emailHref);
  expect(url.searchParams.get("subject")).toBe("[Seva] Question about seva");
  expect(url.searchParams.get("body")).toContain("Email: visitor@example.com");
  expect(outgoing).toEqual([]);
  expect(
    await page.evaluate(() => [localStorage.length, sessionStorage.length]),
  ).toEqual([0, 0]);
  await expect(page).toHaveURL(routes.enquiry.href + "?category=seva");
  await form.getByLabel("Subject").fill("Revised question");
  await expect(
    form.getByRole("link", { name: "Open Draft in Email App" }),
  ).toHaveCount(0);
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
    await page.goto(routes.enquiry.href);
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

test("opens and closes FAQ answers with the keyboard", async ({ page }) => {
  await page.goto(routes.faqs.href);
  const main = page.getByRole("main");
  await main
    .getByRole("navigation", { name: "Browse by Topic" })
    .getByRole("link", { name: "Darshan" })
    .click();
  await expect(page).toHaveURL(routes.faqs.href + "#faq-darshan");
  const question = main
    .locator("summary")
    .getByText("How can I confirm darshan timings?");
  await question.locator("..").press("Enter");
  await expect(
    main
      .getByRole("region", { name: "Darshan" })
      .getByRole("link", { name: routes.timings.label }),
  ).toBeVisible();
  await question.locator("..").press("Space");
  await expect(
    main
      .getByRole("region", { name: "Darshan" })
      .getByRole("link", { name: routes.timings.label }),
  ).toHaveCount(0);
});

test("passes accessible mobile checks on representative service pages and enquiry errors", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const { href } of [
    routes.visit,
    routes.timings,
    routes.travel,
    routes.donate,
    routes.enquiry,
    routes.faqs,
  ]) {
    await page.goto(href);
    if (href === routes.enquiry.href)
      await page.getByRole("button", { name: "Prepare Email Draft" }).click();
    const audit = await new AxeBuilder({ page }).withTags(rules).analyze();
    expect(audit.violations, href).toEqual([]);
  }
});
