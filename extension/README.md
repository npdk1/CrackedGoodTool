# Extension installation guide

All extensions in the `extension/` folder are installed manually through Developer mode. You do not need the Chrome Web Store and you do not need a license key.

## Requirements

- A recent Chromium-based browser with Manifest V3 support: Chrome, Edge, Cốc Cốc, Brave or Chromium.
- You only need to download the tool's `.zip` file. No git, no cloning.

## Installation steps

1. Pick a tool and open its folder on GitHub:

   | Tool | Folder | File to download |
   | :--- | :--- | :--- |
   | **BanhMiCamPha Studocu Scribd SlideShare Downloader** | [`extension/BanhMiCamPha_StudocuScribdSlideShareDownloader/`](BanhMiCamPha_StudocuScribdSlideShareDownloader/) | `BanhMiCamPha.zip` |
   | **Azota Solver** (GOGi bot V1) | [`extension/GOGI_AzotaBot_Solver/`](GOGI_AzotaBot_Solver/) | `GOGIAzotaSolver.zip` |
   | **OLM Answer Indicator** | [`extension/OLM_AnswerIndicator/`](OLM_AnswerIndicator/) | `OLMAnswerIndicator.zip` |

2. Click the `.zip` file and then **Download raw file** (the download button at the top right) to save it.
3. Extract the `.zip` into its own folder (right-click the file, **Extract All...** / Extract to folder). Open the extracted folder — it must contain `manifest.json` directly inside.
4. Open your browser's extension manager:

   | Browser | Address |
   | :--- | :--- |
   | Chrome | `chrome://extensions` |
   | Edge | `edge://extensions` |
   | Cốc Cốc | `coccoc://extensions` |
   | Brave | `brave://extensions` |

5. Turn on **Developer mode** (top right corner).
6. Click **Load unpacked** and select the folder you extracted in step 3.
7. Click the puzzle-piece icon (Extensions) on the toolbar and pin the extension for quick access to its popup.
8. Reload the tab you are working in (or press `F5`) so the content script starts running.

> Note: Do not select the `.zip` file itself and do not select the parent folder. If the extraction nested a folder (for example `BanhMiCamPha/BanhMiCamPha/manifest.json`), open folders until you reach the one that directly contains `manifest.json` and select that one.

## Configuration after install

### BanhMiCamPha Studocu Scribd SlideShare Downloader

No extra configuration. Open a document page on Studocu, Scribd or SlideShare and open the popup to download a PDF or use the popup buttons.

### Azota Solver

The extension does not bundle an API key. Create your own free key at <https://aistudio.google.com/apikey>.

Open the extension popup (the UI still says **GOGi bot V1**), switch to the **Cấu hình & API** tab, paste the key into the **API Key** field and click **Lưu**.

While solving, use the hotkeys: `Alt + S` solves the whole exam, `Alt + C` snips one question, `Alt + E` toggles answer markers, `Alt + H` toggles the HUD, `Esc` closes the HUD or cancels a snip.

### OLM Answer Indicator

No license key and no login. The extension is licensed locally forever and is ready as soon as it is loaded.

The answer logic runs on a solve server of your own. Open the popup, find the **Máy chủ giải bài** (solve server) field and paste your server URL (for example `https://may-chu-cua-ban.example`). Without a server the stealth shield and the **⚡ Tự làm** pill still work, but no answer dots are shown.

Hotkeys on the page: `Alt + X` / `F9` toggles stealth (boss key), `Alt + S` toggles the extension on/off, `Esc` or `Alt + Q` stops auto-solve.

## Update and uninstall

- Update: download the new `.zip`, extract it and overwrite the old extension folder (or pick the new extracted folder), then open the extension manager and click **Reload** (the circular arrow) on the extension.
- Uninstall: open the extension manager and click **Remove** on the extension.

## Troubleshooting

- **No Load unpacked button**: check that **Developer mode** is turned on.
- **Error loading the extension**: make sure the selected folder directly contains `manifest.json`.
- **Extension does not run on the open page**: press `F5` to reload. Extensions cannot run on internal pages such as `chrome://`.
- **Azota Solver reports a network or key error**: check that the key was saved, that it still has quota, and that `generativelanguage.googleapis.com` is not blocked.
- **OLM Answer Indicator shows no answer dots**: check the `serverUrl` field in the popup and make sure your solve server is reachable over HTTPS.

[← Back to tool list](../README.md) · [Tiếng Việt](README_VN.md)
