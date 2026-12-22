# iFarmer: the one page

A single-page site for investors and lenders: what iFarmer does, how it uses AI and data, who runs it, and how to get in touch. Built from the "one page, take two" design. Design rules are in [DESIGN.md](DESIGN.md).

| Page | What it is |
| --- | --- |
| `/` | The page, light |
| `/dark/` | The same page, dark, for comparison (not indexed) |

The Vercel project `ifarmer-minimal` deploys `main`. The earlier photo-led version of this repo is kept on the `photo-led` branch.

## Change the words

All words and figures are in `src/content/site.ts`. The page layout is `src/components/OnePage.tsx`.

Still to confirm: the investor relations email (now `hello@ifarmer.asia`) and an as-of date for each figure.

## Run it locally

Node.js 18.18 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```
