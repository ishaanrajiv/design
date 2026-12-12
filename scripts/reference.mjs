// Assemble one file that works directly from disk, including the typeface and its licence.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { interfaceIcons } from "./figures.mjs";

export function reference({ root, css, font, version }) {
  const read = (...parts) => readFileSync(join(root, ...parts), "utf8");
  const source = (name) => read("docs", "reference", name);
  const image = (svg) => "data:image/svg+xml;base64," + Buffer.from(svg).toString("base64");
  const inserts = {
    version, css, font,
    licence: read("fonts", "Geist-OFL.txt").replace(/[ \t]+$/gm, ""),
    style: source("reference.css"),
    script: source("reference.js"),
  };
  const html = source("index.html.in").replace(/{{([^}]+)}}/g, (_, key) => {
    if (Object.hasOwn(inserts, key)) return inserts[key];
    const [kind, name] = key.split(" ");
    if (kind === "art") return image(source(`art/${name}.svg`));
    if (kind === "mark") return image(read("marks", "out", name + ".svg"));
    if (kind === "icon" && Object.hasOwn(interfaceIcons, name)) {
      return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor">${interfaceIcons[name]}</svg>`;
    }
    throw new Error(`Unknown reference insert: ${key}`);
  });
  const tokens = new Set((css + inserts.style).match(/--ds-[\w-]+(?=:)/g));
  for (const [, name] of inserts.style.matchAll(/var\((--ds-[\w-]+)/g)) {
    if (!tokens.has(name)) throw new Error(`Unknown token in reference.css: ${name}`);
  }
  return html;
}
