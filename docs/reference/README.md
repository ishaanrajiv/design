# Visual reference

Download [reference.html](../../dist/reference.html) and open it in a browser. It works offline. Switch appearance, increase the type size or turn on Reduce Motion. The examples use invented content and local drawings. Changes last until you reload.

We share decisions about what a control means, how it reads and how it responds. The app decides where it belongs. A new app can use any of these examples and keep [its own identity](../colour.md#local-accents) locally.

## Find a decision

| In the reference | Try this | What carries over |
| --- | --- | --- |
| [Position](../../dist/reference.html#position) | Move to a page. Seek in the recording, open the player and close it again. | Keep the [position marker](../../DESIGN.md#position-and-selection) distinct from the range. Carry the current value through the transition. |
| [Artwork](../../dist/reference.html#artwork) | Choose the same book by sight and by title. Take away a cover, then lengthen a title. | Preserve the work’s identity. The task determines how much space it gets. |
| [Selection](../../dist/reference.html#selection) | Change the launch preference, pick a chapter and save a bookmark. | A chosen option, current location and saved item each have their own cue. See [interface icons](../../DESIGN.md#interface-icons). |
| [Measures](../../dist/reference.html#measures) | Fill the drive, finish a transfer, then compare a temperature with time spent reading. | Choose the [indicator](../../DESIGN.md#indicators) by the question it answers. Keep the unit, value and relevant scale visible. |
| [States](../../dist/reference.html#states) | Add a first item and retry a failed sync. | Name what’s missing or wrong and put the remedy close by. An app without a mark can use the words and action alone. |
| [Answers](../../dist/reference.html#answers) | Answer a question, then undo it. | The [figure, label, thing, sentence and answers](../../DESIGN.md#needs-you) keep their places in every row. Only the sentence is worded freely. |
| [Fields](../../dist/reference.html#fields) | Type a limit over 100, clear the name, then discard. | One soft fill, one width and the unit beside its number. Save lights up when there’s something to save. |

## Applying it elsewhere

Start by asking what someone needs to recognise or do. A full-bleed still can introduce an episode. A small thumbnail beside a title can confirm a search result. A live picture might need almost the entire frame, leaving just enough room to identify the source and when it was last updated. A tab preview may need only a title and a close control. All four use the same text hierarchy. Adding a shelf or a tinted badge to each one would solve no shared problem.

Test the least forgiving content. Try a bright white cover beside a black one, a long translated title and a missing thumbnail. If an overlaid label gets lost, protect just the label or move it onto the page. Keep the work’s colours and proportions intact.

These are web examples. Keep platform navigation and input behaviour. A touch target can extend beyond the visible rail. A desktop keyboard needs visible focus and immediate feedback. On tvOS, moving focus to a title must leave the current playback position and saved state alone. Check type, focus and [motion](../../DESIGN.md#motion) on the target platform.

## Maintaining the examples

Add an example when it teaches a decision we can’t see yet. Show the constraint, what stays consistent and where another app might adapt it. We can use an example without publishing a product’s name, palette or mark. Keep private screenshots and exploration pages out.

Edit [the markup](index.html.in), [styles](reference.css), [behaviour](reference.js) or [artwork](art/). Run `node scripts/build.mjs` from the repository root. The build embeds the generated CSS, Geist, the artwork, marks and shared icon drawings in one file. See the [parts list](../parts.md) for trial values and [NOTICE](../../NOTICE.md) for terms.
