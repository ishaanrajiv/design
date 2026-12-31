# Design

This is the design language behind a reader, a media player and a terminal. It’s mostly greys and warm ink on a plain page, with colour kept for the few things that need it.

![Four marks on a dark ground. Lyrate’s fanned pages, Paperside’s comic panels, Hocin’s projector beam and Tern’s lowercase t with a yellow cursor.](docs/img/identities.svg)

Each [mark](docs/marks.md) starts from something familiar in its app. Hocin’s beam doubles as a Play button. The yellow stroke in Tern is a cursor. [Geist](docs/type.md) ties the names together.

[Design guide](DESIGN.md) · [Interactive examples](docs/reference/README.md) · [Decisions](docs/decisions.md)

## Ink and light

![Five strengths of ink turn into a bookshelf. The leaning spine starts unlit, lights up in gold and carries through to the app icon. The sequence repeats in navy on a light ground.](docs/img/ink.svg)

While the library is empty, the leaning book is the faintest spine on the shelf. Add the first book and that spine turns gold.

The marks are drawn with [five strengths of ink](docs/marks.md#the-grammar). The ink is warm cream on dark backgrounds and navy on light ones.

## Let the content lead

![Three illustrated covers on a shelf. In an alphabetical list of the same books, small covers sit at the trailing edge of each title.](docs/img/covers.svg)

The orange cover is often remembered before the title, *Counterform*. On a shelf, the artwork gets the space. In a list sorted by title, the names line up and the cover confirms the match.

## Soft relief

![The same illustrated still and playback controls in dark and light appearances. The Play button is cream on dark and navy on light. A quieter circular button holds the bookmark.](docs/img/playback.svg)

A small change in tone groups the controls. Play lights up in cream or navy, because it’s the next thing to do. Bookmark gets just enough lift to feel pressable. One blue stroke marks where playback paused.

Open the player in the [interactive reference](docs/reference/README.md) to see the artwork, button and marker carry over into the larger view.

## What does 64% mean?

![Four measures at 64 percent. A marker at page 192 of 300, 16 lit units for a goal of 25 books, a graduated scale for 320 GB used out of 500, and a continuous fill for 320 MB copied out of 500.](docs/img/measures.svg)

The [shape of the indicator](DESIGN.md#indicators) depends on what it has to tell. A marker shows where to resume. Lit units count the books left in a goal, and a scale shows the space left on a drive. A transfer fills smoothly, however many files it contains.

## How much ink does an icon need?

![Solid Play and Pause, a book and a download arrow drawn in two strengths of ink, and a bookmark shown first outlined and then filled.](docs/img/glyphs.svg)

Play reads as a single shape. A quieter second layer lets the arrow stand out from its tray. Among the [interface icons](DESIGN.md#interface-icons), only Bookmark changes from outline to fill when a page is saved. The full set is [Inkset](https://github.com/ishaanrajiv/inkset-icons).

## Using the language

Start with [DESIGN.md](DESIGN.md). Each app owns its layout, [accent](docs/colour.md#local-accents) and artwork. An app can use the language without being listed here.

- **Explore** the [marks and colours](docs/products.md) or open [the interactive reference](dist/reference.html) locally. It works offline.
- **Build** with the [parts](docs/parts.md), [CSS](dist/tokens.css) and [SwiftUI](dist/Design.swift). See [changes](docs/changes.md) when updating an app.

<details>
<summary>How the reference is maintained</summary>

Shared values live in [tokens](tokens/tokens.json), the [marks are drawn in code](marks/marks.mjs) and the examples use [original artwork](docs/reference/art/). An example is added when it teaches a decision the others miss. A part is shared once a second app needs it independently.

Run `node scripts/build.mjs` with Node and no dependencies. The build checks contrast and regenerates the [figures](docs/img/), [product table](docs/products.md), [assets](marks/out/), [app files](dist/) and [palette preview](dist/preview.html). Commit the outputs with the sources. GitHub checks the build and compiles the Swift file for iOS and macOS.

When a change reaches apps, update the version date and record the migration in [changes](docs/changes.md). Keep the reasoning and alternatives in [decisions](docs/decisions.md).

</details>

## Licence

The code, tokens and guide are [MIT licensed](LICENSE). The [product names, marks and app icons](NOTICE.md) are reserved. Geist uses the [SIL Open Font License](fonts/Geist-OFL.txt).

Forks are welcome. Issues and pull requests aren’t accepted.
