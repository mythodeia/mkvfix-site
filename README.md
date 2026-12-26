<p align="center">
  <img src="assets/app-icon.png" alt="MKVFix app icon" width="128" height="128">
</p>

<h1 align="center">MKVFix</h1>

<p align="center">
  Batch MKV and MP4 processing for macOS. Keep the video, audio, and subtitle tracks you want.
</p>

<p align="center">
  <a href="https://mythodeia.github.io/mkvfix-site/">Website</a>
  ·
  <a href="https://mythodeia.github.io/mkvfix-site/support.html">Support</a>
  ·
  <a href="https://mythodeia.github.io/mkvfix-site/privacy.html">Privacy Policy</a>
</p>

## From import to export

MKVFix lets you choose which tracks to keep and export new Matroska files in batches. It copies video without re-encoding and preserves chapters and attachments.

- **Batch queue:** add MKV or MP4 files and folders, scan subfolders, search by filename or episode, and reorder files before exporting.
- **Track editing:** choose video, audio, and subtitle tracks, edit names and languages, set default or forced flags where available, and import external SRT, ASS, SSA and SUP subtitles.
- **Track order and extraction:** reorder audio and subtitles independently, or save embedded tracks as separate files without changing export selections.
- **Audio compatibility:** pass audio through, convert supported tracks to AC-3 stereo or 5.1, or keep the original and add a separate AC-3 track.
- **Export review:** check included tracks and output paths before starting. MKVFix numbers filenames to avoid overwriting existing files.
- **Export activity:** pause and resume while the app stays open, follow live FFmpeg logs, retry failed jobs, and reveal completed exports in Finder. Copy and Save Log redact local paths. [Review what remains visible](./privacy.html#logs).
- **File Information:** search FFprobe metadata, inspect chapters and attachments, and copy a report or export raw JSON.

## Make it yours

- Apply presets to new imports, one queued file, a selection or the whole queue. Select multiple languages and exclude commentary or image subtitles.
- Build ordered Smart Rules to rename selected tracks, set flags, add compatible AC-3 audio or flag files for review.
- Detect untagged text subtitle languages locally and optionally export detected tags.
- Shift supported subtitles independently in milliseconds during MKV export. Extraction retains original timing.
- Open the built-in user manual from the Help menu.
- Set an output filename suffix, choose how to handle originals after a verified export, and enable completion notifications.
- Show progress in the Dock and choose when to prevent sleep during exports.
- Choose Light, Dark, or System mode and customize the workspace background and accent color.

## Process files locally

MKVFix requires macOS 14 or later and includes FFmpeg and ffprobe. See [Open source](./index.html#open-source) for the license, source and build instructions. Media inspection and export run locally.

## Get help

Visit the [Support page](https://mythodeia.github.io/mkvfix-site/support.html) for setup and troubleshooting, or email [mkvfix@gmail.com](mailto:mkvfix@gmail.com).

Read the [Privacy Policy](https://mythodeia.github.io/mkvfix-site/privacy.html) for details about local processing, website hosting, and support correspondence.

## Website settings

Edit [js/config.js](js/config.js) to change the displayed euro price, support address or Mac App Store link. The price is display-only. Change pricing in App Store Connect separately.

Once the listing is available, set `appStoreLive` to `true` and check the header on all three pages, both homepage download buttons and the QR caption. The static [QR image](assets/app-store-qr.png) encodes the product URL even before launch. Regenerate it if the URL changes.

Preview with `python3 -m http.server 8000` from this directory. Screenshots open at their original aspect ratio and scale down to fit the window. Left and right arrows change screenshots. Escape closes the viewer.

## About this repository

This repository contains the app's official website, support page, and privacy policy for GitHub Pages. The app's source code is maintained separately.

© 2026 Konstantinos Koronellos. All rights reserved.
