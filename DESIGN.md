# Design like my apps

This file is for anyone building a screen in one of my apps, person or agent. It gives you the parts every screen is made from and the ideas behind them. It doesn't give you components: how a progress bar, a filter row or a settings screen looks is the app's call, built from these parts.

The apps are Lyrate, Avia, Tern, Paperside and Hocin (market apps), the site, and the lab tools Homelab, Otto, Library, Books, Primer, Undercut and Proser. They run on iOS, macOS and the web.

## Load these

1. **This file**, for judgement.
2. **The tokens**, for every value. On the web, `dist/tokens.css`. On iOS and macOS, `dist/Design.swift`. Use them by name and don't read them for values to copy. An app's copy names its version on its first line; if it's older than this repo's, [docs/changes.md](docs/changes.md) lists what to update.
3. **The app's mark**, from `marks/out/<product>/`. Never redraw, recolour or reshape a mark.

Set the app's accent once, at the root:

```css
:root { --ds-accent: var(--ds-lyrate); --ds-tint: var(--ds-lyrate-tint); }
body { background: var(--ds-ground); color: var(--ds-text-primary); }
```

```swift
ContentView()
    .tint(Design.Accent.lyrateTint)
    .background(Design.Ground.ground)
```

## When things pull against each other

Earlier wins:

1. **Everyone can use it.** Text reaches 4.5:1 and graphics 3:1 on the ground they sit on. It works at the largest Dynamic Type size, with Reduce Motion and with Increase Contrast. Targets are 44 pt by touch and 28 pt by pointer.
2. **The platform behaves as itself.** On Apple platforms, the system's navigation, sheets, menus, alerts and controls stay the system's.
3. **The parts, as published.** A value that isn't a token or a text style doesn't belong on the screen.
4. **The ideas below.**
5. **The app's own character:** its accent, its mark and its world.

## The parts

Every part is a name in `dist/tokens.css` and `dist/Design.swift`. [docs/parts.md](docs/parts.md) lists them all, with what each is made of and which are still to come.

- **Grounds.** Page (`ground`), group (`surface`) and raised (`raised`), each lighter than the one under it. In light mode a raised thing also carries `lift`. Separators are `line`; a control whose border is its only edge uses `line-strong`.
- **Text.** The platform's label colours: primary, secondary, tertiary. On the web, `text-secondary` is darkened in light mode to reach 4.5:1, so use it freely for secondary lines. Never cream, and never the accent for body text.
- **Lit.** Cream in dark mode and Navy in light: the chosen thing among its peers, and the primary button. Text on it is `on-lit`. Lit is a fill, never a text colour.
- **Tint.** The accent, dark enough to read as text: links in running text, the system's selection (tabs, toggles) and the fill of anything with progress. It isn't a button colour.
- **Graphic.** The accent at 3:1: marks, a chart's highlighted point, indicators without words.
- **States.** Critical, fine and error text, shared by every app. Ask is the lab tools' "waiting on you".
- **Track, fill and unlit.** `track` is the empty part of anything that fills and `fill` the filled part, in the tint. When the amount is itself the problem, such as a disk that's full, the fill is `critical` instead. `unlit` is for the pieces that aren't the point, such as a chart's other bars.
- **Type.** One family per platform. On Apple platforms everything is the system font: the platform's text styles, with `Design.Typography.title` and `.figure` for large titles and the figures that matter. On the web everything is Geist (`--ds-font`), sized by `size-*` (Apple's text styles: `size-body`, `size-footnote`…), with `title-*` and `figure-*` changing only weight and tracking. The one exception is a product's name, set in Geist 500 everywhere (`wordmark-*`).
- **Shape and space.** Corners `radius-1` to `-3` (8, 12, 16), `radius-full` for a capsule (`Capsule()` in SwiftUI), and spacing `space-4` to `space-64`. These are trial values; use them rather than inventing your own.
- **Marks.** Lit, with one accent region; unlit (`mark-*-unlit.svg`), the same mark with its light out, for a screen waiting for its first item. A mark belongs to its own app: its icon, its header or sidebar, its empty states and about screen. It never decorates content made for someone else.

## The ideas

### The system draws navigation; we draw content

On iOS and macOS, tab bars, navigation bars, partial sheets, menus, alerts and the keyboard belong to the system, including its glass. The grounds under content are ours, on sheets and grouped lists too, which iOS would otherwise paint grey. We don't make glass of our own, except for controls that float over media.

*Why:* the system redraws its pieces every year. Copying them dates an app; leaving them alone keeps it current. Content is where an app is itself.

### Text follows the platform

Titles, labels and secondary lines use the system's label colours, on the web too.

*Why:* iOS draws parts of every screen itself, in white or black. When our text was cream, every screen mixed the two.

### Cream is a light

Lit fills the one thing you've chosen and the one thing to do next. If everything on a screen is lit, nothing is.

### Higher is lighter

In both appearances, each level is lighter than the one under it: page, then group, then raised. In dark mode that step is the whole of elevation. In light mode, raised things also carry `lift`, a faint shadow, because white on near-white paper otherwise reads as flat paint rather than something you could pick up. No other shadows, and no borders around cards.

*Why:* darker cards on a light page look sunk in. It also keeps every tint readable: the page is the darkest thing a tint sits on, and the tints are built for the page. The lift came from a blind test, where both judges found the light cards flat.

### One colour for actions

On a screen, the thing to do next is lit and every other action is neutral: primary text on raised. A state colour appears only where something is wrong or an action destroys something. An action looks the same everywhere on a screen: if it has a label in one place, it has one in every place.

*Why:* in a blind test, a page with a lit primary button, text buttons in the tint and a failure in red read as three colours competing. With one lit action, the eye goes to it and then to whatever is wrong.

### One lit thing

A mark has one accent region. A chart lights the point that matters and leaves the rest unlit. An empty screen shows its mark unlit and lights it when the first item arrives.

*Why:* the accent is the app's voice. Used once, it points at something; used everywhere, it's decoration.

### Nest shallow

A thing sits in one container at most. A chart draws straight onto its card, and an empty state sits on the page.

Group with space and a heading before reaching for a box. A card is for one thing you act on as a whole. Settings are rows on one surface, split by separators; a page that's a column of identical rounded cards is a dashboard template.

*Why:* every container adds an edge and a tone. Three in a thumb's width is noise.

### The accent is the app, never a state

An accent never means "fine", "failed" or "waiting". States have their own shared colours, and those never become anyone's accent.

### Nothing by colour alone

A destructive action carries a glyph and a verb that names what goes ("Delete 3 downloads"), and uses the system's destructive role. A state is a glyph and a word, not a dot. In Avia and Paperside, whose accents sit close to critical, a tinted text button never sits beside a destructive one.

### How often something happens decides whether it moves

Anything frequent, or from the keyboard, doesn't animate. Anything occasional uses a spring with no bounce. With Reduce Motion on, every movement becomes a fade.

## Composing parts

These are examples, not specs. Each is one way to build something from the parts; an app may build it differently from the same parts.

- **Progress** is a fill on a track. A bar under a title and a row's bottom edge are the same parts. A fill always comes with its number ("4 of 6", "64%") or a scale, so it says what it measures and out of what; a fill with no number is decoration. When the amount is the problem (498 of 500 GB), the fill turns critical and the words say so ("498 of 500 GB · 2 GB left"), so a full bar never reads as healthy.
- **Progress toward a goal** ("17 of 24 books") is a bar with its number. A ring is for the one figure a screen is about, drawn large enough to hold its number inside it. A small ring beside other content reads as an ornament.
- **A chart** is unlit bars with one lit bar in the graphic colour. The lit bar carries its value on the chart, and the caption says why it matters. The unlit bars keep a quiet scale or their own values in secondary text, so the chart still reads without the highlight.
- **Switching between views of one thing** (Week, Month, Year) is the platform's segmented control on Apple platforms, with its own raised thumb. On the web it's one raised track holding the options, with the chosen one lit. It is never a row of separate pills.
- **A filter row** narrows a collection (Reading, Finished, Saved): pills on raised, with the chosen one lit.
- **Figures** sit in the content they describe, or in one group split by separators. A row of matching stat tiles, each with its own icon, is a template, not a design.
- **Status in a list** is quiet when it's normal. "Running" or "Synced" is secondary text with no colour; only what needs you carries a state colour, a glyph and a word. What needs you comes first: above the rest of the list, and above any telemetry. A state is said once, where it's explained, not again in a badge beside it. A history is different: each row keeps its own result, so the failed run still carries its glyph and word.
- **An empty state** is the unlit mark, a line that names what's missing ("No books in Want to read"), and one lit button that fixes it.
- **A field** is raised, with a control edge where the border is its only sign.
- **Actions.** The next step is a lit button. Other actions are raised buttons with primary text, in light mode with `lift`. A destructive action uses the system's destructive role, or critical on the web, with a glyph and a verb. On Apple platforms, the system tints the buttons it draws in its bars; leave those as they are.
- **Saving a form.** Save sits at the foot of the group it saves. It's disabled until something has changed, then lit, because saving is now the next step. It never looks like the actions beside it.
- **An icon-only action** fits when it repeats on every row of a dense list, its glyph is one everyone knows (close, more, search, share, add), and it has a tooltip and an accessible label. Anything else keeps its word. A row that needs you shows its actions with labels, and so do the rows around it.

## Habits to reject

These turned up in drafts. Each one looks finished but breaks an idea above.

- A hex value, font size, weight or opacity that isn't a token or a text style.
- Glass we drew ourselves, or the system's grey leaking into a sheet or grouped list.
- Cream text, or the accent on body text.
- A card inside a card, or a well inside a card.
- A border around a card. Cards lift by tone, and in light mode by `lift`.
- A progress bar or meter with no number.
- A row of separate pills for switching views, where the platform has a segmented control.
- Matching stat tiles in a row, each with an icon.
- Every row of a list coloured by its status, when most rows are fine.
- The accent with more than its jobs: it's the tint and the lit graphic, never a status as well.
- An icon-only control smaller than the target: 44 pt by touch, 28 pt by pointer.
- The same action labelled in one place and a bare icon in another on the same screen.
- Text buttons in the tint beside a lit button: two colours asking for the same click.
- A second typeface for titles or numbers. One family per platform.
- A small ring as the only picture of a goal.
- A full meter in the tint, reading as healthy.
- Every section in its own identical card.
- The same state said twice: a badge, and a panel explaining it.
- Save lit before anything has changed, or floating away from what it saves.
- A mark used as decoration on something that isn't its app's.
- Every bar of a chart in the accent.
- A destructive action marked only by being red.
- A dot as the only sign of a state.
- "Nothing here yet" under a fully lit mark.
- Bounce.

## What the build checks

`node scripts/build.mjs` builds the tokens, marks and figures. These checks are planned, and will fail the build when broken:

- Every tint reaches 4.5:1, and every graphic and control edge 3:1, on Ground, Surface and Raised in both appearances.
- Every opacity in a mark is a step on the ladder 1 · 0.9 · 0.6 · 0.32 · 0.2.
- Every public accent is far enough from every other public accent and from critical, unless the data records an exception and what makes up for it.
- `dist/tokens.css` and `dist/Design.swift` publish the same set of names.

## When something is missing

Build it in the app from the parts. When a second app arrives at the same thing on its own, it becomes a candidate part or idea, and its reasons go in [docs/decisions.md](docs/decisions.md). A problem seen once stays out of this file until it repeats.
