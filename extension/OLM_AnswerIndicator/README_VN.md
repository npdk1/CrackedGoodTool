<p align="center">
  <img src="OLMAnswerIndicator_Unzip/icons/icon-128.png" width="96" height="96" alt="Icon OLM Answer Indicator" />
</p>

<h1 align="center">OLM Answer Indicator</h1>

<p align="center">
  <strong>Extension Chrome hiển thị chấm chỉ đáp án đúng trên OLM.vn, eNetStudy và QLMS</strong><br />
  Rebuild từ gói <code>olm-answer-indicator-free-v2.5.19-source</code>, đã xóa sạch kiểm tra bản quyền và đăng nhập, đổi toàn bộ định danh bị obfuscate thành tên có nghĩa và format lại mã nguồn sạch vì mục đích học tập.
</p>

<p align="center">
  <code>Chrome Extension Manifest V3</code> &nbsp;·&nbsp;
  <code>Phiên bản 2.5.19</code> &nbsp;·&nbsp;
  <code>OLM.vn · eNetStudy · QLMS</code> &nbsp;·&nbsp;
  <code>Mục đích học tập</code>
</p>

<p align="center">
  <a href="README.md">English</a> &nbsp;·&nbsp;
  <strong>Tiếng Việt</strong> &nbsp;·&nbsp;
  <a href="../../README_VN.md">← CrackedGoodTool</a>
</p>

## Showcase

Cảm ơn [@tr_stm3br0 trên TikTok](https://www.tiktok.com/@tr_stm3br0) đã showcase tool này.

## Tổng quan

OLM Answer Indicator là extension Manifest V3 được rebuild từ gói `olm-answer-indicator-free-v2.5.19-source`. Khi bạn làm bài tập hoặc bài thi trên OLM.vn, eNetStudy hoặc QLMS (hocsinh.qlms.vn), tool đặt một chấm nhỏ hoặc badge cạnh đáp án đúng, và có thể tự động chọn đáp án qua nút **⚡ Tự làm** ngay trên trang.

Mã nguồn rebuild nằm trong [`OLMAnswerIndicator_Unzip/`](OLMAnswerIndicator_Unzip/manifest.json). Bộ file y hệt được đóng gói tại [`OLMAnswerIndicator.zip`](OLMAnswerIndicator.zip) để tải một file và nạp thẳng vào Chrome.

Bản rebuild đã gỡ bỏ hoàn toàn kiểm tra bản quyền/đăng nhập phía client: không cần license key, không xác thực tài khoản, không gọi server của người bán. Cài là dùng được ngay. Dữ liệu đáp án do máy chủ giải bài do bạn tự dựng cung cấp qua `serverUrl` trong popup, xem phần [Máy chủ giải bài](#máy-chủ-giải-bài).

## Trang web hỗ trợ

| Trang | Host | Ghi chú |
| :--- | :--- | :--- |
| OLM.vn | `*.olm.vn` | Trắc nghiệm một đáp án, nhiều đáp án, điền khuyết, kéo thả, nối cặp, sắp xếp, đúng/sai dạng bảng, câu hỏi tổ hợp/advance và câu hỏi PDF |
| eNetStudy | `*.enetstudy.vn`, `partner.olm.vn` | Dùng chung engine hiển thị với OLM |
| QLMS | `*.qlms.vn` (vd `hocsinh.qlms.vn`) | Bắt response API bài tập/đề thi để đọc câu hỏi |

Content script chạy ở `document_start` trên mọi frame; `inpage.js` được inject vào MAIN world của trang.

## Tính năng

- **Chấm đáp án đúng**: chấm màu (`.olm-green-dot`, mặc định `#10b981`, 8px, có hiệu ứng nhấp nháy) hoặc badge cạnh đáp án đúng cho mọi loại câu hỏi mà máy chủ giải bài trả về.
- **Pill nổi trên trang**: pill kéo được (`OLM Helper: SẴN SÀNG`) kèm nút **⚡ Tự làm**. Bấm vào sẽ mở hộp thoại tự làm: điểm mục tiêu (10 / 9 / 8), thời gian (Nộp ngay, 3 phút, 11 phút, 15 phút hoặc tự nhập số giây) và ô tự động bấm nộp bài.
- **Khiên bảo vệ thi cử**: giả lập `document.hidden`, `visibilityState`, `hasFocus()` và `fullscreenElement` để trang tưởng bạn vẫn đang ở tab đó, đồng thời mở khóa copy, bôi đen, chuột phải và phím tắt.
- **Chế độ tàng hình (boss key)**: ẩn toàn bộ chấm, badge và pill; pill thu lại thành vùng chạm gần như vô hình cho tới khi bật lại.
- **Hook mạng**: bọc `fetch` và `XMLHttpRequest` để đọc response bài tập/đề thi QLMS và payload câu hỏi OLM, giải mã JWT `qiLmsWebToken` để lấy mã học sinh, mã trường và username.
- **Popup** (`popup/popup.html`): trạng thái đồng bộ tài khoản, cài đặt hiển thị (bật chấm, nhấp nháy, cỡ chấm 6/8/10/12px, màu chấm xanh lá/xanh dương/cam/hồng), công tắc khiên (chống soi tab, mở khóa copy), bảng phím tắt và ô nhập địa chỉ máy chủ giải bài.
- **Mọi cài đặt lưu trong `chrome.storage`**, đồng bộ giữa popup, content script và page script.

### Phím tắt

| Phím | Hành động |
| :---: | :--- |
| `Alt + X` / `Alt + H` / `F9` / `Ctrl + Shift + X` / `Ctrl + Shift + H` | Bật/tắt chế độ tàng hình (boss key) — ẩn hoặc hiện chấm, badge và pill |
| `Alt + S` / `Ctrl + Shift + S` | Bật/tắt toàn bộ tiện ích trên trang |
| `Esc` | Đóng hộp thoại tự làm / dừng đếm ngược tự nộp |
| `Alt + Q` / `Ctrl + Shift + Q` | Dừng khẩn cấp khi đang tự làm bài |

## Những gì đã rebuild

| Hành vi bản gốc | Trong bản rebuild này |
| :--- | :--- |
| Kiểm tra bản quyền và đăng nhập qua server người bán (`/api/extension/check-license`) | Đã xóa. Không license key, không đăng nhập, không xác thực tài khoản. Mở trang nào cũng chạy ngay. |
| `licenseState` khởi tạo chưa kích hoạt và chờ username đã đăng nhập | Khởi tạo sẵn `licensed: true` với token miễn phí `free-open-source`; `checkLicense()` chỉ cố đọc username để điền vào payload. |
| Các nhánh chặn hiển thị/pill/tự làm khi `!licenseState.licensed` | Đã xóa, kèm trạng thái pill "Chưa kích hoạt" và các cảnh báo kích hoạt qua Zalo. |
| Định danh bị obfuscate (`_0x…`) trong toàn bộ script | Đổi thành tên có nghĩa: 2.109 id trong `inpage.js`, cùng toàn bộ id `_0x…` trong `background.js`, `content.js` và `popup.js`. |
| Format bị nén / dồn dòng | Beautify thụt lề 2 space; token stream và cấu trúc scope đã được kiểm tra khớp bản gốc trước khi gỡ license. |

## Cài đặt

1. Mở `chrome://extensions`.
2. Bật **Developer mode** (Chế độ nhà phát triển).
3. Bấm **Load unpacked** (Tải tiện ích đã giải nén).
4. Chọn thư mục [`OLMAnswerIndicator_Unzip/`](OLMAnswerIndicator_Unzip/manifest.json) (thư mục chứa `manifest.json`), hoặc giải nén `OLMAnswerIndicator.zip` rồi chọn thư mục vừa giải nén.

File zip có `manifest.json` nằm ngay ở gốc, nên chỉ cần giải nén ra một thư mục là nạp được luôn — không bị lồng thư mục con.

## Cách sử dụng

1. Sau khi cài, mở một trang bài tập hoặc đề thi trên OLM.vn, eNetStudy hoặc QLMS rồi tải lại trang (`F5`).
2. Pill **OLM Helper: SẴN SÀNG** hiện ở góc màn hình. Kéo để di chuyển.
3. Bấm vào pill để bật/tắt chế độ tàng hình, hoặc nhấn `Alt + X` / `F9`.
4. Bấm **⚡ Tự làm** để mở hộp thoại tự làm, chọn điểm mục tiêu và thời gian, rồi bấm **BẮT ĐẦU CHỌN**.
5. Dùng popup để chỉnh cỡ chấm, màu chấm, hiệu ứng nhấp nháy, khiên chống soi tab/mở khóa copy và địa chỉ máy chủ giải bài.

## Máy chủ giải bài

Logic giải đáp án không nhúng trong client. Page script gọi các endpoint sau trên `serverUrl` bạn nhập trong popup:

- `POST /api/extension/solve` — nhận `username`, `token`, `questions`, `quiz_ids`, `id_category`, `id_subject`, `url`, `platform` và trả về `answers` để vẽ chấm/badge.
- `POST /api/extension/auto-solve-plan` — nhận dữ liệu tương tự cùng `target_score` và `duration`, trả về danh sách `steps` (click/chọn) cho hộp thoại tự làm.

Repo này không kèm sẵn máy chủ nào. Không có `serverUrl` thì khiên bảo vệ và pill vẫn hoạt động, nhưng sẽ không vẽ chấm đáp án.

## Bản đồ tệp

| Đường dẫn | Vai trò |
| :--- | :--- |
| `OLMAnswerIndicator_Unzip/manifest.json` | Điểm vào Manifest V3 (v2.5.19); quyền `storage`, `activeTab`, `tabs`; content script cho OLM / eNetStudy / QLMS và `inpage.js` ở MAIN world |
| `OLMAnswerIndicator_Unzip/background.js` | Service worker; chuyển tiếp request API tới `serverUrl` đã cấu hình (`PROXY_API`), lưu tài khoản và trả license "free" cục bộ |
| `OLMAnswerIndicator_Unzip/content.js` | Content script ở isolated world; inject `inpage.js`, nhận diện username/token trên OLM và QLMS, chuyển tiếp config và bridge request, xử lý phím tắt toàn cục |
| `OLMAnswerIndicator_Unzip/inpage.js` | Script ở MAIN world; khiên chống soi, hook mạng, đọc câu hỏi, đánh dấu đáp án cho mọi loại câu hỏi, pill, tự làm bài, tự nộp |
| `OLMAnswerIndicator_Unzip/popup/popup.html`, `popup.js` | Giao diện popup; trạng thái tài khoản, cài đặt hiển thị/khiên, bảng phím tắt, ô nhập máy chủ giải bài |
| `OLMAnswerIndicator_Unzip/icons/` | Icon extension (16 / 48 / 128 px) |
| `OLMAnswerIndicator.zip` | Cùng bộ file, đóng gói với `manifest.json` ở gốc zip để tải một file |

## Công nghệ sử dụng

| Tầng | Công nghệ |
| :--- | :--- |
| Runtime extension | Chrome Extension Manifest V3, Service Worker, Content Scripts, script inject MAIN world |
| Giao diện | JavaScript thuần, HTML, CSS |
| Lưu trữ | `chrome.storage.local` cho config, tài khoản và địa chỉ máy chủ giải bài |
| Mạng | Hook `fetch`, `XMLHttpRequest`, cầu `window.postMessage` giữa trang và content script |
| Reverse engineering | Deobfuscation với AI, đổi tên định danh, beautify, gỡ kiểm tra bản quyền phía client |

## Xử lý sự cố

- **Không hiện chấm đáp án**: kiểm tra popup đã nhập `serverUrl` trỏ tới máy chủ giải bài chưa, và trang phải chạy HTTPS (hoặc máy chủ hỗ trợ HTTPS) để cầu nối gọi được.
- **Không thấy pill**: tải lại trang; content script chỉ chạy trên `*.olm.vn`, `*.enetstudy.vn`, `*.qlms.vn` và `partner.olm.vn` (không chạy trên trang `chrome://` hay trình xem tài liệu).
- **Extension không tải được**: kiểm tra thư mục được chọn có chứa trực tiếp `manifest.json` hay không.
- **Phím tắt không có tác dụng**: bấm vào trang một lần để trang có focus bàn phím rồi thử lại.

## Mục đích học tập

Bản rebuild này được công bố chỉ nhằm mục đích học tập và nghiên cứu. Tôi dùng nó để tìm hiểu về reverse engineering, cách loại bỏ kiểm tra bản quyền phía client, kiến trúc Chrome extension và tái dựng mã nguồn với sự hỗ trợ của AI. Dự án không nhằm mục đích thương mại hay gian lận trong kỳ thi thật. Mọi thương hiệu và nội dung gốc thuộc về chủ sở hữu tương ứng.

## Ghi công

- Rebuild, deobfuscate và crack: [npdk1](https://github.com/npdk1). Discord: `@npdk1`
- Showcase: [@tr_stm3br0 trên TikTok](https://www.tiktok.com/@tr_stm3br0)
- Extension gốc: OLM Answer Indicator thuộc về tác giả gốc. Repo này giữ bản rebuild để học tập và nghiên cứu.

## Giấy phép

[MIT](../../LICENSE) · Bản quyền © 2026 npdk1
