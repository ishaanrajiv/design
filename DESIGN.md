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

- **Grounds.** The page (`ground`) carries nearly everything. `surface` is a quiet group on it, a step up in dark mode and a slight tint in light. `raised` is a thing that stands on its own, such as a button or a dialog, and in light mode it also carries `lift`. Separators are `line`; a control whose border is its only edge, such as a tick box, uses `line-strong`.
- **Field and thumb.** `field` is the soft fill of anything written in, and the track of a switch between views. `thumb` is the chosen part of that switch.
- **Text.** The platform's label colours: primary, secondary, tertiary. On the web, `text-secondary` is darkened in light mode to reach 4.5:1, so use it freely for secondary lines. Never cream, and never the accent for body text.
- **Lit.** Cream in dark mode and Navy in light: the next action, and a ticked box. Text on it is `on-lit`. Lit is a fill, never a text colour.
- **Tint.** The accent, dark enough to read as text: links in running text, the system's selection (tabs, toggles), ordinary progress fills and the current point on a reading or playback scale. It isn't a button colour.
- **Graphic.** The accent at 3:1: marks, a chart's highlighted point, indicators without words.
- **States.** Critical, fine and error text, shared by every app. Ask is the lab tools' "waiting on you".
- **Track, fill and unlit.** `track` is the empty part of anything that fills and `fill` the tinted part of an ordinary progress bar. For position within a book or recording, use neutral ink for the range and tint the current point. When the amount is itself the problem, such as a disk that's full, the fill is `critical` instead. `unlit` is for the pieces that aren't the point, such as a chart's other bars.
- **Type.** One family per platform. On Apple platforms everything is the system font: the platform's text styles, with `Design.Typography.title` and `.figure` for large titles and the figures that matter. On the web everything is Geist (`--ds-font`), sized by `size-*`, with a smaller body on a desktop page than on a phone ([which size where](docs/type.md#sizes-on-the-web)), and with `title-*` and `figure-*` changing only weight and tracking. The one exception is a product's name, set in Geist 500 everywhere (`wordmark-*`).
- **Shape and space.** Corners `radius-1` to `-3`: 8 on a control, 12 on a group, a dialog or artwork, 16 on a sheet that rises from the foot of a phone. `radius-full` is for a toggle and the ends of a bar. Spacing is `space-4` to `space-64`. On the web, `control`, `field-height` and `row` are heights that grow when the main pointer is a finger. These are trial values; use them rather than inventing your own.
- **Marks.** Lit, with one accent region; unlit (`mark-*-unlit.svg`), the same mark with its light out, for a screen waiting for its first item. A mark belongs to its own app: its icon, its header or sidebar, its empty states and about screen. It never decorates content made for someone else.

## The ideas

### The system draws navigation; we draw content

On iOS and macOS, tab bars, navigation bars, partial sheets, menus, alerts and the keyboard belong to the system, including its glass. The grounds under content are ours, on sheets and grouped lists too, which iOS would otherwise paint grey.

*Why:* the system redraws its pieces every year. Copying them dates an app; leaving them alone keeps it current. Content is where an app is itself.

### On iPhone and iPad, the structure is the platform's

The web and a native app share a look, not a layout. **On iPhone and iPad the structure, the layout and the controls come from iOS, and from the app as it already is. The language brings the grounds, the one lit action, the accent, the marks and icons, glass where a control floats, and the words.** A rule in this guide about how a page is laid out is for the web unless it names Apple platforms.

| What's on the screen | Its form on iPhone and iPad |
| --- | --- |
| **Settings, forms, options and lists of facts** | Grouped rows, as iOS groups them: `surface` on the page, with the system's corners. In light mode `surface` is close to the page, so a group that has no text field in it may take `field` to stand out more clearly. Hairlines only between rows inside a group. |
| **A collection** (books, episodes, chapters, devices) | On the page, in the rows, grid or tiles the app already has. |
| **A page about one thing** (a title, a book) | Its artwork and name first, then the lit action with glass beside it, then the rest. |
| **A choice of source or a filter** at the head of a collection | The app's own control. A row of capsules that scrolls is fine. The chosen one is lit, when nothing else at the head of the page is. |
| **A few fixed views of one thing** (Week, Month, Year) | The system's segmented control, where it fits without stretching. |

- **Three levels that can't be confused:** the page's title; a small label above a group, in secondary text and sentence case; the rows, in body text. A label as strong as its rows is no label.
- **A value sits at the end of its row,** beside the name, and goes under it only when the two don't fit. The explanation is in secondary text under the name. A note about the whole group sits close under it.
- **An action that destroys something** has a group to itself, at the end.
- **Adopting a new version changes colours before it changes structure.** When an existing screen is restructured, it's compared with the old one first, as pictures of the real app.

The Mac is a wide screen: settings may sit on the page beside a sidebar, with [the system's shapes](#glass-above-content-below) for controls.

*Why:* a wide page has room, columns and headings to hold its sections together, so boxes only add noise. A phone shows one narrow column, where everything lines up on the same edge. With the boxes gone, a setting, its heading and its neighbour all looked alike.

### The parts on iPhone and iPad

These fix what a part looks like and leave its place on the screen to the app. Most iOS apps are already close to them.

| Part | Its form |
| --- | --- |
| **Buttons** | A capsule: 50 high across the width of a page, 44 as a rule, 34 in a row, where the area that answers a tap is still 44. An icon alone is a circle of 48 over content. |
| **The button beside the lit one** | Glass where it floats, a quiet fill (`raised`, or `thumb` on a group in dark mode) inside the content. Its text is primary and semibold. One that deletes has an icon and a verb in error text on the same fill. |
| **Text** | Three weights. Bold for the page's title (34) and a section's heading (20). Semibold for names, buttons and group labels (17, and 16 in secondary text for a label), and for figures. Regular for settings, values (17) and second lines (15). Sizes follow Dynamic Type. |
| **Icons** | Solid, in the colour of the text beside them; the accent only on what's on. 22 in a bar or a circle, 18 beside a word. |
| **Toolbar** | The filter on the left, actions on the right, and Add by itself at the far right. Four at most. Entering or leaving a mode is a word (Select, Edit, Done, Cancel), not an icon. |
| **Corners** | The system's on a group, about 26. Inside it, the outer radius minus the gap, and 12 on a picture. 6 on a book cover. A group has no outline. |
| **A chosen capsule** | Lit, with no check: a source, a font. |
| **A chosen row in a list** | The row stays as it is and gets a check in the accent. |

*Why:* a lit capsule in a short row reads at once and is small. The same fill across a whole row outweighs everything else on the page. A raised grey capsule with a check was tried in its place and looked dull.

### Glass above, content below

On Apple platforms a screen has two layers. **Liquid Glass is for what acts on the content, and the language's own grounds, hairlines and fills are for the content itself.** Three questions decide a control, in this order:

1. **Is it already on glass** (a bar, a menu, a sheet at partial height)? Then it gets no glass of its own. The system draws it.
2. **Does it float over content, or act on the page as a whole?** Glass. That covers the actions beside the lit one at the head of a page (Watched, More, Trailer), anything over artwork, video, a photo or a book's page, and a bar that stays while content scrolls under it.
3. **Is it part of the content?** Solid. That covers rows, forms, fields, choices, chips, the answers in [Needs you](#needs-you), and anything repeated down a list.

- **The next action stays lit.** It is a solid fill, never tinted glass, in the same shape and height as the glass beside it.
- **Shapes are the system's.** A button is a capsule, an icon alone is a circle, and on the Mac a small control keeps the corners macOS gives it. This holds for solid buttons too. The corners of 8 and 12 are for fields, groups, dialogs and artwork.
- **Glass is the system's material**, `glassEffect` or the `.glass` button style, regular by default and clear only over pictures and video. It isn't imitated with a blur, a grey or a gradient. The system then answers Reduce Transparency and Increase Contrast by itself.
- **Few pieces.** Neighbours share one glass container. When a page would have glass in every section, those controls belong to the content.

The web has no such layer: there, a neutral action is raised, with corners of 8.

*Why:* in the first conversion of a video app, the glass circles beside Play became grey squares. They matched nothing around them, because the back button above and the tab bar below were still round and still glass. An app sits inside the system's frame, so its floating controls have to belong to that frame.

### Interface icons

On iOS and the web, use an icon from [Inkset](https://github.com/ishaanrajiv/inkset-icons) for an action wherever the app supplies the glyph. This includes everyday actions like Search, Share and Download. If Inkset doesn't have one yet, use an SF Symbol on iOS or the app's default icon on the web.

Keep the native control, its behaviour and its accessible name. For example, a toolbar button can carry our Search icon. Leave the system's own back indicator alone.

- **Solid by default.** Draw Play, Pause and Search in one strength of the control's ink. Both bars of Pause do the same job.
- **Layered for distinct parts.** Use two strengths of the same ink when they help explain the shape. For Download, draw the arrow at full strength and start the tray at 60% opacity. Check that both parts read at the smallest size and on a Lit control.
- **Only the Bookmark toggle changes from outline to fill.** Outline the ribbon when the item is unsaved and fill the same ribbon when saved. Keep its size and ink unchanged. Expose the saved state to assistive technology.

![Solid Play and Pause, layered Read and Download, and the Bookmark toggle outlined when unsaved and filled when saved, in dark and light](docs/img/interface-icons.svg)

### Text follows the platform

Titles, labels and secondary lines use the system's label colours, on the web too.

*Why:* iOS draws parts of every screen itself, in white or black. When our text was cream, every screen mixed the two.

### Cream is a light

Lit fills the one thing to do next. A ticked box takes it too, because it's small and its tick needs the contrast. The chosen view, the current page and the selected row stay quiet: they say where someone is, and that's already known. The one exception is [a chosen capsule](#the-parts-on-iphone-and-ipad) on iPhone and iPad. If everything on a screen is lit, nothing is.

### Things sit on the page

Content sits straight on the page, on the web above all. On iPhone and iPad, settings and forms are [grouped as iOS groups them](#on-iphone-and-ipad-the-structure-is-the-platforms). A heading, a hairline and space hold a section together, and rows are split by hairlines. A surface or a raised card is for the exception: a thing acted on as a whole, or one that floats.

A raised thing keeps soft relief: a change in tone in dark mode, a hairline ring and a faint shadow in light, and never a bevel or a highlight along the rim.

*Why:* on a wide screen, filled boxes with large corners read as a template, and the page turns into a wall of cards. Hairlines carry the same grouping and leave the deepest black and the lightest paper to the content.

### Geometry and spacing

Corners are circular and small: 8 on a control, 12 on a group. On Apple platforms buttons take [the system's shapes](#glass-above-content-below) instead. Keep the corners on artwork tight. When an image follows the edge of its container, subtract the inset from the outer radius, stopping at zero.

Leave room. Sections sit 40 apart, rows are at least 36 high, and nothing comes closer than 8 to a line. Related details stay close together, with more space between groups than inside them. In a dense list, tighten the rows first and keep the page margins and targets intact.

### One language, two sizes

On the web, a desktop page and a phone share the colours, corners, hairlines and words. A native app follows [the platform's structure](#on-iphone-and-ipad-the-structure-is-the-platforms) instead. What changes is size, and two different questions decide it:

- **The pointer decides how large a control is.** With a mouse or trackpad a button is 32 high and a field 36. By touch they are 44 and 48. `control`, `field-height` and `row` follow the main pointer by themselves.
- **The width decides the arrangement and the text.** From about 1240 px there is a sidebar and a second column. Body text is 14 on a working desktop page, 16 on a phone and 17 in something long to read. On a phone the answers to a question go under it, full width, and a dialog rises from the foot of the screen.

A desktop page isn't a phone page stretched. If a control looks large next to the text beside it, it's the touch size in the wrong place.

*Why:* touch sizes on a wide screen make a page of measurements look like a toy, and desktop sizes on a phone can't be hit.

### One colour for actions

On a screen, the thing to do next is lit and every other action is neutral: primary text on raised, or on glass [where a control floats on Apple platforms](#glass-above-content-below). A state colour appears only where something is wrong or an action destroys something. An action looks the same everywhere on a screen: if it has a label in one place, it has one in every place.

*Why:* in a blind test, a page with a lit primary button, text buttons in the tint and a failure in red read as three colours competing. With one lit action, the eye goes to it and then to whatever is wrong.

### One point of attention

Decide what the eye should find first. Give it space and the strongest type or contrast. On a reading screen, the current book and Continue belong together. On iPhone and iPad a chosen capsule can stay lit, and everywhere a page marker can keep its tint, while both take less space than the book.

Within a mark, one region carries the accent. Within a chart, light the point that matters and leave the rest unlit. An empty screen shows its mark unlit and lights it when the first item arrives.

When the app has a mark, let it lead on a welcome screen. Use the bare mark from the app's own set, lit for the introduction and unlit while a collection waits for its first item. Once there's content, give the space to the book cover, thumbnail or data.

*Why:* the accent is the app's voice. Used once, it points at something; used everywhere, it's decoration.

### Position and selection

Use one accent to answer “Where am I?” Keep the range in neutral ink and mark the current page, playback position or activity sample in the accent. Show the value as well. A book or recording that’s current in a list gets a check on its ordinary background.

“Which option did I choose?” is answered quietly. In a switch between views, the chosen part is raised (`thumb`) on the track (`field`), with its label in primary text and semibold. In a list of choices, the chosen row gets the same tone and a check; on iPhone and iPad the check is enough, and [a chosen capsule](#the-parts-on-iphone-and-ipad) is lit. The current page in a sidebar has a soft fill (`press`) and a semibold label, with no coloured bar beside it. Native controls keep their own selection treatment.

### Nest shallow

A thing sits in one container at most. A chart draws straight onto its card, and an empty state sits on the page.

Group with space and a heading before reaching for a box. A card is for one thing you act on as a whole. On the web, settings are rows on the page, split by separators; on iPhone and iPad they are the system's groups. A page that's a column of identical rounded cards is a dashboard template.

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

- **Switching between views of one thing** (Week, Month, Year) is the platform's segmented control on Apple platforms, with its own raised thumb. On the web it's one track in the field tone, with the chosen option raised on it. On the web it is never a row of separate pills. A choice of source at the head of a collection is [a different thing](#on-iphone-and-ipad-the-structure-is-the-platforms) on iPhone and iPad.
- **A filter row** narrows a collection (Reading, Finished, Saved). It looks like the switch when one filter applies at a time. When several can, each is a tick box or a button that stays pressed.
- **Figures** sit in the content they describe, or in one group split by separators. A row of matching stat tiles, each with its own icon, is a template, not a design.
- **Status in a list** is quiet when it's normal. "Running" or "Synced" is secondary text with no colour; only what needs you carries a state colour, a glyph and a word. What needs you comes first: above the rest of the list, and above any telemetry. A state is said once, where it's explained, not again in a badge beside it. A history is different: each row keeps its own result, so the failed run still carries its glyph and word.
- **An empty state** uses the unlit mark if available, a line that names what's missing ("No books in Want to read"), and one lit button that fixes it.
- **A field** has one soft fill (`field`) and no outline. Fields in a form share one width, and the text inside is semibold so it reads as the value. A unit follows its number (“80% used”), and two halves of one answer share a field (“23:00 to 07:00”). While it's written in, a field opens to the page and takes a 2 px ring in the tint. A wrong value keeps what was typed, turns the fill to a tint of critical and says underneath what would be right. On something raised, such as a dialog, `field` can't be told from the ground around it in dark mode, so the field is cut down to `ground` there and a neutral button takes `thumb`. The same field serves search, a choice from a list and long text.
- **A form** on the web puts the label on the left and the field beside it, or above it on a phone, with a hairline between rows. A hint is one short line under the field.
- **A dialog** asks one question and names the thing. It shows what will change in the same slots as [Needs you](#needs-you), and its buttons are verbs (“Delete rule”), with Cancel beside them. The keyboard starts on Cancel when the action destroys something.
- **Actions.** The next step is a lit button. Other actions are raised buttons with primary text, in light mode with `lift`. On Apple platforms those at the head of a page or over artwork are glass. A destructive action uses the system's destructive role, or a critical glyph and a verb in error text on the web. On Apple platforms, the system tints the buttons it draws in its bars; leave those as they are.
- **Saving a form.** Save sits at the foot of what it saves, with Discard beside it and the number of changes on the left. When a whole page is one form, the foot stays in view. Save is disabled until something has changed, then lit, because saving is now the next step.
- **An icon-only action** fits when it repeats on every row of a dense list, its glyph is one everyone knows (close, more, search, share, add), and it has a tooltip and an accessible label. Anything else keeps its word. A row that needs you shows its actions with labels, and so do the rows around it.

### Needs you

What waits on an answer comes first on a page, in rows on the page between hairlines. Every row has the same five slots in the same places:

| Slot | What goes in it |
| --- | --- |
| **Figure** | At most three digits and a unit, large. When nothing can be counted, how long it has waited (“2 h”). |
| **What it measures** | One to three words from a fixed list: used, to free, restarts, waiting. A warning glyph goes here when something is wrong. |
| **The thing** | Its name, the same as everywhere else. Never a sentence. |
| **Sentence** | What happens, or why. The one part that's worded freely. Two lines at most, three on a phone, and “More” opens the rest. |
| **Answers** | A verb first, and the same verb for the same action everywhere. The likeliest comes first and is lit in the first row only. |

The three most urgent are shown in full and the rest take one line each, in the same slots. An answered row stays where it is, says what was done and offers Undo. When nothing waits, the section stays and says so in one line, so its absence never has to be interpreted.

## Words

A page that's read every day is recognised more than it's read. So the part that carries the news has a fixed form and a fixed place, and wording that varies goes underneath it.

- **The exact thing first.** Lead with the figure, the name or the state: “86% used”, not “Your disk is getting rather full”. It should be understood in one look.
- **One form for one fact.** The same fact has the same words, unit and order everywhere: always “86% used”, never “14% free” on another page. A label stays the same when its value changes, and when there is no value it says “–”.
- **One word for one thing.** A thing has one name, and an action has one verb: if it's “Acknowledge” in the list, it isn't “Got it” in the dialog. An app with many terms keeps a word list.
- **Sentences are for events.** What happened, why, or what comes next. A sentence never repeats the figure above it, and a state that hasn't changed doesn't need one.
- **Text written by a model follows the same slots.** It may fill the sentence. It never writes the figure, the label, the name or the buttons, because their value is in never varying.
- **Plain and short.** The word someone would say aloud, in sentence case, with no exclamation marks. An error says what's wrong and what would be right.

*Why:* a fresh headline each time has to be read to the end before it can be ignored. A fixed frame lets someone skip it at a glance, and read on only when they want the story.

## Habits to reject

These turned up in drafts. Each one looks finished but breaks an idea above.

- A hex value, font size, weight or opacity that isn't a token or a text style.
- Imitated glass, glass on glass, or glass on a row of a list.
- A grey block where the platform has a glass control, beside bars that are still glass.
- A web page's layout on a phone app: settings as bare rows between hairlines, or headings as large as the titles they sit under.
- The system's grey leaking into a sheet or grouped list.
- Cream text, or the accent on body text.
- A card inside a card, or a well inside a card.
- A border around a card. Cards lift by tone, and in light mode by `lift`.
- A filled box around what needs an answer. It sits on the page, first.
- A coloured bar beside the selected row.
- A field with a fill and an outline, or fields of different widths in one form.
- Touch sizes on a desktop page.
- A headline worded afresh each time for the same kind of news.
- A progress bar or meter with no number.
- A row of separate pills for switching views, where the platform has a segmented control.
- Matching stat tiles in a row, each with an icon.
- Every row of a list coloured by its status, when most rows are fine.
- The accent with more than its jobs: it's the tint and the graphic, never a status as well.
- Lit on the chosen view as well as on the next action.
- An icon-only control smaller than the target: 44 pt by touch, 28 pt by pointer.
- The same action labelled in one place and a bare icon in another on the same screen.
- Text buttons in the tint beside a lit button: two colours asking for the same click.
- A second typeface for titles or numbers. One family per platform.
- A small ring as the only picture of a goal.
- A full meter in the tint, reading as healthy.
- Every section in its own identical card.
- The same state said twice: a badge, and a panel explaining it.
- Save lit before anything has changed, or away from what it saves.
- A mark used as decoration on something that isn't its app's.
- Every bar of a chart in the accent.
- A destructive action marked only by being red.
- A dot as the only sign of a state.
- "Nothing here yet" under a fully lit mark.
- Bounce.

## What the build checks

`node scripts/build.mjs` builds the tokens, marks, figures and [interactive reference](docs/reference/README.md). The build checks contrast before writing files.

- For the products built here, each tint reaches 4.5:1, and its graphic colour and the control edge reach 3:1, on Ground, Surface, Raised and Field in both appearances.
- Web primary and secondary text and error text reach 4.5:1 on those grounds. Critical graphics reach 3:1. Text on Lit and on Thumb reaches 4.5:1 on its own fill.
- Mark ink uses the five strengths in the [mark guide](docs/marks.md#the-grammar), with the documented exception for Undercut.
- Each published graphic colour and tint has matching dark and light values under its CSS and Swift names.

We still judge the distance between public accents and Critical by eye, alongside the shapes of the marks. Checking all shared names beyond accents remains open. Some parts are platform-specific.

## When something is missing

Build it in the app from the parts. When a second app arrives at the same thing on its own, it becomes a candidate part or idea, and its reasons go in [docs/decisions.md](docs/decisions.md). A problem seen once stays out of this file until it repeats.
