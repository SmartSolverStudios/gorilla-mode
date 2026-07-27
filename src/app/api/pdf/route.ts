import { NextRequest, NextResponse } from "next/server";
import chromium from "@sparticuz/chromium";
import { chromium as playwright } from "playwright-core";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

function resolveBaseUrl(request: NextRequest) {
  const host = request.headers.get("host");
  const proto = request.headers.get("x-forwarded-proto") ?? "http";
  if (host) return `${proto}://${host}`;
  return process.env.NEXT_PUBLIC_SITE_URL ?? "http://127.0.0.1:3000";
}

const PRINT_CSS = `
  @page { size: A4; margin: 0; }
  html, body {
    margin: 0 !important;
    padding: 0 !important;
    background: #0B0B0B !important;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }
  .guide-toolbar, .no-print { display: none !important; }
  .guide-shell { min-height: 0 !important; background: #0B0B0B !important; }
  .guide-pages {
    display: block !important;
    gap: 0 !important;
    padding: 0 !important;
    margin: 0 !important;
  }
  .a4-page {
    width: 210mm !important;
    height: 297mm !important;
    max-width: none !important;
    margin: 0 !important;
    border: none !important;
    border-radius: 0 !important;
    box-shadow: none !important;
    overflow: hidden !important;
    break-after: page !important;
    page-break-after: always !important;
    break-inside: avoid !important;
    page-break-inside: avoid !important;
  }
  .a4-page:last-child {
    break-after: auto !important;
    page-break-after: auto !important;
  }
`;

async function getExecutablePath() {
  if (process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME) {
    return chromium.executablePath();
  }

  if (process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH) {
    return process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH;
  }

  // Prefer a locally installed Chrome/Edge for development.
  const candidates = [
    "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
    "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium-browser",
  ];

  const { access } = await import("node:fs/promises");
  for (const candidate of candidates) {
    try {
      await access(candidate);
      return candidate;
    } catch {
      // continue
    }
  }

  return chromium.executablePath();
}

export async function GET(request: NextRequest) {
  let browser = null;

  try {
    const baseUrl = resolveBaseUrl(request);
    const target = `${baseUrl}/?pdf=1`;
    const executablePath = await getExecutablePath();

    browser = await playwright.launch({
      args: chromium.args,
      executablePath,
      headless: true,
    });

    const page = await browser.newPage({
      viewport: { width: 1200, height: 1697 },
      deviceScaleFactor: 2,
    });

    await page.goto(target, {
      waitUntil: "networkidle",
      timeout: 60_000,
    });

    await page.addStyleTag({ content: PRINT_CSS });

    await page.evaluate(() => {
      document.body.setAttribute("data-pdf", "true");
      document.querySelectorAll(".a4-page").forEach((el) => {
        (el as HTMLElement).style.height = "297mm";
        (el as HTMLElement).style.overflow = "hidden";
      });
    });

    await page.emulateMedia({ media: "print" });

    // Wait until auto-fit scaling has settled on workout pages
    await page.waitForFunction(() => {
      const fitted = Array.from(
        document.querySelectorAll<HTMLElement>("[data-fit-scale]"),
      );
      return (
        fitted.length >= 5 &&
        fitted.every((el) => Number(el.dataset.fitScale) > 0)
      );
    });
    await page.waitForTimeout(500);

    const pdf = await page.pdf({
      width: "210mm",
      height: "297mm",
      printBackground: true,
      preferCSSPageSize: true,
      margin: { top: "0", right: "0", bottom: "0", left: "0" },
      scale: 1,
    });

    await browser.close();
    browser = null;

    return new NextResponse(Buffer.from(pdf), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition":
          'attachment; filename="Gorilla-Mode-Hybrid-Strength-2026.pdf"',
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    if (browser) {
      await browser.close().catch(() => undefined);
    }

    const message =
      error instanceof Error ? error.message : "Onbekende PDF-fout";

    return NextResponse.json(
      { error: `PDF genereren mislukt: ${message}` },
      { status: 500 },
    );
  }
}
