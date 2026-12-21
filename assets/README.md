# Brand assets

Identity for `opencode-remote-cd`, a community plugin for the OpenCode TUI.
Community plugin. Not affiliated with or endorsed by OpenCode. Nothing here uses
OpenCode's logo, wordmark or colours.

## Idea

The plugin wears its author's identity, **Matasellos** (postmark): the
grammar of a postage album. The bug is a mis-addressed letter.

```text
C:\root\projects  →  returned to sender
/root/projects    →  delivered
```

A Windows client writes the server's address in Windows form, so the letter
comes back. The plugin addresses it in POSIX form and it arrives. The mark is
the stamp on the envelope: a perforated stamp bearing `/cd`. The drive letter
appears only in supporting assets, struck through and cancelled. The bug is
the villain, not the user.

## Files

| Path | What | Use |
| --- | --- | --- |
| `brand/logo.svg` | Mark, default (= `logo-dark.svg`) | README, docs, avatars |
| `brand/logo-dark.svg` · `-512.png` · `-1024.png` | Off stamp, ultra `/cd` | Dark UIs, GitHub avatar, npm |
| `brand/logo-light.svg` · `-512.png` · `-1024.png` | Ultra stamp, off `/cd` | Light UIs, print |
| `brand/logo-mono.svg` | `currentColor` stamp, `/cd` and holes knocked out | Embossing, inline icons |
| `brand/logo-mono-white.svg` | Same in white | Over colour fields |
| `brand/logo-mono-512.png` · `-1024.png` | Black on transparency | Where SVG is not accepted |
| `brand/favicon.svg` | Follows `prefers-color-scheme` | `<link rel="icon">` |
| `brand/favicon-dark.svg` · `favicon-light.svg` | Fixed scheme (32 grid) | When the scheme is known |
| `brand/favicon.ico` | 16 / 32 / 48 | Legacy browsers |
| `brand/favicon-16/32/48.png`, `apple-touch-icon.png` | Raster icons (180 on ink) | Platforms that need PNG |
| `readme/hero-dark.png` · `hero-light.png` | 1600×880 (800 px @2x) | README hero via `<picture>` |
| `readme/hero-narrow-dark.png` · `hero-narrow-light.png` | 720×1040 (360 px @2x) | Narrow README hero via `<picture>` |
| `art/letter-{returned,delivered}-{pale,offwhite,ultra}.png` | 704×400 (352 px @2x) | 1-bit envelope plates in the hero and social card |
| `art/letter-*-narrow.png` | 612×348 (306 px @2x) | Narrow copies for the phone hero |
| `demo/demo.gif` | Flow A, 960×600, 13.5 s, loops | README, site, social posts |
| `demo/storyboard.png` | The 7 beats of flow A | Review, recording a real capture |
| `social/npm-banner.png` | 1200×400 | npm / package listings |
| `social/social-preview.png` | 1280×640 | GitHub → Settings → Social preview |
| `fonts/` | Unbounded, Schibsted Grotesk + OFL texts | `_build/` layouts and `../site/` |
| `art/sorting-rack-*.png` | Dithered plate | Site (see [Art plate](#art-plate)) |

## Mark

- **Stamp.** Square paper with 12 punched holes per side, cut as a real SVG
  `<mask>`: outside the paper is transparent, so the stamp sits on any ground.
  Square corners, no shadow.
- **Glyphs.** `/cd` is drawn as geometry, not set in a font. The slash is the
  hero glyph: a filled parallelogram, heavier and taller than the stroked
  `c` and `d`.
- **Small sizes.** At 16 and 32 px the mark drops `cd`: a square with 1 px
  bites at a 2 px pitch along each edge (reads as perforated) and one heavy
  pixel slash. `cd` returns at 48 px and on the 180 px touch icon. Use the
  favicon files, never a scaled-down logo.
- **Colour.** Dark ground: off stamp, ultra glyphs (`logo-dark`). Light
  ground: ultra stamp, off glyphs (`logo-light`). One colour:
  `logo-mono.svg` inherits `currentColor`; set `color` on the parent.
- **Clear space.** At least one hole pitch (≈8% of the stamp) around the
  perforation.
- **Don't** add the version, put the drive letter or the owner's signature in
  the mark, round the corners, set `/cd` in a font, recolour the slash, or pair
  the mark with OpenCode's logo as if co-branded.

## Palette

No other colours, anywhere.

| Token | Hex | Role |
| --- | --- | --- |
| `ink` | `#0C0B0B` | Dark ground (default) |
| `panel` | `#181616` | The one raised surface on ink (TUI dialog, prompt) |
| `off` | `#EEEAE4` | Stamp paper; main text on ink and ultra; light-variant ground |
| `pale` | `#C5C2EB` | Second voice on ink and ultra: labels, signature, chevrons |
| `ultra` | `#12078F` | The only full band besides ink; ink colour on paper |
| `muted` | `#A39D96` | Secondary text, on ink and panel only |

Translucent rules are named per ground: `--rule-on-ink` (`rgb(163 157 150 / 30%)`),
`--rule-on-ultra` (`rgb(238 234 228 / 28%)`), `--rule-on-paper` (`rgb(12 11 11 / 22%)`), plus
`--rule-envelope` (`rgb(12 11 11 / 62%)`) for the envelope outline. Secondary text on paper is
the solid `--muted-light` `#5B5650`; a tint is never text.

Contrast (WCAG 2.1, computed from the hex values):

| Foreground / background | Ratio | Use | Result |
| --- | --- | --- | --- |
| off / ink | 16.40 | Text | Pass |
| pale / ink | 11.50 | Text, signature, chevrons | Pass |
| muted / ink | 7.32 | Secondary text | Pass |
| off / panel | 15.04 | TUI text | Pass |
| pale / panel | 10.55 | Picker path, special rows | Pass |
| muted / panel | 6.71 | Placeholders, path column | Pass |
| off / ultra | 12.06 | Light-mark glyphs, highlighted footer | Pass |
| pale / ultra | 8.46 | Text on ultra | Pass |
| ink / off | 16.40 | Text on paper, selected picker row | Pass |
| ultra / off | 12.06 | Mark glyphs, labels on paper | Pass |
| muted-light / off | 6.06 | Secondary text on paper | Pass |
| pale 45% / panel | 3.10 | Dialog outline (non-text) | Pass (≥ 3) |
| ink / ultra | 1.36 | — | Never used |
| pale / off | 1.43 | — | Never used |
| muted / off, muted / ultra | — | — | Never used |

Colour never carries meaning alone: the failed path is also struck through,
cancelled and labelled "Before" / "Returned to sender"; the working one is
labelled "After" / "Delivered".

## Type

- **Unbounded** (variable 200–900): headlines and big numbers, tracking
  ≈ −0.03em.
- **Schibsted Grotesk** (variable 400–900): body, labels, captions, and every
  path, command and terminal string, including the simulated TUI in the demo.
  Columns come from explicit x positions; numbers are tabular.
- No fixed-width face anywhere. Micro labels: Schibsted 600, 13 px minimum, uppercase,
  tracked 0.16em.
- Both under the SIL Open Font License 1.1: `fonts/OFL-Unbounded.txt`
  (Copyright 2022 The Unbounded Project Authors) and
  `fonts/OFL-SchibstedGrotesk.txt` (Copyright 2023 The Schibsted-Grotesk
  Project Authors).

## Postal grammar

The identity is these elements and nothing else decorates:

- **Stamp paper with punched edges.** On the web, `.cut` draws circles in the
  ground colour with `radial-gradient` (the only gradient allowed). Standalone
  SVG/PNG marks punch real holes with a mask.
- **Postmark header.** A 74 px perforated off chip holding only a section
  number, a micro label and a 1 px rule (`.postmark` in `_build/theme.css`).
- **Wavy cancellation bars.** Five wavy strokes; they cancel the returned
  envelope's stamp.
- **Airmail chevrons.** A zigzag rule between bands and on envelope edges.
- **Envelopes.** The hero metaphor: two physical envelopes, dithered in 1-bit
  with light from the upper left and a shallow three-quarter view. The returned
  letter is creased, has a folded corner and drifting fibres; it carries the
  struck `C:\root\projects`, wavy cancellation bars and a boxed return mark.
  The delivered letter is clean and postmarked over the `/cd` stamp at
  `/root/projects`. The micro labels and address captions carry the exact
  meanings; the artwork is decorative.
- No rounded corners, UI shadows, emoji, icon libraries or photos in the
  interface. All text is horizontal. Contact and cast shadows belong to the
  1-bit illustrations only (D4/D7).

## Signature

The owner's signature loop (Bairon M.) is the issuer's mark, as on a stamp's
denomination. It appears **only** in the issuer slot, above "by Bairon M.": the
npm banner, the social preview and the site footer. The site links "Bairon M."
to the author's site but never prints the domain as visible text. It is never
on the plugin mark and never on the bug's cancellation bars. The path is copied
verbatim into `_build/postal.js` (`SIGNATURE_PATH`, viewBox `0 10 1000 275`,
fill and stroke `currentColor`, stroke width 9.5, round joins).

## Letter illustrations

`art/letter-{returned,delivered}-{pale,offwhite,ultra}.png` are the hero and social-card
illustrations, generated from `_build/envelopes.js` by `_build/art.ts`. Each is a single ink on
transparency: `pale` (`#C5C2EB`) for ink grounds, `offwhite` (`#EEEAE4`) for ultra grounds and
`ultra` (`#12078F`) for paper/offwhite grounds. The `-narrow` set is sampled at 306×174 CSS px for
the phone hero. They follow the family art-direction rules: one action per frame, orthographic
three-quarter projection, upper-left key light, ambient occlusion, paper grain, contact and cast
shadows, a folded corner and drifting fibres, then 4×4 ordered dither and nearest 2× upscale.
`bun assets/_build/art.ts --check` verifies the committed PNGs against a fresh deterministic render.
They are MIT like the rest of the repository.

## Art plate

`art/sorting-rack-{pale,offwhite,ultra}.png` is one 1-bit dithered plate (a
mail-sorting rack with one letter being slotted into a cubby), 960×720,
displayed at 480×360 CSS px with `image-rendering: pixelated`, decorative
(`alt=""`, `aria-hidden="true"`). `pale` is for ink grounds, `offwhite` for
ultra grounds, `ultra` for off paper grounds. The plates are rendered with the
owner's private generator; only the PNGs are committed, and they are licensed
like the rest of the repository (MIT). They are not rebuilt by `_build/`.

## Rebuilding

Everything except the sorting-rack art plate is generated from `_build/` with
Bun and the system Chromium, driven over the DevTools protocol. No npm packages.

```bash
bash assets/_build/build.sh
# another browser binary:
CHROME_BIN=/usr/bin/google-chrome-stable bash assets/_build/build.sh
```

- `logo.ts`: mark geometry (single source of truth); writes every SVG in
  `brand/` plus the 16/48/180 raster grids.
- `envelopes.js` + `art.ts`: the deterministic projected-envelope scene and
  its 1-bit ordered-dither PNG writer. `bun art.ts` rebuilds both the wide and
  narrow letter plates; no ImageMagick needed.
- `postal.js`: palette, cancellation bars, chevrons, signature and envelopes,
  shared by the layouts and `logo.ts`.
- `theme.css`: tokens (dark default, `[data-theme=light]` paper) and the
  postal classes.
- `hero.html`, `banner.html`, `social.html`: layouts. Open them in a browser
  with `?theme=light` to preview the paper variant.
- `demo.html`: the GIF storyboard as code. Open it in a browser to watch the
  loop; `demo.ts` encodes it with a fixed 49-colour palette (the tokens plus
  their antialiasing ramps) using `gifenc` (MIT, vendored as `gifenc.esm.js`).
- `render.ts`: HTML/SVG → PNG (`--batch` renders many with one browser);
  `ico.ts`: PNGs → `.ico`; `cdp.ts`: the minimal DevTools client they share.

## Privacy

Every asset uses neutral sample directories (`projects/`, `api-gateway/`,
`dotfiles/`, `infra/`, `webapp/`). No hostnames, user paths beyond `/root`,
model names, keys or session content. Keep it that way when recording a real
capture: see `demo/STORYBOARD.md`.
