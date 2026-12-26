# <img src="./icon128.png" height="48" alt="BiliBili To English icon"> BiliBili To English

Translate Bilibili's interface, comments, danmaku, and video subtitles into English (and 9 other languages) in real time — with **per-video subtitle timing sync** and **draggable subtitles**.

[![GitHub release](https://img.shields.io/github/v/release/siam38/BiliBili-To-English?label=latest&sort=semver)](https://github.com/siam38/BiliBili-To-English/releases)
[![GitHub release date](https://img.shields.io/github/release-date/siam38/BiliBili-To-English)](https://github.com/siam38/BiliBili-To-English/releases/latest)
[![GitHub issues](https://img.shields.io/github/issues/siam38/BiliBili-To-English?color=red)](https://github.com/siam38/BiliBili-To-English/issues)
[![GitHub license](https://img.shields.io/github/license/siam38/BiliBili-To-English?color=lightgrey)](https://github.com/siam38/BiliBili-To-English/blob/main/LICENSE)

<p align="left">
🇺🇸 English | 🇨🇳 <a href="./README.zh-CN.md">简体中文</a> | 🇷🇺 <a href="./README.ru.md">Русский</a>
</p>

> [!NOTE]
> Actively maintained and expanded fork of **[LazyScar/BiliBili-To-English](https://github.com/LazyScar/BiliBili-To-English)** (which was archived/discontinued by its original author). This repository hosts ongoing updates, subtitle sync tools, draggable captions, and future improvements.

---

## Contents
- [What it does](#what-it-does)
- [Features](#features)
- [Subtitle Timing Sync & Draggable Captions](#subtitle-timing-sync--draggable-captions)
- [Installation](#installation)
- [Screenshots](#screenshots)
- [Supported Languages](#supported-languages)
- [How It Works](#how-it-works)
- [FAQ](#faq)
- [Contributing](#contributing)
- [Credits](#credits)

---

## What it does

**BiliBili To English** is a browser extension for **Chrome, Edge, Brave, Opera, Firefox**, and other Chromium-based browsers that translates Bilibili (`bilibili.com`) automatically on the fly — including UI menus, video titles, comments, danmaku, creator/studio dashboards, and live CC subtitles.

---

## Features

- **Real-time subtitle translation** — Translates Chinese CC/AI subtitles while watching videos with smart lookahead prefetching.
- **Per-video subtitle timing sync** — Fix early or delayed Bilibili subtitles live right from the video player bar or extension popup (`±60s`), automatically remembered per video.
- **Draggable subtitles** — Click and drag translated captions anywhere inside the video frame (ideal for moving translated text away from burned-in Chinese text).
- **Full page & area translation** — Translates page UI, video details, comments, dynamic feed, danmaku, and Creator/Studio pages, with per-area toggles.
- **Bilingual & learning modes** — Display original Chinese stacked or side-by-side with translations, plus optional caption blur (reveal on hover) and Wikidata proper-noun lookup.
- **7 translation engines with auto-fallback** — Google, Microsoft, Yandex (no key needed) plus DeepL, Baidu, Youdao, and Naver Papago (with your own API key), backed by local caching.
- **10 supported languages** — Instant language switching from the toolbar popup with automatic preference saving.
- **Built-in update notifications** — Checks [GitHub Releases](https://github.com/siam38/BiliBili-To-English/releases) automatically so you always know when a new version is available.

---

## Subtitle Timing Sync & Draggable Captions

Some Bilibili videos have subtitles that run slightly ahead of or behind the audio.

- **In-player Sync button**: Appears next to Bilibili's `Subtitles` control (and automatically hides on videos that have no subtitles). Works seamlessly in normal, web-fullscreen, and fullscreen modes.
- **Fine & coarse controls**: Quick step buttons (`-1.0s`, `-0.5s`, `-0.1s`, `+0.1s`, `+0.5s`, `+1.0s`), `-15s` to `+15s` slider, exact offset input (`-60s` to `+60s`), and one-click **Reset**.
- **Saved per video**: Each video remembers its own timing offset automatically (also controllable from **Popup → Subtitle sync**).
- **Drag anywhere**: Grab the translated subtitle with your mouse to move it anywhere inside the player without toggling playback. Your custom position stays clamped inside the player and persists across videos. **Double-click** the subtitle or click **Reset pos** to snap it back to bottom-center.

### Keyboard Shortcuts

| Shortcut | Action |
| --- | --- |
| `Alt + Shift + Y` | Toggle translation on / off |
| `Alt + ,` / `Alt + .` | Shift subtitles `-0.5s` earlier / `+0.5s` later |
| `Alt + Shift + ,` / `Alt + Shift + .` | Fine-tune subtitles `-0.1s` / `+0.1s` |
| `Alt + 0` | Reset subtitle timing offset to `0.0s` |

---

## Installation

### Chromium Browsers (Chrome, Edge, Brave, Opera)
1. Download the latest release ZIP from **[Releases](https://github.com/siam38/BiliBili-To-English/releases)** (or click **Code → Download ZIP** on this repository) and extract it.
2. Open `chrome://extensions/` (or `edge://extensions/` / `brave://extensions/`) and enable **Developer mode**.
3. Click **Load unpacked** and select the extracted folder containing `manifest.json`.
4. Open `bilibili.com` and enjoy!

### Firefox
1. Download and extract the ZIP from **[Releases](https://github.com/siam38/BiliBili-To-English/releases)**.
2. Open `about:debugging#/runtime/this-firefox`.
3. Click **Load Temporary Add-on…** and select `manifest.json` inside the extracted folder.

> [!TIP]
> When a new version is published on this repository, the extension popup will notify you with a direct link to the latest release. Replace the extracted folder contents and click **Reload** in `chrome://extensions/`.

---

## Screenshots

| Homepage | Video page | Comments | Creator/Studio |
| :--: | :--: | :--: | :--: |
| <img height="100" src="https://github.com/user-attachments/assets/75418edd-e1e4-4006-9db1-2c75c4328df7" /> | <img height="100" src="https://github.com/user-attachments/assets/05240571-4f36-4362-bc53-5ad8e86b70e8" /> | <img height="100" src="https://github.com/user-attachments/assets/f67bffbd-77ae-4b7c-a21f-b1ff3af3e6d0" /> | <img height="100" src="https://github.com/user-attachments/assets/fd405262-df4f-4f3e-955b-00e1856c6d64" /> |

---

## Supported Languages

- English 🇬🇧
- Français 🇫🇷
- 日本語 🇯🇵
- Русский 🇷🇺
- Tiếng Việt 🇻🇳
- Indonesia 🇮🇩
- 한국어 🇰🇷
- ไทย 🇹🇭
- Português 🇵🇹
- Español 🇪🇸

Want to add another language? See [CONTRIBUTING.md](CONTRIBUTING.md).

---

## How It Works

The extension combines built-in dictionaries for common Bilibili UI terms with online translation engines (Google, Microsoft, Yandex, DeepL, Baidu, Youdao, Papago). If one engine fails or rate-limits, Auto mode automatically falls back to another. Subtitle timing sync intercepts track cues in real time and renders a synchronized, draggable caption layer aligned with video playback.

---

## FAQ

**What gets translated?**  
Bilibili UI controls, video titles/descriptions, subtitles, comments, dynamic feeds, danmaku, and Creator/Studio pages. You can enable or disable individual areas in **Popup → Translate areas**.

**Why doesn't the Sync button appear on some videos?**  
The Sync button only appears on videos that actually have subtitles available in Bilibili's player, keeping the control bar clean on videos without captions.

**Google Translate keeps rate-limiting?**  
Switch **Service** to **Auto** in the popup so the extension automatically rotates to Microsoft or Yandex when needed.

**Is any personal data collected?**  
No. No analytics, tracking, or personal data collection exist. Only the text being translated is sent to your chosen translation engine, and settings/caches stay strictly local in your browser storage.

---

## Contributing

Bug reports, feature ideas, language dictionaries, and pull requests are welcome! See [CONTRIBUTING.md](CONTRIBUTING.md) for local setup and project layout.

---

## Credits

- **Original Project**: Based on **[BiliBili-To-English](https://github.com/LazyScar/BiliBili-To-English)** created by **[LazyScar](https://github.com/LazyScar)** (MIT License), originally inspired by **XilkyTofu**'s work and supported by all upstream contributors.
- **Maintained & Upgraded by**: **[siam38](https://github.com/siam38)** at **[siam38/BiliBili-To-English](https://github.com/siam38/BiliBili-To-English)**.

Licensed under the [MIT License](./LICENSE).
