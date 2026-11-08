# WeForge identity

WeForge is an Explorer for browsing Radicle repositories, issues, and patches. The package/application name remains `radicle-explorer`; the visible name, HTML name metadata, document title, and manifest name are `WeForge`. Marketing pages inherit the shared application header and wordmark, shared palette and typography tokens, global focus treatment, and new browser and installation icons.

## Typography

| Use | Family | Weights | License |
| --- | --- | --- | --- |
| Wordmark | Anybody 1.113 | 600 | SIL Open Font License 1.1 (`public/fonts/OFL-Anybody.txt`) |
| Interface | Recursive 1.085 | 400, 500, 600, 700 | SIL Open Font License 1.1 (`public/fonts/OFL-Recursive.txt`) |
| Bundled code | Fira Code 6.2 (font version 6.002) | 400, 500, 600, 700 | SIL Open Font License 1.1 (`public/fonts/OFL-FiraCode.txt`) |
| Marketing headings | Bricolage Grotesque 1.001 (variable: optical size 12–96, width 75–100; Latin subset) | 200–800 | SIL Open Font License 1.1 (`public/fonts/OFL-BricolageGrotesque.txt`) |

Anybody, Recursive and Bricolage Grotesque use `system-ui, sans-serif` fallbacks. Fira Code uses `ui-monospace, monospace`; ligatures are the font's default features and nothing in the application disables them. The optional System code-font choice remains `monospace`. The static files are served from `public/fonts/`; no font is fetched from a third party. Recursive is primarily Latin with partial Greek coverage, so other scripts use the fallback stack.

Source projects are [Anybody](https://github.com/Etcetera-Type-Co/Anybody), [Recursive](https://github.com/arrowtype/recursive), [Bricolage Grotesque](https://github.com/ateliertriay/bricolage) (Latin subset from Fontsource's `@fontsource-variable/bricolage-grotesque` 5.3.0), and the [Fira Code 6.2 release](https://github.com/tonsky/FiraCode/releases/tag/6.2).

## Jade palette

| Semantic role          | Light     | Dark (Jade Deepest) |
| ---------------------- | --------- | ------------------- |
| Surface base           | `#f0f3f2` | `#040907`           |
| Canvas                 | `#f8fbfa` | `#09100e`           |
| Subtle surface         | `#e8ebea` | `#101816`           |
| Mid surface            | `#dde3e1` | `#171f1d`           |
| Strong surface         | `#d2d9d7` | `#1f2725`           |
| Primary text           | `#28302d` | `#dae4e1`           |
| Secondary text         | `#3c4542` | `#c0cac7`           |
| Tertiary text          | `#48514e` | `#adb7b4`           |
| Quaternary text        | `#515a58` | `#9da7a4`           |
| Subtle border          | `#dde3e1` | `#171f1d`           |
| Mid border             | `#d2d9d7` | `#1f2725`           |
| Strong border          | `#b6c0bd` | `#3d4643`           |
| Brand surface          | `#016e5b` | `#49b49b`           |
| Brand hover            | `#035e4d` | `#5ec7ad`           |
| On-brand text          | `#f8fbfa` | `#101816`           |
| Brand text/link        | `#056453` | `#75cbb4`           |
| Brand border/indicator | `#017460` | `#49b49b`           |

The palette is integrated into the existing unconditional primitive scale in `public/colors.css`. Consequently, the dark modal scrim resolves to `#101816a3`, rather than the frozen design export's `#00060fa3`. This is the single accepted deviation from the approved design export.

Marketing pages raise their cards, and the command boxes inside them, through `--marketing-card-surface` and `--marketing-well-surface` in `public/marketing/marketing.css`. In light mode these are the canvas and the subtle surface. In dark mode they step up to the subtle and mid surfaces, because the dark canvas sits too close to the base to set a card apart from the page.

## Icons and metadata

The Weave mark is the interlocking-loop asset at `public/images/weforge-mark.svg`. The header on every route and the marketing footer show the mark before the wordmark, drawn inline in the brand border color (`--color-border-brand`). Browser and installation assets are `public/favicon.svg`, `public/favicon.png`, `public/images/apple-touch-icon.png`, `public/images/weforge-icon-192.png`, and `public/images/weforge-icon-512.png`. The manifest icons use purpose `any`.

The exact HTML and manifest description is: “WeForge is an opinionated software factory built on Gas City and Radicle: the tools and the workflow to take a project from idea to delivery.” The manifest id remains `radicle-explorer`, its start URL remains `/`, and its display mode remains `standalone`.

## Reference screenshots

The screenshots in `docs/identity/` were captured on 2026-10-13 through the e2e harness: a production build with `nodes.homepage` set to `landing`, as on the live site after go-live, served by `npm run serve -- --strictPort --port 3001` against the e2e fixture httpd on localhost:8081. A one-off Playwright spec waited for network and font loading, then captured the node route and the source-browsing fixture's `src/true.c` source route in light and dark color schemes at 1440x900 and 375x812 CSS pixels. The spec was not committed.
