# Landing nước ép hữu cơ Lotte · Polome

Trang tĩnh một tệp `index.html`, đặt dự kiến ở https://polome.vn/lotte/. Màn đầu là bàn xoay 3D ba gói (three.js thu gọn trong `js/three-gon.js`), không cần dựng hay cài gì để chạy.

## Sửa nội dung

- Chữ, giá, phân loại, link: sửa `design/dung-trang.py` trong thư mục dự án rồi chạy `python -X utf8 design/dung-trang.py`. Script ghi lại `index.html` và `js/du-lieu.js`.
- Hai ảnh khách gửi có mặt trẻ em. Khi shop đã có đồng ý của phụ huynh, đổi `anhKhachDuyet: false` thành `true` trong `js/du-lieu.js`. Còn `false` thì hai ảnh chỉ hiện ở bản xem thử, không hiện trên polome.vn.

## Nối với Polome

- **Mua:** trên polome.vn, nút mua ghi thẳng vào giỏ (`localStorage` khoá `cart`, dạng `[{id, v, q}]`) rồi mở `/gio-hang`. Mã sản phẩm 13. `v` là thứ tự phân loại trên trang sản phẩm: xanh hộp 0, hồng hộp 1, cam hộp 2, xanh thùng 3, hồng thùng 4, cam thùng 5, mix thùng 6. Ngoài polome.vn, nút mua mở trang sản phẩm.
- **Form "Gọi lại cho tôi":** `POST /api/cskh/callback` với `{ phone, productId: 13, page }`. Chỉ gửi khi trang nằm trên polome.vn.
- **Đánh giá trên Polome:** `GET /api/cskh/reviews?productId=13`, có đánh giá đã duyệt thì tự thêm vào phần lời khách.
- Polome đổi thứ tự phân loại thì sửa `vHop`, `vThung`, `MIX_V` trong `design/dung-trang.py`.
- **Sau khi deploy:** thử thêm từng vị vào giỏ và xem giỏ có đúng vị, đúng hộp hay thùng không. Nhờ shop thử form bằng số của mình.

## Nguồn

- Giá, phân loại, cách dùng: trang sản phẩm Polome, đọc 10/12/2026.
- Thành phần, dinh dưỡng, dị ứng, cảnh báo: bản tự công bố 05, 06, 07/VIKOTRA/2026 và nhãn phụ trong hồ sơ trên trang Polome.
- Lời khách và hai ảnh khách: trang Lotte của shop cũ, đọc 10/12/2026. Chỉ dùng lời ghi "Khách hàng, Đã mua". Không dùng lời và ảnh của người nổi tiếng hợp tác quảng cáo.
- Điểm 4,9 từ 525 đánh giá: dữ liệu Shopee của shop, ngày 21/09/2026.
- Hình gói dựng từ ảnh sản phẩm nền trắng của nhà nhập khẩu Hoan TT (https://hoantt.vn, ba trang sản phẩm nước ép Lotte, tải 10/12/2026), đã cắt logo Hoan TT. Hoa quả dựng bằng khối 3D để minh hoạ.
- Phông màn đầu làm từ ảnh CC0 (táo, nho, lê) trên rawpixel, nguồn từng ảnh ở `design/assets/credits.json`. Dựng lại bằng `design/lam-nen-anh.py`.
- Font Lexend dùng giấy phép SIL Open Font License 1.1. three.js giấy phép MIT.
