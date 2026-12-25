# Klim Yadrintsev

[klimy.co](https://www.klimy.co/) introduces Klim and his Facebook and Instagram ad management work.

- The homepage (`/`) pairs the campaign viewer with four expandable cases. Keep the fragment IDs in sync. Clients can follow an old link directly to its case.
- The profile (`/klim-yadrintsev`) is also the destination for magazine bylines and the old `/bio` URL. The profile lives in the site group. Keep its public URL and Person identifier in sync with `src/content/site.ts`.
- The service page (`/facebook-ads-agency`) explains the scope, approvals and weekly reporting. The printable example (`/proposal`) uses fictional shop figures. All calculations run in the browser. The fee in the worksheet is editable and the service page quotes individually.
- Contact (`/apply`) offers Calendly, Instagram and LinkedIn. The email link appears when `EMAIL` is set in `src/content/site.ts`. Article booking links pass the slug as `utm_campaign`.
- Klimy Magazine (`/magazine`) has its own layout and stylesheet. Each story carries two service blocks. The homepage uses the same click-to-play video component as the magazine and links to the transcript.

The profile, portfolio and service pages live in `src/app/(site)`, the magazine in `src/app/(magazine)`. Each group has its own root layout and stylesheet.

## Local development

Use Node 22 and pnpm 10.23.0.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

## Adding an article

1. Write `src/content/articles/<slug>.mdx`. Start with the answer. The page supplies the `h1`, author and closing service block.
2. Add a 1600×900 image without text to `public/magazine/`.
3. Add an entry to `src/content/articles.ts`. The first entry leads the magazine. Set `published` to the day it goes live, and `updated` only after a real change.

Components available in MDX: `KeyPoints`, `Pull`, `Bars`, `Figure`, `Plug`, `Video` and `BreakEven`. The sitemap, RSS feed, topic pages, metadata and structured data follow from the entry.

### An article about a video

1. Add the video to `src/content/videos.json` under its YouTube id, with what Klim says in it word for word.
2. Save a 720×1280 poster as `public/magazine/video/<id>.jpg`.
3. Set `video: "<id>"` in the article’s entry and put `<Video>One or two sentences.</Video>` in the text. The page adds the player, the transcript, the links and the `VideoObject` data. Nothing loads from YouTube until a reader presses play.

Use only figures from Klim’s own accounts, labelled with dates, or facts linked to their source.

## Checking the copy

```sh
pnpm check:copy            # every article and page
pnpm check:copy <file>     # one file, for example a new draft
pnpm check:copy --all      # with the measurements
```

`tools/copy-check.mjs` marks stock phrases, marketing words and rhythms that make copy sound generated, and wording repeated between articles. `pnpm test` runs it too. A clean result isn't proof of anything: read the text aloud before publishing.

## Verification

The tests start a local server for the production build and check its HTML, images, links, redirects and contact links.

```sh
pnpm lint
pnpm typecheck
pnpm build
pnpm test
```

## Publishing

Vercel builds production from `main`. This repository is public, so drafts pushed to any branch can be read by anyone. The old consulting post redirects to `/magazine/fashion-ecommerce-consultant`; keep that redirect because the old address still has search history.

Vercel calls `/api/indexnow` every morning (`vercel.json`). It sends the articles whose `published` or `updated` date is today or yesterday to Bing and the other IndexNow search engines, so those dates have to be right. The key file in `public/` proves ownership: keep its name and content.

Keep case figures scoped to the specific placement and dates. Separate store sales from platform-reported events. Use the unrounded platform rates for the catalogue comparison. ELYTS ad spend as a percentage of revenue and its cost per acquisition are separate measures.
