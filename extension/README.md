# Hướng dẫn cài đặt extension

Các extension trong thư mục `extension/` được cài thủ công bằng Developer mode (Chế độ nhà phát triển). Bạn không cần cài từ Chrome Web Store và không cần license key.

## Yêu cầu

- Trình duyệt nhân Chromium bản mới, hỗ trợ Manifest V3: Chrome, Edge, Cốc Cốc, Brave hoặc Chromium.
- Chỉ cần tải file `.zip` của tool muốn cài. Không cần dùng git hay clone gì cả.

## Các bước cài đặt

1. Chọn tool và vào đúng thư mục của nó trên GitHub:

   | Tool | Thư mục | File cần tải |
   | :--- | :--- | :--- |
   | **BanhMiCamPha Studocu Scribd SlideShare Downloader** | [`extension/BanhMiCamPha_StudocuScribdSlideShareDownloader/`](BanhMiCamPha_StudocuScribdSlideShareDownloader/) | `BanhMiCamPha.zip` |
   | **Azota Solver** (GOGi bot V1) | [`extension/GOGI_AzotaBot_Solver/`](GOGI_AzotaBot_Solver/) | `GOGIAzotaSolver.zip` |

2. Bấm vào file `.zip` rồi bấm **Download raw file** (nút tải xuống ở góc trên bên phải) để tải về máy.
3. Giải nén file `.zip` ra một thư mục riêng, bằng cách chuột phải vào file rồi chọn **Extract All...** (Extract to folder). Mở thư mục vừa giải nén ra, bạn phải thấy file `manifest.json` nằm trực tiếp bên trong.
4. Mở trình duyệt và nhập địa chỉ quản lý extension:

   | Trình duyệt | Địa chỉ |
   | :--- | :--- |
   | Chrome | `chrome://extensions` |
   | Edge | `edge://extensions` |
   | Cốc Cốc | `coccoc://extensions` |
   | Brave | `brave://extensions` |

5. Bật công tắc **Developer mode** (Chế độ nhà phát triển) ở góc trên bên phải.
6. Bấm **Load unpacked** (Tải tiện ích đã giải nén) rồi chọn thư mục vừa giải nén ở bước 3.
7. Bấm biểu tượng mảnh ghép (Extensions) trên thanh công cụ rồi ghim extension để mở popup cho nhanh.
8. Tải lại tab đang dùng (hoặc nhấn `F5`) để content script hoạt động.

> Lưu ý: Không chọn file `.zip` và không chọn thư mục cha bên ngoài. Nếu giải nén bị lồng thư mục (ví dụ `BanhMiCamPha/BanhMiCamPha/manifest.json`), hãy mở dần vào trong rồi chọn đúng thư mục chứa trực tiếp `manifest.json`.

## Cấu hình sau khi cài

### BanhMiCamPha Studocu Scribd SlideShare Downloader

Không cần cấu hình thêm. Mở trang tài liệu trên Studocu, Scribd hoặc SlideShare rồi mở popup để tải PDF hoặc dùng các nút trong popup.

### Azota Solver

Extension không kèm API key. Bạn cần tự tạo key miễn phí tại <https://aistudio.google.com/apikey>.

Mở popup extension (giao diện vẫn ghi **GOGi bot V1**), chuyển sang tab **Cấu hình & API**, dán key vào ô **API Key** rồi bấm **Lưu**.

Khi làm bài, dùng phím tắt: `Alt + S` giải cả đề, `Alt + C` chụp một câu, `Alt + E` bật/tắt đánh dấu đáp án, `Alt + H` bật/tắt HUD, `Esc` đóng HUD hoặc hủy chụp.

## Cập nhật và gỡ cài đặt

- Cập nhật: tải lại file `.zip` mới, giải nén và ghi đè vào thư mục extension cũ (hoặc chọn thư mục giải nén mới), sau đó vào trang quản lý extension và bấm **Reload** (mũi tên xoay) trên extension đó.
- Gỡ cài đặt: vào trang quản lý extension rồi bấm **Remove** trên extension cần xóa.

## Xử lý sự cố

- Không thấy nút **Load unpacked**: kiểm tra xem đã bật **Developer mode** chưa.
- Báo lỗi khi tải extension: kiểm tra thư mục được chọn có chứa trực tiếp `manifest.json` hay không.
- Extension không chạy trên trang đang mở: nhấn `F5` để tải lại trang. Extension không chạy được trên các trang nội bộ như `chrome://`.
- Azota Solver báo lỗi mạng hoặc lỗi key: kiểm tra key đã lưu đúng chưa, còn quota không và `generativelanguage.googleapis.com` có bị chặn không.

[← Về danh sách tool](../README_VN.md) · [English README](../README.md)
