# Cửa tiệm có chuyện

## Chơi

Mở `index.html` bằng trình duyệt, để `story.js` trong cùng thư mục. Trò chơi chạy trực tiếp và chơi được khi ngắt mạng.

Mỗi ngày, đọc mục tiêu ở đầu màn hình. Bấm vào từng nhân vật để nghe lời khai rồi chọn cách xử lý. Bạn có thể hỏi cả ba người, mỗi người một lần trong ngày. Thẻ **Sự thật** hiện sau mỗi quyết định và cho biết tim của ai vừa thay đổi.

Sau hai ngày, tổng tim quyết định kết thúc. Màn cuối cho biết bạn đã mở bao nhiêu trong bốn kết thúc. Ván đầu có hai câu khảo sát. Nút **Copy kết quả** lấy số ván đã bắt đầu, số ván đã chơi hết, số lần bấm chơi lại, câu trả lời khảo sát và tên các kết thúc đã mở. Các dữ liệu này được lưu trong trình duyệt. Hãy chơi tiếp bằng cùng trình duyệt và giữ nguyên vị trí tệp.

## Sửa nội dung

Mở `story.js` và lưu tệp dưới dạng UTF-8. Lời thoại ở `days`, lời kết ở `endings`, nhãn nút và các dòng giao diện ở `ui`. Khi sửa lời khai, giữ đúng ý của `fact` và `value`. Nếu lời khai cố ý sai với sự thật trong `facts`, gắn `lie: true`.

## Kiểm tra

Mở PowerShell trong thư mục này và chạy `node check.js`. Script chạy cả 16 cặp quyết định bằng luật trong `index.html`, kiểm tra lời khai và thay đổi tim, rồi in số tổ hợp mở được từng kết thúc.

## Gửi cho người thử

Nén `index.html` và `story.js` chung một tệp ZIP. Người thử giải nén rồi mở `index.html` bằng trình duyệt. Nếu điện thoại chỉ hiện bản xem trước, thử mở trên máy tính. Khi chơi xong, người thử bấm **Copy kết quả** và có thể dán kết quả vào Zalo.
