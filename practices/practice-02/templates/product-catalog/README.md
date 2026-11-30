# Mộc Studio · Mẫu danh mục sản phẩm

## Chạy thử
Mở `index.html` trực tiếp hoặc phục vụ thư mục này bằng local HTTP server. Không cần cài thư viện.

## Tệp
- `index.html`: trang catalog dạng lưới.
- `list.html`: cùng dữ liệu, trình bày dạng danh sách.
- `styles.css`: toàn bộ CSS bên ngoài HTML.
- `app.js`: hành vi cục bộ cho dialog, yêu thích và số lượng giỏ minh họa.
- `assets/`: ảnh SVG cục bộ, chạy được ngoại tuyến.

## Tùy chỉnh
Sửa tên, mô tả, giá và badge trong các phần tử `article.product`; thay ảnh SVG trong `assets/`; chỉnh màu, cột và breakpoint trong `styles.css`. Giá gốc 420.000 ₫ giảm 20% thành 336.000 ₫. Các giá khác cũng giảm 20% khi có giá gốc.

**Lưu ý:** lọc và phân trang là giao diện tĩnh; giỏ hàng chỉ tăng số đếm cục bộ. Không có thanh toán, lưu dữ liệu hay backend.
