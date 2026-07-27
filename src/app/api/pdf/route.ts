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
    display: flex !important;
    flex-direction: column !important;
    align-items: center !important;
    gap: 28px !important;
    padding: 28px !important;
    margin: 0 !important;
  }
  .session-panel {
    width: 980px !important;
    max-width: 980px !important;
    height: auto !important;
    overflow: visible !important;
    break-inside: avoid !important;
    page-break-inside: avoid !important;
    box-shadow: none !important;
  }
`;

async function getExecutablePath() {
  if (process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME) {
    return chromium.executablePath();
  }

  if (process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH) {
    return process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH;
  }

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
      viewport: { width: 1100, height: 1600 },
      deviceScaleFactor: 2,
    });

    await page.goto(target, {
      waitUntil: "networkidle",
      timeout: 60_000,
    });

    await page.addStyleTag({ content: PRINT_CSS });

    await page.evaluate(() => {
      document.body.setAttribute("data-pdf", "true");
    });

    await page.emulateMedia({ media: "print" });
    await page.waitForTimeout(600);

    const pdf = await page.pdf({
      format: "A4",
      printBackground: true,
      preferCSSPageSize: false,
      margin: { top: "10mm", right: "8mm", bottom: "10mm", left: "8mm" },
      scale: 0.72,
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
