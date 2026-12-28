# muxispace.com

Website for **Muxi Space · 木兮空间**: personalised shell porcelain, made with Osmanthus Hut, Taiwan.
Deployed as a Cloudflare Worker with static assets. Every push to `main` goes live automatically.

## Files
| Path | What it is |
|---|---|
| `public/index.html` | Home |
| `public/collections.html` | Collections & bespoke service |
| `public/about.html` | Brand story & partnership |
| `public/contact.html` | Enquiry form & social links |
| `public/404.html` | "Page not found" page |
| `public/css/style.css` | Main design (colours are variables at the top) |
| `public/css/season.css` | **Picks the current seasonal theme** (one line) |
| `public/css/themes/` | Seasonal themes, e.g. `cny-2027.css`, `none.css` |
| `public/js/season.js` | **Seasonal banner text** (English + Chinese) |
| `public/js/main.js` | Language switch, menu, animations |
| `public/images/` | Photos |
| `wrangler.jsonc` | Cloudflare settings |

## Changing the seasonal theme
1. Copy `public/css/themes/cny-2027.css` to a new file (e.g. `mid-autumn-2027.css`) and change the colours and decorations.
2. In `public/css/season.css`, point the `@import` line at the new file (use `none.css` for no theme).
3. In `public/js/season.js`, update the banner text, or set `enabled: false`.

## English / Chinese text
Every piece of text appears twice: `<span class="en">…</span><span class="zh">…</span>`.
The 中文/EN button switches between them and remembers the visitor's choice.
