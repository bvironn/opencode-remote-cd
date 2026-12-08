# Demo storyboard — flow A

`demo.gif` is a faithful mock of flow A, generated from `../_build/demo.html`.
It uses the exact copy the plugin renders (`Change directory: <path>`,
`Search directories…`, `Use this directory`, `..`). Use this script to record a
real capture later; keep the same beats so the two are interchangeable.

![Storyboard](storyboard.png)

## Frame

- 960×600 on the ink ground. The window chrome is a panel strip with a small
  perforated stamp and the postmark label `Windows client → Linux server`; no
  traffic-light dots.
- Every string is Schibsted Grotesk; columns sit at fixed x positions (name,
  then path), numbers tabular. No fixed-width face.
- The picker is a panel dialog with a pale outline. The title path is pale;
  `Use this directory` and `..` are pale and semibold. The selected row is an
  off-white bar with ink text and a square marker.
- The keycap overlay (top right) is a small perforated off-white stamp with ink
  text: `↵ Enter` or `type: …`. It replaces narration: the demo must read with
  no sound and no caption.
- The footer working directory turns into an ultra field with off text when it
  changes.

| # | Time | Action | Screen | Keycap |
| --- | --- | --- | --- | --- |
| 1 | 0.0–1.8 s | Home screen, type `/cd` | Footer `/root`, prompt `/cd` | — |
| 2 | 1.8–3.1 s | `Enter` | Picker: `Change directory: /root`; rows `Use this directory`, `..`, `.cache/`, `.config/`, `projects/`, `scratch/` | `↵ Enter` |
| 3 | 3.1–4.4 s | Type `proj` | List filters to `projects/` · `/root/projects` | `type: proj` |
| 4 | 4.4–5.9 s | `Enter` | Picker reopens at `/root/projects` with its children | `↵ Enter` |
| 5 | 5.9–7.2 s | Type `web`, `Enter` | Filters to `webapp/`, then descends | `type: web`, `↵ Enter` |
| 6 | 7.2–9.0 s | `Enter` on **Use this directory** | Picker at `/root/projects/webapp` (`docs/`, `src/`, `tests/`), then closes | `↵ Enter` |
| 7 | 9.0–11.3 s | — | Footer `/root/projects/webapp:main` on an ultra field, then plain | — |
| 8 | 11.3–13.5 s | — | End card: the stamp mark, `/cd without the C:\` (Unbounded, `C:\` struck with a line), `opencode-remote-cd · community plugin for the OpenCode TUI` and the disclaimer, between two pale airmail chevron rules | — |

The storyboard sheet shows beats 1–7 as the seven numbered frames (the first
frame combines rows 1–2 of the table).

## Recording a real capture

- 100–120 columns, dark theme, 16px+ font, window title without hostname.
- Prepare a throwaway server user or container whose tree matches the sample:
  `/root/{.cache,.config,projects,scratch}`,
  `/root/projects/{api-gateway,dotfiles,infra,webapp}`, `webapp` a git repo on
  `main`.
- Hide or replace the model name, provider and any session content. No API
  keys on screen, no shell history.
- Tools: [VHS](https://github.com/charmbracelet/vhs) or a screen recorder +
  `gifski`. Target ≤ 15 s, ≤ 2 MB, loop forever.
- Optional second clip for flow B (`/cd pr` → `projects/` → subfolders) at the
  same size.
