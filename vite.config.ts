import react from "@vitejs/plugin-react";
import { imagetools } from "vite-imagetools";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [
    react(),
    imagetools({
      // `import shot from "./screenshots/x.png?screenshot"` gives WebP at 800w and 1600w for a srcset.
      defaultDirectives: (url) =>
        url.searchParams.has("screenshot")
          ? new URLSearchParams({ w: "800;1600", format: "webp", as: "picture" })
          : new URLSearchParams(),
    }),
  ],
  test: {
    include: ["src/**/*.test.ts"],
  },
});
