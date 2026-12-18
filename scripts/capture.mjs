// Hace una captura de la página de inicio de cada app de projects.json
// y la guarda en previews/<id>.png. Los proyectos sin "url" se saltan.
//
// Uso:  npm run capture
// Opcional: CHROME_PATH=/ruta/a/chrome para usar un Chrome ya instalado.
//           URL_OVERRIDES='{"id":"http://localhost:8001"}' para capturar copias locales.

import { chromium } from "playwright";
import { readFile, mkdir } from "node:fs/promises";

const { projects } = JSON.parse(await readFile("projects.json", "utf8"));
const overrides = JSON.parse(process.env.URL_OVERRIDES || "{}");

await mkdir("previews", { recursive: true });

const browser = await chromium.launch(
  process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}
);
const context = await browser.newContext({
  viewport: { width: 1280, height: 800 },
  deviceScaleFactor: 1,
  locale: "es-ES",
  colorScheme: "light",
});

let failed = 0;
for (const p of projects) {
  const url = overrides[p.id] || p.url;
  if (!url) { console.log(`· ${p.id}: sin URL, se salta`); continue; }

  const page = await context.newPage();
  try {
    await page.goto(url, { waitUntil: "networkidle", timeout: 45_000 });
    await page.waitForTimeout(1500); // margen para animaciones y fuentes
    await page.screenshot({ path: `previews/${p.id}.png` });
    console.log(`✓ ${p.id}: ${url}`);
  } catch (err) {
    failed++;
    console.error(`✗ ${p.id}: ${err.message.split("\n")[0]}`);
  } finally {
    await page.close();
  }
}

await browser.close();
// Un fallo no borra la captura anterior; solo avisa.
if (failed) console.warn(`${failed} captura(s) fallidas. Se mantienen las anteriores.`);
