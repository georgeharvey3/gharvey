// Writes the Listing into dist/index.html as static HTML. React then hydrates it in the browser.
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const { render, projects, copy } = await import(`${root}/build-ssr/entry-server.js`);

const escapeHtml = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const file = `${root}/dist/index.html`;
const template = await readFile(file, "utf8");
if (!template.includes("<!--app-html-->") || !template.includes("<!--app-title-->")) {
  throw new Error("dist/index.html has no <!--app-html--> or <!--app-title--> placeholder");
}

const html = template
  .replace("<!--app-title-->", () => escapeHtml(copy.listing.title))
  .replace("<!--app-html-->", () => render(projects));

await writeFile(file, html);
console.log(`Pre-rendered ${projects.length} Projects into dist/index.html`);
