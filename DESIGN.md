# Pawabase design system

The identity is the capsule and code mark (a filled rear lobe behind an outlined capsule holding `< >`) with the outlined
**pawabase** wordmark, from `pawabase-brand-kit` (see its `Pawabase-Brand-Guide.pdf`). Use the generated files in `public/brand`
(built by `scripts/brand/build.py` from the kit); do not redraw, stretch, thicken the strokes, swap the brackets, add effects, or
type the wordmark as text.

## Palette

From the brand kit:

| Ink | Value | Role |
| --- | --- | --- |
| Orange | `#FF6A00` | The mark, and accents with restraint: the active, chosen or live thing |
| Ivory | `#FCF8F5` | Text and primary actions on dark surfaces; light canvas |
| Near black | `#090909` | Dark canvas (the site uses `#050506`), text on light |
| Quiet border | `#292827` | Fine, low-contrast borders |

Type is Plus Jakarta Sans: medium headings, regular body, generous spacing. No drop shadows, glossy cards or decorative glows.

## Logo and icons

- `horizontal-dark.svg` (orange mark, ivory lettering) on dark surfaces; `horizontal-light.svg` (orange mark, near-black lettering) on light.
- `horizontal-white.svg` and `horizontal-black.svg`: single-colour lockups. The docs use these, not the coloured ones.
- `mark.svg` (orange), `mark-white.svg`, `mark-ivory.svg`, `mark-black.svg`: the symbol alone, centred in a 256 square, for avatars, favicons and compact spots.
- `cloud-dark.svg` / `cloud-light.svg`: the Pawabase Cloud lockup.

Minimum widths: lockup 140 px, symbol 32 px. Keep clear space of half the capsule's height on every side.

## Components

Primary actions use warm white with ink text on dark surfaces, and ink with warm-white text on light surfaces. Secondary actions use a subtle tonal fill and graphite border. Keyboard focus has a visible warm-white or ink outline with an offset. Disabled actions use reduced opacity.

Use fine borders and small tonal steps to distinguish canvas, panels and raised surfaces. Preserve existing responsive grids and interaction patterns. Keep a 4px spacing rhythm; table sections have 16px separation. Use the existing product typeface, strong display headings, and clear secondary copy. Code uses weight and neutral contrast rather than syntax hues.

Keep the product interface dark. Both marketing websites and the product use the dark palette throughout. The inverse logo assets are available for light documents.
