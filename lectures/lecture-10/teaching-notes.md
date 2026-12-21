# Ghi chú giảng dạy — Bài giảng 10

## Chuẩn bị

- Chạy demo từ `demos/lecture-10/techstore/` bằng `npm install`, `npm run dev`; mở URL Vite hiển thị trong terminal.
- Có thể mở deck và demo cùng lúc. Chuẩn bị DevTools Network, Console, Elements và Sources.
- Demo dùng cùng `data/products.json`, Bootstrap 5, React, Axios và Vite. Không cần API key hoặc backend.
- Kiến thức nền: HTTP/REST, Fetch/Promise, module, DOM/events, CSS responsive và Bootstrap.
- Framework là phần khảo sát và đối chiếu. Mục tiêu vẫn là hiểu nền tảng Web và cấu trúc project.

## Tiết 1 — API, HTTP client và service

1. Dùng slide folder structure để theo dõi `httpClient` → `productsApi` → state → UI.
2. So sánh `GET`, `POST`, `PUT`, `PATCH` và `DELETE`. Nhấn mạnh method, URL, headers, body và status code.
3. Đối chiếu Fetch với Axios bằng nút chọn HTTP client. Mở Network để thấy cùng request JSON. Nêu khác biệt xử lý HTTP status và parse JSON.
4. Quan sát loading, success và empty khi tìm kiếm chuỗi không khớp. Đổi từ khóa để lọc trên dữ liệu đã tải.
5. Giải thích CORS ở phía server/browser; nhắc API key trong client code không phải secret.
6. Nêu AbortController để hủy request cũ khi component unmount hoặc truy vấn thay đổi.

## Tiết 2 — Components và React

1. Bắt đầu từ website: Navbar, Sidebar, ProductList, ProductCard và Modal. Dùng component tree để xác định trách nhiệm và quan hệ cha con.
2. So sánh thao tác DOM thủ công trong Vanilla với UI khai báo theo state. Không mô tả React như phép thay thế HTML/CSS/JavaScript.
3. Theo ví dụ JSX: props là input, `useState` lưu dữ liệu thay đổi, event handler cập nhật state, React render lại phần cần thiết.
4. Dùng `useEffect` cho đồng bộ dữ liệu ngoài React. Chú ý dependency và cleanup request.
5. Đối chiếu conditional rendering cho loading/error/empty và `map` cho danh sách; mỗi item cần `key` ổn định.
6. Chuyển Vanilla JS/React trong demo, thử tìm kiếm và mở/đóng modal. Chuyển Fetch/Axios để thấy service tái sử dụng được.

## Tiết 3 — Tooling và triển khai

1. Giải thích Node.js là runtime cho công cụ phát triển; npm cài package và chạy scripts.
2. Walkthrough `npm create vite@latest`, `npm install`, `package.json` và vai trò của `package-lock.json`.
3. Chạy `npm run dev`, `npm run build`, `npm run preview`. `dist/` là static output; `node_modules/` không đưa vào source ZIP.
4. Với GitHub Pages, publish nội dung `dist/`. Đặt Vite `base` thành `/<repo>/` khi site ở subpath, hoặc dùng `./` cho đường dẫn tương đối.
5. Sau deploy, kiểm tra URL, asset 404, Console, Network, responsive, keyboard và các trạng thái giao diện.
6. Giới thiệu Vue và Angular ngắn gọn theo hệ sinh thái, mức tích hợp và nhu cầu nhóm. Dừng ở mức khảo sát.

## Lệnh chạy

Trong thư mục `demos/lecture-10/techstore/`:

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Giới hạn demo

Demo đọc JSON tĩnh cùng origin để chạy ổn định trong lớp. Nó minh họa client/service, UI state và khác biệt giữa DOM thủ công với component React; không mô phỏng xác thực, backend ghi dữ liệu hoặc chính sách CORS của API bên thứ ba.
