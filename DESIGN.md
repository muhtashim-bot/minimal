# iFarmer one page: design rules

For equity investors first, then banks and lenders. Agritech, not software: real field photos, plain words, almost no motion. Values live as CSS variables in `src/app/globals.css`; components use the names, never raw values.

## Color

| Token | Light (main) | Dark (/dark) | Role |
| --- | --- | --- | --- |
| `--bg` | `#FFFFFF` | `#0C1828` | Page background |
| `--band` | `#F2F5EC` | `#101E33` | The one tinted section (AI and data) |
| `--ink` | `#17241A` | `#F3F6FA` | Headings and names |
| `--soft` | `#5B6A5E` | `#AAB8C9` | Body text, units, notes (5.2:1 or more) |
| `--rule` | `#DCE3D3` | `#22344E` | Section and row dividers |
| `--btn-bg` / `--btn-fg` | `#46701F` / `#FFFFFF` | `#C9E65A` / `#0C1828` | The only button style |
| `--mark` | `#88BB41` | `#C9E65A` | Top rule over each service figure |
| `--focus` | `#46701F` | `#C9E65A` | Keyboard focus ring |
| `--live` / `--pilot` / `--dev` | `#46701F` / `#8F5E0A` / `--soft` | `#C9E65A` / `#F5A24A` / `--soft` | Capability status |

No gradients, no glass, no shadows.

## Type

Quicksand (500, 600, 700), self-hosted with `@fontsource/quicksand`.

| Use | Size | Weight |
| --- | --- | --- |
| Opening line (h1) | 34 to 48px, line height 1.1 | 700 |
| Section title (h2) | 30 to 40px, line height 1.12 | 700 |
| Figure | 36px | 700 |
| Item name (h3) | 18 to 21px | 700 |
| Lead | 19px | 500 |
| Body | 16px, line height 1.6 | 500 |
| Small (units, status, footer) | 13 to 15px | 500 to 600 |

Sentence case everywhere. No all-caps labels.

## Space and shape

- Content width 1040px, 24px gutters.
- Section padding 72 to 120px; every section starts with a 1px rule.
- Radius: photo 14px (16px dark); button fully round. Nothing else is rounded.

## Components

- **Button:** one style, 50px high. Hover darkens the colour (light) or lightens it (dark), 150ms. This is the only motion on the page.
- **Links:** underlined in body text and footer; nav links underline on hover.
- **Service:** figure, unit, name, one line.
- **Capability row:** name, status dot and word, one line.

## Imagery

One photo: farmers at an iFarmer Center. Real iFarmer photos only, no stock or generated images. No figure, screenshot or case study goes up until it is approved.
