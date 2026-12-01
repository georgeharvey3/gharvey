import type { Project } from "./project";

// Every live Project, in display order. README.md gives the steps to add or remove one.
// An entry looks like this:
//   import weather from "./screenshots/weather.png?screenshot";
//   { name: "Weather", subdomain: "weather", description: "One line.", screenshot: weather },
export const projects: Project[] = [];
