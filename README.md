<div align="center">

# CrackedGoodTool

**AI-powered reverse engineering, deobfuscation, and 100% faithful open-source rebuilds of paid and Chrome Web Store apps.**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
![Platform](https://img.shields.io/badge/Platform-Chrome%20Extension-4285F4?logo=googlechrome&logoColor=white)
![Manifest](https://img.shields.io/badge/Manifest-V3-34A853)
![AI](https://img.shields.io/badge/AI-Assisted-8B5CF6)

</div>

---

## Overview

**CrackedGoodTool** is an open-source project that uses AI to crack, deobfuscate, decode, and rebuild applications and browser extensions that are sold as paid services or distributed through the Chrome Web Store.

Every app in this repository has been dumped from the Chrome Web Store or from a commercial installer package, then processed with AI and static analysis to strip away obfuscation, recover the original logic, remove license-checking mechanisms, and rebuild the codebase as fully readable open source.

The rebuilt versions preserve the original features, processing flows, and behavior **100% faithfully**, while removing any dependency on license keys or the publisher's authentication servers.

---

## Included Applications

| Application | Version | Platform | Key Features | Status |
| :--- | :---: | :--- | :--- | :--- |
| **PhaStudocu**<br>`BanhMiCamPha_StudocuScribdSlideShareDownloader` | `2.0.0` | Chrome Extension<br>Manifest V3 | Download documents from Studocu, Scribd, and SlideShare · Export clean PDFs · Remove watermarks and ads · Automated PDF download workflow · Content bridges for Gemini and ChatGPT | Unpacked, rebuilt, and published as open source |
| **GOGi bot V1**<br>`GOGI_AzotaBot_Solver` | `1.0.0` | Chrome Extension<br>Manifest V3 | AI-powered homework and exam solver · Solve the full exam (`Alt + S`) · Snip a single question (`Alt + C`) · Toggle HUD (`Alt + H`) · Close HUD (`Esc`) · Direct Gemini API calls with automatic model failover | License key, login, `gogi-bot.com` verification APIs, and embedded API key removed · Rebuilt as open source |

---

## Repository Layout

```text
CrackedGoodTool/
├── README.md
├── LICENSE
└── extension/
    ├── BanhMiCamPha_StudocuScribdSlideShareDownloader/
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
    │   │   └── _locales/
    │   └── README.md
    └── GOGI_AzotaBot_Solver/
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
        └── README.md
```

---

## How It Works

1. **Dump** — Extract the application or extension from the Chrome Web Store or from a commercial service's installer package.
2. **Deobfuscate & Decode** — Use AI and static analysis to unwrap obfuscation layers, restore variable and function names, split modules apart, and reconstruct the original processing flow.
3. **Rebuild** — Produce a clean source tree: remove license checks and license keys, strip calls to the publisher's verification servers, fix the manifest, and reconfigure the required endpoints.
4. **Verify** — Compare behavior, features, and data flows against the original build to ensure the rebuild matches it 100%.
5. **Package & Publish** — Keep the original zip archive for reference and publish the complete rebuilt source as open source.

---

## Installation

All extensions target **Chrome Extension Manifest V3** and can be loaded directly from their unpacked directories.

1. Open `chrome://extensions`.
2. Enable **Developer mode**.
3. Click **Load unpacked**.
4. Select the folder that contains `manifest.json`:
   - `extension/BanhMiCamPha_StudocuScribdSlideShareDownloader/BanhMiCamPha_Unzip/`
   - `extension/GOGI_AzotaBot_Solver/GOGIAzotaSolver_Unzip/`

---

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
| `Alt + H` | Toggle the answer HUD |
| `Esc` | Close the HUD / cancel snipping |

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| Extension runtime | Chrome Extension Manifest V3, Service Worker, Content Scripts, Main World Override |
| Frontend | JavaScript, HTML, CSS |
| AI integration | Gemini API (`generativelanguage.googleapis.com`), ChatGPT / OpenAI bridge |
| Reverse engineering | AI-assisted deobfuscation, static analysis, and source reconstruction |

---

## License

Released under the **MIT License**. See [`LICENSE`](LICENSE) for details.
