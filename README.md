# Bah Bah Persian Garden - website
One-page static site: English `/`, Spanish `/es/`, Farsi `/fa/`. No dependencies (Python standard library).

## Build
- `python3 build.py preview` -> `dist-preview/` (hidden from Google)
- `python3 build.py live` -> `dist-live/` (indexable, with sitemap)

## Cloudflare (Workers, connected to this repo)
Settings are in `wrangler.jsonc`. Leave the build command empty.

| Project | Deploy command | Domain |
|---|---|---|
| bahbah-site (preview) | `npx wrangler deploy` | *.workers.dev only |
| bahbah-live | `npx wrangler deploy --env live` | bahbahrestaurant.com |

## Editing
- Text, FAQ, reviews: `content.py`
- Menu and prices: `menu_data.py`, then replace the PDFs in `assets/menu/` (same file names)
- Photos: `assets/img/<name>-480.webp` and `-896.webp`
- Address, phone, social links: top of `build.py`
- Boteh jegheh ornaments, patterns and photo frame: `boteh.py`
