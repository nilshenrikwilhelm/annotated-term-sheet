// Writes the page's real content into index.html and an llms.txt next to it, so
// search engines and AI assistants that don't run JavaScript can read the tool.
// The browser app replaces this markup as soon as it loads.
import { readFileSync, rmSync, writeFileSync } from "node:fs";

const { render, llms } = await import("../dist-ssr/entry-server.js");
const html = readFileSync("dist/index.html", "utf8");
const root = '<div id="root"></div>';
if (!html.includes(root)) throw new Error("index.html has no empty #root to fill");
writeFileSync("dist/index.html", html.replace(root, () => `<div id="root">${render()}</div>`));
writeFileSync("dist/llms.txt", llms());
rmSync("dist-ssr", { recursive: true, force: true });
console.log("prerendered index.html and llms.txt");
