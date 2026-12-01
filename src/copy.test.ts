import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { parseSync } from "oxc-parser";
import { describe, expect, it } from "vitest";

const SRC = import.meta.dirname;
// Only JSX in .tsx files reaches the screen. copy.ts holds the UI copy, and projects.ts holds
// Project data, which is not copy. Neither is a .tsx file, so the scan skips both.
// JSX attributes whose value a user reads or hears.
const PROSE_ATTRIBUTES = new Set(["alt", "title", "aria-label", "aria-description", "placeholder", "label"]);
const HAS_LETTER = /\p{L}/u;

type Node = { type?: string; [key: string]: unknown };

function stringValue(node: Node | null | undefined): string | undefined {
  if (!node) return undefined;
  if (node.type === "Literal" && typeof node.value === "string") return node.value;
  if (node.type === "TemplateLiteral") {
    return (node.quasis as { value: { cooked: string } }[]).map((q) => q.value.cooked).join("");
  }
  if (node.type === "JSXExpressionContainer") return stringValue(node.expression as Node);
  return undefined;
}

/** Returns each prose literal in the JSX of `code`. */
function proseLiterals(filename: string, code: string): string[] {
  const found: string[] = [];
  const visit = (node: unknown): void => {
    if (Array.isArray(node)) return node.forEach(visit);
    if (!node || typeof node !== "object") return;
    const n = node as Node;
    if (n.type === "JSXText" && HAS_LETTER.test(n.value as string)) {
      found.push((n.value as string).trim());
    }
    if (n.type === "JSXElement" || n.type === "JSXFragment") {
      for (const child of (n.children as Node[]) ?? []) {
        const text = child.type === "JSXExpressionContainer" ? stringValue(child) : undefined;
        if (text && HAS_LETTER.test(text)) found.push(text);
      }
    }
    if (n.type === "JSXAttribute") {
      const name = (n.name as Node).name as string;
      const text = stringValue(n.value as Node);
      if (PROSE_ATTRIBUTES.has(name) && text && HAS_LETTER.test(text)) found.push(text);
    }
    for (const value of Object.values(n)) visit(value);
  };
  visit(parseSync(filename, code).program);
  return found;
}

function sourceFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return sourceFiles(path);
    return entry.name.endsWith(".tsx") ? [path] : [];
  });
}

describe("UI copy", () => {
  it("finds prose literals in JSX text, string children and prose attributes", () => {
    const code = `const a = <p title="Open it" className="card">Hello {"there"} {name} {\`friend\`}<img alt="A cat" /></p>;`;
    expect(proseLiterals("sample.tsx", code).sort()).toEqual(["A cat", "Hello", "Open it", "friend", "there"]);
  });

  it("keeps every prose literal in the copy file", () => {
    const offenders = sourceFiles(SRC).flatMap((file) =>
      proseLiterals(file, readFileSync(file, "utf8")).map((text) => `${relative(SRC, file)}: ${JSON.stringify(text)}`),
    );
    expect(offenders).toEqual([]);
  });
});
