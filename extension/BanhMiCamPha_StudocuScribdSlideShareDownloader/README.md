<p align="center">
  <img src="BanhMiCamPha_Unzip/icon128.png" width="96" height="96" alt="PhaStudocu icon" />
</p>

<h1 align="center">PhaStudocu</h1>

<p align="center">
  <strong>Studocu, Scribd &amp; SlideShare document downloader and clean PDF exporter</strong><br />
  Unpacked from the <code>BanhMiCamPha</code> package, rebuilt as readable open source, and published for educational purposes.
</p>

<p align="center">
  <code>Chrome Extension Manifest V3</code> &nbsp;·&nbsp;
  <code>Version 2.0.0</code> &nbsp;·&nbsp;
  <code>Studocu · Scribd · SlideShare</code> &nbsp;·&nbsp;
  <code>Educational Purpose</code>
</p>

<p align="center">
  <strong>English</strong> &nbsp;·&nbsp;
  <a href="README_VN.md">Tiếng Việt</a> &nbsp;·&nbsp;
  <a href="../../README.md">← CrackedGoodTool</a>
</p>

## Showcase

Thanks to [@ngocchien5170 on TikTok](https://www.tiktok.com/@ngocchien5170) for the showcase.

## Overview

PhaStudocu is a Manifest V3 extension rebuilt from the `BanhMiCamPha_StudocuScribdSlideShareDownloader` package. It downloads documents from Studocu, Scribd, and SlideShare and exports clean, print-ready PDFs. It also strips watermarks, ads, and blur from document pages, and lets you send page or document context to Gemini or ChatGPT from the popup.

The rebuilt source is in [`BanhMiCamPha_Unzip/`](BanhMiCamPha_Unzip/manifest.json). I kept the original package at [`BanhMiCamPha.zip`](BanhMiCamPha.zip) for reference and reproducibility.

## Features

- Download documents from Studocu, Scribd, and SlideShare as clean PDFs with an automatic print layout.
- Open the built-in viewer to read document files without watermarks, ads, premium banners, or blurred pages.
- Each platform has its own PDF and unblur inject scripts: Studocu, Scribd, and SlideShare.
- After a reload, the background service worker re-injects the Studocu PDF script so the automatic PDF workflow can finish even if the popup is closed.
- The Ask AI tab has ready-made prompts for the current document or page: ask about it, summarize it, translate it into Vietnamese, or pull out key points and exam focus areas.
- On `gemini.google.com`, `chatgpt.com`, and `openai.com`, an injected bridge passes document or page context into the chat.
- Popup tools include a Vietnamese/English language toggle, light/dark theme, pop-out window, settings, and quick links to Studocu VN, Scribd, SlideShare, and 1.1.1.1.
- The interface is localized through `_locales/` and `translations.js`.

## Supported sites

| Service | Host patterns |
| :--- | :--- |
| **Studocu** | `studocu.com`, `studocu.vn`, `studocu.id`, `studeersnel.nl`, `doc-assets.studocu.com` |
| **Scribd** | `scribd.com` |
| **SlideShare** | `slideshare.net` |
| **AI bridges** | `gemini.google.com`, `chatgpt.com`, `openai.com` |

## What was rebuilt

- I rebuilt the Manifest V3 `2.0.0` manifest with scoped permissions: `tabs`, `cookies`, `scripting`, `activeTab`, `storage`, and `clipboardWrite`. Host permissions are limited to the supported document and AI sites.
- The source is split into readable modules: background service worker, content script, inject scripts for each platform, AI bridge scripts, popup UI, translations, and viewer styles.
- The rebuilt source tree is in `BanhMiCamPha_Unzip/`, and the original package is preserved next to it as `BanhMiCamPha.zip`.

## Installation

1. Open `chrome://extensions`.
2. Enable **Developer mode**.
3. Click **Load unpacked**.
4. Select the folder [`BanhMiCamPha_Unzip/`](BanhMiCamPha_Unzip/manifest.json) (the folder containing `manifest.json`).

## Usage

1. Open a document page on Studocu, Scribd, or SlideShare.
2. Open the PhaStudocu popup.
3. On the **Tải Tài Liệu** tab, click **Tải File PDF** to download or print the document as a clean PDF.
4. Click **Xem file & Xóa Watermark** to open viewer mode with watermarks, ads, and blur removed.
5. Switch to the **Ask AI** tab to ask about the document or page, summarize it, translate it into Vietnamese, or extract key points.
6. Open `gemini.google.com` or `chatgpt.com` to use the injected document and page context bridge.

## File map

| Path | Role |
| :--- | :--- |
| `BanhMiCamPha_Unzip/manifest.json` | Manifest V3 entry point (`PhaStudocu` v2.0.0) |
| `BanhMiCamPha_Unzip/background.js` | Service worker; resumes the automatic Studocu PDF workflow after tab reload |
| `BanhMiCamPha_Unzip/content.js` | Content script for Studocu, Scribd, and SlideShare pages |
| `BanhMiCamPha_Unzip/inject_studocu_pdf.js` | Studocu PDF generation / print-layout inject script |
| `BanhMiCamPha_Unzip/inject_scribd_pdf.js` | Scribd PDF export inject script |
| `BanhMiCamPha_Unzip/inject_slideshare_pdf.js` | SlideShare PDF export inject script |
| `BanhMiCamPha_Unzip/inject_scribd_unblur.js` | Scribd unblur / premium-banner cleanup inject script |
| `BanhMiCamPha_Unzip/inject_slideshare_unblur.js` | SlideShare unblur / promo cleanup inject script |
| `BanhMiCamPha_Unzip/gemini_bridge.js` | Content bridge for `gemini.google.com` |
| `BanhMiCamPha_Unzip/chatgpt_bridge.js` | Content bridge for `chatgpt.com` / `openai.com` |
| `BanhMiCamPha_Unzip/popup.html`, `popup.js`, `popup.css` | Popup UI, download/AI tabs, settings, theme, language toggle |
| `BanhMiCamPha_Unzip/translations.js` | Popup translation strings |
| `BanhMiCamPha_Unzip/viewer_styles.css` | In-page viewer styles |
| `BanhMiCamPha_Unzip/_locales/` | Extension locale messages |
| `BanhMiCamPha.zip` | Original package archive kept for reference |

## Tech stack

| Layer | Technologies |
| :--- | :--- |
| Extension runtime | Chrome Extension Manifest V3, Service Worker, Content Scripts, `chrome.scripting` |
| Frontend | JavaScript, HTML, CSS |
| Document platforms | Studocu / Studeersnel, Scribd, SlideShare |
| AI integration | Gemini web bridge, ChatGPT / OpenAI web bridge |
| Reverse engineering | AI-assisted deobfuscation and source reconstruction |

## Educational purpose

This rebuild is published for educational and research purposes only. I used it to study reverse engineering, browser extension architecture, page-script injection, and AI-assisted source reconstruction. It is not intended for commercial use or redistribution of the original service. All trademarks and original content belong to their respective owners.

## Credits

- Rebuilt and maintained by [npdk1](https://github.com/npdk1). Discord: `@npdk1`
- Showcase: [@ngocchien5170 on TikTok](https://www.tiktok.com/@ngocchien5170)
- Original extension: PhaStudocu / `BanhMiCamPha` belongs to its original author. This repository keeps the rebuild for study and research.

## License

[MIT](../../LICENSE) · Copyright © 2026 npdk1
