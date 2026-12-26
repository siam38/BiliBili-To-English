# <img src="./icon128.png" height="48" alt="BiliBili To English 图标"> BiliBili To English

在 B 站页面上实时将界面、评论、弹幕和视频字幕翻译为英文（及其他 9 种语言），并支持**按视频调整字幕时间轴同步**与**鼠标自由拖动字幕位置**。

[![GitHub release](https://img.shields.io/github/v/release/siam38/BiliBili-To-English?label=最新版本&sort=semver)](https://github.com/siam38/BiliBili-To-English/releases)
[![GitHub release date](https://img.shields.io/github/release-date/siam38/BiliBili-To-English)](https://github.com/siam38/BiliBili-To-English/releases/latest)
[![GitHub issues](https://img.shields.io/github/issues/siam38/BiliBili-To-English?color=red)](https://github.com/siam38/BiliBili-To-English/issues)
[![GitHub license](https://img.shields.io/github/license/siam38/BiliBili-To-English?color=lightgrey)](https://github.com/siam38/BiliBili-To-English/blob/main/LICENSE)

<p align="left">
🇺🇸 <a href="./README.md">English</a> | 🇨🇳 简体中文 | 🇷🇺 <a href="./README.ru.md">Русский</a>
</p>

> [!NOTE]
> 本项目是基于 **[LazyScar/BiliBili-To-English](https://github.com/LazyScar/BiliBili-To-English)** 的持续维护与增强版本（原项目已停止维护），用于持续发布新功能、字幕同步工具与后续升级。

---

## 目录
- [简介](#简介)
- [主要功能](#主要功能)
- [字幕同步与可拖动字幕](#字幕同步与可拖动字幕)
- [安装方式](#安装方式)
- [截图](#截图)
- [支持的语言](#支持的语言)
- [工作原理](#工作原理)
- [常见问题](#常见问题)
- [参与贡献](#参与贡献)
- [致谢](#致谢)

---

## 简介

**BiliBili To English** 是一款支持 **Chrome、Edge、Brave、Opera、Firefox** 及其他 Chromium 内核浏览器的扩展程序，可自动实时翻译 B 站（`bilibili.com`）的页面界面、评论区、弹幕、视频信息和 CC 字幕。

---

## 主要功能

- **视频字幕实时翻译** — 观看视频时预加载并实时翻译中文 CC / AI 字幕。
- **按视频字幕时间轴同步** — 字幕偏快或偏慢时，可直接在播放器控制栏或扩展弹窗内微调（`±60s`），并按视频自动记住偏移量。
- **鼠标拖动字幕位置** — 可直接用鼠标将翻译后的字幕拖到播放器内任意位置，避开画面中内嵌的硬字幕。
- **整站多区域翻译** — 支持页面 UI、评论区、动态、弹幕、字幕及创作中心页面，各区域可独立开关。
- **双语与学习模式** — 支持原文与译文堆叠/并排显示、字幕模糊学习模式（悬停显示）以及 Wikidata 专有名词识别。
- **7 种翻译引擎自动切换** — 内置 Google、Microsoft、Yandex（免密钥）以及 DeepL、百度、有道、Naver Papago（可配置 API 密钥），支持本地缓存。
- **内置更新提醒** — 自动检测 [GitHub Releases](https://github.com/siam38/BiliBili-To-English/releases) 的新版本。

---

## 字幕同步与可拖动字幕

- **播放器内「同步」按钮**：位于 B 站「字幕」按钮旁（无字幕的视频会自动隐藏），完美适配普通、网页全屏和全屏模式。
- **快捷调节**：支持 `±1.0s` / `±0.5s` / `±0.1s` 步进按钮、`-15s ~ +15s` 滑块、精确数值输入（`-60s ~ +60s`）及一键重置。
- **拖动与复位**：直接按住字幕拖动至播放器任意区域（自动限制在画面内且不会误触发暂停）；**双击字幕**或点击弹窗中的**重置位置**即可恢复底部居中。

### 快捷键

| 快捷键 | 功能 |
| --- | --- |
| `Alt + Shift + Y` | 开启 / 关闭翻译 |
| `Alt + ,` / `Alt + .` | 字幕提前 `0.5s` / 延后 `0.5s` |
| `Alt + Shift + ,` / `Alt + Shift + .` | 字幕微调 `-0.1s` / `+0.1s` |
| `Alt + 0` | 将字幕时间偏移重置为 `0.0s` |

---

## 安装方式

### Chromium 浏览器（Chrome、Edge、Brave、Opera）
1. 前往 **[Releases](https://github.com/siam38/BiliBili-To-English/releases)** 下载最新版 ZIP（或在仓库首页点击 **Code → Download ZIP**）并解压。
2. 打开 `chrome://extensions/` 并启用右上角的**开发者模式**。
3. 点击**加载已解压的扩展程序**，选择包含 `manifest.json` 的文件夹。
4. 打开 `bilibili.com` 即可使用。

### Firefox
1. 下载并解压最新版 ZIP。
2. 在地址栏打开 `about:debugging#/runtime/this-firefox`。
3. 点击**临时载入附加组件…**，选择解压文件夹中的 `manifest.json`。

---

## 截图

| 主页 | 视频页 | 评论区 | UP 主/工作室页 |
| :--: | :--: | :--: | :--: |
| <img height="100" src="https://github.com/user-attachments/assets/75418edd-e1e4-4006-9db1-2c75c4328df7" /> | <img height="100" src="https://github.com/user-attachments/assets/05240571-4f36-4362-bc53-5ad8e86b70e8" /> | <img height="100" src="https://github.com/user-attachments/assets/f67bffbd-77ae-4b7c-a21f-b1ff3af3e6d0" /> | <img height="100" src="https://github.com/user-attachments/assets/fd405262-df4f-4f3e-955b-00e1856c6d64" /> |

---

## 支持的语言

- English 🇬🇧 · Français 🇫🇷 · 日本語 🇯🇵 · Русский 🇷🇺 · Tiếng Việt 🇻🇳 · Indonesia 🇮🇩 · 한국어 🇰🇷 · ไทย 🇹🇭 · Português 🇵🇹 · Español 🇪🇸

如需新增语言，请参阅 [CONTRIBUTING.md](CONTRIBUTING.md)。

---

## 工作原理

扩展结合了常用 B 站术语的本地词典与多个在线翻译接口（Google、Microsoft、Yandex、DeepL、百度、有道、Papago）。在自动模式下，若某个服务限流或不可用，会自动切换至备用引擎。字幕同步功能会在本地按设定偏移量实时匹配并渲染可拖动的字幕层。

---

## 常见问题

**为什么部分视频没有显示同步按钮？**  
仅当播放器本身存在可用字幕时才显示同步按钮，没有字幕的视频会自动隐藏，保持控制栏整洁。

**会收集任何个人数据吗？**  
不会。本扩展不包含任何统计或追踪，仅将待翻译文本发送给所选翻译服务，设置与缓存均保存在浏览器本地。

---

## 参与贡献

欢迎提交 Issue、建议或 Pull Request！详情请查看 [CONTRIBUTING.md](CONTRIBUTING.md)。

---

## 致谢

- **原项目致谢**：本项目基于 **[LazyScar](https://github.com/LazyScar)** 开发的 **[BiliBili-To-English](https://github.com/LazyScar/BiliBili-To-English)**（MIT 协议），最初灵感源自 **XilkyTofu** 的项目，感谢所有原项目贡献者。
- **当前维护与升级**：**[siam38](https://github.com/siam38)**（**[siam38/BiliBili-To-English](https://github.com/siam38/BiliBili-To-English)**）。

基于 [MIT License](./LICENSE) 开源。
