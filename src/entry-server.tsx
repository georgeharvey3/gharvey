import { renderToString } from "react-dom/server";
import { Listing } from "./Listing";
import type { Project } from "./project";

// The pre-render script reads these from the server bundle.
export { copy } from "./copy";
export { projects } from "./projects";

// A DNS label: 1 to 63 lowercase letters, digits or hyphens, with no hyphen at either end.
const DNS_LABEL = /^(?!-)[a-z0-9-]{1,63}(?<!-)$/;

function validate(projects: Project[]): void {
  const seen = new Set<string>();
  for (const { subdomain, name, description } of projects) {
    if (!name.trim()) throw new Error(`Project ${JSON.stringify(subdomain)} has an empty name`);
    if (!description.trim()) throw new Error(`Project ${JSON.stringify(subdomain)} has an empty description`);
    if (!DNS_LABEL.test(subdomain)) {
      throw new Error(`Subdomain ${JSON.stringify(subdomain)} is not a valid DNS label`);
    }
    if (seen.has(subdomain)) {
      throw new Error(`Subdomain ${JSON.stringify(subdomain)} is used by more than one Project`);
    }
    seen.add(subdomain);
  }
}

export function render(projects: Project[]): string {
  validate(projects);
  return renderToString(<Listing projects={projects} />);
}
