# gharvey.dev

The Listing of all live Projects at `https://gharvey.dev`.

## Add a Project

1. Put a 1600×1000 PNG Screenshot in `src/screenshots/<subdomain>.png`.
2. In `src/projects.ts`, import the Screenshot with the `?screenshot` query.
3. In `src/projects.ts`, add an entry with `name`, `subdomain`, `description`, and `screenshot`.
4. Push to `main`.

The order of the entries is the display order. To remove a Project, delete its entry and its Screenshot.

The build fails if a field is missing or empty, or if a Screenshot is missing. The build also fails if a Subdomain is not a valid DNS label or is used by two Projects.

## Commands

- `npm run dev`: start the development server.
- `npm test`: run the type check and the tests.
- `npm run build`: run the tests, then write the pre-rendered Listing to `dist/`.
- `npm run preview`: serve `dist/` with `wrangler dev`.

## Deploy

Cloudflare Workers Builds builds each push to `main`. A failed test stops the deploy.

Use these values in the Workers Builds settings:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`

The owner does these steps one time in the Cloudflare dashboard:

1. Connect this GitHub repo to Workers Builds.
2. Add a proxied DNS record for `www.gharvey.dev`.
3. Add a redirect rule from `www.gharvey.dev` to `https://gharvey.dev`, with status 301. Keep the path.
