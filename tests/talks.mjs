import assert from "node:assert/strict";
import { test } from "node:test";
import { chromium } from "playwright";

const base = process.env.PORTFOLIO_URL ?? "http://127.0.0.1:4321";

test("home previews talks and links to the talks showcase and individual pages without JavaScript", async () => {
  const browser = await chromium.launch({ headless: true, args: ["--no-proxy-server"] });
  try {
    for (const lang of ["es", "en"]) {
      for (const width of [320, 375, 768, 1440]) {
        const page = await browser.newPage({ viewport: { width, height: 900 }, javaScriptEnabled: false });
        await page.goto(`${base}/${lang}`, { waitUntil: "networkidle" });
        const talksSection = page.locator("main > section#talks");
        assert.equal(await talksSection.count(), 1, `${lang}: home must include #talks section`);
        const cards = talksSection.locator("[data-talk-card]");
        assert.equal(await cards.count(), 2, `${lang}: home must preview two featured talks`);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, `${lang} ${width}: no horizontal overflow on home`);

        if (width === 375 || width === 1440) {
          await talksSection.locator(`a[href="/${lang}/talks"]`).click();
          assert.equal(new URL(page.url()).pathname.replace(/\/$/, ""), `/${lang}/talks`);
          assert.equal(await page.locator("main h1").count(), 1);
          assert.equal(await page.locator("[data-talk-card]").count(), 2);
          assert.equal(await page.locator("#speaking-cta").count(), 1);
          assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, `${lang} ${width}: no overflow on /talks`);

          await page.locator(`a[href="/${lang}/talks/cultura-devops"]`).first().click();
          assert.equal(new URL(page.url()).pathname.replace(/\/$/, ""), `/${lang}/talks/cultura-devops`);
          assert.equal(await page.locator("main h1").count(), 1);
          assert.equal(await page.locator("[data-talk-detail]").count(), 1);
          assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, `${lang} ${width}: no overflow on talk detail`);

          const imagesLoaded = await page.locator("[data-talk-detail] img").evaluateAll((imgs) =>
            imgs.length >= 3 && imgs.every((img) => img.complete && img.naturalWidth > 0),
          );
          assert.equal(imagesLoaded, true, `${lang} ${width}: cover and slide visuals must load cleanly`);
        }
        await page.close();
      }
    }
  } finally {
    await browser.close();
  }
});

test("talk detail pages preserve exact route across language switches and link to companion talks", async () => {
  const browser = await chromium.launch({ headless: true, args: ["--no-proxy-server"] });
  try {
    const page = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 1280, height: 900 } });
    await page.goto(`${base}/es/talks/agentes-ia-harness-engineering`, { waitUntil: "networkidle" });
    assert.match(await page.locator("main h1").textContent(), /Agentes de IA y Harness Engineering/);
    assert.equal((await page.locator("#talk-related").textContent()).trim(), "Otras charlas");
    assert.equal(
      await page.locator('[data-talk-detail] a[href="https://slides.javierjimenez.dev"]').count(),
      1,
      "talk page should point cleanly to the central slides portal",
    );
    assert.equal(
      await page.locator('a[href*="slides.javierjimenez.dev/pdf/"]').count(),
      0,
      "talk page should not duplicate direct per-talk PDF links",
    );
    assert.equal(await page.locator('header a[lang="en"]').getAttribute("href"), "/en/talks/agentes-ia-harness-engineering");
    await page.locator('header a[lang="en"]').click();
    assert.equal(new URL(page.url()).pathname.replace(/\/$/, ""), "/en/talks/agentes-ia-harness-engineering");
    assert.match(await page.locator("main h1").textContent(), /AI Agents and Harness Engineering/);
    assert.equal((await page.locator("#talk-related").textContent()).trim(), "More talks");

    // Companion talk link navigates to the DevOps talk
    await page.locator('a[href="/en/talks/cultura-devops"]').click();
    assert.equal(new URL(page.url()).pathname.replace(/\/$/, ""), "/en/talks/cultura-devops");
    assert.match(await page.locator("main h1").textContent(), /DevOps Culture/);
    await page.close();
  } finally {
    await browser.close();
  }
});

test("CV views, Markdown exports, and search include talks cleanly", async () => {
  const browser = await chromium.launch({ headless: true, args: ["--no-proxy-server"] });
  try {
    for (const lang of ["es", "en"]) {
      const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: "reduce" });
      page.setDefaultTimeout(8000);

      for (const suffix of ["/cv", "/cv/compact"]) {
        await page.goto(`${base}/${lang}${suffix}`, { waitUntil: "networkidle" });
        const link = page.locator(`a[href="/${lang}/talks/cultura-devops"]:visible`).first();
        assert.equal(await link.count(), 1, `${lang}${suffix}: CV should link to talks`);
        const indexLink = page.locator(`[data-cv-index]:visible a[data-cv-index-section="talks"]`);
        assert.equal(await indexLink.count(), 1, `${lang}${suffix}: CV 'On this page' menu must include talks`);
      }

      for (const path of [`/${lang}/index.md`, `/${lang}/cv.md`, `/${lang}/talks/index.md`, `/${lang}/talks/agentes-ia-harness-engineering.md`]) {
        const response = await page.request.get(`${base}${path}`);
        assert.equal(response.status(), 200, path);
        const markdown = await response.text();
        assert.match(markdown, /Harness Engineering/, `${path}: missing Harness Engineering talk`);
        if (path.endsWith("/cv.md")) {
          assert.doesNotMatch(markdown, /\n## Blog\n/, `${path}: CV Markdown must still exclude blog`);
        }
      }

      await page.goto(`${base}/${lang}`, { waitUntil: "networkidle" });
      assert.match(await page.locator("#about").textContent(), lang === "es" ? /charlas técnicas/i : /technical talks/i);
      assert.match(await page.locator("#contact").textContent(), lang === "es" ? /charla técnica/i : /technical talk/i);
      assert.equal(await page.locator(`footer a[href="/${lang}/talks"]`).count(), 1, `${lang}: footer should link to talks`);
      await page.getByRole("button", { name: lang === "es" ? "Comandos" : "Commands" }).click();
      const input = page.getByRole("combobox");
      await input.fill("CALMS");
      const option = page.getByRole("option").filter({ hasText: lang === "es" ? "Cultura DevOps" : "DevOps Culture" }).first();
      await option.waitFor();
      await option.click();
      await page.waitForURL(`**/${lang}/talks/cultura-devops`);
      await page.locator("[data-talk-detail]").waitFor();
      await page.close();
    }
  } finally {
    await browser.close();
  }
});

test("talk cards show a complete in-bounds hover outline", async () => {
  const browser = await chromium.launch({ headless: true, args: ["--no-proxy-server"] });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: "reduce" });
    await page.goto(`${base}/es/talks`, { waitUntil: "networkidle" });
    const card = page.locator(".talk-card").first();
    await card.scrollIntoViewIfNeeded();
    await card.hover();
    const result = await card.evaluate((element) => {
      const style = getComputedStyle(element);
      const rect = element.getBoundingClientRect();
      const fullBorder = ["Top", "Right", "Bottom", "Left"].every(
        (side) => Number.parseFloat(style[`border${side}Width`]) > 0 && style[`border${side}Style`] !== "none",
      );
      return {
        fullPerimeter: fullBorder || style.boxShadow.includes("inset"),
        withinViewport: rect.left >= -1 && rect.right <= innerWidth + 1,
      };
    });
    assert.equal(result.fullPerimeter, true);
    assert.equal(result.withinViewport, true);
    await page.close();
  } finally {
    await browser.close();
  }
});
