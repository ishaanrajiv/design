# Changes

What changed in each version, for an app bringing its copy up to date. Newest first.

Every generated file names its version: the first line of `dist/tokens.css` and `dist/Design.swift`, `--ds-version` on the web, `Design.version` in Swift and `version.date` in `dist/tokens.resolved.json`. A copy with no version is from before 2026-12-10.

To update an app: copy the new `dist/tokens.css` or `dist/Design.swift` over the old one, keep the app's own choices (its accent, its tint) where they were, then work through the list below for every version newer than the app's. The reasons are in [decisions.md](decisions.md) under the same dates.

## 2026-12-18

- **`Color.design(light:dark:)` no longer crashes an Apple TV app during video playback.** SwiftUI resolves colours on its own render thread there, and in an app target with main-actor default isolation the light/dark provider was main-actor, so Swift's executor check trapped (`EXC_BREAKPOINT` in `dispatch_assert_queue`). The provider is `@Sendable` now, with both colours built up front. Copy the new `Design.swift` over the old one; an app that patched its own copy can drop the patch.
- Nothing changes on the web: `tokens.css` differs only in its version.

## 2026-12-12

- **Paperside’s dark tint** is lighter so links stay legible on Surface and Raised. Copy the new stylesheet or Swift file and use `--ds-paperside-tint` or `Design.Accent.papersideTint` for links, selection and progress. In the resolved JSON, read `shades.darkText` for tint and keep `shades.dark` for graphics. The mark and light colours stay the same.
- Other apps keep their colours.

## 2026-12-11

- **`Design.Type` is now `Design.Typography`.** The 2026-12-10 `Design.swift` doesn't compile; copy this one over it.
- **`.designLift()` works off the main actor,** in a `TextFieldStyle` body or a `PhotosPicker` label, where the 2026-12-10 version failed under Swift 6.
- **`Font.designTitle` and `Font.designFigure`** are the same styles, for use inside `extension Font` (where `Design` means SwiftUI's `Font.Design`).
- Nothing changes on the web: `tokens.css` differs only in its version.

## 2026-12-10

The first version with a stamp. It covers everything since the first design language (2026-11-14).

### Values that moved

- **Light grounds lighten as things rise:** Surface `#EAE4E3` → `#FAF8F7`, Raised `#E0D9D8` → `#FFFFFF`. Ground stays `#F2EDED`. Dark mode is unchanged.
- **Secondary text on the web, light mode:** `rgba(60, 60, 67, 0.6)` → `#6D6B6F`, so it reaches 4.5:1 on every ground. Apple platforms keep the system's `.secondary`.
- **Web text is Geist** (`--ds-font`), not the system font. Titles and figures are Geist too, changing only weight and tracking. The wordmark is still Geist 500 everywhere.
- **Apple titles and figures are the system font,** semibold (`Design.Type.title` and `.figure` as published, `Design.Typography` from 2026-12-11). Any Geist title or figure in an app moves back to the system font.

### Names added

- **Parts:** `--ds-line-strong` / `Design.Ground.lineStrong` (a control's own edge), `--ds-track`, `--ds-fill`, `--ds-unlit` (`Design.Part.*`), and `--ds-lift` / `.designLift()` (a faint navy shadow in light mode, none in dark).
- **Type:** `--ds-font`, `--ds-title-*`, `--ds-figure-*`, and the web text sizes `--ds-size-*` (trial).
- **Shape and space, trial:** `--ds-radius-1…3` and `--ds-radius-full` (`Design.Radius.r1…r3`; a full round end is `Capsule()`), `--ds-space-*`.
- **Marks:** `mark-dark-unlit.svg` and `mark-light-unlit.svg` for the identities published here. Use these when the mark needs its light out for a disabled or waiting state.

### Habits to change

Each has a fuller entry in [DESIGN.md](../DESIGN.md).

- **One colour for actions.** The next step is lit; every other action is neutral, primary text on Raised. The tint no longer colours buttons, text buttons included. It keeps links, the system's selection and progress.
- **Save** sits at the foot of what it saves, disabled until something changes, then lit.
- **Icon-only actions** only for a glyph everyone knows, repeated on every row of a dense list, with a tooltip and an accessible label. The same action looks the same everywhere on a screen.
- **Goals** are a bar with their number. A ring only for the figure a screen is about, large enough to hold its number.
- **A full meter turns critical** when the amount is itself the problem, and says what's left ("498 of 500 GB · 2 GB left").
- **Status:** normal is quiet, what needs you comes first, and a state is said once. A history row keeps its own result.
- **Nest shallow:** a thing sits in one container at most. Group with space and a heading before reaching for a box; a card is for one thing you act on.
- **Charts keep their values,** figures don't go in matching tiles, and switching views on Apple platforms is the system's segmented control.

### Marks redrawn since 2026-11-14

If the app's copy of its own marks predates these, copy `marks/out/<product>/` again: Books (2026-11-15), Hocin (2026-11-16), the site and Tern (2026-11-17, when they joined), Avia (2026-11-17), Proser (2026-11-17, when it joined) and Homelab (2026-11-26).
