# Smṛti

My personal blog, at https://www.harsha-kadekar.blog

## Preview locally

    bundle exec jekyll serve --config _config.yml,_config.preview.yml

Open http://localhost:4000. The buttons at the bottom right switch themes; they only exist in the preview.

## Change the theme

`theme_config` in `_config.yml` decides:

- `theme: daily` gives each day one theme from `daily_themes`. Every theme gets a turn before any repeats. The visitor's own date decides, so it changes at their midnight.
- `theme: hoysala` (or any name) always uses that one.

The themes:

- `hoysala`: star platform and carved frieze, in soapstone colours
- `rangoli`: white yantra on a red-earth doorstep
- `ilkal`: the temple border of an Ilkal sari down the left edge
- `phalaka`: masthead, nav bar and left sidebar
- `suchi`: monospaced and dense

## Add a theme

1. Copy a file in `assets/themes/`, for example to `assets/themes/new.css`.
2. Add its name to `preview_themes` in `_config.preview.yml`, and to `daily_themes` in `_config.yml`.
3. Add its page colours and Kannada fonts to `_data/themes.yml`, so nothing flashes between pages.

`base.css` holds what every theme shares. Colours are written `light-dark(light, dark)`, so every theme has both modes. A theme sets the colour and font variables, then places the four regions: `.site-header`, `.site-nav`, `main` and `.site-aside`. The HTML is the same for every theme, so a new look should not need template changes.

## Where things live

| What | File |
|---|---|
| Home page intro | `index.md` |
| "Start here" posts | `_data/featured.yml` |
| Current book | `_data/reading.yml` |
| Contacts | `_data/contacts.yml` |
| Navigation, both languages | `_data/nav.yml` |
| Kannada headings | `_data/labels.yml` |
| Posts | Written in Obsidian, then converted into `_posts/` |

## Fonts

Baloo Tamma 2 (hoysala) and Anek Kannada (the others) are in `assets/fonts/`, under the SIL Open Font License included there.

## Moving to my own server

Nothing in `assets/` depends on Jekyll or a CDN, so it can be served as is. The files in `_includes/` are small and map one to one to template partials. These parts are stand-ins until there is a backend:

- `_data/featured.yml`: becomes the top 3 posts by views
- `search.json` and `assets/js/search.js`: become `/search?q=`, which the search form already sends
- "Reply by email": becomes comments

Posts are at `/<slug>.html` today. If they move to `/posts/<slug>`, redirect the old addresses.
