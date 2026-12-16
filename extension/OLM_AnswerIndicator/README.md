<p align="center">
  <img src="OLMAnswerIndicator_Unzip/icons/icon-128.png" width="96" height="96" alt="OLM Answer Indicator icon" />
</p>

<h1 align="center">OLM Answer Indicator</h1>

<p align="center">
  <strong>Chrome extension that highlights correct answers on OLM.vn, eNetStudy and QLMS</strong><br />
  Rebuilt from the <code>olm-answer-indicator-free-v2.5.19-source</code> package with every license and login check removed, all obfuscated identifiers renamed, and clean formatted source for educational purposes.
</p>

<p align="center">
  <code>Chrome Extension Manifest V3</code> &nbsp;·&nbsp;
  <code>Version 2.5.19</code> &nbsp;·&nbsp;
  <code>OLM.vn · eNetStudy · QLMS</code> &nbsp;·&nbsp;
  <code>Educational Purpose</code>
</p>

<p align="center">
  <strong>English</strong> &nbsp;·&nbsp;
  <a href="README_VN.md">Tiếng Việt</a> &nbsp;·&nbsp;
  <a href="../../README.md">← CrackedGoodTool</a>
</p>

## Showcase

Thanks to [@tr_stm3br0 on TikTok](https://www.tiktok.com/@tr_stm3br0) for the showcase.

## Overview

OLM Answer Indicator is a Manifest V3 extension rebuilt from the `olm-answer-indicator-free-v2.5.19-source` package. While you are doing homework or an exam on OLM.vn, eNetStudy or QLMS (hocsinh.qlms.vn), it places a small dot or badge next to the correct answer, and it can automate picking answers through an on-page **⚡ Tự làm** button.

The rebuilt source is in [`OLMAnswerIndicator_Unzip/`](OLMAnswerIndicator_Unzip/manifest.json). The same files are packaged at [`OLMAnswerIndicator.zip`](OLMAnswerIndicator.zip) so you can download one file and load it straight into Chrome.

The rebuild removes the client-side license/authentication checks completely: no license key, no account verification, no seller server. Install it and it is ready immediately. Answer data itself comes from a solve server that you host yourself and enter in the popup (`serverUrl`), see [Solve server](#solve-server).

## Supported websites

| Site | Hosts | Notes |
| :--- | :--- | :--- |
| OLM.vn | `*.olm.vn` | Single choice, multiple choice, fill in, drag & drop, matching, sorting, true/false matrix, composite/advance quiz and PDF-based questions |
| eNetStudy | `*.enetstudy.vn`, `partner.olm.vn` | Uses the same indicator engine as OLM |
| QLMS | `*.qlms.vn` (e.g. `hocsinh.qlms.vn`) | Hooks the homework/exam API responses to read the questions |

Content scripts run at `document_start` on all frames; `inpage.js` is injected in the page's MAIN world.

## Features

- **Correct answer dot**: a colored dot (`.olm-green-dot`, default `#10b981`, 8px, pulse animation) or a badge next to the correct answer for every question type the solve server returns.
- **On-page pill**: a draggable floating pill (`OLM Helper: SẴN SÀNG`) with a **⚡ Tự làm** button. Clicking it opens the auto-solve dialog: target score (10 / 9 / 8), duration presets (Nộp ngay, 3 phút, 11 phút, 15 phút or custom seconds), and an auto-submit checkbox.
- **Stealth shield**: fakes `document.hidden`, `visibilityState`, `hasFocus()` and `fullscreenElement` so tab/fullscreen checks think you are still on the page, and unlocks copy, text selection, right-click and shortcuts.
- **Stealth mode (boss key)**: hides all dots, badges and the pill; the pill becomes a nearly invisible touch zone until you toggle it back.
- **Network hooks**: wraps `fetch` and `XMLHttpRequest` to read QLMS homework/exam responses and OLM question payloads, and decodes the `qiLmsWebToken` JWT for the student code, school code and username.
- **Popup** (`popup/popup.html`): account sync status, display settings (enable dot, pulse effect, dot size 6/8/10/12px, dot color green/blue/orange/pink), stealth shield toggles (anti-tab, anti-copy), hotkey reference, and the solve server URL field.
- **Everything configurable in `chrome.storage`**, so settings sync between popup, content script and page script.

### Hotkeys

| Shortcut | Action |
| :---: | :--- |
| `Alt + X` / `Alt + H` / `F9` / `Ctrl + Shift + X` / `Ctrl + Shift + H` | Toggle stealth mode (boss key) — hides or shows dots, badges and pill |
| `Alt + S` / `Ctrl + Shift + S` | Toggle the whole extension on or off on the page |
| `Esc` | Close auto-solve / stop the auto-solve countdown |
| `Alt + Q` / `Ctrl + Shift + Q` | Emergency stop while auto-solving |

## What was rebuilt

| Original behavior | In this rebuild |
| :--- | :--- |
| License check and login against the seller server (`/api/extension/check-license`) | Removed. No license key, no login, no account verification. Any page works immediately. |
| `licenseState` starts unlicensed and waits for a signed-in username | Initialized as licensed with the free token `free-open-source`; `checkLicense()` only tries to read the username for payload fields. |
| Gates on indicator/pill/auto-solve/marking when `!licenseState.licensed` | Removed, along with the "Chưa kích hoạt" pill state and the Zalo activation alerts. |
| Obfuscated identifiers (`_0x…`) across all scripts | Renamed to semantic names: 2,109 in `inpage.js`, plus all `_0x…` identifiers in `background.js`, `content.js` and `popup.js`. |
| Minified / jammed formatting | Beautified with 2-space indentation; token stream and scope structure verified identical to the original before the license removal. |

## Installation

1. Open `chrome://extensions`.
2. Enable **Developer mode**.
3. Click **Load unpacked**.
4. Select the folder [`OLMAnswerIndicator_Unzip/`](OLMAnswerIndicator_Unzip/manifest.json) (the folder containing `manifest.json`), or extract `OLMAnswerIndicator.zip` and select the extracted folder.

The zip contains `manifest.json` at its root, so extracting it into a folder is enough — no nested folder to dig through.

## Usage

1. After installing, open a homework or exam page on OLM.vn, eNetStudy or QLMS and reload it (`F5`).
2. The pill **OLM Helper: SẴN SÀNG** appears in the corner. Drag it to move it.
3. Click the pill to switch stealth mode on/off, or press `Alt + X` / `F9`.
4. Click **⚡ Tự làm** to open the auto-solve dialog, pick the target score and duration, then press **BẮT ĐẦU CHỌN**.
5. Use the popup to change dot size, color, pulse effect, anti-tab/anti-copy shield and the solve server URL.

## Solve server

The answer logic is not embedded in the client. The page script calls these endpoints on the `serverUrl` you enter in the popup:

- `POST /api/extension/solve` — takes `username`, `token`, `questions`, `quiz_ids`, `id_category`, `id_subject`, `url`, `platform` and returns `answers` for the dot/badge renderer.
- `POST /api/extension/auto-solve-plan` — takes the same data plus `target_score` and `duration`, and returns the click/select `steps` used by the auto-solve dialog.

No server is bundled in this repository. Without a `serverUrl`, the stealth shield and the pill still work, but no answer dots are drawn.

## File map

| Path | Role |
| :--- | :--- |
| `OLMAnswerIndicator_Unzip/manifest.json` | Manifest V3 entry point (v2.5.19); permissions `storage`, `activeTab`, `tabs`; content scripts for OLM / eNetStudy / QLMS plus `inpage.js` in MAIN world |
| `OLMAnswerIndicator_Unzip/background.js` | Service worker; proxies API calls to the configured `serverUrl` (`PROXY_API`), stores account user and returns the local "free" license |
| `OLMAnswerIndicator_Unzip/content.js` | Isolated-world content script; injects `inpage.js`, detects usernames/tokens on OLM and QLMS, forwards config and bridge requests, handles global hotkeys |
| `OLMAnswerIndicator_Unzip/inpage.js` | Main-world script; stealth shield, network hooks, question extraction, answer marking for all question types, pill, auto-solve, auto-submit |
| `OLMAnswerIndicator_Unzip/popup/popup.html`, `popup.js` | Popup UI; account status, display/shield settings, hotkeys help, solve server URL |
| `OLMAnswerIndicator_Unzip/icons/` | Extension icons (16 / 48 / 128 px) |
| `OLMAnswerIndicator.zip` | The same extension packaged at the zip root for one-file download |

## Tech stack

| Layer | Technologies |
| :--- | :--- |
| Extension runtime | Chrome Extension Manifest V3, Service Worker, Content Scripts, MAIN-world injected script |
| Frontend | Vanilla JavaScript, HTML, CSS |
| Storage | `chrome.storage.local` for config, account and solve server URL |
| Networking | `fetch`, `XMLHttpRequest` hooks, `window.postMessage` bridge between page and content script |
| Reverse engineering | AI-assisted deobfuscation, identifier renaming, beautifying, client-side license removal |

## Troubleshooting

- **No dots appear**: make sure a `serverUrl` pointing to your solve server is filled in the popup, and that the page is served over HTTPS (or the server supports HTTPS) so the bridge can reach it.
- **Pill does not appear**: reload the page; content scripts only run on `*.olm.vn`, `*.enetstudy.vn`, `*.qlms.vn` and `partner.olm.vn` (not on `chrome://` pages or the doc viewer).
- **Extension does not load**: make sure the selected folder contains `manifest.json` directly.
- **Hotkeys do nothing**: click once inside the page so it has keyboard focus, then try again.

## Educational purpose

This rebuild is published for educational and research purposes only. I used it to study reverse engineering, client-side license removal, Chrome extension architecture, and AI-assisted source reconstruction. It is not intended for commercial use or for cheating in real examinations. All trademarks and original content belong to their respective owners.

## Credits

- Rebuilt, deobfuscated and cracked by [npdk1](https://github.com/npdk1). Discord: `@npdk1`
- Showcase: [@tr_stm3br0 on TikTok](https://www.tiktok.com/@tr_stm3br0)
- Original extension: OLM Answer Indicator belongs to its original author. This repository keeps the rebuild for study and research.

## License

[MIT](../../LICENSE) · Copyright © 2026 npdk1
