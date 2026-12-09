# Ginkgo Path · dsh-ginkgo-theme

An immersive ginkgo theme for DeepSeek Harness: a ginkgo grove spans the sidebar and the conversation area, a warm amber reading overlay keeps text legible, the dark appearance switches to a deep amber overlay, and ginkgo leaves drift down as an optional effect.

![The Ginkgo Path theme in the dark appearance](assets/preview.png)

## Features

- **One grove across the window** — sidebar and conversation area share a single background, with no seam.
- **Warm reading overlay** — the reading area sits under a low-saturation amber wash; the composer gets a denser warm surface so typing stays readable.
- **Dark appearance** — follows the DSH dark theme with a deep amber overlay and leaves DSH's own palette intact.
- **Slow-falling leaves** — one leaf every 9–12 seconds, 6.3–8 seconds to land, at most 10 kept on screen; pauses in narrow conversation areas, background pages, and under the system reduce-motion setting.
- **Per-window appearance** — the theme and the leaves toggle independently and persist in the DSH window's browser storage.

## Install

Requires DSH 0.2.2-rc.5 or newer.

From the latest release (recommended):

```sh
dsh plugin --profile desktop add https://github.com/16bh/dsh-ginkgo-theme/releases/latest/download/dsh-ginkgo-theme.tgz
```

Straight from the repository:

```sh
dsh plugin --profile desktop add github:16bh/dsh-ginkgo-theme
```

Local development install (run inside the repository):

```sh
dsh plugin --profile desktop add "link:$PWD"
```

Restart DSH after installing.

## Usage

Open **Settings → General → Ginkgo Path** and toggle the theme and the leaves separately:

- **Theme** — replaces the window with the ginkgo grove and the warm overlay.
- **Leaves** — adds the slow-falling leaves on top of the theme.

They are independent: turn the leaves off when you want the static background only.

## Uninstall

Disable it on the **Plugins** page, or run:

```sh
dsh plugin --profile desktop remove dsh-ginkgo-theme
```

## How it works

- The background and the leaf are served by the plugin's own `/skin-assets/dsh-ginkgo-theme/*` route — no external links, no network requests.
- The client side injects through `window.__ModuleLoader__` and only sets `data-dsh-ginkgo-theme` on `body` while active, so disabling the plugin restores the native appearance immediately.
- See [docs/DETAIL.md](docs/DETAIL.md) for implementation details.

## License

[MIT](LICENSE)
