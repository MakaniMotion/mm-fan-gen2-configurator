# mm-fan-gen2-configurator

3D configurator for the [MM-Fan GEN 2](https://github.com/MakaniMotion/mm-fan-gen2), a modular DIY fan. Put your fan together like a car: choose the build, a design and a logo, then get the matching parts list.

**Open it:** https://makanimotion.github.io/mm-fan-gen2-configurator/

## What it does

- **Build:** Desk or Stand, 1 to 4 MM-AIR modules, mains adapter or power bank
- **Design:** nine calm themes, or your own colour for every module, based on matte PLA shades
- **Logo:** shapes, short sayings or your own text on the badge and main board (preview only, the linked Gerber files contain the original logo)
- **List:** printed parts, shopping list, electronic parts, Gerber files and firmware
- **Price:** priced bill of materials for Germany with shop, link and price date. Unknown prices are shown as open, never estimated

## Run it

The site is plain HTML, CSS and JavaScript without a build step. It loads nothing from other servers: three.js 0.180.0 (MIT) and the font Archivo (OFL) are in `site/vendor/` with their licences.

```sh
npm start        # http://localhost:8080
```

The smoke test needs `npm install` and `npx playwright install chromium` once, then:

```sh
npm test
```

## Structure

| Path | Content |
| --- | --- |
| `site/index.html`, `site/style.css`, `site/app.js` | The configurator |
| `site/data/releases.json` | States of the fan repository, newest first. The first one is used |
| `site/data/main/parts.json` | Simplified 3D parts, made from the STL files |
| `site/data/main/bom.json` | Electronic and mechanical parts per module |
| `site/data/prices-de.json` | Prices for Germany, researched by hand |
| `tools/build-parts.mjs` | Creates `parts.json` |

## Publishing

Every change on `main` that touches `site/` goes live through GitHub Pages (`.github/workflows/pages.yml`). Pages needs the source "GitHub Actions" in the repository settings.

## Update the data

**3D parts:** run this after STL files have changed in mm-fan-gen2:

```sh
node tools/build-parts.mjs ../mm-fan-gen2 site/data/main/parts.json
```

**Prices:** edit `site/data/prices-de.json`. In each item, `b` holds the price breaks as `[from packs, price]`, `k` the pieces per pack, `d` the price date and `u` the link. Item names must match `bom.json` and `app.js`. Mouser prices are assumed to be net, 19 % VAT is added.

## Versions

Versions follow `MAJOR.MINOR.PATCH` and are listed in [CHANGELOG.md](CHANGELOG.md).

## Licence of the fan data

The 3D parts and part lists come from mm-fan-gen2 and stay under the [MakaniMotion Private Non-Commercial License](https://github.com/MakaniMotion/mm-fan-gen2/blob/main/LICENSE.md).
