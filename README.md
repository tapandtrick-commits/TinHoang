# Bố trí điện mặt bằng

App web một trang để bố trí điện cho nhà ở:

- **Mặt bằng:** tải ảnh bản vẽ (hoặc dùng bản vẽ mẫu nhà cấp 4), kéo thả ổ cắm, công tắc, đèn, tủ điện, CB, RCD, tiếp địa và thiết bị; vẽ dây theo từng mạch; đặt tỉ lệ để ước tính mét dây.
- **Tủ điện:** kéo CB tổng, MCB, RCCB, RCBO, SPD, contactor, thanh N và PE lên thanh ray; app tự đi dây pha và trung tính.
- **Sơ đồ một sợi:** tự vẽ theo nguồn cấp của từng thiết bị, có tiết diện dây và tải từng mạch.
- Bảng vật tư, lưu trong trình duyệt (IndexedDB), xuất ảnh PNG và file sao lưu .json.

Không cần build: toàn bộ app nằm trong `index.html`.

## Deploy lên Cloudflare Pages

1. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git → chọn repo này.
2. Framework preset: **None**. Build command: để trống. Build output directory: `/`.
3. Save and Deploy. Mỗi lần push lên nhánh `main`, Cloudflare tự cập nhật trang.

Trang `*.pages.dev` mặc định ai có link cũng mở được. Muốn giới hạn người xem, bật Cloudflare Access cho project.

Số liệu vật tư và tải chỉ để báo giá sơ bộ, cần kiểm tra lại khi khảo sát thực tế.
