<p align="center">
  <img src="GOGIAzotaSolver_Unzip/icons/icon128.png" width="96" height="96" alt="Azota Solver icon" />
</p>

<h1 align="center">Azota Solver</h1>

<p align="center">
  <strong>AI-powered Azota and exam solver for Chrome</strong> — rebuilt from the GOGi bot V1 (<code>GOGI_AzotaBot_Solver</code>) package with license checks removed, direct Gemini API calls, and clean open-source code for educational purposes.
</p>

<p align="center">
  <code>Chrome Extension Manifest V3</code> &nbsp;·&nbsp;
  <code>Version 1.0.0</code> &nbsp;·&nbsp;
  <code>Gemini API</code> &nbsp;·&nbsp;
  <code>Educational Purpose</code>
</p>

<p align="center">
  <strong>English</strong> &nbsp;·&nbsp;
  <a href="README_VN.md">Tiếng Việt</a> &nbsp;·&nbsp;
  <a href="../../README.md">← CrackedGoodTool</a>
</p>

## Showcase

Azota Solver (originally GOGi bot V1) is showcased from **[@nomeme921 on TikTok](https://www.tiktok.com/@nomeme921)**.

## Overview

**Azota Solver** (originally GOGi bot V1) is a Manifest V3 extension rebuilt from the `GOGI_AzotaBot_Solver` package. It reads the current exam or homework page — or a single snipped question — sends it directly to the Gemini API, and shows answers in an on-page answer HUD with answer markers.

The original build required a license key and routed requests through `gogi-bot.com`. This rebuild removes the client-side license checks, the login flow, the `/api/verify-key` and `/api/solve` calls, the `identity` permissions, and the hardcoded API key. The rebuilt source lives in [`GOGIAzotaSolver_Unzip/`](GOGIAzotaSolver_Unzip/manifest.json); the original package archive is kept at [`GOGIAzotaSolver.zip`](GOGIAzotaSolver.zip) for reference.

## Supported websites

- **Azota** — the primary target, with dedicated selectors (`.azota-circle`, `.azota-opts`, Azota answer-button layout).
- **Other quiz / exam websites** — no fixed domain list is hardcoded. The manifest runs on `<all_urls>` and `content.js` uses a generic DOM scanner: question headings like `Câu 1`, `Bài 1`, `Question 1`; part headings (`Phần I`, `Part I`, ...); common containers (`.question-item`, `.item-question`, `.box-cau-hoi`, `.card-question`, `[data-question-id]`, `.quiz-item`, `.view-question`, `.que`); KaTeX / MathJax; same-origin iframes and open Shadow DOM. Any page using one of these structures can be scanned with `Alt + S`.
- **Any regular web page** — `Alt + C` snipping captures a screen region, so one question can be solved on any `http(s)` page even when the full-page scanner does not recognize the layout. Internal browser pages such as `chrome://` are not accessible to extensions.

## Features

- **Full exam solve (`Alt + S`)** — reads the page content and DOM directly (including content normally inspected via F12) and solves the whole exam question by question.
- **Single-question snipping (`Alt + C`)** — drag a selection box to capture one question and solve only that question.
- **Answer markers (`Alt + E`)** — draws a small marker dot next to the correct answer, with three marker colors: default green, gray-white, and matte black.
- **Answer HUD (`Alt + H`)** — shows or hides the on-page answer panel; `Esc` closes it or cancels snipping.
- **Fast / Deep accuracy modes** — choose between **Nhanh (Khuyên dùng)** for speed and **Chuyên sâu (Kỹ hơn)** for harder questions.
- **Direct Gemini API with model failover** — calls `generativelanguage.googleapis.com` directly using your own API key and automatically falls back across Gemini Flash models if one fails or times out.
- **Bring your own API key** — no API key is bundled; paste a free key from [Google AI Studio](https://aistudio.google.com/apikey) into the **Cấu hình & API** tab and save it.
- **Popup controls** — light/dark theme toggle, answer marker toggle, HUD toggle, solving status banner, and a **Clear Cache** button for old cached answers.

## What was rebuilt

| Original behavior | In this rebuild |
| :--- | :--- |
| License key check and login on `gogi-bot.com` | Removed — no license key, no login |
| Calls to `/api/verify-key` and `/api/solve` | Removed — requests go directly to the Gemini API |
| Hardcoded default API key | Removed (`DEFAULT_API_KEY = ""`); user supplies their own key in the popup |
| `identity`, `identity.email` permissions | Removed from `manifest.json` |
| Packaged / minified source | Unpacked, decoded, and rebuilt as readable modules |

## Installation

1. Open `chrome://extensions`.
2. Enable **Developer mode**.
3. Click **Load unpacked**.
4. Select the folder [`GOGIAzotaSolver_Unzip/`](GOGIAzotaSolver_Unzip/manifest.json) (the folder containing `manifest.json`).

## Usage

1. Create a free Gemini API key at <https://aistudio.google.com/apikey>.
2. Open the extension popup (still titled **GOGi bot V1** in the UI) and switch to the **Cấu hình & API** tab.
3. Paste your key into the **API Key** field and click **Lưu**.
4. Open an exam or homework page.
5. Press `Alt + S` to solve the whole exam, or `Alt + C` to snip a single question.
6. Press `Alt + H` to toggle the answer HUD, `Alt + E` to toggle answer markers, and `Esc` to close the HUD or cancel snipping.

| Shortcut | Action |
| :---: | :--- |
| `Alt + S` | Solve the entire exam (Tra Nhanh Cả Bài) |
| `Alt + C` | Snip and capture a single question (Chụp 1 Câu) |
| `Alt + E` | Toggle answer markers (Đánh dấu đáp án) |
| `Alt + H` | Toggle the answer HUD (Bảng Đáp Án) |
| `Esc` | Close the HUD / cancel snipping |

## File map

| Path | Role |
| :--- | :--- |
| `GOGIAzotaSolver_Unzip/manifest.json` | Manifest V3 entry point (v1.0.0); permissions limited to `activeTab`, `tabs`, `storage` |
| `GOGIAzotaSolver_Unzip/background.js` | Service worker; Gemini API requests, model failover list, prompt building, answer caching |
| `GOGIAzotaSolver_Unzip/content.js` | Content script; exam reading, snipping overlay, answer markers, answer HUD, keyboard shortcuts |
| `GOGIAzotaSolver_Unzip/page_override.js` | Main-world override script injected at `document_start` in all frames |
| `GOGIAzotaSolver_Unzip/popup.html`, `popup.js` | Popup UI; API key storage, solve buttons, accuracy mode, toggles, theme, cache clear |
| `GOGIAzotaSolver_Unzip/icons/` | Extension icons (16 / 32 / 48 / 128 px) |
| `GOGIAzotaSolver_Unzip/HUONG_DAN_SU_DUNG.txt` | Quick Vietnamese usage guide |
| `GOGIAzotaSolver.zip` | Original package archive kept for reference |

## Tech stack

| Layer | Technologies |
| :--- | :--- |
| Extension runtime | Chrome Extension Manifest V3, Service Worker, Content Scripts, Main World Override |
| Frontend | JavaScript, HTML, CSS |
| AI integration | Gemini API (`generativelanguage.googleapis.com/v1beta/models`) with Flash-model failover |
| Storage | `chrome.storage` for the user-supplied API key and settings |
| Reverse engineering | AI-assisted deobfuscation and source reconstruction |

## Troubleshooting

- **Network errors** — make sure `generativelanguage.googleapis.com` is not blocked by your network or DNS; try another DNS or a VPN if needed.
- **Invalid key or quota exceeded** — create a new key at <https://aistudio.google.com/apikey>, paste it into the popup again, and click **Lưu**.
- **Stale answers** — click **Xóa bộ nhớ đệm đáp án cũ (Clear Cache)** in the **Cấu hình & API** tab.
- **No bundled key** — this repository intentionally ships no API key. You must use your own.

## Educational purpose

This rebuilt extension is published **for educational and research purposes only**. It is a study in reverse engineering, client-side license removal, Chrome extension architecture, and AI-assisted source reconstruction. It is not intended for commercial use or for cheating in real examinations. All trademarks and original content belong to their respective owners.

## Credits

- **Rebuilt / cracked by:** [npdk1](https://github.com/npdk1) · Discord: `@npdk1`
- **Showcase:** [@nomeme921 on TikTok](https://www.tiktok.com/@nomeme921)
- **Original extension:** GOGi bot V1 belongs to its original author. This repository keeps the rebuild for study and research.

## License

[MIT](../../LICENSE) · Copyright © 2026 npdk1
