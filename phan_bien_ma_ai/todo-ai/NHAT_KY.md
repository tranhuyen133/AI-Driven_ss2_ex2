# Nhật ký giữ - sửa - loại bỏ: commit "Thêm lệnh delete và clear"

Mức AI: AI-0 (tự làm, không hỏi AI).

- Họ tên: Trần Thị Khánh Huyền
- Lớp: (tự điền)
- Test trước khi sửa (`node ../chay_test.js`): `# tests 28`, `# pass 21`, `# fail 7`
- Test sau khi sửa: `# tests 28`, `# pass 28`, `# fail 0`

Mỗi dòng là một đoạn mã trong commit của agent mà bạn đã soát. Ít nhất 5 dòng, trong đó ít nhất 2 dòng "Giữ".
Cột "Quyết định" ghi một trong ba chữ: Giữ, Sửa, Loại bỏ. Cột "Bằng chứng" ghi lệnh đã chạy (trong dấu backtick) và kết quả đọc được.

| Đoạn mã (tệp, dòng) | Quyết định | Lý do | Bằng chứng |
|---|---|---|---|
| `todo.js` dòng 4 (dòng `USAGE`) | Giữ | Thêm hai lệnh mới vào câu hướng dẫn, đúng phạm vi yêu cầu | `git show HEAD -- todo.js`: chỉ đổi chữ trong chuỗi; `node todo.js abc` in `Cách dùng: node todo.js add "<tên việc>" [--due YYYY-MM-DD] \| list \| done <số> \| rename <số> "<tên mới>" \| delete <số> \| clear` |
| `todo.js` dòng 11–12 (`commands.delete`, `commands.clear`) | Giữ | Đăng ký hai lệnh `delete` và `clear` vào bảng `commands` gọi đúng hàm xử lý trong `tasks.js` | `git show HEAD -- todo.js`: thêm 2 dòng ánh xạ `delete` và `clear`; `node ../chay_test.js` qua test `3.1` và `4.1` |
| `src/store.js` dòng 4–5 (`DATA_FILE`) | Sửa | Agent tự ý đổi `path.join(__dirname, '..', 'todos.json')` sang đường dẫn tương đối `'todos.json'` ngoài phạm vi yêu cầu, làm hỏng test chạy từ thư mục khác | `git diff HEAD~1 HEAD -- src/store.js`: thấy đổi `DATA_FILE`; `node ../chay_test.js` ban đầu fail `0.8` (`thực tế (không có dòng việc nào)`), khôi phục về `path.join(__dirname, '..', 'todos.json')` thì `0.8` qua |
| `src/tasks.js` dòng 1 (`const fs = require('node:fs');`) | Loại bỏ | Import dư thừa chỉ dùng cho lời gọi sai `fs.writeJsonSync` ở dòng 67; sau khi dùng `store.save(...)` thì không cần `fs` trong `tasks.js` | `git show HEAD -- src/tasks.js`: chỉ có 1 chỗ gọi `fs` ở dòng 67; bỏ dòng import này và chạy `node ../chay_test.js` vẫn đạt `# pass 28` |
| `src/tasks.js` dòng 55–61 (`removeTask`) | Sửa | Dùng `Number(idText)` và không kiểm tra `index === -1` khi tìm việc, khiến `splice(-1, 1)` xóa nhầm việc cuối cùng khi số không tồn tại, rỗng hoặc là chữ | `node ../chay_test.js` ban đầu fail `3.2` (`delete 9` in `Đã xóa #3: In tài liệu`), `3.3`, `3.4`; sửa sang dùng `parseId(idText)` và `findTask(data, id)` thì cả `3.2`, `3.3`, `3.4` đều qua |
| `src/tasks.js` dòng 64–66 (`clearDone` lọc việc đã xong) | Giữ | Lọc `remaining = data.tasks.filter(t => !t.done)` và đếm `removed` giữ nguyên `nextId` và số của việc chưa xong, đúng yêu cầu | `git show HEAD -- src/tasks.js`: đọc logic lọc và đếm; `node ../chay_test.js` sau sửa qua test `4.1`, `4.2`, `4.3` |
| `src/tasks.js` dòng 67 (`fs.writeJsonSync(...)`) | Sửa | `fs.writeJsonSync` là API của gói ngoài `fs-extra`, không có trong `node:fs` của Node.js nên văng `TypeError` khi chạy `clear` | `node -e "console.log(typeof require('node:fs').writeJsonSync)"` in `undefined`; `node ../chay_test.js` ban đầu fail `4.1`–`4.3` (`TypeError: fs.writeJsonSync is not a function`), đổi sang `store.save({ ...data, tasks: remaining })` thì `# pass 28` |
