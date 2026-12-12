# Design

I use the same design language for a reader, a media player and a terminal. Look for soft greys, warm ink and a little colour where your eye should land.

![Four marks on a dark ground. Lyrate’s fanned pages, Paperside’s comic panels, Hocin’s projector beam and Tern’s lowercase t with a yellow cursor.](docs/img/identities.svg)

I start each [mark](docs/marks.md) with something familiar from the app. Hocin’s beam doubles as a Play button. The yellow stroke in Tern is a cursor. [Geist](docs/type.md) ties the names together.

[Design guide](DESIGN.md) · [Interactive examples](docs/reference/README.md) · [Decisions](docs/decisions.md)

## Ink and light

![Five strengths of ink turn into a bookshelf. The leaning spine starts unlit, lights up in gold and carries through to the app icon. The sequence repeats in navy on a light ground.](docs/img/ink.svg)

While the library is empty, the leaning book is the faintest spine on the shelf. Add the first book and that spine turns gold.

We draw with [five strengths of ink](docs/marks.md#the-grammar). The ink is warm cream on dark backgrounds and navy on light ones.

## Let the content lead

![Three illustrated covers on a shelf. In an alphabetical list of the same books, small covers sit at the trailing edge of each title.](docs/img/covers.svg)

I might remember the orange cover before I remember *Counterform*. On a shelf, the artwork gets the space. When I’m scanning by title, the names line up and the cover confirms the match.

## Soft relief

![The same illustrated still and playback controls in dark and light appearances. The Play button is cream on dark and navy on light. A quieter circular button holds the bookmark.](docs/img/playback.svg)

A small change in tone groups the controls. Play lights up in cream or navy. Bookmark gets just enough lift to feel pressable. One blue stroke marks where I paused.

Open the player in the [interactive reference](docs/reference/README.md) and follow the artwork, button and marker as they move. They carry the same position into the larger view.

## What does 64% mean?

![Four measures at 64 percent. A marker at page 192 of 300, 16 lit units for a goal of 25 books, a graduated scale for 320 GB used out of 500, and a continuous fill for 320 MB copied out of 500.](docs/img/measures.svg)

The [shape of the indicator](DESIGN.md#indicators) depends on what I need to know. A marker tells me where to resume. I can count the books left in my goal and read the remaining space on a drive. A transfer fills smoothly, however many files it contains.

## How much ink does an icon need?

![Solid Play and Pause, a book and a download arrow drawn in two strengths of ink, and a bookmark shown first outlined and then filled.](docs/img/glyphs.svg)

Play reads as a single shape. A quieter second layer lets the arrow stand out from its tray. Among our [interface icons](DESIGN.md#interface-icons), only Bookmark changes from outline to fill when I save a page.

## Using the language

Start with [DESIGN.md](DESIGN.md). Each app owns its layout, [accent](docs/colour.md#local-accents) and artwork. You can use the language without adding your app here.

- **Explore** the [marks and colours](docs/products.md) or open [the interactive reference](dist/reference.html) locally. It works offline.
- **Build** with the [parts](docs/parts.md), [CSS](dist/tokens.css) and [SwiftUI](dist/Design.swift). See [changes](docs/changes.md) when updating an app.

<details>
<summary>How I maintain the reference</summary>

I keep shared values in [tokens](tokens/tokens.json), draw [marks in code](marks/marks.mjs) and use [original artwork](docs/reference/art/) for the examples. I add an example when it teaches a decision the others miss. We share a new part when a second app needs it independently.

Run `node scripts/build.mjs` with Node and no dependencies. The build checks contrast and regenerates the [figures](docs/img/), [product table](docs/products.md), [assets](marks/out/), [app files](dist/) and [palette preview](dist/preview.html). Commit the outputs with the sources. GitHub checks the build and compiles the Swift file for iOS and macOS.

When a change reaches apps, update the version date and record the migration in [changes](docs/changes.md). Keep the reasoning and alternatives in [decisions](docs/decisions.md).

</details>

## Licence

The code, tokens and guide are [MIT licensed](LICENSE). I reserve the [product names, marks and app icons](NOTICE.md). Geist uses the [SIL Open Font License](fonts/Geist-OFL.txt).

This is my own design language. You’re welcome to fork it. I’m not taking issues or pull requests.
