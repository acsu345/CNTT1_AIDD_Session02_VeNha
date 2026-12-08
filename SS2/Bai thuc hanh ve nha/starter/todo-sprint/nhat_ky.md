# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | fe55cfd | Autopilot | src/filters.js | tests 14, pass 7, fail 7 | Giữ | Diff chỉ thay thân hàm filterByStatus trong src/filters.js; 3 test phần A qua; thử ' Done ' → T3, null/số → 6 việc, ACTIVE uppercase → T1,T2,T4,T5,T6, mảng gốc không đổi |
| 2 | B | 9664a34 | Autopilot | src/report.js | tests 14, pass 9, fail 5 | Giữ | Diff chỉ trong src/report.js (thêm require todayLocal, thân hàm); 2 test phần B qua: 07/12 → {Nam:2,'Chưa giao':1}, 08/12 → {Nam:2,Linh:1,'Chưa giao':1}; thử now chuỗi và NaN đều ném 'Thời điểm không hợp lệ'; trim assignee đúng |
| 3 | C | b6adaf1 | Autopilot | src/tasks.js | tests 14, pass 12, fail 2 | Giữ | Diff chỉ trong src/tasks.js; 3 test phần C qua; thử ' ' → 'Tiêu đề phải là chuỗi khác rỗng', null/số cùng lỗi đó, 61 ký tự → 'Tiêu đề tối đa 60 ký tự', danh sách gốc không đổi sau khi gọi |
| - | D | b1c310d | Không dùng agent | src/tabs.js | tests 14, pass 14, fail 0 | Giữ | Tự viết renderTabs; 2 test phần D qua; thử 'ACTIVE' → '[Đang làm]' active, ' Done ' → '[Đã xong]', null/xyz → '[Tất cả]'; khớp với bảng ví dụ trong đề bài |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1

Viết hàm `filterByStatus(tasks, status)` trong `src/filters.js`.

Quy tắc:
- `status` là `'all'` → trả mọi việc; `'active'` → trả việc chưa xong (`done !== true`); `'done'` → trả việc đã xong (`done === true`).
- Bỏ khoảng trắng hai đầu của `status` và không phân biệt chữ hoa chữ thường trước khi so sánh (`' Done '` xử lý như `'done'`).
- Giá trị khác ba giá trị trên, kể cả không truyền, `null`, số → trả mọi việc, không báo lỗi.
- Luôn trả một mảng mới, giữ thứ tự; không được đổi mảng `tasks` truyền vào.
- Một việc đã xong khi và chỉ khi `done === true`; mọi giá trị khác (false, chuỗi 'false', số 1, không có trường done) là chưa xong.
- Chỉ sửa `src/filters.js`, không sửa tệp nào khác.

### Lượt 2

Viết hàm `countOverdueByAssignee(tasks, now)` trong `src/report.js`.

Quy tắc:
- Trả một đối tượng: khóa là tên người phụ trách, giá trị là số việc quá hạn của người đó tại thời điểm `now`. Chỉ có người có ít nhất 1 việc quá hạn; không ai thì trả `{}`.
- Việc quá hạn là việc chưa xong (`done !== true`) VÀ có trường `due` không rỗng (không phải `null`, chuỗi rỗng `''`, hoặc không có trường) VÀ giá trị `due` (dạng `YYYY-MM-DD`) nhỏ hơn ngày hôm nay theo giờ máy. Hạn đúng ngày hôm nay chưa quá hạn.
- Tên người: lấy `assignee` rồi bỏ khoảng trắng hai đầu; nếu kết quả rỗng hoặc `assignee` là `null` hoặc không có trường → ghi `'Chưa giao'`.
- Dùng hàm `todayLocal` đã có trong `src/filters.js` để tính ngày theo giờ máy, đảm bảo kết quả đúng ở mọi múi giờ.
- Nếu `now` không phải `Date` hợp lệ (không phải instance của Date hoặc `isNaN(now.getTime())`) → ném `Error('Thời điểm không hợp lệ')`.
- Chỉ sửa `src/report.js`, không sửa tệp nào khác.

### Lượt 3

Viết hàm `renameTask(list, id, newTitle)` trong `src/tasks.js`.

Quy tắc:
- Trả danh sách mới (mảng mới), trong đó việc có mã `id` mang tiêu đề mới đã bỏ khoảng trắng hai đầu; các trường khác của việc đó và tất cả việc khác giữ nguyên.
- Danh sách gốc `list` không được thay đổi sau khi gọi hàm.
- Ném `Error` với đúng thông báo theo thứ tự kiểm tra sau:
  1. `newTitle` không phải chuỗi (`typeof newTitle !== 'string'`) hoặc rỗng sau khi bỏ khoảng trắng hai đầu → ném `Error('Tiêu đề phải là chuỗi khác rỗng')`.
  2. Dài hơn 60 ký tự sau khi bỏ khoảng trắng → ném `Error('Tiêu đề tối đa 60 ký tự')`.
  3. Không tìm thấy việc có mã `id` → ném `Error('Không có việc ' + id)` (ví dụ `'Không có việc T9'`).
- Chỉ sửa `src/tasks.js`, không sửa tệp nào khác.
