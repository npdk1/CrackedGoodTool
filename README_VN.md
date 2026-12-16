<p align="center">
  <img src="assets/logo.png" width="160" height="160" alt="Logo CrackedGoodTool" />
</p>

<h1 align="center">CrackedGoodTool</h1>

<p align="center">
  <strong>AI crack, deobfuscate và tái dựng mã nguồn mở 100% trung thực với bản gốc</strong> cho các ứng dụng trả phí và tiện ích Chrome Web Store. Mỗi ứng dụng đều được dump, giải mã, loại bỏ kiểm tra bản quyền và rebuild lại từ đầu thành mã nguồn mở dễ đọc.
</p>

<p align="center">
  <code>Reverse Engineering với AI</code> &nbsp;·&nbsp;
  <code>Chrome Extension Manifest V3</code> &nbsp;·&nbsp;
  <code>Hành vi gốc 100%</code> &nbsp;·&nbsp;
  <code>Mục đích học tập</code> &nbsp;·&nbsp;
  <code>Giấy phép MIT</code>
</p>

<p align="center">
  <a href="README.md">English</a> &nbsp;·&nbsp;
  <strong>Tiếng Việt</strong>
</p>

## Mục đích học tập

**CrackedGoodTool được công bố chỉ nhằm mục đích học tập và nghiên cứu.** Repo là tài liệu nghiên cứu về reverse engineering, deobfuscation, kiến trúc Chrome extension và tái dựng mã nguồn với sự hỗ trợ của AI. Dự án không nhằm mục đích thương mại hay phân phối lại các dịch vụ trả phí gốc. Mọi thương hiệu, mã nguồn và nội dung gốc thuộc về chủ sở hữu tương ứng.

## CrackedGoodTool là gì?

**CrackedGoodTool** là bộ sưu tập mã nguồn mở gồm các ứng dụng và tiện ích trình duyệt vốn được bán dưới dạng dịch vụ trả phí hoặc phát hành trên Chrome Web Store. Từng sản phẩm được dump trực tiếp từ gói gốc, sau đó xử lý bằng AI kết hợp phân tích tĩnh để gỡ obfuscation, khôi phục logic thật, vô hiệu hóa kiểm tra bản quyền phía client và rebuild lại thành mã nguồn mở sạch, dễ đọc.

Mỗi bản rebuild giữ nguyên tính năng, luồng xử lý và hành vi **trung thực 100% so với bản gốc**, đồng thời loại bỏ mọi phụ thuộc vào license key, đăng nhập hoặc server xác thực của nhà phát hành.

| Nguyên tắc | Cách áp dụng |
| :--- | :--- |
| **Bắt đầu từ bản build thật** | Dump extension hoặc bộ cài trực tiếp từ Chrome Web Store hoặc dịch vụ trả phí. |
| **Để AI làm phần nặng** | Dùng AI kết hợp phân tích tĩnh để gỡ obfuscation, khôi phục tên biến/hàm, tách module và dựng lại logic. |
| **Rebuild sạch** | Loại bỏ kiểm tra bản quyền, xóa lời gọi API xác thực, sửa manifest và giữ nguyên hành vi gốc. |
| **Kiểm tra tương đương** | So sánh tính năng, luồng dữ liệu và các trường hợp biên với bản gốc trước khi công bố. |
| **Luôn tái lập được** | Giữ file nén gốc bên cạnh mã nguồn rebuild để mọi thay đổi đều có thể kiểm chứng. |

## Các ứng dụng trong repo

| Ứng dụng | Phiên bản | Nền tảng | Tính năng chính | Trạng thái |
| :--- | :---: | :--- | :--- | :--- |
| **[PhaStudocu](extension/BanhMiCamPha_StudocuScribdSlideShareDownloader/README_VN.md)**<br>`BanhMiCamPha_StudocuScribdSlideShareDownloader` | `2.0.0` | Chrome Extension<br>Manifest V3 | Tải tài liệu từ Studocu, Scribd và SlideShare · Xuất PDF sạch · Xóa watermark và quảng cáo · Quy trình tải PDF tự động · Cầu nối nội dung với Gemini và ChatGPT | Đã giải nén, rebuild và công bố mã nguồn mở |
| **[GOGi bot V1](extension/GOGI_AzotaBot_Solver/README_VN.md)**<br>`GOGI_AzotaBot_Solver` | `1.0.0` | Chrome Extension<br>Manifest V3 | Trợ lý giải bài tập và đề thi bằng AI · Giải toàn bộ đề (`Alt + S`) · Chụp một câu hỏi (`Alt + C`) · Bật/tắt đánh dấu đáp án (`Alt + E`) · Bật/tắt HUD (`Alt + H`) · Đóng HUD (`Esc`) · Gọi trực tiếp Gemini API với tự động chuyển model khi lỗi | Đã xóa license key, đăng nhập, API xác thực `gogi-bot.com` và API key nhúng sẵn · Rebuild thành mã nguồn mở |

### Showcase

| Ứng dụng | Nguồn showcase | Tài liệu dự án |
| :--- | :--- | :--- |
| **GOGi bot V1** | [@nomeme921 trên TikTok](https://www.tiktok.com/@nomeme921) | [English](extension/GOGI_AzotaBot_Solver/README.md) · [Tiếng Việt](extension/GOGI_AzotaBot_Solver/README_VN.md) |
| **PhaStudocu** | [@ngocchien5170 trên TikTok](https://www.tiktok.com/@ngocchien5170) | [English](extension/BanhMiCamPha_StudocuScribdSlideShareDownloader/README.md) · [Tiếng Việt](extension/BanhMiCamPha_StudocuScribdSlideShareDownloader/README_VN.md) |

## Cấu trúc repo

```text
CrackedGoodTool/
├── README.md
├── README_VN.md
├── LICENSE
├── assets/
│   └── logo.png                              # Logo dự án (tạo bằng model ảnh Gemini)
├── scripts/
│   └── generate-logo.ps1                     # Tạo lại assets/logo.png qua Gemini API
└── extension/
    ├── BanhMiCamPha_StudocuScribdSlideShareDownloader/
    │   ├── README.md                         # Showcase PhaStudocu (English)
    │   ├── README_VN.md                      # Showcase PhaStudocu (Tiếng Việt)
    │   ├── BanhMiCamPha.zip                  # Gói gốc đã dump
    │   ├── BanhMiCamPha_Unzip/               # Mã nguồn đã giải nén và rebuild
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
        ├── README.md                         # Showcase GOGi bot V1 (English)
        ├── README_VN.md                      # Showcase GOGi bot V1 (Tiếng Việt)
        ├── GOGIAzotaSolver.zip               # Gói gốc đã dump
        ├── GOGIAzotaSolver_Unzip/            # Mã nguồn đã giải nén và rebuild
        │   ├── manifest.json
        │   ├── background.js
        │   ├── content.js
        │   ├── page_override.js
        │   ├── popup.html
        │   ├── popup.js
        │   ├── icons/
        │   └── HUONG_DAN_SU_DUNG.txt
```

## Cách hoạt động

```text
Dump (.crx / .zip / bộ cài)
        │
        ▼
Deobfuscate bằng AI + phân tích tĩnh  ──►  khôi phục module, tên biến và luồng dữ liệu
        │
        ▼
Rebuild sạch  ──►  bỏ kiểm tra bản quyền, nối lại endpoint, sửa manifest
        │
        ▼
Kiểm tra tương đương  ──►  tính năng và hành vi khớp 100% bản gốc
        │
        ▼
Công bố  ──►  file nén gốc + cây mã nguồn mở đã rebuild
```

1. **Dump** — Trích xuất ứng dụng hoặc extension từ Chrome Web Store hay từ bộ cài của dịch vụ trả phí.
2. **Deobfuscate và giải mã** — Dùng AI kết hợp phân tích tĩnh để gỡ các lớp obfuscation, khôi phục tên biến/hàm, tách module và dựng lại luồng xử lý gốc.
3. **Rebuild** — Tạo cây mã nguồn sạch: xóa kiểm tra bản quyền và license key, bỏ lời gọi tới server xác thực của nhà phát hành, sửa manifest và cấu hình lại các endpoint cần thiết.
4. **Kiểm tra** — So sánh tính năng, hành vi và luồng dữ liệu với bản gốc để chắc chắn bản rebuild khớp 100%.
5. **Đóng gói và công bố** — Giữ file zip gốc để tham khảo và công bố toàn bộ mã nguồn rebuild dưới dạng mã nguồn mở.

## Cài đặt

Tất cả extension đều dùng **Chrome Extension Manifest V3** và nạp trực tiếp từ thư mục đã giải nén.

1. Mở `chrome://extensions`.
2. Bật **Developer mode** (Chế độ nhà phát triển).
3. Bấm **Load unpacked** (Tải tiện ích đã giải nén).
4. Chọn thư mục chứa `manifest.json`.

<details>
<summary><strong>PhaStudocu — nạp thư mục đã giải nén</strong></summary>

Chọn thư mục:

```text
extension/BanhMiCamPha_StudocuScribdSlideShareDownloader/BanhMiCamPha_Unzip/
```

</details>

<details>
<summary><strong>GOGi bot V1 — nạp thư mục đã giải nén</strong></summary>

Chọn thư mục:

```text
extension/GOGI_AzotaBot_Solver/GOGIAzotaSolver_Unzip/
```

</details>

## Cách sử dụng

### PhaStudocu

- Mở trang tài liệu trên Studocu, Scribd hoặc SlideShare rồi dùng popup của extension để tải hoặc xuất PDF sạch.
- Các trang hỗ trợ: `studocu.com`, `studocu.vn`, `studocu.id`, `studeersnel.nl`, `scribd.com` và `slideshare.net`.
- Cầu nối nội dung đi kèm tích hợp với `gemini.google.com`, `chatgpt.com` và `openai.com`.

### GOGi bot V1

- Không cần license key và không cần đăng nhập `gogi-bot.com`.
- Extension gọi trực tiếp Gemini API bằng API key của bạn. Không có sẵn API key nào trong bản phát hành.
- Tạo API key miễn phí tại <https://aistudio.google.com/apikey>, dán vào ô **API Key** trong popup và bấm **Lưu** trước khi giải bài.
- Extension đã bỏ quyền `identity` / `identity.email`, đồng thời xóa toàn bộ kiểm tra bản quyền phía client cùng các lời gọi `/api/verify-key` và `/api/solve`.

| Phím tắt | Hành động |
| :---: | :--- |
| `Alt + S` | Giải toàn bộ đề |
| `Alt + C` | Khoanh vùng và chụp một câu hỏi |
| `Alt + E` | Bật/tắt đánh dấu đáp án |
| `Alt + H` | Bật/tắt bảng đáp án (HUD) |
| `Esc` | Đóng HUD / hủy chụp |

## Tạo logo bằng Gemini API

Logo dự án tại [`assets/logo.png`](assets/logo.png) là ảnh PNG `512×512` được tạo từ prompt bên dưới. [`scripts/generate-logo.ps1`](scripts/generate-logo.ps1) chứa prompt dùng lại được và kết nối với Gemini API.

Khi đã cấu hình credentials Gemini, script gọi `gemini-api image` (`gemini-nano-banana-2.1`). Khi chưa có key, script tự fallback sang trình tạo ảnh Antigravity đã đăng nhập (`agy-img`) — đây là cách logo hiện tại được tạo trong môi trường này.

### Tạo logo mới

```powershell
# Cách A: dùng Gemini API key từ biến môi trường
$env:GEMINI_API_KEY = "<YOUR_GEMINI_API_KEY>"

# Cách B: lưu key bằng Gemini CLI
gemini-api configure --api-key "<YOUR_GEMINI_API_KEY>"

# Xóa logo cũ rồi tạo lại (nguồn 1024×1024 -> resize về 512×512)
Remove-Item assets\logo.png
.\scripts\generate-logo.ps1
```

Script ghi ảnh vuông vào `assets/logo.png` và in đường dẫn đầu ra. Hãy resize về `512×512` trước khi commit để repo nhẹ hơn.

<details>
<summary><strong>Prompt tạo logo</strong></summary>

```text
Square app icon logo for "CrackedGoodTool", a developer tool for AI-powered reverse engineering and open-source rebuilding of browser extensions. Dark midnight navy rounded-square background with a subtle tech grid. Centerpiece: a stylized Chrome-style extension puzzle piece splitting open along a glowing crack, with crisp code brackets { } and a bright four-point AI sparkle emerging from the crack. Neon gradient from electric cyan to violet to warm amber, clean bold vector shapes, soft glow, high contrast, symmetrical composition, modern developer branding. No text, no letters, no words, no numbers, no watermark, no extra logos, centered, flat vector icon style.
```

</details>

## Công nghệ sử dụng

| Tầng | Công nghệ |
| :--- | :--- |
| Runtime extension | Chrome Extension Manifest V3, Service Worker, Content Scripts, Main World Override |
| Giao diện | JavaScript, HTML, CSS |
| Tích hợp AI | Gemini API (`generativelanguage.googleapis.com`), cầu nối ChatGPT / OpenAI |
| Reverse engineering | Deobfuscation với AI, phân tích tĩnh và tái dựng mã nguồn |
| Branding | Tạo ảnh bằng Gemini API (`gemini-api image`, `gemini-nano-banana-2.1`) với fallback `agy-img` |

## Tệp trong repo

| Đường dẫn | Vai trò |
| :--- | :--- |
| [`README.md`](README.md) | README showcase tiếng Anh (mục đích học tập) |
| [`README_VN.md`](README_VN.md) | README showcase tiếng Việt (mục đích học tập) |
| [`assets/logo.png`](assets/logo.png) | Logo dự án hiển thị ở đầu README |
| [`scripts/generate-logo.ps1`](scripts/generate-logo.ps1) | Kết nối Gemini API để tạo lại logo, fallback `agy-img` |
| [`PhaStudocu README`](extension/BanhMiCamPha_StudocuScribdSlideShareDownloader/README.md) · [VN](extension/BanhMiCamPha_StudocuScribdSlideShareDownloader/README_VN.md) | Showcase, tính năng, cài đặt và cách dùng PhaStudocu |
| [`GOGi bot V1 README`](extension/GOGI_AzotaBot_Solver/README.md) · [VN](extension/GOGI_AzotaBot_Solver/README_VN.md) | Showcase, tính năng, cài đặt và cách dùng GOGi bot V1 |
| [`PhaStudocu manifest`](extension/BanhMiCamPha_StudocuScribdSlideShareDownloader/BanhMiCamPha_Unzip/manifest.json) | Mã nguồn PhaStudocu, file zip gốc và điểm vào Manifest V3 |
| [`GOGi bot V1 manifest`](extension/GOGI_AzotaBot_Solver/GOGIAzotaSolver_Unzip/manifest.json) | Mã nguồn GOGi bot V1, file zip gốc, hướng dẫn và điểm vào Manifest V3 |
| [`LICENSE`](LICENSE) | Giấy phép MIT |

<p align="center">
  <a href="LICENSE">Giấy phép MIT</a> · Bản quyền © 2026 npdk1
</p>
