# Hướng dẫn cài đặt Extension

Hướng dẫn cài đặt thủ công các extension trong thư mục `extension/` bằng **Developer mode** (Chế độ nhà phát triển). Không cần cài từ Chrome Web Store và không cần license key.

## Yêu cầu

- Trình duyệt nhân Chromium: **Chrome**, **Edge**, **Cốc Cốc**, **Brave** hoặc **Chromium** bản mới (hỗ trợ Manifest V3).
- Đã tải repo về máy:
  - Tải ZIP: vào repo → **Code** → **Download ZIP** → giải nén.
  - Hoặc dùng git:

    ```bash
    git clone https://github.com/npdk1/CrackedGoodTool.git
    ```

## Các bước cài đặt

1. Mở thư mục `extension/` trong repo vừa giải nén.
2. Mở trình duyệt và nhập địa chỉ quản lý extension:

   | Trình duyệt | Địa chỉ |
   | :--- | :--- |
   | Chrome | `chrome://extensions` |
   | Edge | `edge://extensions` |
   | Cốc Cốc | `coccoc://extensions` |
   | Brave | `brave://extensions` |

3. Bật công tắc **Developer mode** (Chế độ nhà phát triển) ở góc trên bên phải.
4. Bấm **Load unpacked** (Tải tiện ích đã giải nén).
5. Chọn thư mục nguồn tương ứng bên dưới — thư mục phải chứa trực tiếp file `manifest.json`:

   | Tool | Thư mục cần chọn |
   | :--- | :--- |
   | **BanhMiCamPha Studocu Scribd SlideShare Downloader** | `extension/BanhMiCamPha_StudocuScribdSlideShareDownloader/BanhMiCamPha_Unzip/` |
   | **Azota Solver** (GOGi bot V1) | `extension/GOGI_AzotaBot_Solver/GOGIAzotaSolver_Unzip/` |

6. Bấm biểu tượng mảnh ghép (Extensions) trên thanh công cụ và **ghim** (pin) extension để dễ mở popup.
7. Mở lại tab đang dùng (hoặc nhấn `F5`) để content script hoạt động.

> **Lưu ý:** Không chọn file `.zip` và không chọn thư mục cha bên ngoài. Nếu giải nén bị lồng thư mục (ví dụ `CrackedGoodTool-main/CrackedGoodTool-main/...`), hãy mở đúng thư mục chứa `manifest.json`.

## Cấu hình sau khi cài

### BanhMiCamPha Studocu Scribd SlideShare Downloader

- Không cần cấu hình thêm.
- Mở trang tài liệu trên Studocu, Scribd hoặc SlideShare → mở popup để tải PDF hoặc dùng các nút trong popup.

### Azota Solver

- Extension **không kèm API key**. Bạn cần tự tạo key miễn phí tại <https://aistudio.google.com/apikey>.
- Mở popup extension (giao diện vẫn ghi **GOGi bot V1**) → tab **Cấu hình & API** → dán key vào ô **API Key** → bấm **Lưu**.
- Mở trang đề thi/bài tập và dùng phím tắt: `Alt + S` giải cả đề, `Alt + C` chụp một câu, `Alt + E` bật/tắt đánh dấu đáp án, `Alt + H` bật/tắt HUD, `Esc` đóng HUD/hủy chụp.

## Cập nhật và gỡ cài đặt

- **Cập nhật:** chạy `git pull` (hoặc tải lại ZIP mới), sau đó vào trang quản lý extension và bấm nút **Reload** (mũi tên xoay) trên từng extension.
- **Gỡ cài đặt:** vào trang quản lý extension → bấm **Remove** trên extension cần xóa.

## Xử lý sự cố

- **Không thấy nút Load unpacked:** kiểm tra đã bật **Developer mode** chưa.
- **Báo lỗi khi tải extension:** kiểm tra thư mục được chọn có chứa trực tiếp `manifest.json` không.
- **Extension không chạy trên trang đang mở:** nhấn `F5` để tải lại trang; extension không thể chạy trên các trang nội bộ như `chrome://`.
- **Azota Solver báo lỗi mạng / key:** kiểm tra key đã lưu đúng chưa, còn quota không, và `generativelanguage.googleapis.com` có bị chặn không.

[← Về danh sách tool](../README_VN.md) · [English README](../README.md)
