<p align="center">
  <img src="BanhMiCamPha_Unzip/icon128.png" width="96" height="96" alt="Icon PhaStudocu" />
</p>

<h1 align="center">PhaStudocu</h1>

<p align="center">
  <strong>Công cụ tải tài liệu Studocu, Scribd &amp; SlideShare và xuất PDF sạch</strong> — giải nén từ gói <code>BanhMiCamPha</code>, rebuild thành mã nguồn mở dễ đọc và công bố vì mục đích học tập.
</p>

<p align="center">
  <code>Chrome Extension Manifest V3</code> &nbsp;·&nbsp;
  <code>Phiên bản 2.0.0</code> &nbsp;·&nbsp;
  <code>Studocu · Scribd · SlideShare</code> &nbsp;·&nbsp;
  <code>Mục đích học tập</code>
</p>

<p align="center">
  <a href="README.md">English</a> &nbsp;·&nbsp;
  <strong>Tiếng Việt</strong> &nbsp;·&nbsp;
  <a href="../../README_VN.md">← CrackedGoodTool</a>
</p>

## Showcase

PhaStudocu được showcase từ **[@ngocchien5170 trên TikTok](https://www.tiktok.com/@ngocchien5170)**.

## Tổng quan

**PhaStudocu** là extension trình duyệt Manifest V3 được rebuild từ gói `BanhMiCamPha_StudocuScribdSlideShareDownloader`. Extension giúp tải tài liệu từ Studocu, Scribd và SlideShare, dàn trang thành PDF sạch sẵn sàng in, xóa watermark, quảng cáo và làm mờ trên trang tài liệu, đồng thời gửi ngữ cảnh trang hoặc tài liệu sang Gemini hay ChatGPT ngay từ popup.

Mã nguồn đã rebuild nằm trong [`BanhMiCamPha_Unzip/`](BanhMiCamPha_Unzip/manifest.json). File nén gốc được giữ tại [`BanhMiCamPha.zip`](BanhMiCamPha.zip) để tham khảo và đối chiếu.

## Tính năng

- **Tải tài liệu** — tải tài liệu từ Studocu, Scribd và SlideShare rồi xuất thành PDF sạch với bố cục in tự động.
- **Trình xem & xóa watermark** — mở chế độ xem tích hợp để xem file tài liệu không còn watermark, quảng cáo, banner premium hay trang bị làm mờ.
- **Inject script riêng cho từng nền tảng** — script PDF và unblur riêng cho Studocu, Scribd và SlideShare.
- **Quy trình PDF tự động cho Studocu** — background service worker tự inject lại script PDF Studocu sau khi trang reload, giúp hoàn tất quy trình tải ngay cả khi popup đã đóng.
- **Tab Ask AI** — bộ prompt dựng sẵn để hỏi về tài liệu hoặc trang hiện tại, tóm tắt trang, dịch trang sang tiếng Việt và lấy ý chính hoặc điểm thi trọng tâm.
- **Cầu nối nội dung AI** — inject cầu nối ngữ cảnh tài liệu/trang vào `gemini.google.com`, `chatgpt.com` và `openai.com`.
- **Tiện ích popup** — chuyển ngôn ngữ Việt/Anh, giao diện sáng/tối, mở cửa sổ rời, cài đặt cá nhân hóa và liên kết nhanh tới Studocu VN, Scribd, SlideShare và 1.1.1.1.
- **Giao diện đa ngôn ngữ** — dùng `_locales/` kết hợp `translations.js`.

## Trang web hỗ trợ

| Dịch vụ | Host |
| :--- | :--- |
| **Studocu** | `studocu.com`, `studocu.vn`, `studocu.id`, `studeersnel.nl`, `doc-assets.studocu.com` |
| **Scribd** | `scribd.com` |
| **SlideShare** | `slideshare.net` |
| **Cầu nối AI** | `gemini.google.com`, `chatgpt.com`, `openai.com` |

## Những gì đã rebuild

- Manifest V3 `2.0.0` sạch với quyền được giới hạn đúng phạm vi: `tabs`, `cookies`, `scripting`, `activeTab`, `storage`, `clipboardWrite` và host permissions chỉ cho các trang tài liệu/AI được hỗ trợ.
- Các module tách biệt, dễ đọc: background service worker, content script, inject script theo nền tảng, bridge AI, giao diện popup, bản dịch và style trình xem.
- Cây mã nguồn rebuild đặt trong `BanhMiCamPha_Unzip/`; file nén gốc được giữ bên cạnh tại `BanhMiCamPha.zip`.

## Cài đặt

1. Mở `chrome://extensions`.
2. Bật **Developer mode** (Chế độ nhà phát triển).
3. Bấm **Load unpacked** (Tải tiện ích đã giải nén).
4. Chọn thư mục [`BanhMiCamPha_Unzip/`](BanhMiCamPha_Unzip/manifest.json) (thư mục chứa `manifest.json`).

## Cách sử dụng

1. Mở một trang tài liệu trên Studocu, Scribd hoặc SlideShare.
2. Mở popup **PhaStudocu**.
3. Ở tab **Tải Tài Liệu**, bấm **Tải File PDF** để tải hoặc in tài liệu thành PDF sạch.
4. Bấm **Xem file & Xóa Watermark** để mở chế độ xem đã xóa watermark, quảng cáo và làm mờ.
5. Chuyển sang tab **Ask AI** để hỏi về tài liệu/trang, tóm tắt, dịch sang tiếng Việt hoặc lấy ý chính.
6. Mở `gemini.google.com` hoặc `chatgpt.com` để dùng cầu nối ngữ cảnh tài liệu/trang đã được inject.

## Bản đồ tệp

| Đường dẫn | Vai trò |
| :--- | :--- |
| `BanhMiCamPha_Unzip/manifest.json` | Điểm vào Manifest V3 (`PhaStudocu` v2.0.0) |
| `BanhMiCamPha_Unzip/background.js` | Service worker; tiếp tục quy trình PDF Studocu tự động sau khi tab reload |
| `BanhMiCamPha_Unzip/content.js` | Content script cho trang Studocu, Scribd và SlideShare |
| `BanhMiCamPha_Unzip/inject_studocu_pdf.js` | Inject script tạo PDF / dàn trang in cho Studocu |
| `BanhMiCamPha_Unzip/inject_scribd_pdf.js` | Inject script xuất PDF cho Scribd |
| `BanhMiCamPha_Unzip/inject_slideshare_pdf.js` | Inject script xuất PDF cho SlideShare |
| `BanhMiCamPha_Unzip/inject_scribd_unblur.js` | Inject script unblur / dọn banner premium cho Scribd |
| `BanhMiCamPha_Unzip/inject_slideshare_unblur.js` | Inject script unblur / dọn promo cho SlideShare |
| `BanhMiCamPha_Unzip/gemini_bridge.js` | Cầu nối nội dung cho `gemini.google.com` |
| `BanhMiCamPha_Unzip/chatgpt_bridge.js` | Cầu nối nội dung cho `chatgpt.com` / `openai.com` |
| `BanhMiCamPha_Unzip/popup.html`, `popup.js`, `popup.css` | Giao diện popup, tab tải/AI, cài đặt, giao diện sáng tối, đổi ngôn ngữ |
| `BanhMiCamPha_Unzip/translations.js` | Chuỗi dịch cho popup |
| `BanhMiCamPha_Unzip/viewer_styles.css` | Style trình xem trong trang |
| `BanhMiCamPha_Unzip/_locales/` | Thông điệp bản địa hóa của extension |
| `BanhMiCamPha.zip` | File nén gốc giữ lại để tham khảo |

## Công nghệ sử dụng

| Tầng | Công nghệ |
| :--- | :--- |
| Runtime extension | Chrome Extension Manifest V3, Service Worker, Content Scripts, `chrome.scripting` |
| Giao diện | JavaScript, HTML, CSS |
| Nền tảng tài liệu | Studocu / Studeersnel, Scribd, SlideShare |
| Tích hợp AI | Cầu nối web Gemini, cầu nối web ChatGPT / OpenAI |
| Reverse engineering | Deobfuscation với AI và tái dựng mã nguồn |

## Mục đích học tập

Extension rebuild này được công bố **chỉ nhằm mục đích học tập và nghiên cứu**. Đây là tài liệu nghiên cứu về reverse engineering, kiến trúc browser extension, inject script vào trang và tái dựng mã nguồn với sự hỗ trợ của AI. Dự án không nhằm mục đích thương mại hay phân phối lại dịch vụ gốc. Mọi thương hiệu và nội dung gốc thuộc về chủ sở hữu tương ứng.

## Ghi công

- **Rebuild / duy trì:** [npdk1](https://github.com/npdk1) · Discord: `@npdk1`
- **Showcase:** [@ngocchien5170 trên TikTok](https://www.tiktok.com/@ngocchien5170)
- **Extension gốc:** PhaStudocu / `BanhMiCamPha` thuộc về tác giả gốc. Repo này giữ bản rebuild để học tập và nghiên cứu.

## Giấy phép

[MIT](../../LICENSE) · Bản quyền © 2026 npdk1
