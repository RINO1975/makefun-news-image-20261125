# World News — Wednesday 25 November 2026

A newspaper front page in one 1024 × 1024 PNG: 35 stories across eight regions and fourteen fields, with three illustrated leads, ten illustrated reports, a seven-event UTC timeline, six headline numbers, an original world map, 22 briefs and a date-check box. Every illustration is drawn from original SVG shapes. The supplied verified story list is the editorial source, with the requested Saudi-strike casualty attribution and US market-close corrections applied.

[![make.fun](https://make.fun/badge/news-image-20261125.svg)](https://make.fun/bounty/news-image-20261125)
[![rank](https://make.fun/badge/news-image-20261125/RINO1975/makefun-news-image-20261125/rank.svg)](https://make.fun/bounty/news-image-20261125)
[![reward](https://make.fun/badge/news-image-20261125/RINO1975/makefun-news-image-20261125/reward.svg)](https://make.fun/bounty/news-image-20261125)

## Run

Requires Node.js 22.18 or later; uses only built-in modules.

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

With no output setting, the destination is `/output/entry.png`. The runner validates the input signature, size, dimensions and fixed SHA-256 before copying the image byte for byte. It uses no network, clock, randomness, external commands or dependencies.

## Story list

`stories.md` preserves the supplied 35-story source. Leads cover the Houthis’ claimed strikes on Saudi Arabia, proposed US tariffs on 14 partners, and the Netanyahu bribery-case recommendation. Stories 4–13 cover space, airspace security, Egypt, Sudan, Chinese politics, Iran, Colombia, leaked Russian casualty data, US intelligence and Iraqi federal powers. Briefs 14–35 extend the coverage across diplomacy, conflict, finance, music, football, technology, labour, disasters, crime and aviation.

The Wednesday Saudi lead omits the 11 wounded, which belonged to Tuesday’s tower strike. Wednesday’s S&P 500 move is a close down 0.25%, with no superseded futures figures. Claims and leaked figures retain attribution. UTC times are the supplied sourced report times. The boundary box separates earlier reporting, a Wednesday death announcement and future events.

## Build source

`compose.py` writes the self-contained `index.html`; headless Chromium renders it at 1024 × 1024. Neither tool is required at runtime. `preview-300.png` is a reduced inspection copy, not the submitted image. The masthead, date, lead headlines, illustrations and large figures carry the thumbnail; small briefs are intended for full-resolution reading.

To reconstruct the page locally, run `python3 compose.py`, then capture `index.html` with Chromium’s `--headless --window-size=1024,1024 --force-device-scale-factor=1 --hide-scrollbars --virtual-time-budget=2000 --screenshot=entry.png` options. The build used local Arial/Georgia font fallbacks (Nimbus Sans and DejaVu Serif); re-rendering on another machine can change pixels. The committed PNG is the canonical artifact, so the runtime never renders it again.

## Verification

The final PNG is 301,383 bytes. Its SHA-256 is `ead0bf3886ee5f319a682bdec88a641b9bce4f008d47df8ad3f8ba1633cdd348`. The runner checks the output bytes after writing as well as the input before writing. Two independent output directories are used to verify repeatability. Local validation covers the PNG structure and browser layout; competition scoring and transcript acceptance require the parent’s later submission process.
