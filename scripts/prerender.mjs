// Injects the server-rendered page into dist/index.html so crawlers and link
// previews get the full content without running JavaScript.
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const dist = resolve("dist");
const { render } = await import(pathToFileURL(resolve("dist-ssr/entry-server.js")).href);
let html = readFileSync(`${dist}/index.html`, "utf8");
// Inline the stylesheet (about 6 KB gzipped) so first paint does not wait on a request.
html = html.replace(/<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/, (_, href) => `<style>${readFileSync(dist + href, "utf8")}</style>`);
writeFileSync(`${dist}/index.html`, html.replace('<div id="root"></div>', `<div id="root">${render()}</div>`));
rmSync("dist-ssr", { recursive: true, force: true });
console.log("prerendered dist/index.html");
