#!/usr/bin/env node
// Builds everything apps copy from tokens/tokens.json and marks/marks.mjs. No dependencies.
//
//   dist/tokens.resolved.json   every value, light shades included
//   dist/tokens.css             CSS custom properties (dark by default, light by media query or data-theme)
//   dist/Design.swift           SwiftUI colours for iOS and macOS
//   marks/out/<product>/        icon-dark.svg, icon-light.svg, mark-dark.svg, mark-light.svg, mark-*-unlit.svg
//   dist/reference.html         interactive examples of the shared parts
//   dist/preview.html           every mark and colour on one page
//   docs/img/*.svg              the figures in the README and the guide
//
// Run: node scripts/build.mjs
// Read-only local shades: node scripts/build.mjs --accent '#89CABC'

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { MARKS, mix } from "../marks/marks.mjs";
import { figures } from "./figures.mjs";
import { reference } from "./reference.mjs";
import { checkOutputs } from "./check/outputs.mjs";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const T = JSON.parse(readFileSync(join(root, "tokens/tokens.json"), "utf8"));
const M = T.marks;
const LIGHT_PAPER = M.lightPaper;

// --- Colour maths: WCAG contrast, and darkening in HSL so a shade keeps its hue.
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const hex = (c) => `#${c.map((x) => Math.round(Math.max(0, Math.min(1, x)) * 255).toString(16).padStart(2, "0")).join("").toUpperCase()}`;
const lum = (h) => {
  const c = rgb(h).map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
export const contrast = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};
/** `h` darkened (hue and saturation kept) until it reaches `target`:1 on `bg`. */
export function shade(h, bg, target) {
  const [r, g, b] = rgb(h);
  const mx = Math.max(r, g, b);
  const mn = Math.min(r, g, b);
  const d = mx - mn;
  let l = (mx + mn) / 2;
  let s = 0;
  let hu = 0;
  if (d) {
    s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
    hu = (mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4) / 6;
  }
  const f = (p, q, x) => {
    const t = (x + 1) % 1;
    return t < 1 / 6 ? p + (q - p) * 6 * t : t < 1 / 2 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p;
  };
  for (; l > 0; l -= 0.005) {
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    const c = hex([f(p, q, hu + 1 / 3), f(p, q, hu), f(p, q, hu - 1 / 3)]);
    if (contrast(c, bg) >= target) return c;
  }
  return h;
}

// --- Parts built from roles (docs/parts.md).
const P = T.parts;
const over = (c, bg) => {
  if (c.startsWith("#")) return c;
  const [r, g, b, a] = c.match(/[\d.]+/g).map(Number);
  const k = rgb(bg);
  return hex([r, g, b].map((x, i) => (x / 255) * a + k[i] * (1 - a)));
};
const worst = (c, bgs) => Math.min(...bgs.map((b) => contrast(over(c, b), b)));
/** `h` mixed toward black (on light grounds) or white (on dark) until it reaches `target`:1 on every ground. */
const toward = (h, bgs, target) => {
  const dark = lum(bgs[0]) < 0.18;
  const c = rgb(h);
  for (let t = 0; t <= 1; t += 0.005) {
    const x = hex(c.map((v) => v + ((dark ? 1 : 0) - v) * t));
    if (worst(x, bgs) >= target) return x;
  }
  return h;
};
const alpha = (h, a) => `rgba(${rgb(h).map((x) => Math.round(x * 255)).join(", ")}, ${a})`;
const groundNames = ["ground", "surface", "raised", "field"];
const backgrounds = (mode) => groundNames.map((key) => T.grounds[mode][key]);
const parts = {};
for (const mode of ["dark", "light"]) {
  const G = T.grounds[mode];
  const bgs = backgrounds(mode);
  const sec = T.text[mode].secondary;
  parts[mode] = {
    lineStrong: toward(G.line, bgs, P.controlEdge),
    webTextSecondary: P.webSecondary[mode] ?? sec,
    track: alpha(T.text[mode].primary, P.track),
    unlit: alpha(T.text[mode].primary, P.unlit),
    lift: P.lift[mode],
  };
}

// --- Resolve each product's accent into the shades the rules call for.
const args = process.argv.slice(2);
if (args.length && (args.length !== 2 || args[0] !== "--accent" || !/^#[a-f0-9]{6}$/i.test(args[1]))) {
  console.error("Usage: node scripts/build.mjs [--accent '#89CABC']");
  process.exit(1);
}
const localAccent = args[1];
const sources = localAccent ? { local: { name: "Local", accent: localAccent } } : T.products;
const products = {};
for (const [key, p] of Object.entries(sources)) {
  const out = { ...p };
  if (p.accent) {
    const tileBg = mix(p.accent, M.lightTileBase, M.lightTileTint);
    out.shades = {
      dark: p.accent,
      darkText: toward(p.accent, backgrounds("dark"), M.contrast.text),
      lightGraphic: shade(p.accent, LIGHT_PAPER, M.contrast.graphic),
      lightText: shade(p.accent, LIGHT_PAPER, M.contrast.text),
      lightTile: tileBg,
      lightTileLit: shade(p.accent, tileBg, M.contrast.graphic),
    };
    out.contrastOnDark = Number(contrast(p.accent, T.grounds.dark.ground).toFixed(1));
  }
  products[key] = out;
}

// Check the final colours, including alpha over each actual background, before writing files.
function checkContrast(role, colour, bg, minimum) {
  const ratio = contrast(over(colour, bg), bg);
  if (!(ratio >= minimum)) {
    throw new Error(`${role}: ${colour} on ${bg} gives ${ratio.toFixed(3)}:1, needs ${minimum}:1`);
  }
}
for (const mode of ["dark", "light"]) {
  const dark = mode === "dark";
  checkContrast(`${mode} on-lit`, T.lit[mode].on, T.lit[mode].fill, M.contrast.text);
  checkContrast(`${mode} thumb text`, T.text[mode].primary, T.grounds[mode].thumb, M.contrast.text);
  for (const ground of groundNames) {
    const bg = T.grounds[mode][ground];
    const check = (name, colour, minimum) => checkContrast(`${mode} ${ground} ${name}`, colour, bg, minimum);
    check("control edge", parts[mode].lineStrong, P.controlEdge);
    check("primary text", T.text[mode].primary, M.contrast.text);
    check("web secondary text", parts[mode].webTextSecondary, P.webTextSecondary);
    check("error text", T.states.errorText[mode], M.contrast.text);
    check("critical graphic", T.states.critical[mode], M.contrast.graphic);
    for (const { name, shades } of Object.values(products)) {
      if (!shades) continue;
      check(`${name} graphic`, dark ? shades.dark : shades.lightGraphic, M.contrast.graphic);
      check(`${name} tint`, dark ? shades.darkText : shades.lightText, M.contrast.text);
    }
  }
}

// A consuming app can derive and check its own colours without publishing an identity.
if (localAccent) {
  console.log(JSON.stringify(products.local.shades, null, 2));
  process.exit(0);
}

// --- Version: every output carries it, and docs/changes.md must say what changed in it.
const VERSION = T.version.date;
if (!/^\d{4}-\d{2}-\d{2}$/.test(VERSION)) throw new Error(`version.date must be YYYY-MM-DD, got ${VERSION}`);
if (!readFileSync(join(root, "docs/changes.md"), "utf8").includes(`\n## ${VERSION}`))
  throw new Error(`docs/changes.md has no "## ${VERSION}" entry: say what changed for the apps before publishing this version`);

const resolved = { ...T, products, resolvedParts: parts };
mkdirSync(join(root, "dist"), { recursive: true });
writeFileSync(join(root, "dist/tokens.resolved.json"), `${JSON.stringify(resolved, null, 2)}\n`);

// --- CSS
const v = (name, value) => `  --ds-${name}: ${value};`;
const scheme = (mode) => {
  const lines = [];
  for (const [k, val] of Object.entries(T.grounds[mode])) lines.push(v(k, val));
  lines.push(v("line-strong", parts[mode].lineStrong));
  for (const [k, val] of Object.entries(T.text[mode])) lines.push(v(`text-${k}`, k === "secondary" ? parts[mode].webTextSecondary : val));
  lines.push(v("track", parts[mode].track), v("fill", "var(--ds-tint)"), v("unlit", parts[mode].unlit), v("lift", parts[mode].lift));
  lines.push(v("hover", P.hover[mode]), v("press", P.press[mode]));
  lines.push(v("lit", T.lit[mode].fill), v("on-lit", T.lit[mode].on));
  for (const [k, val] of Object.entries(T.states)) if (!k.startsWith("$")) lines.push(v(k.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`), val[mode]));
  lines.push(v("lab-ask", T.lab.ask[mode]));
  for (const [k, p] of Object.entries(products)) {
    if (!p.shades) continue;
    lines.push(v(`${k}`, mode === "dark" ? p.shades.dark : p.shades.lightGraphic));
    lines.push(v(`${k}-tint`, mode === "dark" ? p.shades.darkText : p.shades.lightText));
  }
  return lines.join("\n");
};
const heights = (i) => Object.entries(P.size).filter(([k]) => !k.startsWith("$")).map(([k, px]) => v(k, `${px[i]}px`)).join("\n");
const css = `/* Design language, version ${VERSION}. What changed in each version: docs/changes.md. */
/* Generated by scripts/build.mjs from tokens/tokens.json. Do not edit; copy into an app. */
/* Dark by default. Light follows the system, or set data-theme="light" | "dark" on <html>. */
/* Bind --ds-accent and --ds-tint at :root in the app theme (docs/colour.md). */
/* --ds-text-secondary is the web's: Apple's value in dark mode, a darker grey in light. */
/* --ds-control, --ds-field-height and --ds-row grow by themselves when the main pointer is a finger. */
/* --ds-font is Geist, for everything on the web; titles and figures change only weight and tracking. */
/* Radius, space and the web text sizes (--ds-size-*, most from Apple's text styles) are trial values (docs/parts.md, "Trial, published"). */
:root {
  color-scheme: dark;
${v("version", `"${VERSION}"`)}
${scheme("dark")}
${v("night", M.night)}
${v("night-high", M.nightHigh)}
${v("paper", M.paper)}
${v("navy", M.navy)}
${v("wordmark-font", `"${T.type.wordmark.family}", -apple-system, system-ui, sans-serif`)}
${v("wordmark-weight", T.type.wordmark.weight)}
${v("wordmark-tracking", T.type.wordmark.tracking)}
${v("font", `"${T.type.web.family}", -apple-system, system-ui, sans-serif`)}
${v("title-font", "var(--ds-font)")}
${v("title-weight", T.type.title.weight)}
${v("title-tracking", T.type.title.tracking)}
${v("title-size", `${T.type.title.size / 16}rem`)}
${v("figure-font", "var(--ds-font)")}
${v("figure-weight", T.type.figure.weight)}
${v("figure-tracking", T.type.figure.tracking)}
${v("figure-numeric", T.type.figure.numeric)}
${P.radius.map((r, i) => v(`radius-${i + 1}`, `${r}px`)).join("\n")}
${v("radius-full", "999px")}
${Object.entries(T.type.sizes).filter(([k]) => !k.startsWith("$")).map(([k, px]) => v(`size-${k}`, `${px / 16}rem`)).join("\n")}
${P.space.map((r) => v(`space-${r}`, `${r}px`)).join("\n")}
${heights(0)}
}
@media (pointer: coarse) {
  :root {
${heights(1).replace(/^ {2}/gm, "    ")}
  }
}
@media (prefers-color-scheme: light) {
  :root:not([data-theme="dark"]) {
    color-scheme: light;
${scheme("light").replace(/^ {2}/gm, "    ")}
  }
}
:root[data-theme="light"] {
  color-scheme: light;
${scheme("light")}
}
`;
writeFileSync(join(root, "dist/tokens.css"), css);

// --- Swift
const sx = (h) => `0x${h.slice(1)}`;
const camel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
// Swift keywords a product key might collide with.
const SWIFT_RESERVED = new Set(["throw", "case", "default", "do", "in", "is", "let", "var", "func", "class", "struct", "enum", "return", "repeat", "switch", "where", "while", "for", "if", "else", "guard", "try", "catch", "import", "init", "self", "super", "static", "public", "private", "internal", "operator", "protocol", "extension", "subscript", "typealias", "defer", "break", "continue", "fallthrough", "rethrows", "throws", "as", "any", "nil", "true", "false"]);
const swiftName = (k) => (SWIFT_RESERVED.has(k) ? `\`${k}\`` : k);
const pair = (light, dark) => `Color.design(light: ${sx(light)}, dark: ${sx(dark)})`;
const swiftAccents = Object.entries(products)
  .filter(([, p]) => p.shades)
  .map(
    ([k, p]) => `        /// ${p.name}: marks and graphics (3:1 on light ground).
        public static let ${swiftName(k)} = ${pair(p.shades.lightGraphic, p.shades.dark)}
        /// ${p.name}: the tint, for tab selection, toggles, progress and links (4.5:1 on every ground).
        public static let ${k}Tint = ${pair(p.shades.lightText, p.shades.darkText)}`,
  )
  .join("\n");
const swift = `// Design language, version ${VERSION}. What changed in each version: docs/changes.md.
// Generated by scripts/build.mjs from tokens/tokens.json. Do not edit; copy into an app.
import SwiftUI
#if canImport(UIKit)
import UIKit
#elseif canImport(AppKit)
import AppKit
#endif

public enum Design {
    /// The version this file was built from. What changed in each version: docs/changes.md.
    public static let version = "${VERSION}"

    /// Grounds: ours, in both appearances (sheets and grouped lists too).
    /// field fills what is written in. field and thumb make a switch the app draws itself.
    public enum Ground {
${Object.keys(T.grounds.dark).map((k) => `        public static let ${k} = ${pair(T.grounds.light[k], T.grounds.dark[k])}`).join("\n")}
        /// For a field or control whose border is its only edge: 3:1 on every ground.
        public static let lineStrong = ${pair(parts.light.lineStrong, parts.dark.lineStrong)}
    }

    /// Parts built from roles. See docs/parts.md.
    public enum Part {
        /// The empty part of anything that fills.
        public static let track = Color.primary.opacity(${P.track})
        /// The filled part: the app's tint.
        public static let fill = Color.accentColor
        /// The pieces that aren't the point, such as a chart's other bars.
        public static let unlit = Color.primary.opacity(${P.unlit})
    }

    /// Large titles and the figures that matter, in the system font like everything else on Apple platforms.
    /// Only the wordmark is Geist.
    public enum Typography {
        public static let title = Font.largeTitle.weight(.semibold)
        public static let figure = Font.body.weight(.semibold).monospacedDigit()
    }

    /// Trial values (docs/parts.md, "Trial, published").
    public enum Radius {
${P.radius.map((r, i) => `        public static let r${i + 1}: CGFloat = ${r}`).join("\n")}
        // A full round end is Capsule(), not a radius.
    }

    /// Text and icons: the system's label colours (P2). Never cream.
    public enum Text {
        public static let primary = Color.primary
        public static let secondary = Color.secondary
        public static let tertiary = Color.systemTertiaryLabel
    }

    /// Lit: the fill of the next action and of a ticked box.
    public enum Lit {
        public static let fill = ${pair(T.lit.light.fill, T.lit.dark.fill)}
        public static let on = ${pair(T.lit.light.on, T.lit.dark.on)}
    }

    /// Shared states. Never an accent.
    public enum State {
${Object.entries(T.states).filter(([k]) => !k.startsWith("$")).map(([k, val]) => `        public static let ${camel(k)} = ${pair(val.light, val.dark)}`).join("\n")}
    }

    /// Lab tools only: something is waiting on your answer.
    public static let labAsk = ${pair(T.lab.ask.light, T.lab.ask.dark)}

    /// Fixed mark colours.
    public enum Mark {
        public static let night = Color(hex: ${sx(M.night)})
        public static let paper = Color(hex: ${sx(M.paper)})
        public static let navy = Color(hex: ${sx(M.navy)})
    }

    /// Accents maintained here. Other apps use their own colour assets.
    public enum Accent {
${swiftAccents}
    }
}

/// Light mode only: a hairline ring and a faint shadow under raised things. Dark mode lifts by tone alone.
public struct DesignLift: ViewModifier {
    @Environment(\\.colorScheme) private var scheme
    public func body(content: Content) -> some View {
        content
            .shadow(color: scheme == .light ? Color(hex: 0x372608).opacity(0.12) : .clear, radius: 0.5)
            .shadow(color: scheme == .light ? Color(hex: 0x372608).opacity(0.07) : .clear, radius: 1, y: 1)
            .shadow(color: scheme == .light ? Color(hex: 0x372608).opacity(0.08) : .clear, radius: 8, y: 4)
    }
}

extension View {
    nonisolated public func designLift() -> some View { modifier(DesignLift()) }
}

/// Inside \`extension Font\`, \`Design\` names SwiftUI's \`Font.Design\`, so the type styles are here too:
/// \`.font(.designTitle)\`, \`.font(.designFigure)\`.
private typealias DesignTokens = Design
extension Font {
    public static let designTitle = DesignTokens.Typography.title
    public static let designFigure = DesignTokens.Typography.figure
}

extension Color {
    init(hex: UInt32) {
        self.init(.sRGB, red: Double((hex >> 16) & 0xFF) / 255, green: Double((hex >> 8) & 0xFF) / 255, blue: Double(hex & 0xFF) / 255)
    }

    /// The provider is \`@Sendable\`, not main-actor: SwiftUI also resolves colours on its own render
    /// thread (during video playback on tvOS), where a main-actor closure traps. In an app target
    /// with main-actor default isolation the closure would otherwise inherit it.
    static func design(light: UInt32, dark: UInt32) -> Color {
        #if canImport(UIKit)
        let lightColor = UIColor(Color(hex: light)), darkColor = UIColor(Color(hex: dark))
        return Color(uiColor: UIColor { @Sendable traits in traits.userInterfaceStyle == .dark ? darkColor : lightColor })
        #elseif canImport(AppKit)
        let lightColor = NSColor(Color(hex: light)), darkColor = NSColor(Color(hex: dark))
        return Color(nsColor: NSColor(name: nil) { @Sendable appearance in
            appearance.bestMatch(from: [.darkAqua, .aqua]) == .darkAqua ? darkColor : lightColor
        })
        #endif
    }

    static var systemTertiaryLabel: Color {
        #if canImport(UIKit)
        Color(uiColor: .tertiaryLabel)
        #elseif canImport(AppKit)
        Color(nsColor: .tertiaryLabelColor)
        #endif
    }
}
`;
writeFileSync(join(root, "dist/Design.swift"), swift);

// --- Marks
const png = (f) => `data:image/png;base64,${readFileSync(join(root, "marks/avia", f)).toString("base64")}`;
const aviaPng = { litPng: png("tent-lit.png"), shadePng: png("tent-shade.png") };
// Unlit: the same mark with its light out. The lit unit becomes ink at the ladder's last step,
// solid over the page, so the mark stays itself and waits for its first item.
const ctx = (key, mode, tiled, unlit = false) => {
  const p = products[key];
  const dark = mode === "dark";
  if (unlit) {
    const ink = dark ? M.paper : M.navy;
    const page = dark ? T.grounds.dark.ground : LIGHT_PAPER;
    const off = mix(ink, page, M.ladder[4]);
    const avia = key === "avia" ? { ...aviaPng, lit: mix(ink, page, M.ladder[3]), shade: off } : undefined;
    return { lit: off, ink, dark, ground: "none", t: M, avia };
  }
  const ground = !tiled ? "none" : dark ? "night" : p.shades?.lightTile ?? M.lightTileBase;
  const lightLitBg = tiled ? ground : LIGHT_PAPER;
  const lit = !p.shades ? (dark ? M.paper : M.navy) : dark ? p.shades.dark : shade(p.accent, lightLitBg, M.contrast.graphic);
  const avia = key === "avia" ? { ...aviaPng, lit: dark ? p.accent : p.lightArt.lit, shade: dark ? p.accentShade : p.lightArt.shade } : undefined;
  return { lit, ink: dark ? M.paper : M.navy, dark, ground, t: M, avia };
};
const rendered = {};
for (const key of Object.keys(MARKS)) {
  const dir = join(root, "marks/out", key);
  mkdirSync(dir, { recursive: true });
  rendered[key] = {};
  for (const [file, mode, tiled, unlit] of [["icon-dark", "dark", true], ["icon-light", "light", true], ["mark-dark", "dark", false], ["mark-light", "light", false]]) {
    const svg = MARKS[key](ctx(key, mode, tiled, unlit));
    rendered[key][file] = svg;
    writeFileSync(join(dir, `${file}.svg`), `${svg}\n`);
  }
}

// --- Preview
const sw = (h, label) => `<div class="sw"><i style="background:${h}"></i><code>${h}</code><span>${label}</span></div>`;
const preview = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Design preview</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500&display=swap">
<style>
body{margin:0;font:14px/1.5 -apple-system,system-ui,sans-serif;background:#080808;color:#fff}
main{max-width:1100px;margin:0 auto;padding:32px 16px;display:grid;gap:28px}
h1,h2{font-family:Geist;font-weight:500;letter-spacing:-.025em;margin:0}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:12px}
.p{border-radius:16px;padding:14px;display:grid;gap:10px}.d{background:#0f0f0f;box-shadow:inset 0 0 0 1px #222}.l{background:${T.grounds.light.ground};box-shadow:inset 0 0 0 1px ${T.grounds.light.line};color:#000}
.row{display:flex;gap:10px;align-items:end}.row svg{width:64px;height:64px}.row .s svg{width:29px;height:29px}
.wm{display:flex;align-items:center;gap:8px;font:500 20px Geist;letter-spacing:-.025em}.wm svg{width:24px;height:24px}
.sws{display:flex;flex-wrap:wrap;gap:10px}.sw{display:grid;gap:2px;width:120px;font-size:11px}.sw i{height:28px;border-radius:8px;box-shadow:inset 0 0 0 1px #8884}
.sw span{opacity:.6}code{font-size:11px}
</style></head><body><main>
<h1>Design preview</h1>
<p style="opacity:.7;margin:0">Generated from tokens/tokens.json and marks/marks.mjs. Dark tiles in dark mode; tinted cream tiles in light mode; bare marks for pages.</p>
<div class="grid">${Object.entries(products).map(([k, p]) => `
  <div class="p d"><b>${p.name} · ${p.tier}</b>
    <div class="row">${rendered[k]["icon-dark"]}<span class="s">${rendered[k]["icon-dark"]}</span></div>
    <div class="wm">${rendered[k]["mark-dark"]}${p.name}</div></div>
  <div class="p l"><b>${p.name} · light</b>
    <div class="row">${rendered[k]["icon-light"]}<span class="s">${rendered[k]["icon-light"]}</span></div>
    <div class="wm">${rendered[k]["mark-light"]}${p.name}</div></div>`).join("")}
</div>
<h2>Accents</h2>
<div class="sws">${Object.values(products).filter((p) => p.shades).map((p) => sw(p.shades.dark, `${p.name} dark graphic`) + sw(p.shades.darkText, "dark tint") + sw(p.shades.lightGraphic, "light graphic") + sw(p.shades.lightText, "light tint")).join("")}</div>
<h2>Grounds, lit, states</h2>
<div class="sws">${Object.entries(T.grounds.dark).map(([k, h]) => sw(h, `dark ${k}`)).join("")}${Object.entries(T.grounds.light).map(([k, h]) => sw(h, `light ${k}`)).join("")}
${sw(T.lit.dark.fill, "lit, dark")}${sw(T.lit.light.fill, "lit, light")}${Object.entries(T.states).filter(([k]) => !k.startsWith("$")).map(([k, val]) => sw(val.dark, `${k} dark`) + sw(val.light, `${k} light`)).join("")}</div>
</main></body></html>
`;
writeFileSync(join(root, "dist/preview.html"), preview);

// --- docs/products.md, so the table can't drift from the tokens.
const rows = Object.values(products).map((p) =>
  p.shades
    ? `| ${p.name} | ${p.tier} | \`${p.shades.dark}\` | \`${p.shades.darkText}\` | \`${p.shades.lightGraphic}\` | \`${p.shades.lightText}\` | \`${p.shades.lightTile}\` | ${p.contrastOnDark}:1 | ${p.mark} |`
    : `| ${p.name} | ${p.tier} | none | | | | | | ${p.mark} |`,
);
writeFileSync(
  join(root, "docs/products.md"),
  `# Products\n\nWe maintain these identities here. Any app can use the [design language](../DESIGN.md) without an entry. See [local accents](colour.md#local-accents).\n\nGenerated by \`scripts/build.mjs\` from \`tokens/tokens.json\`. Edit the tokens, not this file.\n\n` +
    "Market apps ship publicly and must be told apart from each other. Lab tools are for my own use and may overlap with anything. The site shows the market apps together, so it keeps clear of them as a market app would.\n\n" +
    "| Product | Tier | Accent (dark) | Dark tint (4.5:1) | Light graphic (3:1) | Light tint (4.5:1) | Light icon tile | Accent on Ground | Mark |\n|---|---|---|---|---|---|---|---|---|\n" +
    `${rows.join("\n")}\n\nEach mark's files are in \`marks/out/<product>/\`: \`icon-dark.svg\`, \`icon-light.svg\`, \`mark-dark.svg\`, \`mark-light.svg\`, and the unlit marks \`mark-dark-unlit.svg\` and \`mark-light-unlit.svg\`.\n`,
);

// Render unlit marks after the regular marks to keep the existing SVG ids stable.
for (const key of Object.keys(MARKS)) {
  for (const mode of ["dark", "light"]) {
    const file = `mark-${mode}-unlit`;
    rendered[key][file] = MARKS[key](ctx(key, mode, false, true));
    writeFileSync(join(root, "marks/out", key, file + ".svg"), rendered[key][file] + "\n");
  }
}

checkOutputs({ rendered, ladder: M.ladder, products, css, swift });

// --- Figures for the README and the guide.
mkdirSync(join(root, "docs/img"), { recursive: true });
const font = readFileSync(join(root, "fonts/Geist-Variable.woff2")).toString("base64");
const art = (name) => readFileSync(join(root, "docs/reference/art", name + ".svg"), "utf8").trim();
for (const [name, svg] of Object.entries(figures({ T, parts, products, rendered, contrast, font, art }))) writeFileSync(join(root, "docs/img", `${name}.svg`), `${svg}\n`);

writeFileSync(join(root, "dist/reference.html"), reference({ root, css, font, version: VERSION }));

console.log(`Built tokens (${Object.keys(products).length} products) and ${Object.keys(MARKS).length * 6} mark files.`);
for (const [k, p] of Object.entries(products)) if (p.shades) console.log(`  ${k.padEnd(10)} dark ${p.shades.dark}  light ${p.shades.lightGraphic}  tints ${p.shades.darkText}/${p.shades.lightText}  tile ${p.shades.lightTile}`);
