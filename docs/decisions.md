# Decisions

What we decided, why, and what we turned down. Newest first. A product goes by its name; its mark has a name of its own (Lyrate's Riffle, Hocin's Throw).

## 2027-01-01 (later): the parts on iPhone and iPad

With every app's layout left alone, seven parts were decided one at a time: buttons, the second button, text weights, icons, toolbars, corners and the chosen item. They were drawn as options on the apps' own screens, then tried in Lyrate beside the version in use.

- **Chosen: [the parts on iPhone and iPad](../DESIGN.md#the-parts-on-iphone-and-ipad).** Six of the seven changed little in Lyrate. They write down what the better screens already did, so that the others can follow.
- **A chosen capsule stays lit.** Turned down: a raised grey capsule with a check in the accent. It matches the web's switch, and it looked dull beside the lit one.
- **A chosen row in a list gets a check.** Turned down: the lit row, which was the loudest thing on its page.
- **Bold titles on Apple platforms,** as iOS draws its own. The web keeps semibold, where titles are smaller and the pages had been approved.
- **Turned down:** rounded rectangles for buttons, which look foreign beside the system's round ones; outlined and tinted icons; and a menu in place of toolbar buttons.

## 2027-01-01: the interface icons are a set of their own

The interface icons live in [Inkset](https://github.com/ishaanrajiv/inkset-icons), under MIT, and the guide links to them. The name comes from the ink they share with the marks. Keeping them in this repository was turned down: hundreds of free drawings would sit beside marks that are reserved, and an app that only wants the icons would have to take the whole language.

## 2027-01-01 (later): on iPhone and iPad, the structure stays the platform's

The toned-down form was carried over to four iPhone apps as it stood: filled groups became rows between hairlines, headings grew, and a row of source pills became a segmented control. On the device it was rejected for its structure, layout and elements, while colour, text and density were fine. Settings had lost all hierarchy. The web apps, built from the same rules, were accepted. The rules had been judged on wide screens and on phone mock-ups that were web pages.

- **Chosen: the look is shared, the layout isn't.** iOS and the app as it was give the structure, and the language gives the grounds, the lit action, the accent, glass, icons and words. Hocin's grouped settings were the first to be accepted on a device.
- **Changed from the version earlier that day:** "things sit on the page" and "never a row of separate pills" now hold for the web.
- **Turned down: stronger headings and more space around bare rows,** because a heading that competes with the title is the same fault again. **One layout for both,** because what calms a wide page flattens a narrow one.

## 2027-01-01 (later): glass stays on Apple platforms

The toned-down form was first tried on Hocin's iPhone app with its corners and raised buttons applied to everything. Beside the lit Play button, three glass circles became grey squares. Compared side by side, the glass was preferred: the back button and the tab bar on the same screen were still round and still glass, so the squares looked foreign.

- **Chosen: two layers.** Glass for what floats over content or acts on the page, the language's own fills for the content. This is also where Apple draws the line, in its guidance on materials (last changed for Liquid Glass in December 2025; checked on this date).
- **The system's shapes for every button there,** solid ones too, so a lit capsule and a glass circle can stand side by side.
- **Turned down: raised everywhere,** for the reason above. **Glass everywhere,** because on rows and forms it adds an edge to every line and stops meaning "this floats". **Glass only over media,** the earlier rule, because it left the actions on a plain detail page grey beside glass bars. **A tinted glass primary,** because lit has to look the same on every page.

## 2027-01-01: one toned-down form for desktop and phone

The published parts suited a phone. On a wide screen, and above all on pages of measurements such as Homelab's and Undercut's, their large corners, pills and filled groups looked oversized and generic. The question was whether to refine the whole language or give the desktop a form of its own.

Four directions were drawn on the same screens and judged without knowing who had made which: two refined the language everywhere (A, B) and two toned it down for the desktop (C, D). A and C stood out and couldn't live side by side, so three versions followed: A everywhere, something between, and C everywhere. **C everywhere was chosen.** Three more rounds gave it more room, a lighter light mode, fixed slots for what needs an answer, and new fields.

- **On the page, not in boxes.** Hairlines and space group things. Controls have corners of 8 and groups 12. This replaces the larger radii, the filled groups and the capsule buttons of 2026-12-12. A's softer cards were liked and turned down, because they meant two languages.
- **Quiet selection.** Lit is kept for the next action. A chosen view is raised on its track, and the current page has a soft fill. This reverses the lit choice of 2026-12-12: with two lit things on a page, the eye couldn't tell where it was from what to do. A coloured bar beside the selected row was tried and dropped.
- **Dark stays, light gets lighter.** C's advantage was contrast, and the dark grounds were already deep enough. The light page went from `#F2EDED`, which looked dull and grey, to a near white, `#FCFBF9`. A warmer paper, a brighter one and pure white were turned down. The rule that every level is lighter than the one under it can't hold on a page that's nearly white, so in light mode a group is now a slight tint. The 2026-12-10 objection, that darker cards look sunk in, still holds for cards: those are white, with a hairline ring.
- **Accents and marks don't move.** Their light shades are still derived for `#F2EDED`, which is darker than every new light ground, so each one passes and no icon had to be redrawn.
- **More room.** C's first version was too dense and some labels ran into lines. Rows went from 32 to 36 and sections from 24 to 40 apart.
- **Needs you: the figure first.** The filled box was disliked in every direction. Turned down: the plain list, two outlined panels, and one question at a time. The figure won because it's the same shape each time.
- **Fields: one soft fill.** The first field had a grey fill and a faint outline, and looked switched off. Turned down: an outline alone, and a value written on the page over a short line, which was the quietest but weak for search and long text.

## 2027-01-01: the fixed part comes first

Copy written afresh each time, by an agent above all, asks for a full reading every time. Reading is the cost, so the figure, the label, the name and the buttons now have one form and one place, and only the sentence under them varies. A headline that sums up the situation was turned down for the same reason, even when it's well written.

## 2026-12-18: fix the colour provider in the generator, not in the apps

Hocin fixed this crash in its own copy of `Design.swift` (2026-11-14), and the next copy of the file wiped the fix, because apps copy the file whole and never edit it. The fix now lives in the generator, so every copy carries it.

## 2026-12-12: write without the first person

The docs are written impersonally, in the passive where it reads naturally. The first person ("I" for one person's choices, "we" for decisions worked through) was turned down because it made the README read as a personal note rather than a reference. The README was rewritten first.

## 2026-12-12: check the published marks and accents

We kept Undercut’s dark rubber and its hub at the original strengths. Rounding them to the nearest step would change an existing icon. We check the [three exceptions](marks.md#the-grammar) only for Undercut and use the five shared strengths everywhere else. We also check both appearances of each named accent and tint in the generated CSS and Swift. Comparing just the names would miss a tint that still used the graphic colour.

## 2026-12-12: show the language in the README

We chose a short visual introduction over the product catalogue and property tables. Holding one thing constant makes the decision visible. For example, the same covers change size with the task, and four measures at 64% take four different shapes. We draw these examples from the same sources as the reference. The guide keeps the rules and the parts list keeps the values.

## 2026-12-12: adoption stays in the app

We dropped the assumption that each new app needs a product entry here. The list records the identities we maintain together. A new app can use the shared roles and calculate its own shades locally. We kept the existing names and assets so apps using them can keep doing so.

## 2026-12-12: teach the roles in context

We chose an offline HTML reference built from the same sources as the guide. We turned down prescribing layouts or personalities by product. A shelf and a search result in the same app can give the very same cover different jobs. We’ll keep selected examples with original artwork and leave exploratory comparisons and app screenshots out.

## 2026-12-12: follow the artwork into the player

We chose D for the player. The artwork, play button and position marker stay in view as the player opens and closes. We passed over the instant swap (A), fade (B) and short spring (C) here because they lost the connection between the two sizes.

We chose C for the first book, storage details and Bookmark. A small movement was enough to show what changed. We passed over the cut and fade for ordinary use. These actions didn’t need D’s longer transition. Bookmark gets a slight press even though it’s frequent. The save takes effect on input.

The study used springs without bounce, 240 ms for C and 350 ms for D. These are reference timings. We kept immediate keyboard responses and the existing Reduce Motion alternative, a 150 ms fade in the study.

## 2026-12-12: let the product mark lead

We chose A, the existing product mark, as the primary image on welcome and empty screens. It stayed clear across a reader, a media player and a device manager. When an app has a mark, we can give it a recognisable introduction without commissioning another drawing.

We passed over the separate objects in B. We liked the scenes in C for occasional use and shelved them for now. The repeated lines in D were interesting, but their fine edges pulled us away from the soft shapes we chose. We may explore something between A and D later. For now the marks stay as drawn.

## 2026-12-12: solid and layered interface icons

We chose C + D after comparing the drawings in a player, a reading list, storage controls and a desktop sidebar. Solid shapes held their own beside artwork. Two strengths of the same ink separated the pages of a book and the arrow from its tray. We’ll start the supporting layer at 60% opacity.

We passed over Loop’s outlines (A) and the breaks in Open line (B) as defaults. We also turned down using C or D everywhere. Filling every part equally lost detail in small drawings. Splitting Play into two tones suggested a division that had no meaning.

We made one exception for Bookmark. An empty ribbon means unsaved and a filled ribbon means saved. We dropped the tiny inset check because it was easy to miss at 16 px. We kept this convention specific to the bookmark toggle.

## 2026-12-12: indicators follow the measure

- **Reading and playback.** We chose B’s split rail, even when chapters have meaningful boundaries. The marker has room to stand out and the whole work keeps one scale. We passed over the fine line, ruler ticks and chapter segments.
- **Countable goals.** We chose D, one unit per item. Each finished book takes one place. The continuous lines and graduation marks made the count harder to see.
- **Capacity.** We chose C’s graduated scale over the fine line, bar and blocks. Its ticks give reference points as space runs out.
- **Transfers.** We chose B’s soft bar. A continuous fill suits a transfer even when the files vary in size. We dropped the thin line, ticks and blocks.
- **Trends.** We kept A’s line for continuous change and B’s bars for separate intervals. We passed over stems, steps and prescribing a single chart for all data.

## 2026-12-12: keep Geist on the web

I still preferred Geist after comparing it with DM Sans, Source Sans 3, Sora, Nunito and Newsreader headings over Geist. We tried reading lists, media details, live figures and settings with the same surfaces, spacing and emphasis. We kept one face for web titles, labels, body text and figures. The DM Sans file we tried also gave digits different widths with tabular figures requested.

Wordmarks stay in Geist Medium across platforms. Apple interfaces keep the system’s text styles.

## 2026-12-12: position and selection

We chose B for listening, reading and activity. Neutral ink shows the range. A single accent marks the playback position, current page or measurement. The current item in a queue keeps its ordinary background and gets a check. We passed over filling the elapsed range with colour, stepping the ink towards the current point and washing the row with the accent. We want the current point to stand out and the rest of the range to stay readable.

We chose A for an explicit choice among peers, like the library to open first. Fill the chosen option with Lit and add a check. We preferred the clarity of the whole option changing to a slight lift, a change in ink strength or a tint wash. Native controls keep their system selection treatment.

This settles emphasis for those cases. We’ll study the shapes of indicators separately. The published Fill still serves ordinary progress on a track.

## 2026-12-12: geometry and spacing

We chose B for both geometry and spacing. With soft relief held constant, I liked its balance of rounded surfaces, room around content and separation between groups. We compared a media queue, a reading list, settings and a dense activity log. We kept B over A’s tighter packing, C’s continuous corners and D’s rounder controls and wider gaps.

For the next studies, we’ll use B’s circular radii of 20 px on a group, 15 on a control, 11 on a thumbnail and 5 on a cover. The study used 20 px page margins, a 14 px media inset, 12 px between related items, 12 px of vertical padding on each side of a row and 18 px between groups. The 20 px curve around an image inset by 14 px leaves a 6 px curve on the image.

These are reference measurements for the web studies. Apps keep using the published trial tokens and native controls keep their own geometry.

## 2026-12-12: soft relief across the interface

We chose B, soft relief, for every surface and control in the material study. We compared settings, a library with artwork, a dense activity list and button states in light and dark. I liked the way a quiet group sits close to the page while a button lifts clear of it. Inset controls keep the same soft edges.

I found the flat tonal treatment (A) generic. The warm paper and fine outlines in C added little to B. The highlights and carved edges in D were interesting but too pronounced, even for buttons and inset controls. We ruled out mixing those treatments into B.

We'll carry soft relief into the geometry study. The exact radii, surface colours and shadows are still open. Apps keep using the published parts in the meantime.

## 2026-12-12: our own interface icons on iOS and the web

We want everyday actions to look related across apps. We chose to draw common icons as well as product-specific ones. We turned down using SF Symbols and a stock web family as the primary sets because that would give the same action two different drawings. SF Symbols on iOS and each web app's default icons cover gaps while the set grows. The system keeps its controls and any glyphs it supplies itself.

Lyrate is the first app using our icons. We're aiming for 500–1,000 across the family. We'll decide later whether the drawings live here or in a separate repository.

## 2026-12-12: keep the mark, check the tint on every ground

- I found that Paperside’s vermilion passed on the dark page but fell to 4.44:1 on Surface and 4.08:1 on Raised. I kept the mark and graphic at `#E2462F`. The build mixes the dark tint toward white only as far as it needs to go (`#E45641` for Paperside). I ruled out changing the mark or weakening the text threshold.
- I check resolved colours before publishing them, including secondary text over each ground. The reading figure now uses the published track, a page count and one sync result with a glyph. I dropped the pair of status dots because they showed contradictory results and gave ordinary status undue weight.
- I want one point of attention on a screen. Counting lit elements across the whole screen made a selected filter compete in the rules with the next action. I kept the single highlight within a mark or chart and let type, space and contrast set the order across the screen.

## 2026-12-11: Design.Type becomes Design.Typography

- **Why:** Swift rejects a member named `Type`, so the `Design.swift` published on 2026-12-10 didn't compile in an app. Homelab's iPhone app was the first to copy it and found that.
- **Now:** `Design.Typography.title` and `.figure`, with `Font.designTitle` and `Font.designFigure` beside them: inside `extension Font`, `Design` means SwiftUI's `Font.Design`, so an app's own type scale can't reach the enum by name.
- **A check:** on every pull request, GitHub builds the outputs, fails if they differ from what's committed, and compiles `Design.swift` for iOS and macOS beside `scripts/check/UseDesign.swift`, which writes every name the way an app does.
- Turned down: backticks around `Type` (it compiles, but an app still can't write `Design.Type.title`) and `Design.Font` (it hides SwiftUI's `Font` inside the file).

## 2026-12-10: versions, and a list of changes for the apps

- **Why:** every app copies `dist/` by hand, and nothing in a copy said which version it was. Apps copied in November still follow the old rules (the system font for web text, Geist titles on iPhone, buttons in the tint) with no way to tell.
- **The version is the date it was published,** in `version.date`, and every output carries it: the first line of each file, `--ds-version`, `Design.version`. Several changes on one day share it.
- **[changes.md](changes.md)** says, version by version, what an app has to do: values that moved, names added, habits to change. The build stops if the current version has no entry. Decisions keep the reasons; changes keep the to-do list.
- Turned down: **numbered versions** (P1 to P3 already name options we weighed, and a number says nothing about age), **a package the apps install** (the apps span Swift, web pages with no build step and several repos; copying stays the simplest thing that works) and **a script here that checks the apps** (it would have to know where they live, which stays out of this repo).

## 2026-12-10: a full meter turns critical, Save waits, the unlit marks

- **The test:** a third round on two screens the guide hadn't seen (Lyrate's empty Want to read shelf, a Homelab settings page for a failing service), three agents with this repo and three with nothing. All three of ours ranked above all three others with both judges, on both screens. The type, action and goal changes from the round before drew no complaints.
- **A full meter turns critical:** a nearly full meter filled in Homelab's olive read as healthy to both judges. When the amount is itself the problem, the fill takes critical and the number says so. Turned down: a warning colour of our own (states stay shared), and a threshold in the tokens (when full is a problem is the app's call).
- **Save waits:** with one lit action, Save drifted to a plain button floating under its form. It sits at the foot of what it saves, neutral until something changes, then lit.
- **Unlit marks are published** (`mark-*-unlit.svg`): the same mark with its light out, the lit unit at ink 0.2 over the page. Every agent drew its own from the old description (every piece in ink at 0.2 and 0.32), and the judges read that as a disabled icon. Keeping the rest of the mark as it is lets it read as itself, waiting.
- **Group before boxing, and say a state once:** the judges called a column of identical rounded cards a dashboard template, and caught "Failing" said twice. Settings are rows on one surface; a card is for one thing you act on.
- **Added as trial tokens:** a capsule corner (`--ds-radius-full`) and the web's text sizes (`--ds-size-*`, from Apple's text styles). Agents invented both.
- **Fourth round, with Vercel's design.md as a third arm** (same two screens, three of each): ours again took the top three places with both judges on both screens. Three wordings were tightened after agents read them too literally: Save is disabled, not neutral, until something changes; a history row keeps its own result even when the state is said above it; and a full meter says what's left ("2 GB left").
- Kept: the selected tab in the app's tint while a chosen pill is lit. Both judges called it two colours for "selected", but the tab bar is the system's, tinted by the app, and the platform comes first.

## 2026-12-10: one family per platform, one colour for actions

- **Why:** after two rounds of blind tests the repo led on both screens, and both judges named the same leftovers. On the phone, Geist titles and figures over system body text read as a second typeface. On the web, a lit primary button, text buttons in Homelab's olive tint and a failure in red read as three colours competing. Bare icons sat beside the same actions labelled on the failing service, and the reading goal was a ring too small to say anything.
- **Type:** one family per platform. On iOS and macOS, titles and figures are the system font, semibold, with equal-width digits for figures; on the web, Geist for everything (`--ds-font`). The wordmark stays Geist 500 everywhere. Turned down: keeping Geist titles on Apple platforms (two faces on every screen), and the system font on the web too (it's a different face on every operating system, so the web would lose its one look).
- **Actions:** the next step is lit and every other action is neutral, primary text on raised. The tint keeps links, the system's selection and progress, but stops colouring buttons. State colours appear only where something is wrong or destroyed. Turned down: text buttons in the tint (a second colour asking for a click), and a quieter tint for Homelab alone (the problem is every app's).
- **Icon-only actions:** only for a glyph everyone knows, repeated on every row of a dense list, with a tooltip and an accessible label. An action looks the same everywhere on a screen. On Apple platforms the system's bar buttons stay as the system draws them.
- **Goals:** progress toward a goal is a bar with its number; a ring only for the figure a screen is about, large enough to hold its number.

## 2026-12-10: what a blind test asked for

- **The test:** two agents got the same brief, one with this repo and one with nothing, and two other models ranked the results without knowing which was which. Both judges rated the repo's result lower on slop and higher on cohesion, but they found it flat, and the agent had to invent parts that were still "to add".
- **Lift:** in light mode, raised things carry a faint navy shadow (`--ds-lift`, `.designLift()`). White on near-white paper read as paint, not as something you could pick up. Dark mode keeps lifting by tone alone. Turned down: a border around cards (it's what generic pages do), and a shadow in both modes.
- **Published the parts marked "to add":** control edge, track, fill, unlit, and the title and figure styles. Track is primary text at 0.12, not Line: Line nearly vanishes on dark Raised.
- **Published corners and spacing as trial values:** the agent invented its own when they weren't there. They may still change.
- **Secondary text on the web:** the build darkens Apple's value in light mode until it reaches 4.5:1 on every ground (`#6D6B6F`), the way it derives the tints. Dark mode passes as it is. Turned down: primary text for everything (it flattened the hierarchy in the test) and a hand-picked grey.
- **A fill carries its number,** and **a mark belongs to its own app.** The test produced a meter with no scale and a mark on a page that wasn't the app's.
- **Second round, on app screens** (an iPhone stats screen and a web services page, each made with this repo, with nothing, and with Vercel's design.md): the repo won the web page with both judges and came second on the phone. Its phone screen used pills where iOS has a segmented control, a pair of matching stat tiles, and bars with no values; its web page coloured every running service in a green close to Homelab's accent and put the failure under the CPU chart. So: switching views is the platform's segmented control, a chart keeps its values, figures don't go in matching tiles, normal status is quiet and what needs you comes first. Turned down: a per-app rule for Homelab's green; making status quiet fixes it for every app.

## 2026-12-10: light cards lift, nest shallow, Geist for titles

- **Light elevation:** Surface becomes `#FAF8F7` and Raised becomes white; Ground stays Light paper `#F2EDED`. Before, each level was darker than the one under it, so cards looked sunk in and the pink cast gathered in them. Dark mode already got lighter as things rose; now both modes do.
- **What it fixes for free:** the light tints were derived for 4.5:1 on Ground and fell to about 3.8:1 on the old Raised. With lighter cards, Ground is the darkest thing a tint sits on, so every tint and graphic passes on every ground at the values the apps already use (tints 4.51:1 or more, graphics 3:1 or more). No app's colour moves.
- **Nest shallow:** a thing sits in one container at most. A chart draws straight onto its card, with no well inside it; an empty state sits on the page, not in a card of its own.
- **Geist for titles and figures:** large titles and the figures that matter (a chart's caption, a stat) are set in Geist 600, tracked tight. Body text stays on the platform's text styles, so Dynamic Type and the system's own pieces still match. Names stay Geist 500.
- **Kept:** the chosen pill stays lit, with its peers on Raised.
- Turned down: **darkening every light tint** in OKLCH until it passed on the old Raised (every app's colour would move, and Avia and Paperside would move toward critical), a **lighter Raised alone** (`#FCF9F7`), and three quieter pills: **lit with bare peers**, **filled in the tint**, and **an ink wash**. Progress inside rows and where Edit, Remove and buttons sit are each app's call, so the language says nothing about them.

## 2026-12-10: building blocks, not rules

- **Why:** a review on 2026-12-09 found prescriptive prose that nothing checks: "4.5:1 or more" while the light tints failed on two of three grounds, "one lit" with three exceptions among six public marks, Undercut's opacities off the ladder. We first split the docs into spec, rules and guide. Trying the rules on real screens showed what goes wrong: the rules layer turns into components, deciding what a progress bar looks like and where Edit goes. That's each app's job.
- **Tokens:** values, checked by the build, in `tokens/tokens.json`. An app that uses them gets the contrast floors and accent distances without thinking about them. An exception is written in the data next to the value, with the reason.
- **Parts:** how tokens combine into the pieces every screen is built from: a ground, a separator, a control's edge, a fill on a track, the lit thing, the tint, a state, a focus ring, a type role, a mark lit or unlit. Each part is published by name in `dist/tokens.css` and `dist/Design.swift`, so an app, or an agent building one, writes names, not values. A part has no layout: a progress bar is a fill on a track, and its shape is the app's. The parts to add are listed in [parts.md](parts.md).
- **[DESIGN.md](../DESIGN.md):** one file, for people and agents, at the root: what to load, the priority order, the parts, the ideas behind them with their reasons, examples of parts composed in more than one way, and the habits to avoid. Judgement is worded as judgement. Anything stated as a rule can be checked ("a tint reaches 4.5:1 on every ground", not "keep text readable").
- **Where a fix goes:** to the narrowest place that holds it. A value goes in the tokens, a reusable piece in the parts, anything a script can check in the build, and judgement in DESIGN.md. Components and layouts stay in the apps.
- **How it grows:** a part or an idea joins when a second app arrives at it on its own. A failure seen once stays out until it repeats.
- **Prompted by** Vercel's public `design.md` ([how they built it](https://vercel.com/blog/how-our-agents-build-on-brand-pages-with-design-md)): judgement in one prose file, a bounded vocabulary of tokens and parts in a stylesheet the agent never reads, and checks in code. Theirs makes one-off web pages; ours covers native apps too, so the parts exist twice, in CSS and in Swift.
- Turned down: **spec, rules and guide** (the rules layer drifted into components), **a guide only** (prescriptive prose nobody checks, which is how the tints drifted), and **a component library** (most screens don't exist yet, and the apps differ by platform).

## 2026-11-26: Homelab's mark becomes the Home rack

- **Why change:** the dish (a petri dish of lights) never landed. It was a pun on "lab", its six small cells blurred together below 29 px, and nothing in it said "home".
- **Mark:** the **Home rack**, a roof over two server blades: home and lab in one figure. The roof is in full ink and the blades step down the ladder (0.9, 0.6). The top blade's status light is a short pill, lit in lime, sitting in a cut a little bigger than itself; the lower blade's light is off, a slot cut through it. The cuts are holes in the blades, so the tile or page shows through.
- **Accent:** lime `#BBD07C`, kept.
- **Grammar:** the ring is gone, so "a ring or a band when it is the thing itself" now covers only Undercut's tyre.
- Turned down, as marks: **Rack** (three blades, the top light lit; the clearest server, and the icon of every server-admin app), **Lights at home** (a roof over three status lights; the roof read as a caret), **The box** (the computer from the front, with a lid, a vent and feet; a radio or a projector when small, which is Hocin's world), **Stack** (three isometric slabs, the top one lit; every app's "layers" glyph), **Flask** (an Erlenmeyer flask with lime liquid; strong, but it keeps the pun and says "science" rather than "home") and the **dish redrawn** with fewer, bigger pieces.
- Turned down, of the Home rack: a round light with a gap ring (it reads as an LED, but it is smaller than the pill at 20 px), the whole top blade lit (the most visible, but it loses the light), a roof drawn as an open stroke, blades as wide as the roof (one house shape, but heavier), and the roof dimmed to 0.6 with the top blade in full ink.

## 2026-11-17: Proser joins, with two voices

- **Why:** Proser is where an agent and I write fiction together. Its first icon, a rose quill feather, came from before it joined the language: a drawing rather than pieces, with veins cut into it, and it smudged below 29 px.
- **Mark:** **Two voices**, a pair of opening quotation marks, each a round with its tail. Mine is in ink, the agent's is lit: a story written by two hands, and the quote that opens dialogue. Two pieces, all curves, which keeps it apart from the lab tools' bars and rectangles.
- **Accent:** **rose** `#E79AB5`, the colour Proser's interface already uses. Rose was turned down twice for market apps because it sits about 25° from the shared critical coral. Proser is a lab tool, so the overlap is allowed, and its interface keeps destructive actions in coral, not rose.
- **Tier:** lab.
- Turned down, as marks: a **pilcrow** (the bowl lit beside two stems; the closest second, but it says "paragraph" rather than "written together"), a **nib** over a lit line (upright, it read as a shield; tilted, the line and the nib echoed Tern's t and cursor) and the **quill** itself (an illustration, not pieces).

## 2026-11-17 (later still): every product goes by its name

- **Why:** the repo went public with every product that hadn't launched named after its mark (Panels, Throw, Dish, Face, Shelf, Book, Cited line, Tyre). Two names for each product made the guide harder to read than the names were worth hiding.
- **Names:** Paperside (the comic panels), Hocin (the Throw), Homelab (the dish), Otto (the face), Library (the shelf), Books (the open book), Primer (the cited line) and Undercut (the tyre). Keys, tokens, Swift names and the folders in `marks/out/` follow the names.
- **Still kept out:** screenshots, private infrastructure, personal details and secrets.

## 2026-11-17 (later): Tern joins, keeping its t and cursor

- **Why:** Tern, my macOS terminal, had an icon from before the language: a lowercase t and an amber cursor on a blue-grey tile.
- **Mark:** the **t and cursor**, kept, in three pieces: the stem with its hooked foot, the crossbar under it a step down the ladder (0.9), and the cursor lit. The pieces are the old icon's. The cursor grew from two thirds of the strokes' weight to five sixths, and its gap to the t's foot widened by half.
- **A second mark made of a letter,** after the site's initials. I looked at marks from Tern's world first and came back to the t: it is the icon people already have in their Dock, and the cursor says "terminal" without drawing every terminal's chevron.
- **Accent:** **amber** `#F5B83D` (`#8F6207` as a light-mode tint), the colour Tern already gives its cursor and a session that is waiting on you. It sits 22° from Avia's terracotta and 32° from Paperside's vermilion, and is much lighter than both. It shares its hue with Library's gold, which is allowed because Library is a lab tool, and means the same thing as the lab tools' "waiting on you" amber.
- **Known cost:** the light-mode shades are mustard brown (`#B67D09` for the cursor on its tile), the reason we turned Marigold down for Lyrate. Accepted here: amber is already Tern's colour, and nothing else from its world was free.
- **Tier:** market. Tern is public, so it keeps clear of the other market apps and the site.
- Turned down, as marks: **Prompt** (a chevron and a lit cursor; the icon of every terminal), a **tern in profile** with its bill lit and the same bird **hovering over the cursor** (illustrations, not marks, and a smudge at 20 px), **Needs you** (three sidebar rows with one lit; it read as a to-do list and its rows are Primer's), a **winged t** (the t's crossbar drawn as a pair of wings, to say bird, letter and prompt at once; the wings went soft below 29 px and the swept version read as an aeroplane) and a **wing prompt** (the chevron as two wings; a brushed chevron to anyone not told). Dropped as sketches: the bird from above (an aeroplane) and a bird over a horizon line (mountains).
- The crossbar at 0.6, as the site's r is, was also turned down: the t stopped reading as one letter.

## 2026-11-17: the site joins, with initials and Sky

- **Why:** I redesigned my site before the language was written down. Its text was navy and cream, its wordmark Outfit, and its mark "IR" set in type on a navy tile.
- **Mark:** **Initials**, "ir" in three pieces: the i's stem, an r drawn as one hooked stroke, and the i's dot lit. It was the only mark made of letters until Tern's t joined later the same day. We turned down letters built from units for Library and Primer, whose worlds had better subjects; the site is a person, so the name is its world.
- **Accent:** **Sky** `#7DBEE8` (`#1E71A7` as a light-mode tint). I chose it over ink only after seeing both on the home page. It sits 20° from Hocin's blue and 28° from Lyrate's sea glass. We accepted that: the shapes differ, as Paperside's red and Avia's terracotta do at 10°. Turned down: **ink only** (as Otto does it; the lit dot no longer stood apart from the stem) and **Rose** `#E39AAE` (22° from the shared critical coral).
- **Known cost:** the light tint is close to a browser's default link blue, and the light icon tile is a pale blue-grey.
- **Tier:** a third tier, `site`. The site is public and shows the market apps together, so it keeps clear of them as a market app would.
- Turned down, as marks: **North-east** (a compass needle with its north-east half lit; it read as a location arrow and echoed Safari's needle while Avia is a browser), **Trend** (a line heading up and to the right; the stock-chart glyph of every finance app) and **Field** (nine data points brightening toward the north-east; two pieces over the limit of seven, and busy beside the name). Dropped as sketches: rising bars (phone signal, and Library's shelf), a lotus (a spa logo) and a lone i (the info symbol).

## 2026-11-16: Hocin's mark becomes the Throw

- **Why change:** the screen and three seats read as a display with three buttons (a remote, a pager), most of all on the light tile. The seats were small and floated clear of the screen, nothing overlapped, and its rectangles were Paperside's vocabulary.
- **Mark:** the **Throw**, a projector's beam landing on a slim lit screen. The beam narrows to the lens at the right, so it is also Play. Three bands, all 13 wide and 4 apart (the gap to the screen too), run at full strength from an ink tip to the screen's blue `#84A3F4`, so the beam takes on the screen's colour as it lands.
- **A second exception to "one lit",** after Lyrate's Riffle. Two market apps now share the ink-to-accent fade; shape and colour keep them apart.
- Turned down, as marks: **Back row** (the screen seen over three seat backs; the smallest change, still a stack of rectangles), **Sofa** (the only one that says "home", but the sofa softens to a block at 20 px) and **Movie night** (two heads over a sofa back; a "photo" glyph when small). Dropped as sketches: the screen's light on the floor (a laptop), the room from the side (a bar chart), a ticket, the room in perspective (an envelope).
- Turned down, of the beam: the bands in ink stepping down the ladder (the first drawing), two bands, a solid beam (a plain transport button), three bands in full ink (the light no longer fades), the fade reversed, a lens dot at the tip (least like Play), softer corners, a tilted beam (it became Lyrate's fan), and the screen as wide as a band (it stopped reading as the screen).
- **Known neighbours:** Emby, Jellyfin and VLC each use a triangle. Accepted: none pairs it with a screen or cuts it into bands.

## 2026-11-15: Books gets the open book

- **Mark:** an open book seen from the front: two pages (ink 0.9 and 0.6) and a cover (0.32) dipping to the spine, with a bookmark ribbon lit. Turned down: two flat pages side by side (they read as two books), pages rotated apart (splayed the wrong way), and the ribbon hanging out of the spine (lost at 20 px).
- **Accent:** Lyrate's sea glass `#6CC4BE`, because both are for reading. Books is a lab tool, so sharing a market app's accent is allowed. It sits beside Primer's teal in the lab tools; the shapes keep them apart.

## 2026-11-14 (later): Lyrate moves to sea glass

- **Accent:** **sea glass** `#6CC4BE` (`#307772` as a light-mode tint) replaces orchid, which I didn't like once it was on a phone. We compared Marigold `#E8C062` (a highlighter, but its light tint turned mustard-brown and it sat 24° from Avia), Rose `#E39AAE` (22° from the shared critical coral, so it would sit beside delete actions) and Moss `#B3BF6A` (nearly Homelab's lime, with a drab olive light tint). Sea glass is the only one clear of all three warm market accents and the shared state colours. It sits 10° from Primer's teal, which is allowed because that's a lab tool.
- **Mark:** with a darker accent on the front page, the fan lost the bright cream leading edge the original icon had. Now every page is at full strength, fading from an ink front page (cream in dark mode, navy in light) to a sea-glass back page. This is the first exception to "one lit". Turned down: the front page lit (as first shipped; it reads dim), a single-colour fan in the accent (flat, and cold beside the cream), the back page lit (an underline at small sizes), and the original navy tile (it leaves the shared Night tile).
- **Stats:** the busiest hour in Lyrate's "When you read" chart is drawn in the accent.

## 2026-11-14: the first design language

The starting point was nine products with similar instincts (dark grounds, a parchment cream, one warm accent each), typed out several slightly different ways: six blacks, five creams, two approaches to text. Paperside, Lyrate, Avia and Homelab had finished icons; Library had a rough mark; Primer and Undercut had none; Hocin had a first mock.

### Marks

- **Grammar:** a few flat rounded pieces, one lit, the rest on the ladder 1 · 0.9 · 0.6 · 0.32 · 0.2. We found it in the existing marks rather than inventing it: Paperside's panels and Lyrate's pages already stepped down this way.
- **An accent per product, from its world** ("domain accents"). Turned down: one shared accent for every mark (the strongest family signal, but it collided with the critical colour and took the lab tools' colours away), and ink-only marks (the calmest, but Paperside lost its red and small icons were told apart by shape alone).
- **Two tiers.** Market apps must be distinct from each other; lab tools may overlap. Paperside's vermilion and Avia's terracotta sit 10° apart and stay: they differ in lightness and shape.
- **Homelab:** kept the dish, moved from amber to **lime** `#BBD07C`. Amber is the lab tools' "waiting on you" colour and sat beside Library's gold. Lime had the most room on the wheel. Its light shades are olive (`#607329` as a tint), which we accepted. Turned down: a hub of orbiting dots and a lit-window house; cyan (it crowded Primer and Hocin); orchid (then Lyrate's).
- **Lyrate:** **orchid** `#CF9BE0` on its front page. It had no accent; ink only stopped working once text followed the system, where a cream tint can't show a selection next to white labels. Pink highlighter came first; orchid was chosen. Its tile moved from navy to Night. (Replaced by sea glass the same day, above.)
- **Hocin:** a screen and one row of three seats, as first drawn; screen blue `#84A3F4`. (Replaced by the Throw on 2026-11-16, above.)
- **Library:** a shelf, three spines stepping down, a fourth leaning in gold. Turned down: an initial with a leaning book; a catalogue card (generic).
- **Primer:** the cited line, a page of lines, one passage lit in teal `#5FBFA8`, for "every claim cites a passage". Teal replaced sage, which is the shared "fine" state. Turned down: an initial built from units; a staircase of blocks.
- **Undercut:** a tyre in real proportion (the wheel about 0.57 of the tyre), no spokes, dark rubber in dark mode, the violet compound band in two arcs. Turned down: speed lines (they read as a stack), a chequer, and two drawings of a race strategy (a pit-lane dive that read as a "U", and an under-pass that was too abstract); spokes (lost below 40 px).
- **Avia:** keeps its tent art; only the light-mode tile changes.

### Colour

- **P2: system text, our grounds, cream as a light.** Text and icons use the platform's label colours, on the web too, mirroring Apple's values. The grounds stay ours, sheets included; light mode stays Light paper `#F2EDED`. Cream becomes the fill of lit things and the primary button. Each app's accent is its tint.
  - Why: screenshots showed iOS's own pieces (Lyrate's tab bar and search button, Avia's Settings header) in white beside the app's cream text. The code agreed: Lyrate and Avia used system text colours in about 340 places and cream in about 126, while Homelab used cream almost everywhere and system colours never.
  - Turned down: **P1, fully native** (no clash at all, but the warmth goes and the apps look like any iOS app), and **P3, cream everywhere** (the warmest, but every system piece needs theming one by one, and some can't be).
- **Pastel accents** kept: they're the more tasteful choice.

### Icons in light mode

- **A cream tile washed 14% with the accent, Navy pieces, and the lit piece in the accent's 3:1 shade.** Dark mode keeps the Night tile.
- Turned down: the Night tile in both appearances (one icon, but no identity on a light home screen), an accent-coloured tile with dark pieces (the "one lit" idea disappears and the mark flips between modes), plain cream (kept as the quieter fallback) and a 26% wash (it drifts toward the accent tile).

### Type

- **Geist Medium** for names and the lab tools' display numbers, in sentence case. Market apps follow it for now but may change it.
- Body text is each product's choice.
- We compared nine faces; the finalists were Sora, Geist and Figtree. Outfit, the face until then, wasn't shortlisted.

### Next

- Pilot P2 on Lyrate's Books screen and Avia's Settings sheet in the simulator, compare it with today, then plan each app's migration.
