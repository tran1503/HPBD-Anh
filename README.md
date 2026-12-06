# Pink Dream — Birthday Surprise

Website sinh nhật tiếng Việt, thiết kế responsive, gồm cửa mật khẩu, bó hoa ảnh kỷ niệm, video YouTube, bánh kem thổi nến, pháo hoa, nhạc Happy Birthday không lời và bức thư cuối.

## Các tính năng

- Cửa bí mật kiểm tra mật khẩu ở phía trình duyệt.
- Bó hoa ảnh kỷ niệm: thay ảnh trong `assets/images/bouquet-photos/` theo tên `photo-01.jpg` đến `photo-05.jpg`.
- Video YouTube nhúng sẵn. Video kết thúc mới mở nút đi tiếp.
- Nhạc không lời gốc tại `assets/music/happy-birthday-instrumental.wav`; người nhận có thể bật/tắt bằng nút nhạc. Trình duyệt có thể chặn tự phát.
- Bánh kem thổi nến, hiệu ứng pháo hoa và nhập điều ước.
- Khi nhập đúng mật khẩu, website ghi một lượt truy cập kèm thời gian vào Google Sheets. Khi thổi nến, điều ước được lưu riêng trong cùng bảng. Website không hiển thị hoặc cung cấp chức năng đọc lại điều ước.
- Thư sinh nhật mở ở cảnh cuối.

## Cá nhân hóa

Mở `js/config.js` để chỉnh `password`, `boyfriendName`, `birthdayWish`, `letter`, `bouquetPhotos`, `music` và `googleAppsScriptUrl`. Thay 5 ảnh trong thư mục `assets/images/bouquet-photos/` bằng ảnh của bạn, giữ nguyên tên file hoặc sửa đường dẫn tương ứng trong config.

**Lưu ý:** mật khẩu cửa chỉ là hiệu ứng mở khóa ở front-end, không phải hệ thống xác thực bảo mật. Mã này không gửi hoặc lưu mật khẩu người nhập. Không dùng mật khẩu tài khoản, mật khẩu thiết bị hay thông tin bí mật thật làm mã cửa trên website công khai.

## Kết nối Google Sheets để lưu và xem lại điều ước

1. Tạo một Google Sheet mới.
2. Lấy ID trong URL: phần nằm giữa `/d/` và `/edit`.
3. Mở [Google Apps Script](https://script.google.com/), tạo project và dán toàn bộ `GoogleAppsScript.gs`.
4. ID Google Sheet hiện được điền sẵn trong `GoogleAppsScript.gs`. Hãy kiểm tra đây có đúng là bảng tính của bạn không; nếu không, thay bằng ID của bảng tính bạn sở hữu.
5. Chọn **Deploy → New deployment → Web app**.
6. Chọn **Execute as: Me** và **Who has access: Anyone**, sau đó Deploy và cấp quyền.
7. Sao chép URL Web App kết thúc bằng `/exec`.
8. Dán URL Web App kết thúc bằng `/exec` vào `googleAppsScriptUrl` trong `js/config.js` (đây là bước còn cần bạn thực hiện sau khi Deploy).
9. Đăng tải lại website. Gửi thử một điều ước, kiểm tra tab `Dieu uoc` trong Sheet. Nút “Xem lại điều ước” tải danh sách từ Google Sheets.

Tab `Dieu uoc` tự tạo với ba cột `Thời gian`, `Sự kiện` và `Điều ước`. Mỗi lần nhập đúng mật khẩu sẽ ghi một dòng lượt truy cập; mỗi điều ước được ghi thành một dòng riêng. Mã Apps Script không cung cấp API đọc dữ liệu công khai. Do website tĩnh gửi POST khác miền, giao diện không thể xác nhận chắc chắn việc ghi thành công; hãy kiểm tra Google Sheet sau lần gửi thử đầu tiên. URL Web App công khai có thể bị người khác gửi dữ liệu rác; chỉ chia sẻ website với người bạn tin tưởng và không lưu thông tin nhạy cảm. Lượt truy cập chỉ được ghi sau khi nhập đúng mật khẩu; mật khẩu không được gửi lên Sheet. Vì website tĩnh dùng `no-cors`, trình duyệt không thể xác nhận chắc chắn phản hồi ghi dữ liệu.

## Chạy và xuất bản

- Chạy bằng VS Code Live Server hoặc máy chủ tĩnh tương đương.
- Để xuất bản, tải nội dung thư mục `Pink_Dream_Professional` lên GitHub repository và bật GitHub Pages trong Settings → Pages.
- Tạo QR code sau khi đã có URL website chính thức.

## Cấu trúc

- `index.html`: các màn hình của website.
- `css/style.css`: giao diện và hiệu ứng.
- `js/app.js`: luồng tương tác, video, âm thanh, pháo hoa và danh sách điều ước.
- `js/config.js`: nội dung có thể cá nhân hóa.
- `GoogleAppsScript.gs`: backend Google Sheets.
- `assets/music/`: nhạc không lời.
- `assets/images/bouquet-photos/`: ảnh kỷ niệm.
