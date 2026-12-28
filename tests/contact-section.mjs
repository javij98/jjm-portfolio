import assert from "node:assert/strict";
import { test } from "node:test";
import { chromium } from "playwright";

const base = process.env.PORTFOLIO_URL ?? "http://127.0.0.1:4321";

test("contact section keeps channels below email actions and avoids overflow across widths and languages", async () => {
  const browser = await chromium.launch({ headless: true, args: ["--no-proxy-server"] });
  try {
    for (const lang of ["es", "en"]) {
      for (const width of [320, 375, 768, 1280, 1440]) {
        const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
        await page.goto(`${base}/${lang}#contact`, { waitUntil: "networkidle" });

        const contact = page.locator("#contact");
        await contact.scrollIntoViewIfNeeded();

        const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
        assert.equal(overflow, false, `${lang} at ${width}px: unexpected horizontal overflow`);

        const emailActions = contact.locator("[data-contact-email-actions]");
        const channels = contact.locator("[data-contact-channels]");
        const [emailBox, channelsBox] = await Promise.all([emailActions.boundingBox(), channels.boundingBox()]);
        assert.ok(emailBox && channelsBox, `${lang} at ${width}px: missing contact blocks`);
        assert.ok(
          channelsBox.y >= emailBox.y + emailBox.height - 1,
          `${lang} at ${width}px: LinkedIn/GitHub channels must stay below email actions`,
        );

        const linkedin = channels.getByRole("link", { name: /LinkedIn/i });
        const github = channels.getByRole("link", { name: /GitHub/i });
        assert.equal(await linkedin.count(), 1);
        assert.equal(await github.count(), 1);

        const clipped = await contact.locator("a, button").evaluateAll((elements) =>
          elements
            .filter((el) => getComputedStyle(el).display !== "none" && el.getBoundingClientRect().width > 0)
            .filter((el) => el.scrollWidth > el.clientWidth + 1)
            .map((el) => el.textContent?.trim()),
        );
        assert.deepEqual(clipped, [], `${lang} at ${width}px: clipped contact controls`);

        await page.close();
      }
    }
  } finally {
    await browser.close();
  }
});

test("contact section degrades cleanly without JavaScript", async () => {
  const browser = await chromium.launch({ headless: true, args: ["--no-proxy-server"] });
  try {
    for (const lang of ["es", "en"]) {
      const page = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 375, height: 800 } });
      await page.goto(`${base}/${lang}#contact`, { waitUntil: "networkidle" });
      const contact = page.locator("#contact");

      assert.equal(await contact.locator("[data-contact-mailto]").getAttribute("href"), "mailto:contact@javierjimenez.dev");
      assert.match(await contact.textContent(), /contact@javierjimenez\.dev/);
      assert.equal(await contact.locator("[data-contact-topics]").isVisible(), false, "no inactive topic picker without JS");
      assert.equal(await contact.locator("[data-copy-email]").isVisible(), false, "no inactive copy button without JS");
      assert.equal(await contact.locator("[data-webmail-hint]").isVisible(), false, "webmail copy hint stays hidden without JS");
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
      await page.close();
    }
  } finally {
    await browser.close();
  }
});

test("topic presets update mailto subject, support keyboard focus, and preselect from talks CTA", async () => {
  const browser = await chromium.launch({ headless: true, args: ["--no-proxy-server"] });
  try {
    for (const lang of ["es", "en"]) {
      const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: "reduce" });
      await page.goto(`${base}/${lang}#contact`, { waitUntil: "networkidle" });

      const mailto = page.locator("#contact [data-contact-mailto]");
      const preview = page.locator("#contact [data-contact-subject-value]");
      assert.equal(await mailto.getAttribute("href"), "mailto:contact@javierjimenez.dev");

      const devopsBtn = page.locator('#contact [data-contact-topic="devops"]');
      await devopsBtn.click();
      assert.equal(await devopsBtn.getAttribute("aria-pressed"), "true");
      assert.equal(
        await devopsBtn.evaluate((el) => el === document.activeElement),
        false,
        "pointer click should release focus on topic pill",
      );
      const devopsHref = await mailto.getAttribute("href");
      assert.ok(devopsHref?.startsWith("mailto:contact@javierjimenez.dev?subject="), devopsHref);
      assert.equal(devopsHref.includes("+"), false, "mailto encoding should use %20 instead of +");
      assert.match(await preview.textContent(), /DevOps \/ Platform/);

      // Keyboard activation preserves focus
      const talkBtn = page.locator('#contact [data-contact-topic="talk"]');
      await talkBtn.focus();
      await page.keyboard.press("Enter");
      assert.equal(await talkBtn.getAttribute("aria-pressed"), "true");
      assert.equal(
        await talkBtn.evaluate((el) => el === document.activeElement),
        true,
        "keyboard activation should keep focus on topic pill",
      );

      // Reset to general clears preset query string
      await page.locator('#contact [data-contact-topic="general"]').click();
      assert.equal(await mailto.getAttribute("href"), "mailto:contact@javierjimenez.dev");

      // Navigating from /talks secondary CTA preselects the talk topic
      await page.goto(`${base}/${lang}/talks`, { waitUntil: "networkidle" });
      await page.locator(`#speaking-cta a[href="/${lang}?topic=talk#contact"]`).click();
      await page.waitForURL(`**/${lang}?topic=talk#contact`);
      assert.equal(await page.locator('#contact [data-contact-topic="talk"]').getAttribute("aria-pressed"), "true");
      assert.match(
        (await page.locator("#contact [data-contact-subject-value]").textContent()) ?? "",
        lang === "es" ? /charla técnica/i : /technical talk/i,
      );

      await page.close();
    }
  } finally {
    await browser.close();
  }
});

test("copy address button writes email to clipboard and announces status", async () => {
  const browser = await chromium.launch({ headless: true, args: ["--no-proxy-server"] });
  try {
    const context = await browser.newContext({
      permissions: ["clipboard-read", "clipboard-write"],
      viewport: { width: 1280, height: 900 },
      reducedMotion: "reduce",
    });
    for (const [lang, expected] of [["es", "Dirección copiada"], ["en", "Address copied"]]) {
      const page = await context.newPage();
      await page.goto(`${base}/${lang}#contact`, { waitUntil: "networkidle" });
      const copyBtn = page.locator("#contact [data-copy-email]");
      await copyBtn.click();
      await page.locator("#contact [data-copy-feedback]").filter({ hasText: expected }).waitFor();
      assert.equal(await page.evaluate(() => navigator.clipboard.readText()), "contact@javierjimenez.dev");
      assert.equal(
        await copyBtn.evaluate((el) => el === document.activeElement),
        false,
        "pointer copy click should release focus",
      );
      await page.close();
    }
  } finally {
    await browser.close();
  }
});

test("Markdown exports include the structured contact topics consistently", async () => {
  for (const [lang, expectedHeading] of [["es", "### Sobre qué podemos hablar"], ["en", "### What we can talk about"]]) {
    for (const path of [`/${lang}/index.md`, `/${lang}/cv.md`]) {
      const response = await fetch(`${base}${path}`);
      assert.equal(response.status, 200, path);
      const md = await response.text();
      assert.ok(md.includes(expectedHeading), `${path}: missing ${expectedHeading}`);
      assert.match(md, /mailto:contact@javierjimenez\.dev/, path);
    }
  }
});
