import type { Project } from "./project";

// Every live Project, in display order.
//
// To add a Project:
// 1. Put a 1600×1000 PNG Screenshot in src/screenshots/<subdomain>.png.
// 2. Import it with the `?screenshot` query:
//      import weather from "./screenshots/weather.png?screenshot";
// 3. Add an entry:
//      { name: "Weather", subdomain: "weather", description: "One line.", screenshot: weather },
//
// To remove a Project, delete its entry and its Screenshot.
export const projects: Project[] = [];
