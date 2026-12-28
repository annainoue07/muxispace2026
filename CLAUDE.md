# Muxi Space · 木兮空间 — project notes for Claude

## What this is
Static bilingual (English + Simplified Chinese) website for **Muxi Space · 木兮空间**, live at https://muxispace.com.
Business: personalised shell porcelain (贝瓷) tea and dining sets, made in partnership with
**Osmanthus Hut 木犀斋** (Osmanthus Art & Cultural Co., New Taipei, Taiwan — osmanthus-hut.com).
Customers personalise sets with a name, family name or character (e.g. 福). **No prices on the site**: everything goes to the enquiry/quote form.

## Deployment
- GitHub repo `annainoue07/muxispace2026`, branch `main`.
- Cloudflare **Worker with static assets** (not Pages), project name `muxispace`. `wrangler.jsonc` serves `./public`, with `not_found_handling: 404-page`.
- Every push to `main` auto-deploys. No build step: plain HTML/CSS/JS.

## Structure
- `public/index.html`, `collections.html`, `about.html`, `contact.html`, `404.html`. The header and footer are duplicated in each page, so keep them in sync.
- `public/css/style.css`: the base design; colours are CSS variables in `:root`.
- `public/css/season.css`: a single `@import` choosing the theme in `public/css/themes/` (currently `cny-2027.css`; `none.css` = no theme).
- `public/js/season.js`: the seasonal banner text (en/zh) and `enabled` flag.
- `public/js/main.js`: the language toggle (adds `zh` class on `<html>`, saved in localStorage `muxi-lang`), mobile menu, scroll reveal.
- `public/images/`: photos taken from the owner's catalog (犀貝瓷_型錄.docx).

## Conventions
- All visible text is written twice: `<span class="en">…</span><span class="zh">…</span>`. Placeholders use `data-ph-en`/`data-ph-zh`, `<option>` uses `data-en`/`data-zh`, and page titles use `data-title-en`/`data-title-zh` on `<html>`.
- Style: warm and rustic with elegant Chinese touches, premium and calm. Fonts: Cormorant Garamond, Inter, Noto Serif SC (Google Fonts).
- Avoid health claims (antibacterial, "activated water", etc.); the owner's catalog is cautious about these.

## Collections (names created for the owner)
| id | Name | Set |
|---|---|---|
| tea | Tea Ritual · 茗心 | 1 teapot + 2 teacups |
| feast | Grand Feast · 华宴 | 16 pc: 4 small plates, 4 large plates, 4 bowls, 4 cups |
| reunion | Reunion · 团圆 | 12 pc: 4 small plates, 4 large plates, 4 bowls |
| serenity | Serenity · 静好 | 6 pc: 2 small plates, 2 large plates, 2 bowls |
`contact.html?collection=<id>` preselects the collection; `?subject=` prefills the subject.

## Status / next steps
1. DONE: repo, Cloudflare deploy, custom domain, full static site, CNY 2027 theme (Year of the Goat, 6 Feb 2027).
2. NEXT: connect the enquiry form to **Web3Forms**. Replace `YOUR_WEB3FORMS_ACCESS_KEY` in `public/contact.html`. The owner's email is still a placeholder (test@gmail.com).
3. Later: real Instagram, Xiaohongshu and WeChat links/QR codes (placeholders in `contact.html`), a logo, and possibly swapping product photos.
4. Open questions for the owner: Simplified vs Traditional Chinese; confirm the bespoke-process wording and partner facts.

## Working style
The owner prefers to go **one step at a time**, with clear click-by-click instructions for dashboards (GitHub, Cloudflare).
