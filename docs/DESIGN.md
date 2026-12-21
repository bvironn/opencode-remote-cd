# Brand guide: `opencode-remote-cd`

Spanish version: [DESIGN.es.md](DESIGN.es.md). Copy deck: [COPY.md](COPY.md).
Asset files and rebuild steps: [../assets/README.md](../assets/README.md).

## Product in one line

A small community plugin for the OpenCode TUI that makes `/cd` work when the
client and the server run different operating systems. On Windows, the built-in
`/cd` turns `/root/projects` into `C:\root\projects`, and the server never finds
it. The plugin resolves with POSIX rules, repairs completion and adds a
directory picker. Client-side only, two files, MIT.

Not an official OpenCode plugin. Never imply affiliation; never use OpenCode's
logo, wordmark or colours.

## Concept: Matasellos

*Matasellos* is Spanish for postmark. The identity borrows the grammar of the
post: stamps, postmarks, cancellation bars, airmail borders. It is the same
system as the author's portfolio, applied to a product that is, quite
literally, about addresses.

The story the identity tells:

- A path is an address. The TUI writes it; the server delivers it.
- The bug is a letter addressed with the wrong rules. It comes back.
- The plugin reads the same address as POSIX. It arrives.

The bug is the villain, never the user. The tone is dry and exact; one wink per
screen at most.

## Mark

A perforated postage stamp bearing `/cd`. The glyphs are geometric strokes, so
the mark does not depend on a font.

| File | Stamp | Glyphs | Use |
| --- | --- | --- | --- |
| `logo.svg`, `logo-dark.svg` | off `#EEEAE4` | ultra strokes | default; dark grounds, avatars |
| `logo-light.svg` | ultra `#12078F` | off strokes | light grounds |
| `logo-mono.svg` | `currentColor` | knocked out | single-colour use |
| `logo-mono-white.svg` | `#FFFFFF` | knocked out | over images or colour fields |

- Square corners. The perforation holes are real transparency (an SVG mask), so
  the stamp sits on any ground.
- The slash is the hero glyph, heavier than `cd`.
- **Small sizes.** At 16 and 32 px the favicon drops `cd`: a square with 1 px
  bites at a 2 px pitch on every edge (reads as perforated) and one heavy
  slash. `cd` returns from 48 px and on the 180 px apple-touch icon.
  `favicon.svg` follows `prefers-color-scheme`: off stamp on dark tabs, ultra
  stamp on light tabs.
- **Clear space.** At least one perforation pitch around the stamp.
- **Never:** rounded corners, the version number, a drive letter inside the
  mark, the author's signature on the mark, a co-branded lockup with OpenCode.

## Palette

Six colours, no others anywhere.

| Token | Hex | Role |
| --- | --- | --- |
| ink | `#0C0B0B` | dark ground |
| panel | `#181616` | the one raised surface on ink (code blocks) |
| off | `#EEEAE4` | stamp paper; main text on ink and ultra; light-variant ground |
| pale | `#C5C2EB` | second voice on ink and ultra: labels, inline code, signature |
| ultra | `#12078F` | the only full band besides ink; ink colour on paper |
| muted | `#A39D96` | secondary text, on ink and panel only |

Translucent rules are named per ground: `--rule-on-ink` is `rgb(163 157 150 / 30%)` on
ink, `--rule-on-ultra` is `rgb(238 234 228 / 28%)` on ultra, `--rule-on-paper` is
`rgb(12 11 11 / 22%)` on paper. Each ground points `--rule` at its own token, so a rule
never borrows another ground's tint.

### Contrast (WCAG 2.1, computed)

| Foreground | Background | Ratio | Allowed for |
| --- | --- | --- | --- |
| off | ink | 16.40 | all text, focus ring |
| ink | off | 16.40 | all text, focus ring on paper |
| off | panel | 15.04 | code text |
| off | ultra | 12.06 | all text, focus ring on ultra |
| ultra | off | 12.06 | labels, links, accents on paper |
| pale | ink | 11.50 | labels, inline code, signature |
| ink | pale | 11.50 | text on pale (hover fills, selection) |
| pale | panel | 10.55 | labels on panel |
| pale | ultra | 8.46 | labels, secondary text on ultra |
| muted | ink | 7.32 | secondary text |
| muted | panel | 6.71 | secondary text on panel |

**Never:** ink on ultra (1.36), pale on off (1.43), muted on off or ultra. So
ultra is never thin text, a hairline or a focus ring on a dark ground; on dark
it is a field, a band or a stamp.

### Variants

- **Dark (default):** ink ground, ultra bands, off stamps.
- **Light:** the stamp paper becomes the ground. Off ground, ink text, ultra for
  labels, links and stamps (stamps flip to ultra paper with off text). Pale and
  muted are not used on paper.

## Type

| Family | Weights | Role |
| --- | --- | --- |
| Unbounded | 200–900 | display: headlines, big numbers, wordmark text; tracking about -0.03em |
| Schibsted Grotesk | 400–900 | body, labels, captions, and every path, command and terminal string |

- **Zero monospace**, including code blocks, paths and the simulated TUI in the
  assets. Paths are set in Schibsted Grotesk; columns use explicit positions.
  (GitHub renders fenced code blocks in the README in its own monospace; that
  is the platform, not the brand.)
- Micro labels (`.mic`): Schibsted 600, 13 px, uppercase, letter-spacing
  0.16em, tabular numbers. Labels only, never sentences.
- Body 17 px on the web; nothing under 13 px.
- All text horizontal. No rotated, stacked or skewed letters.
- Fonts are self-hosted from `assets/fonts/` under the SIL Open Font License
  1.1 (licence texts beside the files).

## Postal grammar

The only decoration. Each element carries information or frames it.

- **Stamp.** Off paper (or ultra) with punched edges. On the web the holes are
  `radial-gradient` circles in the ground colour, the only gradient allowed.
  In standalone SVG/PNG assets the holes are masked transparency.
- **Postmark header.** Every numbered section opens with a perforated 74 px
  chip holding only the section number, a `.mic` label and a 1 px rule. The
  numbers are a real sequence: 01 The bug, 02 Demo, 03 Install, 04 Features,
  05 How it works, 06 Compatibility. The hero has no number.
- **Cancellation bars.** Five wavy strokes. They cancel the failed letter only.
- **Airmail chevrons.** A chevron rule between bands: off on ultra, pale on ink,
  ultra on paper.
- **Denomination row.** The ruled foot of a stamp, carrying a value (a path, a
  label).
- **Dithered plate.** One 1-bit illustration: a wooden pigeonhole mail-sorting
  rack with one letter being slotted into a cubby
  (`assets/art/sorting-rack-{pale,offwhite,ultra}.png`, 960×720). Pale ink for
  ink grounds, off ink for ultra, ultra ink for paper. Displayed at 480×360 CSS
  px (intrinsic / 2), `image-rendering: pixelated`, never shrunk further,
  `alt=""` and `aria-hidden="true"`. Used once per surface.
- **Never in the interface:** rounded corners, shadows, other gradients, glass,
  emoji, icon libraries, photos, badges for numbers that do not exist.
- **Never in illustration:** flat geometric envelopes, more than one ink, or a
  mark that pretends to be an object.

## Hero metaphor: the mis-addressed letter

Two physical paper envelopes, rendered as a 1-bit dither in three-quarter view with light from
the upper left. The returned letter is creased, has a folded corner and drifting fibres, and is
cancelled with boxed marks. The delivered letter is crisp, stamped and postmarked. Micro labels
and address captions under each envelope carry the exact paths and outcomes.

| | Returned | Delivered |
| --- | --- | --- |
| Label | Before — built-in /cd | After — opencode-remote-cd |
| Address | `C:\root\projects`, with `C:\` struck through | `/root/projects` |
| Marks | wavy cancellation bars over the stamp; a rectangular **Returned to sender** mark | a round **Delivered** postmark |
| Detail | the verbatim error `Location not found: C:\root\projects` | the TUI footer `/root/projects:main` |

Colour never carries the meaning alone: the failed letter is also struck,
cancelled and labelled in words.

The headline repeats the idea in type: **/cd without the C:\**, with `C:\`
struck through by a line, never by colour alone.

## The author's signature

The signature loop is the author's mark, not the plugin's. It is used verbatim
(`SIGNATURE_PATH` from the author's portfolio, viewBox `0 10 1000 275`, fill
and stroke `currentColor`, stroke-width 9.5, round joins).

- It appears only in the **issuer slot**: the npm banner, the social preview and
  the site footer, next to "by Bairon M.".
- On the site, "Bairon M." links to the author's site; the domain is never
  printed as visible text.
- Never on the cancellation bars (that would sign the bug), never on the plugin
  mark, never as decoration elsewhere.
- Pale on ink or ultra; ink or ultra on paper. Never ink on ultra.

## Motion

- One moment: on the site, the line through `C:\` draws once on load (640 ms,
  transform only).
- Colour-only hover states, 160 ms.
- `prefers-reduced-motion: reduce` removes the strike animation, the
  transitions and smooth scrolling, and swaps the demo GIF for the still
  storyboard.
- The page is complete without JavaScript. The script only adds the install
  tabs and copy buttons; without it, every install method is listed.

## Accessibility

- WCAG 2.1 AA. Every pair used is in the contrast table above.
- One `h1`, headings in order, a skip link, landmarks.
- `:focus-visible` on everything: 3 px off outline on ink and ultra, ink on
  paper.
- Targets at least 44 px.
- Paths and errors are real text, never images. Code blocks scroll
  horizontally and are focusable so keyboard users can scroll them.
- Images carry explicit `width` and `height`; meaningful ones carry alt text
  (see [COPY.md](COPY.md)); the dithered plate is decorative.
- No horizontal scroll at 320 px.

## Do and don't

| Do | Don't |
| --- | --- |
| Show real paths and the exact error string | Invent output, metrics or download counts |
| Strike `C:\` with a line and say it in words | Mark failure with colour alone |
| Keep ultra as a field on dark grounds | Set ultra text or hairlines on ink |
| Use stamps and ruled rows for features | Use rounded cards or pills |
| Set paths in Schibsted Grotesk | Bring back a monospace face |
| Sign only the issuer slot | Sign the bug, the mark or the hero |
| Say "Community plugin" next to the mark | Call it "OpenCode Remote CD" or "official" |

## Surfaces

| Surface | Size | Notes |
| --- | --- | --- |
| README hero | 1600×880 (800 CSS px @2x) and 720×1040 narrow, dark and light | two 1-bit physical envelopes, labels and path captions |
| Demo GIF | 960×600 | flow A of the picker; storyboard in `assets/demo/` |
| npm banner | 1200×400 | mark, tagline, issuer slot |
| Social preview | 1280×640 | mark, tagline, two 1-bit envelope plates, issuer slot |
| Site | `site/index.html` | one page, GitHub Pages from the repo root |

## References

- OpenCode TUI plugins: <https://opencode.ai/docs/build/plugins/cli/>
- Upstream issues:
  [#47665](https://github.com/anomalyco/opencode/issues/47665),
  [#55171](https://github.com/anomalyco/opencode/issues/55171),
  [#59554](https://github.com/anomalyco/opencode/issues/59554)

## Appendix: exact strings for assets

- Footer path format: `/root`, `/root/projects`, `/root/projects/webapp:main`
  (branch suffix when VCS detects one).
- Picker title: `Change directory: <path>`.
- Picker placeholder: `Search directories…`.
- First picker row: `Use this directory` with the current absolute path.
- Second row: `..` with the parent path (except at `/`).
- Directory rows: `<basename>/` with the absolute path as the description.
- Error copy (old behaviour): `Failed to change directory`,
  `Location not found: C:\root\projects`.
- Sample tree only: `/root/{.cache,.config,projects,scratch}`,
  `/root/projects/{api-gateway,dotfiles,infra,webapp}`,
  `/root/projects/webapp/{docs,src,tests}`. No hostnames, personal paths,
  model names or keys.
