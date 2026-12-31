# Type

## Names: Geist Medium

Every product's name (the wordmark) is set in **Geist, weight 500, tracked −0.025em, in sentence case**: "Lyrate", "Avia".

![Geist Medium as a specimen, and the Lyrate and Avia wordmarks beside their marks, in dark and light mode](img/type.svg)

- Geist is under the SIL Open Font License 1.1, so it can be embedded in apps and served on the web. On the web load it from Google Fonts or self-host the woff2 in [`fonts/`](../fonts/); in an app, bundle the font file with its licence.
- The market apps use Geist by default but aren't bound to it. If an app needs a face of its own, it may change it; record the change and the reason in [decisions.md](decisions.md).
- Geist replaced Outfit on 2026-11-14. Apps still using Outfit move when they next touch their wordmark.

## Everything else: one family per platform

- **On iOS and macOS, the system font**, through the platform's text styles. Large titles are the system's large title in semibold (`Design.Typography.title`), and the figures that matter are semibold with equal-width digits (`Design.Typography.figure`). It matches the tab bars, sheets and keyboards the system draws, and scales with Dynamic Type.
- **On the web, Geist** (`--ds-font`), for body, labels, titles and figures alike. Titles and figures change only weight and tracking (`--ds-title-*`, `--ds-figure-*`).
- A market app that chooses a face of its own uses it on the web for all of these, and records the change in [decisions.md](decisions.md).

Geist titles over system body text on iOS looked like two typefaces on one screen, so we dropped it there (decisions.md, 2026-12-10).

Whatever the face, text colours follow the platform ([colour.md](colour.md)).

## Sizes on the web

The same names serve every page. Which ones it uses depends on what the page is for and how wide it is.

| Text | Working page, desktop | Phone | Something long to read |
| --- | --- | --- | --- |
| Page title | `title-1` 28 | 30 | 40, or 32 on a phone |
| Section heading | `callout` 16 | 18 | `title-2` 22 |
| Body, rows, fields | `working` 14 | `callout` 16 | `body` 17, line height 1.65 |
| Secondary line, label | `footnote` 13 | 14 to 15 | `footnote` 13 to 14 |
| A number in a row | `figure` 18 | `figure` 18 | |
| The number a row opens with | `figure-lead` 26 | `figure-lead` 26 | `figure-lead` 26 |

- Nothing that has to be read is under 12.
- A field on a phone is never under 16, because iOS zooms the page into a smaller one.
- A column of running text is at most 680 px wide.

## Faces considered

On 2026-12-12 we [kept Geist for web interfaces](decisions.md#2026-12-12-keep-geist-on-the-web) after trying DM Sans, Source Sans 3, Sora, Nunito and a pairing of Newsreader headings with Geist.

Compared on 2026-11-14: Outfit, Sora, Plus Jakarta Sans (geometric); Geist, Inter Tight, Instrument Sans (grotesk); Figtree, Manrope, Onest (humanist). The finalists were Sora, Geist and Figtree; Geist was chosen.
