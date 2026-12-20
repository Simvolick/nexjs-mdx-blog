# Klim Yadrintsev

[klimy.co](https://www.klimy.co/) is a single-page portfolio for Klim’s Facebook and Instagram advertising work. The App Router generates the page and the social preview at build time. Native details elements keep the cases readable without scripts. Client components switch the prints, open and share linked cases, scroll through the catalogue and compare headlines for the Hong Kong concept. Contact goes directly to Instagram or LinkedIn.

## Local development

Use Node 22 and pnpm 10.23.0. No credentials or external data connections are required.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

## Verification

Run the following from the project root. The tests start a local server for the production build and check its HTML, images, links and redirects.

```sh
pnpm lint
pnpm typecheck
pnpm build
pnpm test
```

## Publishing

Vercel builds production from `main`. Legacy bio, blog and landing page URLs redirect to the homepage. Git history retains the previous site. Keep case figures scoped to the specific placement and dates. Link clicks and video plays describe engagement, not sales.
