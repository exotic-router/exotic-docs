<p align="center">
  <a href="https://exoticrouter.com/docs/"><img src="src/assets/logo.svg" width="72" alt="ExoticRouter"></a>
</p>
<h1 align="center">ExoticRouter Docs</h1>
<p align="center">
  The docs for <a href="https://exoticrouter.com">ExoticRouter</a>: one API for every LLM, in OpenAI, Anthropic and Gemini formats.<br>
  <a href="https://exoticrouter.com/docs/">Read the docs</a> · <a href="https://exoticrouter.com/docs/quickstart/">Quickstart</a> · <a href="https://exoticrouter.com/docs/zh/">简体中文</a>
</p>

## Develop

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

## Contributing

Found something wrong or unclear? Every page has an "Edit page" link, or open an issue. Pull requests are welcome.
