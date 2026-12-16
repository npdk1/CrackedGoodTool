<p align="center">
  <img src="GOGIAzotaSolver_Unzip/icons/icon128.png" width="96" height="96" alt="Icon Azota Solver" />
</p>

<h1 align="center">Azota Solver</h1>

<p align="center">
  <strong>Extension Chrome giải đề Azota và bài tập bằng Gemini</strong><br />
  Rebuild từ gói GOGi bot V1 (<code>GOGI_AzotaBot_Solver</code>), đã xóa kiểm tra bản quyền, gọi trực tiếp Gemini API và viết lại thành mã nguồn mở sạch vì mục đích học tập.
</p>

<p align="center">
  <code>Chrome Extension Manifest V3</code> &nbsp;·&nbsp;
  <code>Phiên bản 1.0.0</code> &nbsp;·&nbsp;
  <code>Gemini API</code> &nbsp;·&nbsp;
  <code>Mục đích học tập</code>
</p>

<p align="center">
  <a href="README.md">English</a> &nbsp;·&nbsp;
  <strong>Tiếng Việt</strong> &nbsp;·&nbsp;
  <a href="../../README_VN.md">← CrackedGoodTool</a>
</p>

## Showcase

Cảm ơn [@nomeme921 trên TikTok](https://www.tiktok.com/@nomeme921) đã showcase tool này. Azota Solver trước đây là GOGi bot V1.

## Tổng quan

Azota Solver (tên gốc GOGi bot V1) là extension Manifest V3 được rebuild từ gói `GOGI_AzotaBot_Solver`. Tool đọc trang đề thi hoặc bài tập đang mở, hoặc một câu hỏi bạn khoanh vùng, gửi thẳng tới Gemini API rồi hiển thị đáp án trong bảng HUD trên trang kèm chấm đánh dấu đáp án đúng.

Bản gốc yêu cầu license key và gửi request qua `gogi-bot.com`. Ở bản rebuild này, tôi đã xóa kiểm tra bản quyền phía client, luồng đăng nhập, các lời gọi `/api/verify-key` và `/api/solve`, quyền `identity` và API key nhúng sẵn. Mã nguồn rebuild nằm trong [`GOGIAzotaSolver_Unzip/`](GOGIAzotaSolver_Unzip/manifest.json); file nén gốc được giữ tại [`GOGIAzotaSolver.zip`](GOGIAzotaSolver.zip) để tham khảo.

## Trang web hỗ trợ

Azota là mục tiêu chính, có bộ selector riêng (`.azota-circle`, `.azota-opts` và bố cục nút đáp án kiểu Azota).

Với các trang quiz hoặc đề thi khác, mã nguồn không hardcode danh sách domain cố định. Manifest chạy trên `<all_urls>`, và `content.js` dùng bộ quét DOM tổng quát để tìm:

- tiêu đề câu hỏi như `Câu 1`, `Bài 1`, `Question 1`;
- tiêu đề phần như `Phần I`, `Part I`;
- các container thường gặp (`.question-item`, `.item-question`, `.box-cau-hoi`, `.card-question`, `[data-question-id]`, `.quiz-item`, `.view-question`, `.que`);
- nội dung KaTeX, MathJax, iframe cùng origin và Shadow DOM mở.

Trang nào dùng một trong các cấu trúc trên đều quét được bằng `Alt + S`.

Tính năng `Alt + C` hoạt động theo cách khác: nó chụp một vùng màn hình, nên bạn vẫn giải được một câu trên bất kỳ trang `http(s)` thông thường nào kể cả khi bộ quét toàn trang không nhận ra bố cục. Các trang nội bộ như `chrome://` không cho extension truy cập.

## Tính năng

- Giải toàn bộ đề (`Alt + S`): đọc trực tiếp nội dung trang và DOM (kể cả nội dung thường phải xem qua F12) rồi giải lần lượt từng câu trong đề.
- Chụp một câu hỏi (`Alt + C`): kéo khung chọn để chụp đúng một câu và chỉ giải câu đó.
- Đánh dấu đáp án (`Alt + E`): vẽ một chấm nhỏ bên cạnh đáp án đúng, có ba màu: xanh mặc định, trắng xám và đen nhám.
- Bảng đáp án HUD (`Alt + H`): ẩn hoặc hiện bảng đáp án trên trang. `Esc` đóng HUD hoặc hủy chụp.
- Chế độ Nhanh và Chuyên sâu: chọn **Nhanh (Khuyên dùng)** để xử lý nhanh, hoặc **Chuyên sâu (Kỹ hơn)** cho câu khó.
- Gọi trực tiếp `generativelanguage.googleapis.com` bằng API key của bạn, tự chuyển sang model Gemini Flash khác khi model trước lỗi hoặc quá thời gian.
- Không có API key nào được nhúng sẵn. Dán key miễn phí từ [Google AI Studio](https://aistudio.google.com/apikey) vào tab **Cấu hình & API** rồi lưu lại.
- Popup có nút chuyển giao diện Sáng/Tối, bật/tắt đánh dấu đáp án, bật/tắt HUD, tín hiệu đang tra bài và nút **Xóa bộ nhớ đệm đáp án cũ (Clear Cache)**.

## Những gì đã rebuild

| Hành vi bản gốc | Trong bản rebuild này |
| :--- | :--- |
| Kiểm tra license key và đăng nhập qua `gogi-bot.com` | Đã xóa. Không cần license key, không cần đăng nhập. |
| Lời gọi `/api/verify-key` và `/api/solve` | Đã xóa. Request đi trực tiếp tới Gemini API. |
| API key mặc định nhúng sẵn | Đã xóa (`DEFAULT_API_KEY = ""`). Người dùng tự nhập key trong popup. |
| Quyền `identity`, `identity.email` | Đã xóa khỏi `manifest.json` |
| Mã nguồn đóng gói / minify | Đã giải nén, giải mã và rebuild thành các module dễ đọc |

## Cài đặt

1. Mở `chrome://extensions`.
2. Bật **Developer mode** (Chế độ nhà phát triển).
3. Bấm **Load unpacked** (Tải tiện ích đã giải nén).
4. Chọn thư mục [`GOGIAzotaSolver_Unzip/`](GOGIAzotaSolver_Unzip/manifest.json) (thư mục chứa `manifest.json`).

## Cách sử dụng

1. Tạo API key Gemini miễn phí tại <https://aistudio.google.com/apikey>.
2. Mở popup extension (giao diện vẫn ghi **GOGi bot V1**) và chuyển sang tab **Cấu hình & API**.
3. Dán key vào ô **API Key** rồi bấm **Lưu**.
4. Mở trang đề thi hoặc bài tập.
5. Bấm `Alt + S` để giải toàn bộ đề, hoặc `Alt + C` để chụp một câu hỏi.
6. Bấm `Alt + H` để bật/tắt bảng đáp án HUD, `Alt + E` để bật/tắt đánh dấu đáp án và `Esc` để đóng HUD hoặc hủy chụp.

| Phím tắt | Hành động |
| :---: | :--- |
| `Alt + S` | Giải toàn bộ đề (Tra Nhanh Cả Bài) |
| `Alt + C` | Khoanh vùng và chụp một câu hỏi (Chụp 1 Câu) |
| `Alt + E` | Bật/tắt đánh dấu đáp án (Đánh dấu đáp án) |
| `Alt + H` | Bật/tắt bảng đáp án HUD (Bảng Đáp Án) |
| `Esc` | Đóng HUD / hủy chụp |

## Bản đồ tệp

| Đường dẫn | Vai trò |
| :--- | :--- |
| `GOGIAzotaSolver_Unzip/manifest.json` | Điểm vào Manifest V3 (v1.0.0); quyền chỉ gồm `activeTab`, `tabs`, `storage` |
| `GOGIAzotaSolver_Unzip/background.js` | Service worker; gọi Gemini API, danh sách model failover, dựng prompt, cache đáp án |
| `GOGIAzotaSolver_Unzip/content.js` | Content script; đọc đề, overlay chụp câu, đánh dấu đáp án, HUD và phím tắt |
| `GOGIAzotaSolver_Unzip/page_override.js` | Script override ở main world, inject từ `document_start` vào mọi frame |
| `GOGIAzotaSolver_Unzip/popup.html`, `popup.js` | Giao diện popup; lưu API key, nút giải, chế độ tra bài, công tắc, giao diện, xóa cache |
| `GOGIAzotaSolver_Unzip/icons/` | Icon extension (16 / 32 / 48 / 128 px) |
| `GOGIAzotaSolver_Unzip/HUONG_DAN_SU_DUNG.txt` | Hướng dẫn sử dụng nhanh bằng tiếng Việt |
| `GOGIAzotaSolver.zip` | File nén gốc giữ lại để tham khảo |

## Công nghệ sử dụng

| Tầng | Công nghệ |
| :--- | :--- |
| Runtime extension | Chrome Extension Manifest V3, Service Worker, Content Scripts, Main World Override |
| Giao diện | JavaScript, HTML, CSS |
| Tích hợp AI | Gemini API (`generativelanguage.googleapis.com/v1beta/models`) với failover model Flash |
| Lưu trữ | `chrome.storage` cho API key người dùng nhập và cài đặt |
| Reverse engineering | Deobfuscation với AI và tái dựng mã nguồn |

## Xử lý sự cố

- Lỗi mạng: kiểm tra `generativelanguage.googleapis.com` có bị chặn không. Thử đổi DNS hoặc dùng VPN nếu cần.
- Key không hợp lệ hoặc hết quota: tạo key mới tại <https://aistudio.google.com/apikey>, dán lại vào popup rồi bấm **Lưu**.
- Đáp án cũ: bấm **Xóa bộ nhớ đệm đáp án cũ (Clear Cache)** trong tab **Cấu hình & API**.
- Không có key nhúng sẵn: repo này cố ý không kèm API key, bạn phải dùng key của riêng mình.

## Mục đích học tập

Bản rebuild này được công bố chỉ nhằm mục đích học tập và nghiên cứu. Tôi dùng nó để tìm hiểu về reverse engineering, cách loại bỏ kiểm tra bản quyền phía client, kiến trúc Chrome extension và tái dựng mã nguồn với sự hỗ trợ của AI. Dự án không nhằm mục đích thương mại hay gian lận trong kỳ thi thật. Mọi thương hiệu và nội dung gốc thuộc về chủ sở hữu tương ứng.

## Ghi công

- Rebuild và crack: [npdk1](https://github.com/npdk1). Discord: `@npdk1`
- Showcase: [@nomeme921 trên TikTok](https://www.tiktok.com/@nomeme921)
- Extension gốc: GOGi bot V1 thuộc về tác giả gốc. Repo này giữ bản rebuild để học tập và nghiên cứu.

## Giấy phép

[MIT](../../LICENSE) · Bản quyền © 2026 npdk1
