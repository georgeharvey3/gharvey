// Writes the Listing into dist/index.html as static HTML. React then hydrates it in the browser.
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const { render, projects, copy } = await import(`${root}/build-ssr/entry-server.js`);

const escapeHtml = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const file = `${root}/dist/index.html`;
const template = await readFile(file, "utf8");
if (!template.includes("<!--listing-html-->") || !template.includes("<!--listing-title-->")) {
  throw new Error("dist/index.html has no <!--listing-html--> or <!--listing-title--> placeholder");
}

const html = template
  .replace("<!--listing-title-->", () => escapeHtml(copy.listing.title))
  .replace("<!--listing-html-->", () => render(projects));

await writeFile(file, html);
console.log(`Pre-rendered ${projects.length} Projects into dist/index.html`);
