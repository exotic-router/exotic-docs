<p align="center">
  <a href="https://docs.exoticrouter.com/"><img src="src/assets/logo.svg" width="72" alt="ExoticRouter"></a>
</p>
<h1 align="center">ExoticRouter Docs</h1>
<p align="center">
  The docs for <a href="https://exoticrouter.com">ExoticRouter</a>: one API for every LLM, in OpenAI, Anthropic and Gemini formats.<br>
  <a href="https://docs.exoticrouter.com/">Read the docs</a> · <a href="https://docs.exoticrouter.com/quickstart/">Quickstart</a> · <a href="https://docs.exoticrouter.com/zh/">简体中文</a>
</p>

## Develop

The ExoticRouter API docs: an [Astro Starlight](https://starlight.astro.build/) site in English and Chinese.

```sh
pnpm install
pnpm dev     # http://localhost:4321/
pnpm build   # static site in dist/
```

The site is built with `base: '/docs'`. exotic-engine's deploy copies `dist/` into the main site, so it is served at
https://docs.exoticrouter.com/ (Chinese at `/docs/zh/`).

## Adding a page

1. Write `src/content/docs/<slug>.md` with `title` and `description` frontmatter, and its translation at
   `src/content/docs/zh/<slug>.md`.
2. Add the slug to its group in the `sidebar` in `astro.config.mjs`.

Links to other docs pages are written in full (`/models/`, `/zh/models/`). Links to the main site are
absolute (`https://exoticrouter.com/dashboard/keys/`). `## Heading {#id}` sets a heading's anchor.
The pages under `integrations/` were generated once from the old site's tool lists. Edit them by hand from now on.

## Deploy

Every push to `main` deploys to production (`.github/workflows/deploy.yml`, Vercel project `exotic-docs`).
By hand: `vercel deploy --prod`. DNS for `docs.exoticrouter.com` is in exotic-engine's terraform.

## Contributing

Found something wrong or unclear? Every page has an "Edit page" link, or open an issue. Pull requests are welcome.
