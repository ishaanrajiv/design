# Parts

The parts are the pieces every screen is built from, each made of tokens. They're published by name, so an app, or an agent building one, writes `--ds-track` or `Design.Part.track` and never a value. A part has no layout and no shape of its own: each app composes the parts according to [what the indicator measures](../DESIGN.md#indicators). Why we work this way is in [decisions.md](decisions.md) (2026-12-10); how to use the parts is in [DESIGN.md](../DESIGN.md).

**Published** parts are in `dist/tokens.css` and `dist/Design.swift` today. **To add** parts are decided; the build will generate them from `tokens/tokens.json`. **To try** parts have values that the pilot settles before they become tokens. **Trial, published** parts are in the tokens so nobody invents their own, but their values may still change. **Open** means not decided.

## Grounds and edges

| Part | Made of | CSS | Swift | Status |
| --- | --- | --- | --- | --- |
| Page | Ground | `--ds-ground` | `Design.Ground.ground` | Published |
| Group | Surface: lists and grouped content on the page | `--ds-surface` | `Design.Ground.surface` | Published |
| Raised | Raised: cards, popovers, fields, unchosen pills | `--ds-raised` | `Design.Ground.raised` | Published |
| Separator | Line, between rows and sections | `--ds-line` | `Design.Ground.line` | Published |
| Control edge | Line, darkened by the build to 3:1 on every ground (`#8C8889` light, `#6A6968` dark), for a field or control whose border is its only edge | `--ds-line-strong` | `Design.Ground.lineStrong` | Published |
| Lift | Light mode only: a faint navy shadow under raised things. None in dark mode, where tone alone lifts | `--ds-lift` | `.designLift()` | Published |

Each level is lighter than the one under it, in both appearances.

## Colour roles

For [local accents](colour.md#local-accents), use the app’s own adaptive colours. The named Swift constants are available for identities published here.

| Part | Made of | CSS | Swift | Status |
| --- | --- | --- | --- | --- |
| Text | The platform's label colours | `--ds-text-primary` … `-quaternary` | `Design.Text.*` (the system's) | Published |
| Lit | Cream in dark mode, Navy in light: the chosen thing among its peers, and the primary button | `--ds-lit`, `--ds-on-lit` | `Design.Lit.fill`, `Design.Lit.on` | Published |
| Tint | The product's accent at 4.5:1 on every ground: links in running text, system selection (tabs, toggles), progress. Not a button colour: the next action is lit and the rest are neutral | `--ds-tint` | `Color("AppTint")` or `Design.Accent.<product>Tint` | Published |
| Graphic | The product's accent at 3:1 on every ground: marks, a chart's highlighted point, indicators without text | `--ds-accent` | `Color("AppGraphic")` or `Design.Accent.<product>` | Published |
| States | Critical, fine and error text, shared by every product | `--ds-critical`, `--ds-fine`, `--ds-error-text` | `Design.State.*` | Published |
| Ask | Lab tools only: something waits on your answer | `--ds-lab-ask` | `Design.labAsk` | Published |
| Secondary text on the web | Apple's secondary label, darkened by the build in light mode to 4.5:1 on every ground (`#6D6B6F`). Dark mode keeps Apple's value, which passes. On Apple platforms the system's own `.secondary` stays | `--ds-text-secondary` | `Design.Text.secondary` (the system's) | Published |

## Built from roles

| Part | Made of | CSS | Swift | Status |
| --- | --- | --- | --- | --- |
| Track | Primary text at 0.12: the empty part of anything that fills | `--ds-track` | `Design.Part.track` | Published |
| Fill | Tint on a track for ordinary progress, with a number or scale. For reading and playback, see [Position and selection](../DESIGN.md#position-and-selection). When the amount is itself the problem (a full disk), it's critical, with the word | `--ds-fill` | `Design.Part.fill` | Published |
| Unlit | Primary text at 0.2, the ladder's last step: the pieces that aren't the point (a chart's other bars, an unlit mark) | `--ds-unlit` | `Design.Part.unlit` | Published |
| Hover and press | Primary text laid over the thing at 5% and 9% | `--ds-hover`, `--ds-press` | `Design.Part.hover`, `.press` | To try |
| Disabled | The thing at 40% opacity | `--ds-disabled` | `Design.Part.disabled` | To try |
| Focus | On the web, a 2 px ring in the tint, 2 px clear of the thing. On Apple platforms, the system's ring | `--ds-focus` | none: the system draws it | To try |

## Type

| Part | Made of | CSS | Swift | Status |
| --- | --- | --- | --- | --- |
| Name | Geist 500, tracked −0.025em, sentence case, on every platform | `--ds-wordmark-*` | none yet | Published (CSS) |
| Text on the web | Geist, for everything: body, labels, titles and figures | `--ds-font` | | Published |
| Title | Semibold at the large-title size (34): the system font on Apple platforms, scaling with Dynamic Type; Geist tracked −0.03em on the web | `--ds-title-font`, `-weight`, `-tracking`, `-size` | `Design.Typography.title`, `.designTitle` | Published |
| Figure | Semibold with equal-width digits: a chart's caption, a stat. The system font on Apple platforms, Geist on the web | `--ds-figure-font`, `-weight`, `-tracking`, `-numeric` | `Design.Typography.figure`, `.designFigure` | Published |
| Text sizes on the web | Apple's text-style sizes: caption 12, footnote 13, subheadline 15, callout 16, body and headline 17, title-3 20, title-2 22, title-1 28 | `--ds-size-*` | the text styles themselves | Trial, published |
| Everything else on Apple platforms | The platform's text styles (`.body`, `.headline`, `.footnote`…) | | the system's | Published |

## Shape, space and motion

| Part | Made of | CSS | Swift | Status |
| --- | --- | --- | --- | --- |
| Corners | 8, 12 and 16; a corner inside another is the outer radius minus the padding between them. Full for a capsule | `--ds-radius-1` … `-3`, `--ds-radius-full` | `Design.Radius.r1` … `r3`, `Capsule()` | Trial, published |
| Spacing | A 4 pt scale: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64. System containers keep their own spacing | `--ds-space-4` … `-64` | none yet | Trial, published |
| [Motion](../DESIGN.md#motion) | Short spring for the first book, storage details and Bookmark (240 ms). Follow the artwork into the player (350 ms). Both settle without bounce. Fade with Reduce Motion (150 ms). Keyboard actions stay immediate. | `--ds-ease`, `--ds-duration` | `Design.Motion.*` | To try |

## Marks

These paths apply to the identities published here. For any other app, use its own local assets.

| Part | Made of | Where | Status |
| --- | --- | --- | --- |
| Mark, lit | One accent region, the rest of the pieces on the ladder | `marks/out/<product>/mark-*.svg` | Published |
| Icon | The mark on its tile, dark and light | `marks/out/<product>/icon-*.svg` | Published |
| Mark, unlit | The same mark with its light out: the lit unit becomes ink at 0.2 over the page, and the rest stays as it is. For a screen that is waiting for its first item | `marks/out/<product>/mark-*-unlit.svg` | Published |

## Adding a part

A part joins when a second app arrives at it on its own. Add its tokens to `tokens/tokens.json`, have the build publish it to both `dist/tokens.css` and `dist/Design.swift`, and record why in [decisions.md](decisions.md). If it can be checked (a contrast, a value on the ladder), the build checks it.
