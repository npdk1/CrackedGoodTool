<p align="center">
  <img src="assets/logo.png" width="160" height="160" alt="CrackedGoodTool logo" />
</p>

<h1 align="center">CrackedGoodTool</h1>

<p align="center">
  <strong>AI-powered cracking, deobfuscation, and 100% faithful open-source rebuilds</strong> of paid applications and Chrome Web Store extensions. Every app is dumped, decoded, stripped of license checks, and rebuilt from the ground up as readable open source.
</p>

<p align="center">
  <code>AI-Assisted Reverse Engineering</code> &nbsp;·&nbsp;
  <code>Chrome Extension Manifest V3</code> &nbsp;·&nbsp;
  <code>100% Original Behavior</code> &nbsp;·&nbsp;
  <code>MIT License</code>
</p>

<p align="center">
  <strong>English</strong> &nbsp;·&nbsp;
  <a href="README_VN.md">Tiếng Việt</a>
</p>

## Educational purpose

**CrackedGoodTool is published for educational and research purposes only.** The repository documents reverse engineering, deobfuscation, Chrome extension architecture, and AI-assisted source reconstruction. It is not intended for commercial use or for redistributing the original paid services. All trademarks, original code, and content belong to their respective owners.

## What is CrackedGoodTool?

**CrackedGoodTool** is an open-source collection of applications and browser extensions that are normally sold as paid services or distributed through the Chrome Web Store. Each one is dumped from its original package, then processed with AI and static analysis to remove obfuscation, recover the real logic, bypass client-side license checks, and rebuild the codebase as clean, human-readable open source.

Every rebuilt app keeps the original features, processing flows, and behavior **100% faithful to the source build**, while removing any dependency on license keys, logins, or the publisher's authentication servers.

| Principle | How it is applied |
| :--- | :--- |
| **Start from the real build** | Dump the extension or installer package directly from the Chrome Web Store or the paid service. |
| **Let AI do the heavy lifting** | Use AI plus static analysis to unwrap obfuscation, restore names, split modules, and reconstruct logic. |
| **Rebuild clean** | Remove license checks, strip verification API calls, fix the manifest, and keep the original behavior intact. |
| **Verify parity** | Compare features, data flows, and edge cases against the original build before publishing. |
| **Stay reproducible** | Keep the original archive next to the rebuilt source so every change can be audited. |

## Included applications

| Application | Version | Platform | Key features | Status |
| :--- | :---: | :--- | :--- | :--- |
| **[PhaStudocu](extension/BanhMiCamPha_StudocuScribdSlideShareDownloader/README.md)**<br>`BanhMiCamPha_StudocuScribdSlideShareDownloader` | `2.0.0` | Chrome Extension<br>Manifest V3 | Download documents from Studocu, Scribd, and SlideShare · Export clean PDFs · Remove watermarks and ads · Automated PDF download workflow · Content bridges for Gemini and ChatGPT | Unpacked, rebuilt, and published as open source |
| **[GOGi bot V1](extension/GOGI_AzotaBot_Solver/README.md)**<br>`GOGI_AzotaBot_Solver` | `1.0.0` | Chrome Extension<br>Manifest V3 | AI-powered homework and exam solver · Solve the full exam (`Alt + S`) · Snip a single question (`Alt + C`) · Toggle answer markers (`Alt + E`) · Toggle HUD (`Alt + H`) · Close HUD (`Esc`) · Direct Gemini API calls with automatic model failover | License key, login, `gogi-bot.com` verification APIs, and embedded API key removed · Rebuilt as open source |

### Showcase

| Extension | Showcase source | Rebuilt project docs |
| :--- | :--- | :--- |
| **GOGi bot V1** | [@nomeme921 on TikTok](https://www.tiktok.com/@nomeme921) | [English](extension/GOGI_AzotaBot_Solver/README.md) · [Tiếng Việt](extension/GOGI_AzotaBot_Solver/README_VN.md) |
| **PhaStudocu** | [@ngocchien5170 on TikTok](https://www.tiktok.com/@ngocchien5170) | [English](extension/BanhMiCamPha_StudocuScribdSlideShareDownloader/README.md) · [Tiếng Việt](extension/BanhMiCamPha_StudocuScribdSlideShareDownloader/README_VN.md) |

## Repository layout

```text
CrackedGoodTool/
├── README.md
├── README_VN.md
├── LICENSE
├── assets/
│   └── logo.png                              # Project logo (generated with Gemini image model)
├── scripts/
│   └── generate-logo.ps1                     # Regenerates assets/logo.png through Gemini API
└── extension/
    ├── BanhMiCamPha_StudocuScribdSlideShareDownloader/
    │   ├── README.md                         # PhaStudocu showcase (English)
    │   ├── README_VN.md                      # PhaStudocu showcase (Tiếng Việt)
    │   ├── BanhMiCamPha.zip                  # Original dump / package
    │   ├── BanhMiCamPha_Unzip/               # Unpacked and rebuilt source
    │   │   ├── manifest.json
    │   │   ├── background.js
    │   │   ├── content.js
    │   │   ├── popup.html
    │   │   ├── popup.js
    │   │   ├── popup.css
    │   │   ├── inject_*.js
    │   │   ├── gemini_bridge.js
    │   │   ├── chatgpt_bridge.js
    │   │   ├── translations.js
    │   │   ├── viewer_styles.css
    │   │   └── _locales/
    └── GOGI_AzotaBot_Solver/
        ├── README.md                         # GOGi bot V1 showcase (English)
        ├── README_VN.md                      # GOGi bot V1 showcase (Tiếng Việt)
        ├── GOGIAzotaSolver.zip               # Original dump / package
        ├── GOGIAzotaSolver_Unzip/            # Unpacked and rebuilt source
        │   ├── manifest.json
        │   ├── background.js
        │   ├── content.js
        │   ├── page_override.js
        │   ├── popup.html
        │   ├── popup.js
        │   ├── icons/
        │   └── HUONG_DAN_SU_DUNG.txt
```

## How it works

```text
Dump (.crx / .zip / installer)
        │
        ▼
AI deobfuscation + static analysis  ──►  recovered modules, names, and data flow
        │
        ▼
Clean rebuild  ──►  license checks removed, endpoints rewired, manifest fixed
        │
        ▼
Parity verification  ──►  original features and behavior matched 100%
        │
        ▼
Publish  ──►  original archive + rebuilt open-source tree
```

1. **Dump** — Extract the application or extension from the Chrome Web Store or from the commercial service's installer package.
2. **Deobfuscate and decode** — Use AI and static analysis to unwrap obfuscation layers, restore variable and function names, split modules apart, and reconstruct the original processing flow.
3. **Rebuild** — Produce a clean source tree: remove license checks and license keys, strip calls to the publisher's verification servers, fix the manifest, and reconfigure the required endpoints.
4. **Verify** — Compare features, behavior, and data flows against the original build to make sure the rebuild matches it 100%.
5. **Package and publish** — Keep the original zip archive for reference and publish the complete rebuilt source as open source.

## Installation

All extensions target **Chrome Extension Manifest V3** and load directly from their unpacked folders.

1. Open `chrome://extensions`.
2. Enable **Developer mode**.
3. Click **Load unpacked**.
4. Select the folder that contains `manifest.json`.

<details>
<summary><strong>PhaStudocu — load unpacked</strong></summary>

Select this folder:

```text
extension/BanhMiCamPha_StudocuScribdSlideShareDownloader/BanhMiCamPha_Unzip/
```

</details>

<details>
<summary><strong>GOGi bot V1 — load unpacked</strong></summary>

Select this folder:

```text
extension/GOGI_AzotaBot_Solver/GOGIAzotaSolver_Unzip/
```

</details>

## Usage

### PhaStudocu

- Open a document page on Studocu, Scribd, or SlideShare and use the extension popup to download or export it as a clean PDF.
- Supported sites: `studocu.com`, `studocu.vn`, `studocu.id`, `studeersnel.nl`, `scribd.com`, and `slideshare.net`.
- Bundled content bridges integrate with `gemini.google.com`, `chatgpt.com`, and `openai.com`.

### GOGi bot V1

- No license key and no `gogi-bot.com` login required.
- The extension calls the Gemini API directly using your own API key. No API key is bundled.
- Create a free API key at <https://aistudio.google.com/apikey>, paste it into the **API Key** field in the popup, and click **Save** before solving.
- The extension no longer requests the `identity` / `identity.email` permissions, and all client-side license checks plus calls to `/api/verify-key` and `/api/solve` have been removed.

| Shortcut | Action |
| :---: | :--- |
| `Alt + S` | Solve the entire exam |
| `Alt + C` | Snip and capture a single question |
| `Alt + E` | Toggle answer markers |
| `Alt + H` | Toggle the answer HUD |
| `Esc` | Close the HUD / cancel snipping |

## Logo generation with Gemini API

The project logo at [`assets/logo.png`](assets/logo.png) is a `512×512` PNG generated from the prompt below. [`scripts/generate-logo.ps1`](scripts/generate-logo.ps1) contains the reusable prompt and connects it to the Gemini API.

When Gemini credentials are configured, the script calls `gemini-api image` (`gemini-nano-banana-2.1`). When no key is available, it automatically falls back to the signed-in Antigravity image generator (`agy-img`), which is how the current logo was produced in this environment.

### Generate a new logo

```powershell
# Option A: use a Gemini API key from the environment
$env:GEMINI_API_KEY = "<YOUR_GEMINI_API_KEY>"

# Option B: store the key with the Gemini CLI
gemini-api configure --api-key "<YOUR_GEMINI_API_KEY>"

# Remove the old logo, then regenerate it (1024×1024 source -> resized to 512×512)
Remove-Item assets\logo.png
.\scripts\generate-logo.ps1
```

The script writes a square image to `assets/logo.png` and prints the output path. Resize to `512×512` before committing to keep the repository light.

<details>
<summary><strong>Logo prompt</strong></summary>

```text
Square app icon logo for "CrackedGoodTool", a developer tool for AI-powered reverse engineering and open-source rebuilding of browser extensions. Dark midnight navy rounded-square background with a subtle tech grid. Centerpiece: a stylized Chrome-style extension puzzle piece splitting open along a glowing crack, with crisp code brackets { } and a bright four-point AI sparkle emerging from the crack. Neon gradient from electric cyan to violet to warm amber, clean bold vector shapes, soft glow, high contrast, symmetrical composition, modern developer branding. No text, no letters, no words, no numbers, no watermark, no extra logos, centered, flat vector icon style.
```

</details>

## Tech stack

| Layer | Technologies |
| :--- | :--- |
| Extension runtime | Chrome Extension Manifest V3, Service Worker, Content Scripts, Main World Override |
| Frontend | JavaScript, HTML, CSS |
| AI integration | Gemini API (`generativelanguage.googleapis.com`), ChatGPT / OpenAI bridge |
| Reverse engineering | AI-assisted deobfuscation, static analysis, and source reconstruction |
| Branding | Gemini API image generation (`gemini-api image`, `gemini-nano-banana-2.1`) with `agy-img` fallback |

## Files

| Path | Role |
| :--- | :--- |
| [`README.md`](README.md) | English showcase README (educational purpose) |
| [`README_VN.md`](README_VN.md) | Vietnamese showcase README (educational purpose) |
| [`assets/logo.png`](assets/logo.png) | Project logo shown at the top of this README |
| [`scripts/generate-logo.ps1`](scripts/generate-logo.ps1) | Connects to Gemini API to regenerate the logo, with `agy-img` fallback |
| [`PhaStudocu README`](extension/BanhMiCamPha_StudocuScribdSlideShareDownloader/README.md) · [VN](extension/BanhMiCamPha_StudocuScribdSlideShareDownloader/README_VN.md) | PhaStudocu showcase, features, installation, and usage |
| [`GOGi bot V1 README`](extension/GOGI_AzotaBot_Solver/README.md) · [VN](extension/GOGI_AzotaBot_Solver/README_VN.md) | GOGi bot V1 showcase, features, installation, and usage |
| [`PhaStudocu manifest`](extension/BanhMiCamPha_StudocuScribdSlideShareDownloader/BanhMiCamPha_Unzip/manifest.json) | PhaStudocu source, original zip, and Manifest V3 entry point |
| [`GOGi bot V1 manifest`](extension/GOGI_AzotaBot_Solver/GOGIAzotaSolver_Unzip/manifest.json) | GOGi bot V1 source, original zip, usage guide, and Manifest V3 entry point |
| [`LICENSE`](LICENSE) | MIT License |

<p align="center">
  <a href="LICENSE">MIT License</a> · Copyright © 2026 npdk1
</p>
