# TH05 · Weather Explorer

Chạy trong thư mục này bằng `python -m http.server 5500`, sau đó mở `http://localhost:5500/`. Có thể dùng VS Code Live Server. Không mở HTML bằng `file://` vì `fetch()` cần HTTP server.

Ứng dụng gọi Open-Meteo Forecast API công khai, không cần API key. Khi API lỗi hoặc mất mạng, ứng dụng nạp JSON mẫu trong `data/` và hiển thị nhãn **Dữ liệu mẫu — Offline**. Chọn thành phố hoặc bấm Làm mới để gửi yêu cầu; ứng dụng không polling tự động. Tham khảo API: https://open-meteo.com/en/docs.

Các fixture là dữ liệu minh họa có cấu trúc tương thích API, không phải quan trắc thời tiết hiện hành. Bootstrap 5.0 được cung cấp cục bộ.

Trong danh sách Cities trên màn hình desktop, nhấp đúp vào tên thành phố để thêm/bỏ yêu thích; Favorites được lưu trong LocalStorage.

## Tệp chính

- `index.html`: mục tiêu, lộ trình và downloads.
- `json-demo.html`: đọc JSON cục bộ.
- `api-demo.html`: GET, async/await, HTTP status và lỗi.
- `application.html`: ứng dụng responsive.
- `js/app.js`: chọn thành phố, gọi API, fallback, render và LocalStorage.
- `data/*.json`: dữ liệu mẫu cho bốn thành phố.
