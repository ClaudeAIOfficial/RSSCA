# RWAScan

The home of Real World Assets on Robinhood Chain — discover, track and analyze every tokenized RWA in one place.

## Deploy

1. Push this repo to GitHub.
2. Import it at vercel.com/new.
3. Framework preset: **Other** · Build command: **none** · Output directory: **root**. Deploy.

`index.html` is the entire app, compiled and minified (React + charts bundled, no CDN dependencies), so Vercel serves it as a plain static site.

## Files

- `index.html` — the deployed app
- `src/RWAScan.jsx` — editable source; recompile into index.html after changes

## Notes

- All market data is seeded demo data (labeled in the footer).
- The AI insight button needs a serverless endpoint holding an Anthropic API key to work in production; until then it shows a graceful offline fallback.
