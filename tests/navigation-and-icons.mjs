import assert from "node:assert/strict";
import { test } from "node:test";
import { chromium } from "playwright";

const base = process.env.PORTFOLIO_URL ?? "http://127.0.0.1:4321";

test("header highlights active route, mobile nav uses SVG and closes on Escape or outside click", async () => {
  const browser = await chromium.launch({ headless: true, args: ["--no-proxy-server"] });
  try {
    const desktop = await browser.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: "reduce" });
    for (const [route, expectedHref] of [
      ["/es/cv", "/es/cv"],
      ["/es/projects", "/es/cv"],
      ["/es/talks", "/es/talks"],
      ["/es/talks/cultura-devops", "/es/talks"],
      ["/es/blog", "/es/blog"],
      ["/en/talks", "/en/talks"],
    ]) {
      await desktop.goto(`${base}${route}`, { waitUntil: "networkidle" });
      const active = desktop.locator('header nav > div:nth-child(2) a[aria-current="page"]');
      assert.equal(await active.count(), 1, `${route}: expected one active desktop nav link`);
      assert.equal(await active.getAttribute("href"), expectedHref, `${route}: active link href`);
    }
    await desktop.close();

    const mobile = await browser.newPage({ viewport: { width: 375, height: 850 }, reducedMotion: "reduce" });
    await mobile.goto(`${base}/es`, { waitUntil: "networkidle" });
    const summary = mobile.locator("[data-mobile-nav] > summary");
    assert.equal(await summary.locator("svg").count(), 2, "mobile nav trigger should use SVG menu/close icons");
    assert.doesNotMatch((await summary.textContent()) ?? "", /☰/);

    await summary.click();
    assert.equal(await mobile.locator("[data-mobile-nav]").evaluate((e) => e.open), true);
    assert.equal(await mobile.locator('[data-mobile-nav] a[download]').count(), 1, "mobile menu includes CV PDF shortcut");
    assert.equal(await mobile.locator('[data-mobile-nav] a[href*="github.com"]').count(), 1, "mobile menu includes GitHub");
    assert.equal(await mobile.locator('[data-mobile-nav] a[href*="linkedin.com"]').count(), 1, "mobile menu includes LinkedIn");

    // Close on Escape and restore focus to summary
    await mobile.keyboard.press("Escape");
    assert.equal(await mobile.locator("[data-mobile-nav]").evaluate((e) => e.open), false, "Escape closes mobile menu");
    assert.equal(await summary.evaluate((el) => el === document.activeElement), true, "Escape restores focus to trigger");

    // Close on outside click
    await summary.click();
    assert.equal(await mobile.locator("[data-mobile-nav]").evaluate((e) => e.open), true);
    await mobile.mouse.click(20, 400);
    assert.equal(await mobile.locator("[data-mobile-nav]").evaluate((e) => e.open), false, "outside click closes mobile menu");
    await mobile.close();
  } finally {
    await browser.close();
  }
});

test("footer exposes complete shortcuts and full CV includes GitHub in header actions", async () => {
  const browser = await chromium.launch({ headless: true, args: ["--no-proxy-server"] });
  try {
    for (const lang of ["es", "en"]) {
      const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: "reduce" });
      await page.goto(`${base}/${lang}/cv`, { waitUntil: "networkidle" });

      assert.equal(await page.locator('[data-cv-actions] a[href*="github.com"]').count(), 1, `${lang}: CV header must include GitHub`);
      assert.equal(await page.locator('[data-cv-actions] a[href*="linkedin.com"]').count(), 1, `${lang}: CV header must include LinkedIn`);

      const footer = page.locator("footer");
      for (const selector of [
        `a[href="/${lang}/cv"]`,
        `a[href="/${lang}/talks"]`,
        `a[href="/${lang}/blog"]`,
        `a[href="/${lang}#contact"]`,
        'a[href*="github.com"]',
        'a[href*="linkedin.com"]',
        'a[href="https://slides.javierjimenez.dev"]',
      ]) {
        assert.equal(await footer.locator(selector).count(), 1, `${lang}: footer missing ${selector}`);
      }
      await page.close();
    }
  } finally {
    await browser.close();
  }
});

test("language picker preserves hash fragments and CV redirect pages declare UTF-8", async () => {
  const browser = await chromium.launch({ headless: true, args: ["--no-proxy-server"] });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: "reduce" });
    await page.goto(`${base}/es#contact`, { waitUntil: "networkidle" });
    await page.locator('[data-language-picker] a[lang="en"]').click();
    await page.waitForURL("**/en#contact");
    assert.equal(new URL(page.url()).hash, "#contact");

    await page.goto(`${base}/en/cv#skills`, { waitUntil: "networkidle" });
    await page.locator('[data-language-picker] a[lang="es"]').click();
    await page.waitForURL("**/es/cv#skills");
    assert.equal(new URL(page.url()).hash, "#skills");

    const redirectHtml = await (await fetch(`${base}/es/cv/full`)).text();
    assert.match(redirectHtml, /<meta charset="UTF-8"/i);
    assert.match(redirectHtml, /<meta name="viewport"/i);
    await page.close();
  } finally {
    await browser.close();
  }
});

test("detail pages unify back navigation in one bar and blog posts include closing navigation", async () => {
  const browser = await chromium.launch({ headless: true, args: ["--no-proxy-server"] });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, reducedMotion: "reduce" });

    for (const [route, parentHref] of [
      ["/es/talks/cultura-devops", "/es/talks"],
      ["/es/blog/del-desarrollo-a-devops", "/es/blog"],
      ["/en/blog/del-desarrollo-a-devops", "/en/blog"],
    ]) {
      await page.goto(`${base}${route}`, { waitUntil: "networkidle" });
      const homeLink = page.locator("main [data-back-home]");
      const parentLink = page.locator("main [data-back-parent]");
      assert.equal(await homeLink.count(), 1, `${route}: single home back link`);
      assert.equal(await parentLink.count(), 1, `${route}: single parent back link`);
      assert.equal(await parentLink.getAttribute("href"), parentHref);
      const [a, b] = await Promise.all([homeLink.boundingBox(), parentLink.boundingBox()]);
      assert.ok(Math.abs(a.y - b.y) <= 4, `${route}: home and parent back links share one horizontal bar`);
    }

    await page.goto(`${base}/es/blog/del-desarrollo-a-devops`, { waitUntil: "networkidle" });
    assert.ok(await page.locator('article a[href="/es/blog/plataforma-de-conocimiento-autoalojada"]').count() >= 1);
    assert.equal(await page.locator('article a[href="/es#contact"]').count(), 1);
    await page.close();
  } finally {
    await browser.close();
  }
});

test("CommandMenu supports direct CV PDF download, copy email, and LLM mode switch", async () => {
  const browser = await chromium.launch({ headless: true, args: ["--no-proxy-server"] });
  try {
    const context = await browser.newContext({
      permissions: ["clipboard-read", "clipboard-write"],
      viewport: { width: 1280, height: 900 },
      acceptDownloads: true,
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    await page.goto(`${base}/es`, { waitUntil: "networkidle" });

    // Copy email via CommandMenu
    await page.getByRole("button", { name: "Comandos" }).click();
    await page.getByRole("combobox").fill("copiar email");
    await page.getByRole("option", { name: /Copiar dirección de email/i }).click();
    await page.getByRole("status").filter({ hasText: /copiada/i }).waitFor();
    assert.equal(await page.evaluate(() => navigator.clipboard.readText()), "contact@javierjimenez.dev");

    // Direct PDF download via CommandMenu
    await page.getByRole("combobox").fill("descargar cv español");
    const downloadPromise = page.waitForEvent("download");
    await page.locator('[data-search-action="download-cv-es"]').click();
    const download = await downloadPromise;
    assert.match(download.suggestedFilename(), /cv_es\.pdf$/i);

    // Switch to LLM mode via CommandMenu
    await page.getByRole("button", { name: "Comandos" }).click();
    await page.getByRole("combobox").fill("llm");
    await page.getByRole("option", { name: /modo LLM/i }).click();
    await page.waitForURL("**/es/llm");
    await page.close();
  } finally {
    await browser.close();
  }
});
