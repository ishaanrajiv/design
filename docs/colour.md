# Colour

## Roles (P2)

Each colour has one job. The values are in `tokens/tokens.json`; the build turns them into `dist/tokens.css` and `dist/Design.swift`.

![A reading screen in dark and light mode, each element labelled with the colour role it uses](img/roles.svg)

| Role | Dark | Light | Rule |
| --- | --- | --- | --- |
| **Text and icons** | system: `#FFFFFF`, then `rgba(235,235,245)` at 60 / 30 / 18% | system: `#000000`, then `rgba(60,60,67)` at 60 / 30 / 18% | On iOS and macOS use the system’s `.primary` / `.secondary`. On the web, secondary is `#59575C` in light mode. Never cream. |
| **Grounds** | Ground `#080808`, Surface `#161616`, Raised `#1F1E1D`, Line `#272624` | Ground `#FCFBF9`, Surface `#F6F4F0`, Raised `#FFFFFF`, Line `#E6E3DD` | Ours, everywhere: override sheets and grouped lists too. In dark mode each level is lighter than the one under it. In light mode the page is nearly white, a group is slightly darker and a raised thing is white with `lift`. |
| **Field and thumb** | Field `#1C1B1A`, Thumb `#33312E` | Field `#F1EEE8`, Thumb `#FFFFFF` | Field is what's written in, and the track of a switch. Thumb is the chosen part of the switch. |
| **Lit** | fill Paper `#F3EBDD`, text `#0C0E15` on it | fill Navy `#232838`, text `#FAF8F4` on it | The next action and a ticked box. Never text on its own. |
| **Tint** | accent lightened if needed | accent darkened if needed | Tab selection, toggles, progress, links. Set once per app. |
| **Marks** | Paper units, accent lit | Navy units, accent's 3:1 shade lit | See [marks.md](marks.md). |
| **States** | critical `#E5675B`, fine `#8FAE8B`, error text `#F39C92` | critical `#A83630`, fine `#376B43`, error text `#A83630` | Shared by every product. Never an accent; an accent never means a state. |
| **Lab: ask** | `#E0A458` | `#95601C` | The lab tools' one amber: something waiting on your answer, with a glyph and a word. Lab tools only. |

### Why system text

iOS draws parts of every screen itself: Liquid Glass tab bars and buttons, sheet headers, search, alerts, menus, the keyboard. Those are white (or black). When the app's own text was cream, every screen mixed the two: Lyrate's cream titles beside a white tab bar and search button, Avia's cream rows under a white Settings header. Some of those pieces can't be themed at all. So text follows the system, and cream keeps a job it does well: lighting things up.

![The ground, surface, raised and line colours in dark and light mode, nested as they are used](img/grounds.svg)

## Accents

Each product has one accent, taken from its own world and kept at a pastel lightness (4.9:1 or more on Night). We derive the light-mode shades from the accent. The same calculation works for an accent kept entirely in the app.

- **Dark tint** (4.5:1 on all three dark grounds) keeps the accent where it passes. Paperside keeps its vermilion graphic and uses a lighter tint for links, selection and progress.
The light shades are derived for Light paper (`#F2EDED`), which is a little darker than every light ground, so they pass on all of them and don't move when a ground does.

- **Light graphic** (3:1 on Light paper): marks and controls on light pages.
- **Light tint** (4.5:1 on Light paper): the tint, since it often colours text (links).
- **Light tile** (accent mixed 14% into `#F7F4EF`) and **tile lit** (3:1 on that tile): the light-mode icon.

![A hue wheel placing each accent, and a table of each product's dark accent, dark tint and the three light shades derived from it](img/accents.svg)

The darker light shades are more saturated than the pastels (Hocin's tint is `#2B60EC`); that's the price of readable text on a light ground. Judge it on a real screen before changing the rule.

Market apps and the site must stay apart from each other on the colour wheel; lab tools may overlap. We list the identities maintained here in [products.md](products.md).

## Local accents

Keep the identity in the app by default. We can calculate the same shades for an unlisted app with a colour alone. This command prints JSON and writes no files.

```sh
node scripts/build.mjs --accent '#89CABC'
```

Use the app’s own colour in that command. In its theme, pair `dark` with `lightGraphic` for the graphic and `darkText` with `lightText` for the tint. The command checks both roles against Ground, Surface, Raised and Field in both appearances. If the dark graphic fails, start with a lighter colour. Recheck when the grounds change.

### On the web

Load `dist/tokens.css` first. Define `--app-graphic` and `--app-tint` in the app’s stylesheet for the current appearance and bind them at the root. The shared sheet sets `color-scheme` from system preference or `data-theme` on the root.

```css
:root {
  --app-graphic: light-dark(#449785, #89CABC);
  --app-tint: light-dark(#357668, #89CABC);
  --ds-accent: var(--app-graphic);
  --ds-tint: var(--app-tint);
}
```

### On iOS and macOS

Use local colour assets with light and dark appearances for the graphic and tint. Set `.tint(Color("AppTint"))` on the root view. Apps whose colours we publish can use their existing names instead, such as `Design.Accent.lyrateTint` in Lyrate.

Sheets and grouped lists need their backgrounds set (`.scrollContentBackground(.hidden)` plus `Design.Ground.surface` on rows), or iOS draws its own greys.
