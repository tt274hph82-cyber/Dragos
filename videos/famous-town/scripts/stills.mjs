// node scripts/stills.mjs <outdir> <frame> [frame...]  - renders stills with one bundle and one browser (props: audio off)
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition, openBrowser } from "@remotion/renderer";
import path from "node:path";
const [out, ...frames] = process.argv.slice(2);
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts"), publicDir: path.resolve("public") });
const browser = await openBrowser("chrome", { chromiumOptions: { gl: "swangle" } });
const inputProps = { audio: false };
const composition = await selectComposition({ serveUrl, id: "FamousTown", inputProps, puppeteerInstance: browser, chromiumOptions: { gl: "swangle" } });
for (const f of frames) {
  const t0 = Date.now();
  await renderStill({ serveUrl, composition, frame: Number(f), output: path.join(out, `f${String(f).padStart(5, "0")}.jpg`), imageFormat: "jpeg", jpegQuality: 85, scale: 0.5, inputProps, puppeteerInstance: browser, chromiumOptions: { gl: "swangle" }, timeoutInMilliseconds: 120000 });
  console.log(f, ((Date.now() - t0) / 1000).toFixed(1) + "s");
}
await browser.close({ silent: true });
