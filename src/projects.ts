import type { Project } from "./project";
import albionAdventureLand from "./screenshots/albion-adventure-land.png?screenshot";
import shapeNoteExplorer from "./screenshots/shape-note-explorer.png?screenshot";

// Every live Project, in display order. README.md gives the steps to add or remove one.
// An entry looks like this:
//   import weather from "./screenshots/weather.png?screenshot";
//   { name: "Weather", subdomain: "weather", description: "One line.", screenshot: weather },
export const projects: Project[] = [
  {
    name: "Albion Adventure Land",
    subdomain: "albion-adventure-land",
    description: "A field companion for folklore sites, wild swims and old pubs across Britain.",
    screenshot: albionAdventureLand,
  },
  {
    name: "The Sacred Harp Explorer",
    subdomain: "shape-note-explorer",
    description: "Browse, search and find similar songs across five shape-note tunebooks.",
    screenshot: shapeNoteExplorer,
  },
];
