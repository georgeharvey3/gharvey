import type { Project } from "./project";
import hanlearn from "./screenshots/hanlearn.png?screenshot";
import albionAdventureLand from "./screenshots/albion-adventure-land.png?screenshot";
import shapeNoteExplorer from "./screenshots/shape-note-explorer.png?screenshot";
import geotracks from "./screenshots/geotracks.png?screenshot";

// Every live Project, in display order. README.md gives the steps to add or remove one.
// An entry looks like this:
//   import weather from "./screenshots/weather.png?screenshot";
//   { name: "Weather", subdomain: "weather", description: "One line.", screenshot: weather },
export const projects: Project[] = [
  {
    name: "HanLearn",
    subdomain: "hanlearn",
    description: "Learn Chinese vocabulary with spaced repetition and a daily chengyu challenge.",
    screenshot: hanlearn,
  },
  {
    name: "Albion Adventure Land",
    subdomain: "albion-adventure-land",
    description: "A field companion for folklore sites, wild swims and old pubs across Britain.",
    screenshot: albionAdventureLand,
  },
  {
    name: "The Sacred Harp Explorer",
    subdomain: "shape-note-explorer",
    description: "Browse, search and find similar songs across four shape-note tunebooks.",
    screenshot: shapeNoteExplorer,
  },
  {
    name: "GeoTracks",
    subdomain: "geotracks",
    description: "Hear a short music clip and guess which country it comes from.",
    screenshot: geotracks,
  },
];
