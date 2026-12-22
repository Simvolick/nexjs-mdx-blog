# Klim Yadrintsev

[klimy.co](https://www.klimy.co/) sells Klim’s Facebook and Instagram advertising work to owners of small and medium businesses. It has three parts:

- **Portfolio** (`/`): case studies that open in place.
- **Funnel**: `/facebook-ads-agency` explains the service, `/apply` collects an enquiry in two steps and then opens Calendly. `/apply?start=1` is the same form for people who are ready to start. The offer wording lives in `src/content/site.ts`.
- **Klimy Magazine** (`/magazine`): signed articles written for search and Google Discover. Every story carries two service blocks.

The portfolio and funnel live in `src/app/(site)`, the magazine in `src/app/(magazine)`. Each group has its own root layout and stylesheet.

## Local development

Use Node 22 and pnpm 10.23.0.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

`LEAD_WEBHOOK_URL` is optional. When set, `/api/lead` forwards each enquiry there as JSON (Zapier, Make or a CRM). When it is missing, the form tells the visitor their answers were not saved and still offers Calendly.

## Adding an article

1. Write `src/content/articles/<slug>.mdx`. Start with the answer. The page supplies the `h1`, author and closing service block.
2. Add a 1600×900 image without text to `public/magazine/`.
3. Add an entry to `src/content/articles.ts`. The first entry leads the magazine. Set `published` to the day it goes live, and `updated` only after a real change.

Components available in MDX: `KeyPoints`, `Pull`, `Bars`, `Figure`, `Plug` and `BreakEven`. The sitemap, RSS feed, topic pages, metadata and structured data follow from the entry.

Use only figures from Klim’s own accounts, labelled with dates, or facts linked to their source.

## Checking the copy

```sh
pnpm check:copy            # every article and page
pnpm check:copy <file>     # one file, for example a new draft
pnpm check:copy --all      # with the measurements
```

`tools/copy-check.mjs` marks stock phrases, marketing words and rhythms that make copy sound generated, and wording repeated between articles. `pnpm test` runs it too. A clean result isn't proof of anything: read the text aloud before publishing.

## Verification

The tests start a local server for the production build and check its HTML, images, links, redirects and enquiry endpoint.

```sh
pnpm lint
pnpm typecheck
pnpm build
pnpm test
```

## Publishing

Vercel builds production from `main`. This repository is public, so drafts pushed to any branch can be read by anyone. The old consulting post redirects to `/magazine/fashion-ecommerce-consultant`; keep that redirect because the old address still has search history.

Keep case figures scoped to the specific placement and dates. Separate store sales from platform-reported events. Use the unrounded platform rates for the catalogue comparison. ELYTS ad spend as a percentage of revenue and its cost per acquisition are separate measures.
