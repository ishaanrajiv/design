# Design like my apps

We share the meanings and behaviour of interface elements. Each app decides what people need to see, how to arrange it and how the platform should handle it. Even a single library can use large covers to help people recognise a book and a compact list to find it by title.

**Using this language takes no changes to this repository.** When building an app, work in the app. Keep its name, accent, mark, assets and layouts there by default. The products we include here are selected references. If the app is missing from the list, carry on.

## Load these

1. **This guide** for the decisions behind the parts. Start with the task, content and platform.
2. **The shared tokens** by name. Use `dist/tokens.css` on the web or `dist/Design.swift` on iOS and macOS. Keep app-specific values in a local theme alongside the generated file. See [updates](docs/changes.md) when bringing an older copy forward.
3. **The relevant example** in the [visual reference](docs/reference/README.md). Follow the roles, adapting placement, density and scale. Each example illustrates a decision. The app owns the screen.
4. **The app’s own identity.** Use its local graphic colour, tint and artwork. For an app whose identity we maintain here, use its named colours and the original files in `marks/out/<product>/`. Never borrow another product’s mark. A missing mark needn’t block a screen. Use the name until the artwork is ready.

Set the [app’s accent](docs/colour.md#local-accents) once at the root. Here the app defines the two CSS variables for both appearances and supplies an adaptive SwiftUI colour.

```css
:root { --ds-accent: var(--app-graphic); --ds-tint: var(--app-tint); }
body { background: var(--ds-ground); color: var(--ds-text-primary); }
```

```swift
ContentView()
    .tint(Color("AppTint"))
    .background(Design.Ground.ground)
```

## When things pull against each other

Earlier wins:

1. **Everyone can use it.** Text reaches 4.5:1 and graphics 3:1 on the ground they sit on. It works at the largest Dynamic Type size, with Reduce Motion and with Increase Contrast. Targets are 44 pt by touch and 28 pt by pointer.
2. **The platform behaves as itself.** On Apple platforms, the system's navigation, sheets, menus, alerts and controls stay the system's.
3. **The parts, as published.** Use the shared names for shared roles and local tokens for the app’s own identity.
4. **The ideas below.**
5. **The app's own character:** its accent, its mark and its world.

## The parts

Every part is a name in `dist/tokens.css` and `dist/Design.swift`. [docs/parts.md](docs/parts.md) lists them all, with what each is made of and which are still to come.

- **Grounds.** Page (`ground`), group (`surface`) and raised (`raised`), each lighter than the one under it. In light mode a raised thing also carries `lift`. Separators are `line`; a control whose border is its only edge uses `line-strong`.
- **Text.** The platform's label colours: primary, secondary, tertiary. On the web, `text-secondary` is darkened in light mode to reach 4.5:1, so use it freely for secondary lines. Never cream, and never the accent for body text.
- **Lit.** Cream in dark mode and Navy in light: the chosen thing among its peers, and the primary button. Text on it is `on-lit`. Lit is a fill, never a text colour.
- **Tint.** The accent, dark enough to read as text: links in running text, the system's selection (tabs, toggles), ordinary progress fills and the current point on a reading or playback scale. It isn't a button colour.
- **Graphic.** The accent at 3:1: marks, a chart's highlighted point, indicators without words.
- **States.** Critical, fine and error text, shared by every app. Ask is the lab tools' "waiting on you".
- **Track, fill and unlit.** `track` is the empty part of anything that fills and `fill` the tinted part of an ordinary progress bar. For position within a book or recording, use neutral ink for the range and tint the current point. When the amount is itself the problem, such as a disk that's full, the fill is `critical` instead. `unlit` is for the pieces that aren't the point, such as a chart's other bars.
- **Type.** One family per platform. On Apple platforms everything is the system font: the platform's text styles, with `Design.Typography.title` and `.figure` for large titles and the figures that matter. On the web everything is Geist (`--ds-font`), sized by `size-*` (Apple's text styles: `size-body`, `size-footnote`…), with `title-*` and `figure-*` changing only weight and tracking. The one exception is a product's name, set in Geist 500 everywhere (`wordmark-*`).
- **Shape and space.** Corners `radius-1` to `-3` (8, 12, 16), `radius-full` for a capsule (`Capsule()` in SwiftUI), and spacing `space-4` to `space-64`. These are trial values; use them rather than inventing your own.
- **Marks.** Lit, with one accent region; unlit (`mark-*-unlit.svg`), the same mark with its light out, for a screen waiting for its first item. A mark belongs to its own app: its icon, its header or sidebar, its empty states and about screen. It never decorates content made for someone else.

## The ideas

### The system draws navigation; we draw content

On iOS and macOS, tab bars, navigation bars, partial sheets, menus, alerts and the keyboard belong to the system, including its glass. The grounds under content are ours, on sheets and grouped lists too, which iOS would otherwise paint grey. We don't make glass of our own, except for controls that float over media.

*Why:* the system redraws its pieces every year. Copying them dates an app; leaving them alone keeps it current. Content is where an app is itself.

### Interface icons

On iOS and the web, use our own icon for an action wherever the app supplies the glyph. This includes everyday actions like Search, Share and Download. If we haven't drawn one yet, use an SF Symbol on iOS or the app's default icon on the web.

Keep the native control, its behaviour and its accessible name. For example, a toolbar button can carry our Search icon. Leave the system's own back indicator alone.

- **Solid by default.** Draw Play, Pause and Search in one strength of the control's ink. Both bars of Pause do the same job.
- **Layered for distinct parts.** Use two strengths of the same ink when they help explain the shape. For Download, draw the arrow at full strength and start the tray at 60% opacity. Check that both parts read at the smallest size and on a Lit control.
- **Only the Bookmark toggle changes from outline to fill.** Outline the ribbon when the item is unsaved and fill the same ribbon when saved. Keep its size and ink unchanged. Expose the saved state to assistive technology.

![Solid Play and Pause, layered Read and Download, and the Bookmark toggle outlined when unsaved and filled when saved, in dark and light](docs/img/interface-icons.svg)

### Text follows the platform

Titles, labels and secondary lines use the system's label colours, on the web too.

*Why:* iOS draws parts of every screen itself, in white or black. When our text was cream, every screen mixed the two.

### Cream is a light

Lit fills the one thing you've chosen and the one thing to do next. If everything on a screen is lit, nothing is.

### Soft relief

We prefer soft relief across the whole interface. Let the page run uninterrupted, group related rows on a quiet surface and give an independent control a little more lift. Keep the same soft edges on buttons and inset controls. A change in tone can suggest a recess without a bevel or a highlight along the rim.

Use the [published parts](docs/parts.md#grounds-and-edges) while we refine the values. Page, Group and Raised get lighter in that order in both appearances. Today dark mode lifts by tone alone and light mode adds the diffuse `lift` shadow to Raised. Leave cards borderless.

*Why:* darker cards on a light page look sunk in. It also keeps every tint readable: the page is the darkest thing a tint sits on, and the tints are built for the page. The lift came from a blind test, where both judges found the light cards flat.

### Geometry and spacing

We prefer circular corners with a moderate radius. Give a group a broader curve than a button and keep the corners on artwork tight. When an image follows the edge of its container, subtract the inset from the outer radius, stopping at zero.

Keep related details close together. Leave more room between groups than between a cover and its title. In a dense list, tighten the rows first and keep the page margins and touch targets intact. Use the published spacing and corner tokens until we promote the [study values](docs/decisions.md#2026-12-12-geometry-and-spacing).

### One colour for actions

On a screen, the thing to do next is lit and every other action is neutral: primary text on raised. A state colour appears only where something is wrong or an action destroys something. An action looks the same everywhere on a screen: if it has a label in one place, it has one in every place.

*Why:* in a blind test, a page with a lit primary button, text buttons in the tint and a failure in red read as three colours competing. With one lit action, the eye goes to it and then to whatever is wrong.

### One point of attention

Decide what the eye should find first. Give it space and the strongest type or contrast. On a reading screen, the current book and Continue belong together. A chosen filter can stay lit and a page marker can keep its tint while both take less space than the book.

Within a mark, one region carries the accent. Within a chart, light the point that matters and leave the rest unlit. An empty screen shows its mark unlit and lights it when the first item arrives.

When the app has a mark, let it lead on a welcome screen. Use the bare mark from the app's own set, lit for the introduction and unlit while a collection waits for its first item. Once there's content, give the space to the book cover, thumbnail or data.

*Why:* the accent is the app's voice. Used once, it points at something; used everywhere, it's decoration.

### Position and selection

Use one accent to answer “Where am I?” Keep the range in neutral ink and mark the current page, playback position or activity sample in the accent. Show the value as well. A book or recording that’s current in a list gets a check on its ordinary background.

Use Lit to answer “Which option did I choose?” In a custom list of choices, fill the chosen row with Cream in dark mode or Navy in light mode. Use On-lit for the label and check. Native controls keep their own selection treatment.

### Nest shallow

A thing sits in one container at most. A chart draws straight onto its card, and an empty state sits on the page.

Group with space and a heading before reaching for a box. A card is for one thing you act on as a whole. Settings are rows on one surface, split by separators; a page that's a column of identical rounded cards is a dashboard template.

*Why:* every container adds an edge and a tone. Three in a thumb's width is noise.

### The accent is the app, never a state

An accent never means "fine", "failed" or "waiting". States have their own shared colours, and those never become anyone's accent.

### Nothing by colour alone

A destructive action carries a glyph and a verb that names what goes ("Delete 3 downloads"), and uses the system's destructive role. A state that needs attention carries a glyph and a word. Ordinary status can stay in secondary text. Use error text for the words and critical for the glyph, especially where the product’s tint is close to critical.

### Motion

Keep the response immediate. A short spring settles a local change. Opening the player takes a little longer so the eye can follow the artwork. Neither spring bounces.

- **First book.** As the library appears, let the content rise a little into place. Light the mark in the header.
- **Storage.** Expand the group in place. Move the rows below it just enough to make room for the details.
- **Bookmark.** Change the saved state on input. Let the control press in slightly and settle back as the ribbon changes fill. Keep its hit area and the surrounding row still.
- **Player.** Carry the same thumbnail, play button and position marker into the expanded player. Follow them back when it closes. Keep the playback position throughout.

For our own transitions, use 240 ms as a starting point for the short spring and 350 ms for the player. A second tap can reverse either transition from its current position. Keep keyboard actions and other frequent updates immediate. With Reduce Motion on, replace movement with a short fade (150 ms). Leave transitions supplied by the platform alone.

## Composing parts

These are examples, not specs. Each is one way to build something from the parts; an app may build it differently from the same parts.

### Indicators

Choose the shape from what the number means. Keep the value and its unit or scale visible.

- **Reading and playback position.** Use a split rail. Stronger neutral ink shows how far I've come and quieter ink shows what remains. Leave a gap on each side of the short upright accent marker. Keep one scale across the whole book or recording, even with chapters. A chapter name or number can sit beside the value.
- **Countable goals.** Draw one equal unit per item. For 17 of 24 books, light 17 units and leave seven unlit. Keep the count when the units are too small to distinguish.
- **Capacity.** Use a graduated scale with longer ticks at regular intervals and a distinct marker at the amount used. Give both the total and the space left. When the amount itself is a problem, use Critical for the used ticks and marker, with a warning glyph and words like “498 of 500 GB · 2 GB left”. Each app knows when to warn.
- **Transfer progress.** Use a continuous, rounded bar. Fill it in the tint as the transfer advances and show the amount transferred or percentage, even when transferring a batch of files.
- **Trends.** Use a line to follow change in a continuous measure, such as temperature over time. Use bars to compare discrete intervals, such as minutes read each day. Keep the series in neutral ink, highlight the point or bar being inspected and give its value and time. Keep a scale or values for the rest.

![Reading position, a countable goal, capacity, transfer progress and two kinds of trend in dark and light](docs/img/indicators.svg)

### Controls and content

- **Switching between views of one thing** (Week, Month, Year) is the platform's segmented control on Apple platforms, with its own raised thumb. On the web it's one raised track holding the options, with the chosen one lit. It is never a row of separate pills.
- **A filter row** narrows a collection (Reading, Finished, Saved): pills on raised, with the chosen one lit.
- **Figures** sit in the content they describe, or in one group split by separators. A row of matching stat tiles, each with its own icon, is a template, not a design.
- **Status in a list** is quiet when it's normal. "Running" or "Synced" is secondary text with no colour; only what needs you carries a state colour, a glyph and a word. What needs you comes first: above the rest of the list, and above any telemetry. A state is said once, where it's explained, not again in a badge beside it. A history is different: each row keeps its own result, so the failed run still carries its glyph and word.
- **An empty state** uses the unlit mark if available, a line that names what's missing ("No books in Want to read"), and one lit button that fixes it.
- **A field** is raised, with a control edge where the border is its only sign.
- **Actions.** The next step is a lit button. Other actions are raised buttons with primary text, in light mode with `lift`. A destructive action uses the system's destructive role, or a critical glyph and a verb in error text on the web. On Apple platforms, the system tints the buttons it draws in its bars; leave those as they are.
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

`node scripts/build.mjs` builds the tokens, marks, figures and [interactive reference](docs/reference/README.md). The build checks contrast before writing files.

- For the products built here, each tint reaches 4.5:1, and its graphic colour and the control edge reach 3:1, on Ground, Surface and Raised in both appearances.
- Web primary and secondary text and error text reach 4.5:1 on those grounds. Critical graphics reach 3:1. Text on Lit reaches 4.5:1 on its own fill.
- Mark ink uses the five strengths in the [mark guide](docs/marks.md#the-grammar), with the documented exception for Undercut.
- Each published graphic colour and tint has matching dark and light values under its CSS and Swift names.

We still judge the distance between public accents and Critical by eye, alongside the shapes of the marks. Checking all shared names beyond accents remains open. Some parts are platform-specific.

## When something is missing

Build it in the app from the parts. When a second app arrives at the same thing on its own, it becomes a candidate part or idea, and its reasons go in [docs/decisions.md](docs/decisions.md). A problem seen once stays out of this file until it repeats.
