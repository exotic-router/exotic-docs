# ExoticRouter documentation

Source of [docs.exoticrouter.com](https://docs.exoticrouter.com), in English and Simplified Chinese. Built with [Astro Starlight](https://starlight.astro.build/).

## Development

```sh
pnpm install
pnpm dev      # http://localhost:4321/
pnpm build    # static site in dist/
```

## Adding a page

1. Write `src/content/docs/<slug>.md` with `title` and `description` frontmatter, and its translation at `src/content/docs/zh/<slug>.md`.
2. Add the slug to its group in the `sidebar` in `astro.config.mjs`.

Links between docs pages are root-relative (`/models/`, `/zh/models/`). Links to the main site are absolute (`https://exoticrouter.com/dashboard/keys/`). `## Heading {#id}` sets a heading's anchor.

## Deployment

Every push to `main` is deployed to production by `.github/workflows/deploy.yml` (Vercel project `exotic-docs`). DNS for `docs.exoticrouter.com` is managed in exotic-engine's Terraform.

## Contributing

Corrections are welcome. Use the "Edit page" link on any page, or open an issue.
