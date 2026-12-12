// Verify the drawings and accent pairs that the guide and apps actually consume.
import assert from "node:assert/strict";

export function checkOutputs({ rendered, ladder, products, css, swift }) {
  for (const [key, files] of Object.entries(rendered)) {
    for (const [name, svg] of Object.entries(files)) {
      // Check the ink, leaving the tile's stroke-opacity alone. Undercut's tyre
      // and hub have their own strengths in the original drawing (docs/marks.md).
      const extra = key === "undercut" ? (name.includes("-dark") ? [0.24, 0.54] : [0.36]) : [];
      for (const [, value] of svg.matchAll(/\sopacity="([^"]+)"/g)) {
        assert.ok(ladder.includes(Number(value)) || extra.includes(Number(value)),
          `${key}/${name} uses an unexpected ink opacity of ${value}`);
      }
    }
  }

  const declarations = [...css.matchAll(/(--ds-[\w-]+): ([^;]+);/g)];
  const members = swift.replaceAll("`", "");
  for (const [key, { shades }] of Object.entries(products)) {
    if (!shades) continue;
    for (const tint of [false, true]) {
      const property = "--ds-" + key + (tint ? "-tint" : "");
      const member = key + (tint ? "Tint" : "");
      const dark = tint ? shades.darkText : shades.dark;
      const light = tint ? shades.lightText : shades.lightGraphic;
      // The first declaration is dark, then system light and explicit light.
      const values = declarations
        .filter(([, name]) => name === property).map(([, , value]) => value);
      assert.deepEqual(values, [dark, light, light], property);
      const pair = `Color.design(light: 0x${light.slice(1)}, dark: 0x${dark.slice(1)})`;
      assert.ok(members.includes(`public static let ${member} = ${pair}`),
        `Design.Accent.${member} must match ${property}`);
    }
  }
}
