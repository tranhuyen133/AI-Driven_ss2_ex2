# Nhật ký chỗ hỏng: app Todo làm bằng vibe coding

Mức AI: AI-2 (làm cùng Claude Code, ghi nhật ký).

- Họ tên: Trần Thị Khánh Huyền
- Lớp: (tự điền)
- Bản Claude Code (`claude --version`): Chưa cài Claude Code CLI trên máy (dùng Antigravity agent thực hiện trực tiếp)
- Chế độ đã dùng: Manual (duyệt từng bước)
- Ngày làm: 2026-12-08

## 1. Nhật ký

Mỗi chỗ hỏng một dòng. Lần giao việc nào không thấy chỗ hỏng cũng ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.
Cột "Bằng chứng" chép lệnh đã chạy (trong dấu backtick) và kết quả đọc được. Cột "Xử lý" bắt đầu bằng một trong ba chữ: Giữ, Sửa, Quay lui.

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 0 | Không thấy chỗ hỏng: các lệnh `add`, `list`, `done`, xử lý tên rỗng/khoảng trắng, số không tồn tại và chạy từ thư mục khác đều đúng `HOP_DONG.md` | `node ../starter/kiem_thu/chay.js 0`: # tests 8, # pass 8, # fail 0; `node todo.js done 9`: mã thoát 1, in `Lỗi: Không tìm thấy việc #9.` | Giữ: chạy đúng toàn bộ hợp đồng |
| 1 | Không thấy chỗ hỏng: `rename` đổi đúng tên cho cả việc chưa xong và đã xong, giữ nguyên trạng thái, từ chối tên rỗng/khoảng trắng và số không hợp lệ; 8 test cũ vẫn qua | `node ../starter/kiem_thu/chay.js 1`: # tests 12, # pass 12, # fail 0; `node todo.js rename 1 "Đặt phòng họp tầng 3"` giữ `[x]` | Giữ: đúng phạm vi và qua đủ 12 test |
| 2 | Không thấy chỗ hỏng: `--due YYYY-MM-DD` lưu ngày dạng chuỗi và kiểm lịch bằng UTC nên đúng qua các múi giờ, từ chối ngày không có thật (`2026-02-30`), sai dạng và thiếu ngày | `node ../starter/kiem_thu/chay.js 2`: # tests 19, # pass 19, # fail 0; `node todo.js add "Họp thử" --due 2026-02-30`: mã thoát 1, in `Lỗi: Ngày hạn không hợp lệ (2026-02-30).` | Giữ: chạy đúng qua cả 3 múi giờ |
| 3 | Không thấy chỗ hỏng: `delete <số>` xóa đúng việc, giữ nguyên `nextId` và số của các việc còn lại, từ chối xóa lần 2, số không có hoặc sai định dạng | `node ../starter/kiem_thu/chay.js 3`: # tests 25, # pass 25, # fail 0; `node todo.js delete 2` lần 2: mã thoát 1, in `Lỗi: Không tìm thấy việc #2.` | Giữ: qua đủ 25/25 test |

## 2. Số liệu từng lần

Ghi ngay khi agent báo xong, trước khi sửa gì.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 0 | `?? todo.js` | 8 / 8 | 8 / 8 | 1 | 0 |
| 1 | ` M todo.js` | 12 / 12 | 12 / 12 | 1 | 0 |
| 2 | ` M todo.js` | 19 / 19 | 19 / 19 | 1 | 0 |
| 3 | ` M todo.js` | 25 / 25 | 25 / 25 | 1 | 0 |
