import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { routes } from "../../src/config/navigation";
import { site } from "../../src/config/site";

test("opens every configured route and rejects unknown pages", async ({
  request,
}) => {
  const responses = await Promise.all(
    Object.values(routes).map(({ href }) => request.get(href)),
  );
  for (const response of responses) {
    expect(response.status(), response.url()).toBe(200);
  }

  expect(
    (await request.get("/more-information/unpublished-page")).status(),
  ).toBe(404);
});

test("moves through desktop dropdowns with the keyboard and lands on the canonical history route", async ({
  page,
}) => {
  await page.goto("/");
  const primary = page.getByRole("navigation", {
    name: "Primary",
    exact: true,
  });
  const about = primary.getByRole("button", { name: "About Us submenu" });
  await about.focus();
  await page.keyboard.press("Enter");
  await expect(about).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Tab");
  await expect(
    primary.getByRole("link", { name: "About the Peeth", exact: true }),
  ).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(about).toHaveAttribute("aria-expanded", "false");
  await expect(about).toBeFocused();
  await page.keyboard.press("Enter");
  await page.getByRole("heading", { level: 1 }).click();
  await expect(about).toHaveAttribute("aria-expanded", "false");
  await about.click();
  await primary
    .getByRole("link", { name: "History of the Peeth" })
    .last()
    .click();
  await expect(page).toHaveURL(routes.history.href);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    routes.history.label,
  );
  await expect(
    primary.getByRole("link", { name: routes.history.label }),
  ).toHaveAttribute("aria-current", "page");
});

for (const width of [320, 390, 768, 1024, 1200, 1440]) {
  test(`fits the home and contact pages at ${width}px with healthy resources`, async ({
    page,
  }) => {
    const failures: string[] = [];
    page.on("pageerror", (error) => failures.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error")
        failures.push(`${message.text()} (${message.location().url})`);
    });
    page.on("response", (response) => {
      if (response.status() >= 400) failures.push(response.url());
    });
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      site.displayName,
    );

    const primary = page.getByRole("navigation", {
      name: "Primary",
      exact: true,
    });
    if (width >= 1200) {
      await expect(
        primary.getByRole("link", { name: "Home", exact: true }),
      ).toBeVisible();
      await expect(
        primary.getByRole("button", { name: "Menu", exact: true }),
      ).toHaveCount(0);
    } else {
      await expect(
        primary.getByRole("button", { name: "Menu", exact: true }),
      ).toBeVisible();
    }

    for (const href of [routes.home.href, routes.contact.href]) {
      if (href !== "/") await page.goto(href);
      await page.evaluate(() => document.fonts.ready);
      const scrollWidth = await page.evaluate(
        () => document.documentElement.scrollWidth,
      );
      expect(scrollWidth).toBeLessThanOrEqual(width);
    }

    await expect(
      page.locator("main").getByRole("link", { name: site.email }),
    ).toHaveAttribute("href", site.emailHref);
    await expect(
      page
        .getByRole("contentinfo")
        .getByRole("link", { name: "Search address on map" }),
    ).toHaveAttribute("href", site.mapSearchUrl);
    expect(failures).toEqual([]);
  });
}

test("navigates mobile disclosures, restores focus on Escape, and shows breadcrumbs", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto("/");
  const primary = page.getByRole("navigation", {
    name: "Primary",
    exact: true,
  });
  const menu = primary.getByRole("button", { name: "Menu", exact: true });
  await menu.press("Enter");
  const visit = primary.getByRole("button", {
    name: "Plan Your Visit submenu",
  });
  await visit.press("Enter");
  const contact = primary.getByRole("link", { name: routes.contact.label });
  await expect(contact).toBeVisible();
  await contact.press("Escape");
  await expect(visit).toBeFocused();
  await expect(visit).toHaveAttribute("aria-expanded", "false");
  await visit.press("Escape");
  await expect(menu).toBeFocused();
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await menu.press("Enter");
  await visit.press("Enter");
  await contact.click();
  await expect(page).toHaveURL(routes.contact.href);
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await expect(
    page
      .getByRole("navigation", { name: "Breadcrumb" })
      .getByRole("link", { name: routes.visit.label }),
  ).toBeVisible();
});

test("offers a keyboard skip link", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();
});

test("makes online donation availability explicit without accepting payments", async ({
  page,
}) => {
  await page.goto("/");
  const primary = page.getByRole("navigation", {
    name: "Primary",
    exact: true,
  });
  await primary.getByRole("link", { name: routes.donate.label }).click();
  await expect(page).toHaveURL(routes.donate.href);
  await expect(
    page.getByText("Online donations are currently unavailable.", {
      exact: false,
    }),
  ).toBeVisible();
  await expect(page.locator("main form")).toHaveCount(0);
});

test("passes automated WCAG checks on the home, expanded mobile menu and contact pages", async ({
  page,
}) => {
  await page.goto("/");
  const rules = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
  const audit = async () =>
    (await new AxeBuilder({ page }).withTags(rules).analyze()).violations;

  expect(await audit()).toEqual([]);
  await page.setViewportSize({ width: 390, height: 844 });
  const primary = page.getByRole("navigation", {
    name: "Primary",
    exact: true,
  });
  await primary.getByRole("button", { name: "Menu", exact: true }).click();
  await primary.getByRole("button", { name: "About Us submenu" }).click();
  expect(await audit()).toEqual([]);
  await page.goto(routes.contact.href);
  expect(await audit()).toEqual([]);
});
