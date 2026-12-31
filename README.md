# Bố trí điện mặt bằng

App web một trang để bố trí điện cho nhà ở:

- **Mặt bằng:** tải ảnh bản vẽ (hoặc dùng bản vẽ mẫu nhà cấp 4), kéo thả ổ cắm, công tắc, đèn, tủ điện, CB, RCD, tiếp địa và thiết bị; vẽ dây theo từng mạch; đặt tỉ lệ để ước tính mét dây.
- **Tủ điện:** kéo CB tổng, MCB, RCCB, RCBO, SPD, contactor, thanh N và PE lên thanh ray; app tự đi dây pha và trung tính.
- **Sơ đồ một sợi:** tự vẽ theo nguồn cấp của từng thiết bị, có tiết diện dây và tải từng mạch.
- Bảng vật tư, lưu trong trình duyệt (IndexedDB), xuất ảnh PNG và file sao lưu .json.

## Các trang

- `/` (`public/index.html`): giới thiệu dịch vụ. Tên, số điện thoại, ảnh... điền ở đầu `public/site.js`; ô trống hiện khung nét đứt. Hình vẽ nhà và tủ điện nằm trong `public/hinh.js`.
- `/tai-khoan/`: tạo tài khoản, đăng nhập.
- `/app/` (`public/app/index.html`): app, chỉ mở được sau khi đăng nhập. Không cần build.
- `/cau-hinh/` (`public/cau-hinh/index.html`): cấu hình dây cắm WAGO WINSTA MIDI 3 cực trên mặt bằng, tự chọn mã cáp và xuất bảng vật tư. Mã hàng theo catalog WINSTA 2026/2, khai trong `BC` và hàm `macap`. Cũng cần đăng nhập như app.
- `functions/`: đăng ký, đăng nhập và chặn trang (Pages Functions). Tài khoản lưu trong Cloudflare D1, bảng ở `migrations/`.

Mọi đường dẫn mặc định cần đăng nhập. Thêm file công khai mới thì khai đúng từng đường dẫn trong `exclude` của `public/_routes.json`, không dùng `*` vì có thể mở lối vào app.

## Chạy thử trên máy

```
npx wrangler d1 migrations apply bo-tri-dien --local
npx wrangler pages dev
```

## Đưa lên Cloudflare Pages

Project `bo-tri-dien` đang được tải lên thủ công, chưa nối GitHub: đẩy lên `main` không tự cập nhật trang.

1. Tạo database một lần: `npx wrangler d1 create bo-tri-dien`, chép `database_id` vào `wrangler.toml`.
2. Tạo bảng: `npx wrangler d1 migrations apply bo-tri-dien --remote`.
3. Tải lên: `npx wrangler pages deploy`.
4. Trong Settings > Runtime của project, đặt **Fail closed** để app không mở tự do khi hết hạn mức miễn phí trong ngày.

Chưa có database thì không ai đăng nhập được, nên đừng bỏ qua bước 1 và 2.

Trang `*.pages.dev` mở công khai; riêng app cần tài khoản.

Số liệu vật tư và tải chỉ để báo giá sơ bộ, cần kiểm tra lại khi khảo sát thực tế.
