// The figures in the README and the guide, drawn from the tokens so they can't drift.
// Each one carries its own grounds, so it reads on GitHub's light and dark themes alike.
// Called by build.mjs; writes nothing itself.

const SANS = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif";
const MONO = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
const W = 880;

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const doc = (h, body, defs = "") =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${h}" viewBox="0 0 ${W} ${h}" font-family="${SANS}">${defs ? `<defs>${defs}</defs>` : ""}${body}</svg>`;
const text = (x, y, s, o = {}) =>
  `<text x="${x}" y="${y}" font-size="${o.size ?? 13}" font-weight="${o.weight ?? 400}" fill="${o.fill}"${o.anchor ? ` text-anchor="${o.anchor}"` : ""}${o.family ? ` font-family="${o.family}"` : ""}${o.ls ? ` letter-spacing="${o.ls}"` : ""}>${esc(s)}</text>`;
const rect = (x, y, w, h, r, fill, extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"${extra}/>`;
/** A rendered mark or icon (a full <svg>), placed at x, y and sized s. */
const place = (svg, x, y, w, h = w) => svg.replace("<svg ", `<svg x="${x}" y="${y}" width="${w}" height="${h}" `);

// Example drawings shared by the static guide and the interactive reference.
const bookmark = (saved) =>
  `<path d="M6 7Q6 3.5 9.5 3.5H14.5Q18 3.5 18 7V20.5L12 17 6 20.5Z" fill="${saved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"/>`;
const play = '<path d="M5.5 5q0-2.8 2.5-1.4l12 7q2.4 1.4 0 2.8l-12 7Q5.5 21.8 5.5 19Z"/>';
const pause = rect(5, 4, 5.5, 16, 2.3, "currentColor") + rect(13.5, 4, 5.5, 16, 2.3, "currentColor");
const read =
  '<path opacity=".6" d="M11 6Q7 4 3.4 4.7Q2 5 2 6.5V18q0 1.3 1.5 1Q7 18 11 20Z"/>' +
  '<path d="M13 6q4-2 7.6-1.3Q22 5 22 6.5V18q0 1.3-1.5 1Q17 18 13 20Z"/>';
const download =
  '<path d="M12 3.5v11M7.5 10l4.5 4.5 4.5-4.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
  '<path opacity=".6" d="M3 16Q3 14 5 14h.2q.8 4.5 6.8 4.5t6.8-4.5h.2q2 0 2 2v1q0 4-4 4H7q-4 0-4-4Z"/>';
export const interfaceIcons = { play, pause, read, download, unsaved: bookmark(false), saved: bookmark(true) };

const hue = (h) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  const mx = Math.max(r, g, b);
  const d = mx - Math.min(r, g, b);
  if (!d) return 0;
  const x = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return x * 60;
};

export function figures({ T, parts, products, rendered, contrast, font, art }) {
  const M = T.marks;
  const modes = {
    dark: { g: T.grounds.dark, t: T.text.dark, lit: T.lit.dark, ink: M.paper, label: "Dark" },
    light: { g: T.grounds.light, t: T.text.light, lit: T.lit.light, ink: M.navy, label: "Light" },
  };
  for (const mode of Object.keys(modes)) modes[mode].t = { ...T.text[mode], secondary: parts[mode].webTextSecondary };
  const state = (k, mode) => T.states[k][mode];
  const on = (bg) => (contrast("#000000", bg) > contrast("#FFFFFF", bg) ? "#0C0E15" : "#FFFFFF");
  const out = {};

  // --- Every mark, grouped by tier, as the dark and light icons.
  {
    const groups = [
      ["Market apps", Object.keys(products).filter((k) => products[k].tier === "market")],
      ["Site", Object.keys(products).filter((k) => products[k].tier === "site")],
      ["Lab tools", Object.keys(products).filter((k) => products[k].tier === "lab")],
    ];
    const [gap, groupGap, pad] = [12, 34, 32];
    const n = groups.reduce((a, [, ks]) => a + ks.length, 0);
    // Icons shrink as products are added, so the row always fits with a margin each side.
    const fixed = groups.reduce((a, [, ks]) => a + (ks.length - 1) * gap, 0) + groupGap * (groups.length - 1);
    const s = Math.min(58, Math.floor((W - 2 * 40 - fixed) / n));
    const width = n * s + fixed;
    const x0 = (W - width) / 2;
    const row = (mode, y) => {
      const m = modes[mode];
      let x = x0;
      let body = "";
      for (const [title, ks] of groups) {
        body += text(x, y + 26, title.toUpperCase(), { size: 10, weight: 600, fill: m.t.secondary, ls: "0.08em" });
        for (const k of ks) {
          body += place(rendered[k][`icon-${mode}`], x, y + 40, s);
          body += text(x + s / 2, y + 40 + s + 18, products[k].name, { size: 11, fill: m.t.secondary, anchor: "middle" });
          x += s + gap;
        }
        x += groupGap - gap;
      }
      return body;
    };
    const h = 40 + s + 18 + pad;
    out.marks = doc(
      h * 2,
      rect(0, 0, W, h * 2, 20, modes.light.g.ground) +
        `<path d="M0 20A20 20 0 0 1 20 0H${W - 20}A20 20 0 0 1 ${W} 20V${h}H0Z" fill="${modes.dark.g.ground}"/>` +
        row("dark", 4) +
        row("light", h + 4),
    );
  }

  // A switch between views: the field tone as its track, the chosen part raised on it.
  const segmented = (mode, x, y, widths, labels, chosen, h = 34) => {
    const { g, t } = modes[mode];
    let body = rect(x, y, widths.reduce((a, b) => a + b, 4), h, 8, g.field);
    let at = x + 2;
    labels.forEach((label, i) => {
      if (i === chosen) body += rect(at, y + 2, widths[i], h - 4, 6, g.thumb, mode === "light" ? ` stroke="${g.line}"` : "");
      body += text(at + widths[i] / 2, y + h / 2 + 4.5, label, { size: 13, weight: i === chosen ? 600 : 500, fill: i === chosen ? t.primary : t.secondary, anchor: "middle" });
      at += widths[i];
    });
    return body;
  };

  // --- Grounds: the page, and the four tones that sit on it.
  {
    const pane = (mode, x) => {
      const { g, t, label } = modes[mode];
      const pw = 428;
      const [left, right] = [x + 24, x + pw - 24];
      const code = (y, s) => text(right, y, s, { size: 11, fill: t.secondary, family: MONO, anchor: "end" });
      const line = (y) => rect(left, y, pw - 48, 1, 0, g.line);
      const name = (y, s, note) => text(left, y, s, { size: 13, weight: 600, fill: t.primary }) + text(left, y + 18, note, { size: 12, fill: t.secondary });
      return (
        rect(x, 0, pw, 372, 16, g.ground, ` stroke="${g.line}"`) +
        text(left, 34, label.toUpperCase(), { size: 10, weight: 600, fill: t.secondary, ls: "0.08em" }) +
        name(66, "Ground", "The page") + code(66, g.ground) +
        line(100) + name(126, "Line", "Between rows and sections") + code(126, g.line) +
        line(160) + name(188, "Field", "What is written in") + rect(x + 190, 174, 130, 36, 8, g.field) +
        text(x + 202, 197, "Night Orbit", { size: 13, weight: 550, fill: t.primary }) + code(188, g.field) +
        line(224) + name(252, "Thumb", "The chosen view") + segmented(mode, x + 190, 239, [62, 64], ["Week", "Month"], 1, 36) + code(252, g.thumb) +
        line(288) + rect(left, 304, 182, 48, 12, g.surface) + text(left + 14, 333, "Surface", { size: 13, weight: 600, fill: t.primary }) +
        text(left + 168, 333, g.surface, { size: 11, fill: t.secondary, family: MONO, anchor: "end" }) +
        rect(right - 182, 304, 182, 48, 12, g.raised, mode === "light" ? ` stroke="${g.line}"` : "") +
        text(right - 168, 333, "Raised", { size: 13, weight: 600, fill: t.primary }) + text(right - 14, 333, g.raised, { size: 11, fill: t.secondary, family: MONO, anchor: "end" })
      );
    };
    out.grounds = doc(372, pane("dark", 0) + pane("light", 452));
  }

  // --- Interface icon examples. The bookmark has the same contour in both states.
  {
    const { play, pause, read, download, unsaved, saved } = interfaceIcons;
    const rows = [
      ["Solid", ["Play", play], ["Pause", pause]],
      ["Layered", ["Read", read], ["Download", download]],
      ["Bookmark", ["Unsaved", unsaved], ["Saved", saved]],
    ];
    const pane = (mode, x) => {
      const { g, t } = modes[mode];
      let body = rect(x, 0, 428, 212, 20, g.ground);
      rows.forEach(([label, ...items], i) => {
        const y = 42 + 64 * i;
        if (i) body += rect(x + 24, y - 32, 380, 1, 0, g.line);
        body += text(x + 24, y + 5, label, { size: 16, weight: 600, fill: t.primary });
        items.forEach(([name, drawing], j) => {
          const left = x + 144 + 134 * j;
          body += `<g transform="translate(${left} ${y - 12})" color="${t.primary}" fill="currentColor">${drawing}</g>`;
          body += text(left + 32, y + 5, name, { size: 14, fill: t.secondary });
        });
      });
      return body;
    };
    out["interface-icons"] = doc(212, pane("dark", 0) + pane("light", 452));
  }

  // Keep the full scale even when a chapter boundary falls next to the marker.
  const rail = (mode, x, y, width, fraction, tint = products.lyrate.shades[mode + "Text"]) => {
    const { t } = modes[mode];
    const at = width * fraction;
    return (
      rect(x, y - 4, Math.max(0, at - 5), 8, 3, t.secondary) +
      rect(x + at - 2, y - 9, 4, 18, 2, tint) +
      rect(x + at + 5, y - 4, Math.max(0, width - at - 5), 8, 3, parts[mode].unlit)
    );
  };

  const goal = (mode, x, y, width, count, total) => {
    const pitch = (width + 4) / total;
    const tint = products.lyrate.shades[mode + "Text"];
    return Array.from({ length: total }, (_, i) =>
      rect(x + i * pitch, y - 9, pitch - 4, 18, 3, i < count ? tint : parts[mode].unlit)).join("");
  };
  const capacity = (mode, x, y, width, used) => {
    const tint = products.lyrate.shades[mode + "Text"];
    let ticks = "";
    for (let i = 0; i <= 40; i++) {
      if (Math.abs(i / 40 - used) * width < 5) continue;
      const h = i % 5 === 0 ? 20 : 11;
      ticks += rect(x + (width - 2) * i / 40, y - h / 2, 2, h, 1, i / 40 < used ? tint : parts[mode].unlit);
    }
    return ticks + rect(x + width * used - 2, y - 13, 4, 26, 2, tint);
  };
  const transfer = (mode, x, y, width, fraction) =>
    rect(x, y - 6, width, 12, 6, parts[mode].track) +
    rect(x, y - 6, width * fraction, 12, 6, products.lyrate.shades[mode + "Text"]);

  // --- One example per kind of measure, using the same width and accent.
  {
    const pane = (mode, x) => {
      const { g, t } = modes[mode];
      const shades = products.lyrate.shades;
      const graphic = mode === "dark" ? shades.dark : shades.lightGraphic;
      const left = x + 24;
      const width = 380;
      const label = (y, name, value) =>
        text(left, y, name, { size: 16, weight: 600, fill: t.primary }) +
        text(left + width, y, value, { size: 14, fill: t.secondary, anchor: "end" });
      let body = rect(x, 0, 428, 566, 20, g.ground);
      body += label(38, "Position", "Page 192 of 300") + rail(mode, left, 62, width, 192 / 300);
      body += label(108, "Goal", "17 of 24 books") + goal(mode, left, 133, width, 17, 24);
      body += label(182, "Capacity", "370 of 500 GB · 130 GB free") + capacity(mode, left, 210, width, 370 / 500);
      body += label(264, "Transfer", "320 of 500 MB · 64%") + transfer(mode, left, 288, width, 0.64);

      const series = [12, 15, 14, 16, 20, 22, 24, 23, 21];
      const points = series.map((v, i) => [left + i * width / (series.length - 1), 412 - (v - 10) * 4]);
      body += label(332, "Temperature", "14:00 · 24 °C");
      body += `<path d="M${points.join("L")}" stroke="${t.secondary}" stroke-width="3" stroke-linejoin="round" fill="none"/>`;
      body += `<circle cx="${points[6][0]}" cy="${points[6][1]}" r="6" fill="${graphic}" stroke="${g.ground}" stroke-width="2"/>`;
      points.forEach(([px, py], i) => {
        const anchor = i === 0 ? "start" : i === points.length - 1 ? "end" : "middle";
        body += text(px, py - 11, series[i] + "°", { size: 12, fill: t.secondary, anchor });
        if (i % 2 === 0) body += text(px, 429, (8 + i) + ":00", { size: 12, fill: t.secondary, anchor });
      });
      const days = [12, 28, 20, 36, 25, 52, 31];
      body += label(466, "Reading", "Saturday · 52 min");
      days.forEach((v, i) => {
        const bx = left + i * 55;
        const top = 532 - v * 0.78;
        body += rect(bx, top, 48, 532 - top, 4, i === 5 ? graphic : t.secondary);
        body += text(bx + 24, top - 6, v, { size: 12, fill: t.secondary, anchor: "middle" });
        body += text(bx + 24, 549, ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i], { size: 12, fill: t.secondary, anchor: "middle" });
      });
      return body;
    };
    out.indicators = doc(566, pane("dark", 0) + pane("light", 452));
  }

  // --- Roles: one screen in each appearance, every colour doing its one job.
  {
    const accent = products.lyrate.shades;
    const pane = (mode, x) => {
      const { g, t, lit } = modes[mode];
      const tint = mode === "dark" ? accent.darkText : accent.lightText;
      const [page, total] = [192, 300];
      const pw = 428;
      const role = (y, s) => text(x + pw - 20, y, s, { size: 10, fill: t.secondary, family: MONO, anchor: "end" });
      const cx = x + 24;
      const toggle = (tx, ty, isOn) =>
        rect(tx, ty, 44, 26, 13, isOn ? tint : g.line) + `<circle cx="${isOn ? tx + 31 : tx + 13}" cy="${ty + 13}" r="11" fill="#FFFFFF"/>`;
      return (
        rect(x, 0, pw, 470, 20, g.ground, ` stroke="${g.line}"`) +
        text(cx, 52, "Reading", { size: 28, weight: 700, fill: t.primary }) +
        text(cx, 76, "Last opened today", { size: 14, fill: t.secondary }) +
        role(52, "primary text") +
        // The chosen view is raised on its track. It isn't lit: the next action is.
        segmented(mode, cx, 98, [118, 82], ["On this iPhone", "Server"], 0) +
        role(119, "thumb · field") +
        // A grouped list on Surface, with a Line between rows and a tinted toggle and page marker.
        rect(cx, 148, 262, 152, T.parts.radius[1], g.surface) +
        text(cx + 16, 176, "The Odyssey", { size: 15, weight: 500, fill: t.primary }) +
        text(cx + 16, 196, "Homer", { size: 13, fill: t.secondary }) +
        text(cx + 246, 196, `Page ${page} of ${total}`, { size: 13, fill: t.secondary, anchor: "end" }) +
        rail(mode, cx + 16, 210, 230, page / total) +
        `<line x1="${cx + 16}" x2="${cx + 262}" y1="226" y2="226" stroke="${g.line}" stroke-width="1.5"/>` +
        text(cx + 16, 254, "Keep offline", { size: 15, weight: 500, fill: t.primary }) +
        text(cx + 16, 274, "Read without Wi-Fi", { size: 13, fill: t.secondary }) +
        toggle(cx + 202, 245, true) +
        role(180, "surface") +
        role(213, "ink + position") +
        role(230, "line") +
        role(262, "tint: toggle") +
        // A link in the tint.
        text(cx, 330, "See all books", { size: 15, weight: 500, fill: tint }) +
        role(330, "tint: link") +
        // One failed sync, with a glyph and a reason.
        `<path transform="translate(${cx} 353)" d="M8 0L16 14H0Z M8 5V8 M8 11v.4" fill="none" stroke="${state("critical", mode)}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/>` +
        text(cx + 24, 366, "Sync failed. No connection.", { size: 13, fill: state("errorText", mode) }) +
        role(366, "critical + error text") +
        // The next action is the one lit thing.
        rect(cx, 392, 262, 48, 8, lit.fill) +
        text(cx + 131, 422, "Continue reading", { size: 16, weight: 600, fill: lit.on, anchor: "middle" }) +
        role(422, "lit: next action")
      );
    };
    out.roles = doc(470, pane("dark", 0) + pane("light", 452));
  }

  // --- Accents: where each sits on the wheel, and the shades the build derives from it.
  {
    const list = Object.entries(products).filter(([, p]) => p.shades);
    const rowH = 34;
    const h = 64 + list.length * rowH + 24;
    const dark = modes.dark;
    const ww = 300;
    const [cx, cy] = [ww / 2, 34 + (h - 34) / 2];
    const R = 116;
    let wheel = "";
    for (let a = 0; a < 360; a += 5) {
      const p = (d, r) => [cx + r * Math.cos(((d - 90) * Math.PI) / 180), cy + r * Math.sin(((d - 90) * Math.PI) / 180)].map((v) => v.toFixed(2)).join(" ");
      wheel += `<path d="M${p(a, R + 8)}A${R + 8} ${R + 8} 0 0 1 ${p(a + 5.4, R + 8)}L${p(a + 5.4, R + 2)}A${R + 2} ${R + 2} 0 0 0 ${p(a, R + 2)}Z" fill="hsl(${a} 55% 68%)" opacity=".35"/>`;
    }
    const dot = (p, r, size) => {
      const a = ((hue(p.accent) - 90) * Math.PI) / 180;
      return `<circle cx="${(cx + r * Math.cos(a)).toFixed(2)}" cy="${(cy + r * Math.sin(a)).toFixed(2)}" r="${size}" fill="${p.accent}" stroke="${dark.g.ground}" stroke-width="2.5"/>`;
    };
    wheel += `<circle cx="${cx}" cy="${cy}" r="${R - 30}" fill="none" stroke="${dark.g.line}" stroke-dasharray="2 4"/>`;
    for (const [, p] of list) if (p.tier === "lab") wheel += dot(p, R - 30, 8);
    for (const [, p] of list) if (p.tier !== "lab") wheel += dot(p, R - 4, 11);
    const left =
      rect(0, 0, ww, h, 20, dark.g.ground) +
      text(24, 34, "HUE", { size: 10, weight: 600, fill: dark.t.secondary, ls: "0.08em" }) +
      wheel +
      text(cx, cy - 6, "Outer: market apps", { size: 11, fill: dark.t.secondary, anchor: "middle" }) +
      text(cx, cy + 10, "and the site, kept apart", { size: 11, fill: dark.t.secondary, anchor: "middle" }) +
      text(cx, cy + 30, "Inner: lab tools", { size: 11, fill: dark.t.secondary, anchor: "middle" });

    const x0 = ww + 16;
    const cols = [
      ["Dark", (p) => [p.shades.dark, dark.g.ground]],
      ["Dark tint", (p) => [p.shades.darkText, dark.g.ground]],
      ["Light graphic", (p) => [p.shades.lightGraphic, T.grounds.light.ground]],
      ["Light tint", (p) => [p.shades.lightText, T.grounds.light.ground]],
      ["Light tile", (p) => [p.shades.lightTile, null]],
    ];
    const chipW = 78;
    const c0 = x0 + 126;
    let right = rect(x0, 0, W - x0, h, 20, dark.g.surface);
    right += text(x0 + 24, 34, "ACCENT", { size: 10, weight: 600, fill: dark.t.secondary, ls: "0.08em" });
    cols.forEach(([name], i) => (right += text(c0 + i * (chipW + 8), 34, name.toUpperCase(), { size: 9, weight: 600, fill: dark.t.secondary, ls: "0.08em" })));
    list.forEach(([k, p], r) => {
      const y = 56 + r * rowH;
      right += place(rendered[k]["icon-dark"], x0 + 24, y, 24);
      right += text(x0 + 58, y + 17, p.name, { size: 13, weight: 500, fill: dark.t.primary });
      cols.forEach(([, f], i) => {
        const [hex] = f(p);
        const x = c0 + i * (chipW + 8);
        right += rect(x, y, chipW, 24, 7, hex);
        right += text(x + chipW / 2, y + 16, hex, { size: 11, fill: on(hex), family: MONO, anchor: "middle" });
      });
    });
    out.accents = doc(h, left + right);
  }

  // --- The ladder: one lit piece, the rest of the ink stepping down.
  {
    const pane = (mode, x) => {
      const { g, t, ink, label } = modes[mode];
      const p = products.paperside;
      const lit = mode === "dark" ? p.shades.dark : p.shades.lightGraphic;
      const steps = [["lit", lit, 1], ...M.ladder.map((o) => [String(o), ink, o])];
      let body = rect(x, 0, 428, 230, 20, g.ground, ` stroke="${g.line}"`);
      body += text(x + 24, 34, label.toUpperCase(), { size: 10, weight: 600, fill: t.secondary, ls: "0.08em" });
      steps.forEach(([name, fill, o], i) => {
        const sx = x + 24 + i * 44;
        body += rect(sx, 56, 36, 110, 8, fill, ` opacity="${o}"`);
        body += text(sx + 18, 186, name, { size: 11, fill: t.secondary, family: MONO, anchor: "middle" });
      });
      body += place(rendered.paperside[`mark-${mode}`], x + 300, 64, 104);
      body += text(x + 352, 196, "one lit, three on the ladder", { size: 11, fill: t.secondary, anchor: "middle" });
      return body;
    };
    out.ladder = doc(230, pane("dark", 0) + pane("light", 452));
  }

  // The README uses a few identities to show how the drawings and controls work.
  const glyph = (name, x, y, size, colour) =>
    `<g transform="translate(${x} ${y}) scale(${size / 24})" color="${colour}" fill="currentColor">${interfaceIcons[name]}</g>`;
  const face = `@font-face{font-family:"Geist Figure";src:url(data:font/woff2;base64,${font}) format("woff2");font-weight:100 900}`;
  const G = `'Geist Figure', Geist, ${SANS}`;
  const { wordmark, title } = T.type;
  const [small, medium, large] = T.parts.radius;

  {
    const keys = ["lyrate", "paperside", "hocin", "tern"];
    let body = rect(0, 0, W, 254, large, M.night);
    keys.forEach((key, i) => {
      const centre = 125 + 210 * i;
      body += place(rendered[key]["mark-dark"], centre - 65, 36, 130);
      body += text(centre, 211, products[key].name, {
        family: G, weight: wordmark.weight, ls: wordmark.tracking, size: 26, anchor: "middle", fill: modes.dark.t.primary,
      });
    });
    out.identities = doc(254, body, `<style>${face}</style>`);
  }

  // From the five strengths of ink to the same shelf, waiting, lit and on a tile.
  {
    const shelf = rendered.library;
    const row = (mode, y) => {
      const { g, ink } = modes[mode];
      let body = rect(0, y, W, 158, 0, g.ground);
      M.ladder.forEach((opacity, i) => {
        body += rect(56 + i * 36, y + 34, 28, 90, 7, ink, ` opacity="${opacity}"`);
      });
      return body +
        place(shelf[`mark-${mode}-unlit`], 310, y + 26, 100) +
        place(shelf[`mark-${mode}`], 510, y + 26, 100) +
        place(shelf[`icon-${mode}`], 704, y + 20, 118);
    };
    out.ink = doc(316, `<g clip-path="url(#ink)">${row("dark", 0)}${row("light", 158)}</g>`,
      `<clipPath id="ink">${rect(0, 0, W, 316, large, "white")}</clipPath>`);
  }

  // One drawing per work. The shelf and list reuse the exact same art at different sizes.
  {
    const { g, t } = modes.dark;
    const works = [["counterform", "Counterform"], ["undertow", "Undertow"], ["orbit", "Night Orbit"]];
    let defs = "";
    let body = rect(0, 0, W, 284, large, g.ground);
    works.forEach(([name], i) => {
      defs += `<g id="${name}" clip-path="url(#cover)">${place(art(name), 0, 0, 200, 300)}</g>`;
      body += `<use href="#${name}" transform="translate(${32 + i * 152} 37) scale(.7)"/>`;
    });
    [0, 2, 1].forEach((index, i) => {
      const [name, titleText] = works[index];
      const y = 22 + i * 80;
      if (i) body += rect(532, y, 316, 1, 0, g.line);
      body += text(532, y + 48, titleText, { size: 24, fill: t.primary, weight: 550, family: G, ls: title.tracking });
      body += `<use href="#${name}" transform="translate(812 ${y + 13}) scale(.18)"/>`;
    });
    out.covers = doc(284, body, `<style>${face}</style><clipPath id="cover">${rect(0, 0, 200, 300, medium, "white")}</clipPath>` + defs);
  }

  // Keep the artwork unchanged. Only the surrounding surfaces and controls switch appearance.
  {
    const pane = (mode, x) => {
      const { g, t, lit } = modes[mode];
      const accent = products.hocin.shades;
      const tint = mode === "dark" ? accent.darkText : accent.lightText;
      return rect(x, 0, 432, 406, large, g.ground) +
        rect(x + 24, 24, 384, 358, medium, g.surface) +
        `<use href="#still" x="${x + 40}" y="40"/>` +
        text(x + 40, 273, "Last light", { family: G, size: 26, weight: title.weight, ls: title.tracking, fill: t.primary }) +
        text(x + 40, 302, "Episode 4", { family: G, size: 19, fill: t.secondary }) +
        rect(x + 196, 252, 126, 52, small, lit.fill) +
        glyph("play", x + 216, 266, 24, lit.on) +
        text(x + 248, 285, "Play", { family: G, size: 21, weight: 600, fill: lit.on }) +
        rect(x + 338, 252, 52, 52, small, g.raised, mode === "light" ? ' filter="url(#lift)"' : "") +
        glyph("unsaved", x + 350, 264, 28, t.primary) +
        rail(mode, x + 40, 327, 352, 30 / 52, tint) +
        text(x + 40, 363, "30:00", { family: G, size: 18, weight: T.type.figure.weight, fill: t.primary }) +
        text(x + 392, 363, "52:00", { family: G, size: 18, anchor: "end", fill: t.secondary });
    };
    const defs = `<style>${face}</style>
      <clipPath id="frame">${rect(0, 0, 352, 194, small, "white")}</clipPath>
      <g id="still" clip-path="url(#frame)">${place(art("crossing"), 0, 0, 352, 194)}</g>
      <filter id="lift" x="-50%" y="-50%" width="200%" height="200%">
        <feDropShadow dx="0" dy="1" stdDeviation="1" flood-color="#372608" flood-opacity=".16"/>
        <feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#372608" flood-opacity=".09"/>
      </filter>`;
    out.playback = doc(406, pane("dark", 0) + pane("light", 448), defs);
  }

  {
    const { g, t } = modes.light;
    let body = rect(0, 0, W, 162, large, g.ground);
    [["play", "pause"], ["read", "download"], ["unsaved", "saved"]].forEach((pair, i) => {
      const cx = 156 + 284 * i;
      if (i) body += rect(cx - 142, 38, 1, 86, 0, g.line);
      body += glyph(pair[0], cx - 84, 49, 64, t.primary) + glyph(pair[1], cx + 20, 49, 64, t.primary);
    });
    out.glyphs = doc(162, body);
  }

  // Hold the fraction, ink and scale constant so the shape explains the difference.
  {
    const { g, t } = modes.dark;
    const x = 380, width = 458;
    const label = (y, value) =>
      text(40, y + 8, value, { size: 24, weight: 500, family: G, ls: T.type.figure.tracking, fill: t.primary });
    out.measures = doc(302,
      rect(0, 0, W, 302, large, g.ground) +
      label(55, "Page 192 of 300") + rail("dark", x, 55, width, 192 / 300) +
      label(119, "16 of 25 books") + goal("dark", x, 119, width, 16, 25) +
      label(183, "320 of 500 GB · 180 free") + capacity("dark", x, 183, width, 320 / 500) +
      label(247, "320 of 500 MB copied") + transfer("dark", x, 247, width, 320 / 500),
      `<style>${face}</style>`);
  }

  // --- Type: names in Geist Medium, beside their marks.
  {
    const wm = T.type.wordmark;
    const pane = (mode, x) => {
      const { g, t, ink, label } = modes[mode];
      let body = rect(x, 0, 428, 250, 20, g.ground, ` stroke="${g.line}"`);
      body += text(x + 24, 34, label.toUpperCase(), { size: 10, weight: 600, fill: t.secondary, ls: "0.08em" });
      body += text(x + 22, 150, "Aa", { size: 104, weight: wm.weight, fill: ink, family: G, ls: wm.tracking });
      ["lyrate", "avia"].forEach((k, i) => {
        const y = 70 + i * 68;
        body += place(rendered[k][`mark-${mode}`], x + 196, y, 40);
        body += text(x + 248, y + 32, products[k].name, { size: 36, weight: wm.weight, fill: t.primary, family: G, ls: wm.tracking });
      });
      body += text(x + 24, 220, `${wm.family} Medium · ${wm.weight} · ${wm.tracking.replace("-", "−")} · sentence case`, { size: 12, fill: t.secondary });
      return body;
    };
    out.type = doc(250, pane("dark", 0) + pane("light", 452), `<style>${face}</style>`);
  }

  return out;
}
