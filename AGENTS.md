# Agent instructions

## This repository is public

Everything committed here, including commit messages and PR text, is published on GitHub. Don't add:

- details of private infrastructure: servers, hostnames, IPs, ports, paths outside this repo, other repositories, internal tools or services, or how they're run.
- screenshots of apps or devices, or third-party images (photos, book covers, logos). Draw what you need in code, or describe it in words.
- personal details beyond the copyright line, or secrets of any kind.

Product names are fine. Every product goes by its own name in tokens, keys, comments, docs and file names: Lyrate, Avia, Tern (the macOS terminal, [ishaanrajiv/tern](https://github.com/ishaanrajiv/tern)), the site, Paperside, Hocin, Homelab, Otto, Library, Books, Primer, Undercut and Proser. A mark may have a name of its own (Lyrate's Riffle, Hocin's Throw). Naming a product doesn't make its details public: what it runs on, where, and how stay out.

When unsure whether something belongs, leave it out and ask.

## Voice

Don't write in the first person: no "I", "we", "my" or "our". Describe the design and its reasons impersonally, in the passive where it reads naturally: "the marks are drawn with five strengths of ink", not "I draw" or "we draw". Never "the owner" or "the user".

## Using the language in an app

- Work in the consuming app by default. An app can use this design language without its name, accent, mark or files being added here. An absent product entry is expected. Follow [DESIGN.md](DESIGN.md) and keep the app’s identity local.
- Selected examples can be added when they teach a shared rule. Only add a product to the token and mark sources when deliberately publishing its identity here.

## Working here

- `tokens/tokens.json` and `marks/marks.mjs` are the sources. Run `node scripts/build.mjs` after changing either, and commit the outputs (`dist/`, `marks/out/`, `docs/products.md`, `docs/img/`) with the change.
- Edit the permanent reference in `docs/reference/` and rebuild `dist/reference.html` with `node scripts/build.mjs`.
- Don't edit generated files by hand. `docs/products.md` and the figures in `docs/img/` come from `scripts/build.mjs` and `scripts/figures.mjs`.
- Record each decision, with what was turned down, in `docs/decisions.md`, newest first.
- When a change reaches the apps, move `version.date` in `tokens/tokens.json` to the day it's published and add what an app has to do to `docs/changes.md` under that date. Several changes on one day share a version.
- Exploration pages made while deciding stay out of the repo. Summarise them in `docs/decisions.md` instead.
- Licence terms: the code is MIT, the marks and names are reserved ([NOTICE.md](NOTICE.md)). Keep new files in the right camp.
