import { test, expect } from "@playwright/test";

test("root redirects to /home", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/home$/);
  await expect(page).toHaveTitle("Nour Chidiac — Web Developer");
});

test("every page has exactly one h1 and a canonical link", async ({ page }) => {
  for (const path of ["/home", "/projects", "/about", "/facts", "/contact", "/wpl", "/menu"]) {
    await page.goto(path);
    await expect(page.locator("h1")).toHaveCount(1);
    const canonical = page.locator('link[rel="canonical"]');
    await expect(canonical).toHaveAttribute("href", new RegExp(`${path}$`));
  }
});

test("navigating from home to a project keeps meta in sync", async ({ page }) => {
  await page.goto("/home");
  await page
    .getByRole("link", { name: /projects/i })
    .first()
    .click();
  await expect(page).toHaveURL(/\/projects$/);

  await page.locator(".project-card, .card-link").first().click();
  await expect(page).toHaveURL(/\/project\/\d+$/);
  await expect(page.locator("h2.project-title")).toBeVisible();
  await expect(page).toHaveTitle(/— Nour Chidiac$/);
});

test("unknown routes land on the interactive 404 terminal", async ({ page }) => {
  await page.goto("/this/does/not/exist");
  await expect(page.locator(".screen")).toBeVisible();
  await expect(page.locator(".body")).toContainText("/this/does/not/exist");

  const input = page.locator(".term-input");
  await input.fill("help");
  await input.press("Enter");
  await expect(page.locator(".body")).toContainText("coffee");

  await input.fill("cd home");
  await input.press("Enter");
  await expect(page).toHaveURL(/\/home$/);
});

test("the terminal opens via the footer and the shortcut, and exit goes back", async ({ page }) => {
  await page.goto("/about");
  await page.getByRole("link", { name: /open terminal/i }).click();
  await expect(page).toHaveURL(/\/terminal$/);
  await expect(page.locator(".body")).toContainText("Je hebt de terminal gevonden");

  await page.locator(".term-input").fill("exit");
  await page.locator(".term-input").press("Enter");
  await expect(page).toHaveURL(/\/about$/);

  await page.keyboard.press("Control+Alt+KeyT");
  await expect(page).toHaveURL(/\/terminal$/);
});

test("invalid project ids fall through to the 404 terminal", async ({ page }) => {
  await page.goto("/project/999999");
  await expect(page.locator(".screen")).toBeVisible();
});

test("images carry alt text and decorative ones are explicitly empty", async ({ page }) => {
  await page.goto("/home");
  const missing = await page.locator("img:not([alt])").count();
  expect(missing).toBe(0);
});

test("the WPL folder keeps the same height for every chapter", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/wpl");
  await expect(page.locator(".next")).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  const height = () => page.evaluate(() => document.documentElement.scrollHeight);
  const expected = await height();

  const next = page.locator(".next");
  while (await next.count()) {
    const before = page.url();
    await next.click();
    await expect(page).not.toHaveURL(before);
    expect(await height(), page.url()).toBe(expected);
  }
  await expect(page).toHaveURL(/#x-factor-wpl1$/);
});

for (const width of [375, 1440]) {
  test(`the WPL logbook, OLR cards and talks work at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/wpl#ontwikkelingsgesprekken");
    const talks = page.locator("#ontwikkelingsgesprekken");
    await talks.getByRole("tab", { name: /4 december/ }).click();
    await talks.getByRole("link", { name: /stagelogboek/ }).click();

    const logbook = page.locator("#stagelogboek");
    await expect(logbook.locator(".day-title")).toHaveText("vrijdag 4 december");
    await logbook.getByRole("button", { name: "OLR7" }).click();
    await expect(page.getByRole("tooltip")).toContainText("werkt projectmatig");
    await page.keyboard.press("Escape");
    await expect(page.getByRole("tooltip")).toHaveCount(0);

    await logbook.getByRole("button", { name: /Bekijk dit gesprek/ }).click();
    await expect(talks.getByRole("tab", { selected: true })).toContainText("4 december");
  });
}

test("the WPL 1 portfolio window switches files and zooms", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 900 });
  await page.goto("/wpl#portfolio-wpl1");
  const chapter = page.locator("#portfolio-wpl1");
  await chapter.getByRole("button", { name: "calculator.md" }).click();
  await expect(chapter.locator(".tab")).toHaveText("calculator.md");

  await chapter.getByRole("button", { name: /vergroten/ }).click();
  await expect(page.getByRole("dialog")).toBeVisible();

  // De pagina onder de screenshot blijft staan, en scrolt weer na het sluiten.
  const scrollY = () => page.evaluate(() => window.scrollY);
  const before = await scrollY();
  await page.mouse.move(180, 450);
  await page.mouse.wheel(0, 400);
  await page.keyboard.press("PageDown");
  await page.waitForTimeout(400);
  expect(await scrollY()).toBe(before);

  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.mouse.wheel(0, 400);
  await expect.poll(scrollY).toBeGreaterThan(before);
});
