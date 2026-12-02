# Cửa tiệm có chuyện

## Chơi

Mở `index.html` bằng trình duyệt. Giữ `story.js` cùng thư mục. Mỗi ngày chọn bốn câu hỏi, rồi chọn cách xử lý. Hết hai ngày, đọc **Bản tin của tiệm**. Màn kết ván đầu có hai câu hỏi. Có thể trả lời ngay hoặc bấm **Chơi lại, thử cách khác** nếu muốn chơi thêm.

Số lượt và quyết định được lưu trong trình duyệt. Dùng cùng trình duyệt và giữ nguyên vị trí tệp khi chơi tiếp. Sau ván đầu, nút **Copy kết quả** vẫn dùng được trong các ván sau.

## Sửa lời thoại

Mở `story.js` bằng trình soạn thảo văn bản và lưu dưới dạng UTF-8. Tìm câu hỏi trong `days` và câu trả lời trong `facts` → `versions`. Sửa chữ bên trong dấu ngoặc kép, giữ nguyên tên mục và mã. `truth` chọn phiên bản sự thật. Câu trả lời cố ý kể khác sự thật phải có `lie: true` tại `claim` tương ứng. Nếu chỉ sửa câu chữ, hãy giữ nguyên ý của phiên bản đang sửa.

## Kiểm tra

Mở PowerShell trong thư mục này và chạy `node check.js`. Script dùng luật chơi trong `index.html` để duyệt mọi thứ tự hỏi và mọi cặp quyết định, rồi đối chiếu mã lời khai với sự thật đã khai báo. Đọc lại câu chữ sau khi sửa để chắc lời thoại vẫn đúng ý của phiên bản.

## Gửi cho người thử

Gửi `index.html` và `story.js` chung một tệp ZIP qua Zalo. Người thử giải nén rồi mở `index.html` bằng trình duyệt. Nếu điện thoại chỉ mở bản xem trước hoặc không đọc được tệp đi kèm, thử mở trên máy tính. Khi chơi xong theo ý mình, người thử bấm **Copy kết quả** và dán đoạn tóm tắt gửi lại qua Zalo.
