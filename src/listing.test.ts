import { describe, expect, it } from "vitest";
import { render } from "./entry-server";
import type { Project } from "./project";

const screenshot = {
  sources: { webp: "/a-800.webp 800w, /a-1600.webp 1600w" },
  img: { src: "/a-1600.webp", w: 1600, h: 1000 },
};

function project(subdomain: string): Project {
  return { name: `Name ${subdomain}`, subdomain, description: `About ${subdomain}`, screenshot };
}

function hrefs(html: string): string[] {
  return [...html.matchAll(/href="([^"]*)"/g)].map((m) => m[1]);
}

describe("render", () => {
  it("links each Project to its Subdomain in array order", () => {
    const html = render([project("weather"), project("atlas"), project("chords")]);
    expect(hrefs(html)).toEqual([
      "https://weather.gharvey.dev",
      "https://atlas.gharvey.dev",
      "https://chords.gharvey.dev",
    ]);
  });

  it.each(["", "Weather", "-weather", "weather-", "my_app", "a.b", "a".repeat(64)])(
    "throws on the invalid Subdomain %j",
    (subdomain) => {
      expect(() => render([project(subdomain)])).toThrow();
    },
  );

  it("accepts a 63-character Subdomain with digits and inner hyphens", () => {
    expect(() => render([project("a1-" + "b".repeat(60))])).not.toThrow();
  });

  it.each(["name", "description"] as const)("throws on an empty %s", (field) => {
    expect(() => render([{ ...project("weather"), [field]: " " }])).toThrow(field);
  });

  it("throws when two Projects share a Subdomain", () => {
    expect(() => render([project("weather"), project("atlas"), project("weather")])).toThrow(/weather/);
  });
});
