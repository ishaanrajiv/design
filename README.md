# Design

The design language behind my apps: the building blocks every screen is made from, and the ideas behind them. It describes; it doesn't legislate. It gives each app its marks, its colours and its type as named parts, and leaves the components (a progress bar, a filter row, a settings screen) to the app. Every app copies its tokens and icons from here. There's nothing to install.

Building a screen? Start with [DESIGN.md](DESIGN.md).

![Every mark, as its dark and light app icon, grouped into market apps, the site and lab tools](docs/img/marks.svg)

Lyrate, Avia and Tern are out; Paperside and Hocin haven't launched yet. The lab tools (Homelab, Otto, Library, Books, Primer, Undercut and Proser) are only for me.

## How it fits together

| Layer | What it holds | Where |
| --- | --- | --- |
| **Tokens** | Every value: grounds, accents and their derived shades, states, the mark ladder, type. The build checks them. | `tokens/tokens.json`, built to `dist/` |
| **Parts** | The pieces a screen is built from, each made of tokens and published by name: Page, Raised, Tint, Track and fill, Unlit, Title, Figure… No layout and no shape of their own. | [docs/parts.md](docs/parts.md) |
| **Ideas** | The judgement: what each part is for, how parts compose, and the habits to reject. | [DESIGN.md](DESIGN.md) |
| **Components** | How a particular screen puts the parts together. | Each app, not here |

A fix goes in the narrowest place that holds it. Something joins this repo when a second app arrives at it on its own; until then it stays in the app that needed it. The reasons are in [docs/decisions.md](docs/decisions.md) (2026-12-10).

## The ideas

1. **The system draws navigation; we draw content.** Tab bars, sheets, menus and alerts are the system's, glass included. The grounds under content are ours.
2. **Text follows the platform.** iOS and macOS use the system's label colours, and the web mirrors them. Cream is never a text colour.
3. **Cream is a light.** Cream (Navy in light mode) fills the one chosen thing and the primary button. If everything is lit, nothing is.
4. **Higher is lighter.** Page, group, raised: each lighter than the one under it, in both appearances.
5. **One lit thing.** A mark has one accent region, a chart lights the point that matters, and an empty screen waits with its mark unlit.
6. **Nest shallow.** A thing sits in one container at most.
7. **The accent is the app, never a state.** States have their own shared colours.
8. **Nothing by colour alone.** A destructive action has a glyph and a verb; a state has a glyph and a word.
9. **How often something happens decides whether it moves.** Frequent things don't animate; occasional ones use a spring with no bounce.

Each comes with its reason in [DESIGN.md](DESIGN.md).

## Colour

Each colour has one job, and the same screen reads the same in both appearances:

![A reading screen in dark and light mode, each element labelled with the colour role it uses](docs/img/roles.svg)

| Role | Its job | What it never does |
| --- | --- | --- |
| **Text** | Titles, labels, secondary lines: the system's own colours, so they match the tab bars, sheets and keyboards iOS draws itself. | Take on cream or the accent. |
| **Grounds** | The page, the groups on it, and the raised things on those, each lighter than the one under it. | Fall back to iOS's greys: sheets and grouped lists are set explicitly. |
| **Lit** | The selected or switched-on thing, and the primary button. Cream in dark mode, Navy in light mode. | Colour text on its own. |
| **Tint** | The product's accent at 4.5:1, for links, tab selection, toggles and the fill of anything with progress. Set once per app. | Mean a state, or colour a button. |
| **Graphic** | The product's accent at 3:1, for marks, a chart's lit point and indicators without words. | Fill every bar of a chart. |
| **States** | Critical, fine and error text, shared by every product. | Become anyone's accent. |

### Grounds

Four layers per appearance, and higher is lighter in both: in light mode the page is a warm paper, groups are near-white and raised things are white. The page is the darkest thing a tint sits on, which is what the tints are built for. The grounds stay ours everywhere, including the sheets and grouped lists that iOS would otherwise paint grey.

![The ground, surface, raised and line colours in dark and light mode, nested as they are used](docs/img/grounds.svg)

### Accents

Each product has one accent, taken from its own world (Paperside's comic red, Avia's tent clay, Undercut's tyre compound) and kept at a pastel lightness, 4.9:1 or more on Night. The build derives every light-mode shade, so nobody picks them by hand. The light graphic shade is 3:1 on every light ground, for marks and controls. The light tint is 4.5:1, because a tint often colours text. The light tile is the accent washed 14% into cream.

![A hue wheel placing each accent, and a table of each product's dark accent and the three light shades derived from it](docs/img/accents.svg)

Market apps and the site sit on a phone's home screen together, so they're kept apart on the wheel. Where two are close, as Paperside's red and Avia's terracotta are, they differ in lightness and shape. Lab tools are only for me and may overlap with anything. Every value is in [docs/products.md](docs/products.md).

## Marks

Every mark is drawn in code on a 100×100 grid from two to seven flat pieces. One is lit in the accent; the rest are the ink colour (Paper on Night, Navy on cream) stepping down the ladder **1 · 0.9 · 0.6 · 0.32 · 0.2**.

![The opacity ladder in dark and light mode, beside a mark built from one lit piece and three steps of the ladder](docs/img/ladder.svg)

Each mark comes from the product's world: Lyrate's riffled pages, Avia's tent, Tern's t and cursor, Paperside's comic panels, Hocin's projector beam. The build renders every mark four ways: a dark icon, a light icon, and a bare mark for dark and light pages. Lyrate and Hocin are the two exceptions to "one lit": their pieces fade at full strength from ink to the accent. The full rules are in [docs/marks.md](docs/marks.md).

## Type

![Geist Medium as a specimen, and the Lyrate and Avia wordmarks beside their marks, in dark and light mode](docs/img/type.svg)

Names are set in **Geist, weight 500, tracked −0.025em, in sentence case**, on every platform. Otherwise each platform has one family: the **system font** on iOS and macOS, so the app matches the system's own chrome, and **Geist** on the web. Large titles and the figures that matter are semibold in that family. Geist is under the SIL Open Font License, and a copy is in [`fonts/`](fonts/). More in [docs/type.md](docs/type.md).

## Using it

On the web, copy `dist/tokens.css` and pick the product's accent once:

```css
:root { --ds-accent: var(--ds-lyrate); --ds-tint: var(--ds-lyrate-tint); }
body { background: var(--ds-ground); color: var(--ds-text-primary); }
```

On iOS and macOS, copy `dist/Design.swift`, set the tint at the root, and use the system's text styles on our grounds:

```swift
ContentView()
    .tint(Design.Accent.lyrateTint)
    .background(Design.Ground.ground)
```

Then build from the parts by name (`--ds-raised`, `Design.Ground.raised`), never from a value. Icons are in `marks/out/<product>/`. Dark is the default on the web; light follows `prefers-color-scheme`, or set `data-theme="light"` or `"dark"` on `<html>`.

## Layout

| Path | What |
| --- | --- |
| `DESIGN.md` | For anyone building a screen, person or agent: what to load, the parts, the ideas, and habits to reject. |
| `tokens/tokens.json` | The source of truth for colour, marks and type. |
| `marks/marks.mjs` | Every mark, drawn in code. |
| `marks/avia/` | Avia's own tent art (two PNG layers), recoloured by the build. |
| `scripts/build.mjs`, `scripts/figures.mjs` | Build everything below. Node, no dependencies. |
| `dist/tokens.css` | CSS custom properties (`--ds-*`), dark by default, light by media query or `data-theme`. |
| `dist/Design.swift` | SwiftUI colours for iOS and macOS (`Design.Ground.ground`, `Design.Accent.lyrateTint`…). |
| `dist/tokens.resolved.json` | Every value, light shades included. |
| `marks/out/<product>/` | `icon-dark.svg`, `icon-light.svg`, `mark-dark.svg`, `mark-light.svg`. |
| `dist/preview.html` | Every mark and colour on one page. |
| `docs/` | The guide, and `docs/img/`, the figures on this page. `docs/parts.md` lists every part and which are still to come; `docs/changes.md` says what changed in each version. |
| `fonts/` | Geist, and its licence. |

## Build

```bash
node scripts/build.mjs
open dist/preview.html     # or xdg-open on Linux
```

Edit `tokens/tokens.json` or `marks/marks.mjs`, rebuild, and commit the outputs with the change. The figures on this page are rebuilt too, so they always show the current values.

Every output names its version, the date in `version.date` (`--ds-version`, `Design.version`), so a copy in an app says how old it is. When a change reaches the apps, move the date and say what an app has to do in [docs/changes.md](docs/changes.md); the build stops if that entry is missing. On every pull request, GitHub checks that the committed outputs match a fresh build and that `dist/Design.swift` compiles for iOS and macOS, with every name written the way an app writes it (`scripts/check/UseDesign.swift`).

## Adding a product

1. Decide its tier. A market app needs an accent clear of the other market apps and the site; a lab tool can take any free colour.
2. Pick its accent from its own world, at the pastel lightness of the others: about 4.9:1 or more on Night.
3. Add it to `tokens/tokens.json` with a one-line description of its mark, and draw the mark in `marks/marks.mjs` by the rules in [docs/marks.md](docs/marks.md).
4. Build, check `dist/preview.html` at every size, and copy `dist/tokens.css` or `dist/Design.swift` and its icons into the app.
5. Set the app's tint once and use the system's text colours from the start.

## Status

- Tokens and marks are decided. The reasoning, and the options turned down, are in [docs/decisions.md](docs/decisions.md).
- Some parts are still being tried: corners and spacing are published as trial values, and hover, press, focus and motion aren't built yet. [docs/parts.md](docs/parts.md) marks each one.
- The build checks in [DESIGN.md](DESIGN.md) (contrast on every ground, the mark ladder, accent distances, CSS and Swift publishing the same names) are planned, not running yet.
- System text with cream as a light is decided but not yet in any app. It starts as a pilot on Lyrate's Books screen and Avia's Settings sheet, before the rest move over.
- `dist/Design.swift` hasn't been compiled yet; the pilot is its first use.

## Licence

The code, tokens and guide are under the [MIT licence](LICENSE). The marks, icons, Avia's tent art and the product names aren't: they identify my apps, so please don't use them in your own work. [NOTICE.md](NOTICE.md) has the details. Geist is under the [SIL Open Font License 1.1](fonts/Geist-OFL.txt).

This is my own design language, so I'm not taking issues or pull requests. You're welcome to fork it and borrow the method.
