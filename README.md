# exotic-docs

The ExoticRouter API docs: an [Astro Starlight](https://starlight.astro.build/) site in English and Chinese.

```sh
pnpm install
pnpm dev     # http://localhost:4321/docs/
pnpm build   # static site in dist/
```

The site is built with `base: '/docs'`. exotic-engine's deploy copies `dist/` into the main site, so it is served at
https://exoticrouter.com/docs/ (Chinese at `/docs/zh/`).

## Adding a page

1. Write `src/content/docs/<slug>.md` with `title` and `description` frontmatter, and its translation at
   `src/content/docs/zh/<slug>.md`.
2. Add the slug to its group in the `sidebar` in `astro.config.mjs`.

Links to other docs pages are written in full (`/docs/models/`, `/docs/zh/models/`). Links to the main site stay
plain site paths (`/dashboard/keys/`, `/zh/dashboard/keys/`). `## Heading {#id}` sets a heading's anchor.
The pages under `integrations/` were generated once from the old site's tool lists. Edit them by hand from now on.
