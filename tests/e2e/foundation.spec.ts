import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { routes } from "../../src/config/navigation";
import { site } from "../../src/config/site";

test("opens every configured route and rejects unknown pages", async ({
  request,
}) => {
  const responses = await Promise.all(
    Object.entries(routes)
      .filter(([key]) => key !== "worship")
      .map(([, { href }]) => request.get(href)),
  );
  for (const response of responses) {
    expect(response.status(), response.url()).toBe(200);
  }

  for (const path of [
    "/about/history",
    "/darshan-puja-seva",
    "/darshan-puja-seva/sevas",
    "/donations/donate",
    "/donations/purposes",
    "/donations/receipts",
    "/plan-your-visit/pilgrim-guide",
    "/plan-your-visit/guidelines",
    "/plan-your-visit/bhakt-niwas",
    "/plan-your-visit/location",
    "/plan-your-visit/contact",
    "/plan-your-visit/enquiry",
    "/events-news-media/news",
    "/events-news-media/news/unpublished-page",
    "/events-news-media/downloads",
    "/more-information",
    "/more-information/reports-tenders",
    "/more-information/volunteer",
    "/more-information/privacy-policy",
    "/more-information/terms-and-conditions",
    "/more-information/donation-policy",
    "/more-information/unpublished-page",
  ]) {
    expect((await request.get(path)).status(), path).toBe(404);
  }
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
  const aboutPanel = page.locator(
    `[id="${await about.getAttribute("aria-controls")}"]`,
  );
  await expect(aboutPanel.getByRole("link")).toHaveText([
    "About the Peeth",
    "About the Trust",
    "Trustees",
  ]);
  await about.press("Escape");
  await primary
    .getByRole("link", { name: routes.history.label, exact: true })
    .click();
  await expect(page).toHaveURL(routes.history.href);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    routes.history.label,
  );
  await expect(
    primary.getByRole("link", { name: routes.history.label, exact: true }),
  ).toHaveAttribute("aria-current", "page");
});

test("groups worship links and opens Plan Your Visit directly on desktop", async ({
  page,
}) => {
  await page.goto("/");
  const primary = page.getByRole("navigation", {
    name: "Primary",
    exact: true,
  });
  const worship = primary.getByRole("button", {
    name: `${routes.worship.label} submenu`,
  });
  await expect(
    primary.getByRole("link", { name: routes.worship.label }),
  ).toHaveCount(0);
  await worship.getByText(routes.worship.label).click();
  await expect(page).toHaveURL("/");
  const panel = page.locator(
    `[id="${await worship.getAttribute("aria-controls")}"]`,
  );
  await expect(panel.getByRole("link")).toHaveText([
    routes.timings.label,
    routes.pujas.label,
  ]);
  await worship.press("Escape");
  await expect(
    primary.getByRole("button", { name: /Plan Your Visit|More.*submenu/ }),
  ).toHaveCount(0);
  await primary
    .getByRole("link", { name: routes.visit.label, exact: true })
    .click();
  await expect(page).toHaveURL(routes.visit.href);
});

test("opens Photos directly from the desktop and mobile menus", async ({
  page,
}) => {
  const primary = page.getByRole("navigation", {
    name: "Primary",
    exact: true,
  });
  const photos = primary.getByRole("link", { name: "Photos", exact: true });

  for (const width of [1440, 320]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    const menu = primary.getByRole("button", { name: "Menu", exact: true });
    if (await menu.isVisible()) await menu.press("Enter");
    await expect(primary.getByRole("link", { name: /^Events/ })).toHaveCount(0);
    await expect(
      primary.getByRole("button", { name: /^(Events|Photos)/ }),
    ).toHaveCount(0);
    await expect(photos).toHaveAttribute("href", routes.gallery.href);
    await photos.press("Enter");
    await expect(page).toHaveURL(routes.gallery.href);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Photos");
  }
});

test("shows hover, press and selected feedback with reduced motion support", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1200, height: 800 });
  const primary = page.getByRole("navigation", {
    name: "Primary",
    exact: true,
  });
  const donations = primary.getByRole("link", {
    name: "Donations",
    exact: true,
  });
  const donationLabel = donations.getByText("Donations", { exact: true });

  for (const reducedMotion of ["no-preference", "reduce"] as const) {
    await page.emulateMedia({ reducedMotion });
    await page.goto("/");
    await donations.hover();
    await expect(donations).not.toHaveCSS(
      "background-color",
      "rgba(0, 0, 0, 0)",
    );
    await expect(donationLabel).toHaveCSS(
      "translate",
      reducedMotion === "reduce" ? "none" : /-2px/,
    );
    await page.mouse.down();
    await expect(donations).toHaveCSS(
      "scale",
      reducedMotion === "reduce" ? "none" : "0.96",
    );
    await page.mouse.up();
    await expect(page).toHaveURL(routes.donations.href);
    await page.getByRole("heading", { level: 1 }).hover();
    await expect(donations).toHaveAttribute("aria-current", "page");
    await expect(donations).not.toHaveCSS(
      "background-color",
      "rgba(0, 0, 0, 0)",
    );
    await expect(donationLabel).toHaveCSS("translate", "none");

    const about = primary.getByRole("button", { name: "About Us submenu" });
    await about.click();
    const peeth = primary.getByRole("link", {
      name: "About the Peeth",
      exact: true,
    });
    await peeth.hover();
    await expect(peeth).not.toHaveCSS("box-shadow", "none");
    await expect(peeth.getByText("About the Peeth", { exact: true })).toHaveCSS(
      "translate",
      reducedMotion === "reduce" ? "none" : /4px/,
    );
  }
});

for (const width of [320, 390, 768, 1024, 1200, 1440]) {
  test(`fits the home and visit pages at ${width}px with healthy resources`, async ({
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
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      site.displayName,
    );
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      site.name,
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

    for (const href of [routes.home.href, routes.visit.href]) {
      if (href !== "/") await page.goto(href);
      await page.evaluate(() => document.fonts.ready);
      const scrollWidth = await page.evaluate(
        () => document.documentElement.scrollWidth,
      );
      expect(scrollWidth).toBeLessThanOrEqual(width);
    }

    await expect(
      page.getByRole("contentinfo").getByRole("link", { name: site.email }),
    ).toHaveAttribute("href", site.emailHref);
    await expect(
      page
        .getByRole("contentinfo")
        .getByRole("link", { name: /Temple on Google Maps/ }),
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
  const worship = primary.getByRole("button", {
    name: `${routes.worship.label} submenu`,
  });
  await worship.getByText(routes.worship.label).click();
  await expect(page).toHaveURL("/");
  const timings = primary.getByRole("link", { name: routes.timings.label });
  await expect(timings).toBeVisible();
  await timings.press("Escape");
  await expect(worship).toBeFocused();
  await expect(worship).toHaveAttribute("aria-expanded", "false");
  await worship.press("Escape");
  await expect(menu).toBeFocused();
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await menu.press("Enter");
  await expect(
    primary.getByRole("button", { name: "Plan Your Visit submenu" }),
  ).toHaveCount(0);
  await primary.getByRole("link", { name: routes.visit.label }).click();
  await expect(page).toHaveURL(routes.visit.href);
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await expect(
    page
      .getByRole("navigation", { name: "Breadcrumb" })
      .getByText(routes.visit.label),
  ).toHaveAttribute("aria-current", "page");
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
  const donation = primary.getByRole("link", {
    name: routes.donations.label,
    exact: true,
  });
  await expect(donation).toHaveCount(1);
  await expect(
    primary.getByRole("button", { name: "Donations submenu" }),
  ).toHaveCount(0);
  await donation.click();
  await expect(page).toHaveURL(routes.donations.href);
  await expect(
    page.getByText("Online donations are currently unavailable.", {
      exact: false,
    }),
  ).toBeVisible();
  await expect(page.locator("main form")).toHaveCount(0);
});

test("passes automated WCAG checks on the home, expanded mobile menu and visit pages", async ({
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
  await page.goto(routes.visit.href);
  expect(await audit()).toEqual([]);
});
