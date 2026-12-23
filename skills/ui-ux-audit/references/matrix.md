# Ma trận kiểm thử giao diện

Mỗi dòng có bốn ca riêng. Thay bằng kích thước được hỗ trợ tương đương nếu cần, ghi lại kích thước đã dùng.

- A · 1366×768, trạng thái chuẩn.
- B · 390×844, kiểm tra thao tác chạm nếu thiết bị hỗ trợ.
- C · 1024×500, nội dung dài và vùng nhìn thấp.
- D · 320 CSS px hoặc chiều rộng tương đương khi phóng to, kiểm tra reflow.

Ví dụ TBL-01-C. Chỉ đánh dấu khi có kết quả quan sát. Bỏ qua có lý do với thành phần vắng mặt. Nếu chuyển thành thẻ trên di động, kiểm tra liên hệ nhãn và giá trị thay cho căn cột. Các ca này là tiêu chí dự án gợi ý, không phải chứng nhận WCAG.

## TXT Văn bản

- TXT-01 Không tách Vă/n trong tên tiếng Việt
- TXT-02 Dấu không bị cắt trên dưới
- TXT-03 Không chồng dòng
- TXT-04 Nội dung rút gọn có cách xem đủ
- TXT-05 Không ngắt dòng thừa khi còn chỗ

## TBL Bảng

- TBL-01 So mép chữ cùng cột trừ phân cấp
- TBL-02 Tiêu đề khớp cột khi kéo ngang
- TBL-03 Số tiền cùng căn phải nếu thiết kế quy định
- TBL-04 Cột ghim không che dữ liệu
- TBL-05 Hàng cuối và tổng cộng đọc được

## BTN Nút

- BTN-01 Thử tâm và sát cạnh trong
- BTN-02 Icon và chữ cùng hành động
- BTN-03 Phản hồi sau nhấn rõ
- BTN-04 Không gửi trùng khi nhấn nhanh trên dữ liệu thử
- BTN-05 Tab và kích hoạt bằng bàn phím

## SCR Cuộn

- SCR-01 Con lăn di chuyển đúng vùng
- SCR-02 Đến được phần tử cuối
- SCR-03 Không kẹt sau đóng hộp thoại
- SCR-04 Không tự nhảy khi ảnh tải
- SCR-05 Thanh cuộn ngang có chủ đích

## FTR Chân trang

- FTR-01 Nếu ghim kiểm tra khoảng cách đáy
- FTR-02 Không che nút cuối
- FTR-03 Trang ngắn không dư khoảng trống trái thiết kế
- FTR-04 Trang dài cuộn đúng vùng
- FTR-05 Phân trang không bị footer đè

## HDR Đầu trang

- HDR-01 Neo điều hướng không bị che
- HDR-02 Logo giữ tỷ lệ
- HDR-03 Tiêu đề không lấn tài khoản
- HDR-04 Menu mở trên nội dung
- HDR-05 Header ghim đúng khi cuộn

## SID Thanh bên

- SID-01 Thu gọn trả lại chiều rộng
- SID-02 Mục hiện tại dễ nhận
- SID-03 Cuộn độc lập nếu yêu cầu
- SID-04 Nhãn dài không che icon
- SID-05 Đóng xong bỏ lớp chắn

## FRM Biểu mẫu

- FRM-01 Nhãn khớp ô
- FRM-02 Lỗi nằm cạnh trường tương ứng
- FRM-03 Giá trị giữ sau lỗi
- FRM-04 Thứ tự Tab hợp lý
- FRM-05 Nút lưu không bị bàn phím che

## INP Ô nhập

- INP-01 Con trỏ nhìn thấy
- INP-02 Gõ tiếng Việt bằng IME không mất chữ
- INP-03 Dán chuỗi dài không tràn khung
- INP-04 Nút xóa không đè chữ
- INP-05 Chế độ chỉ đọc phân biệt được

## DLG Hộp thoại

- DLG-01 Tiêu đề rõ
- DLG-02 Đóng được bằng điều khiển hiển thị
- DLG-03 Focus nằm trong modal
- DLG-04 Trả focus sau đóng
- DLG-05 Nền không cuộn ngoài ý muốn

## SEL Danh sách chọn

- SEL-01 Mở đúng phía còn chỗ
- SEL-02 Không bị vùng cha cắt
- SEL-03 Phím mũi tên chọn đúng
- SEL-04 Escape trả focus
- SEL-05 Lựa chọn dài không lấn nút xóa

## TIP Chú thích

- TIP-01 Hiện khi focus nếu cần
- TIP-02 Không che mục tiêu kế tiếp
- TIP-03 Di chuột vào được khi có nội dung bổ sung
- TIP-04 Đóng được mà không mất vị trí
- TIP-05 Không bị cắt sát mép

## TAB Thẻ

- TAB-01 Thẻ đang chọn nổi bật
- TAB-02 Panel đúng nhãn
- TAB-03 Mũi tên đổi focus đúng
- TAB-04 Ẩn panel cũ khỏi thứ tự Tab
- TAB-05 Đến được thẻ cuối

## PAG Phân trang

- PAG-01 Trang đầu không lùi quá giới hạn
- PAG-02 Trang cuối không tiến quá giới hạn
- PAG-03 Đổi cỡ trang không mất bộ lọc
- PAG-04 Số trang dài không tràn
- PAG-05 Hàng không nhảy cột khi chuyển

## FLT Tìm và lọc

- FLT-01 Xóa lọc phản ánh trên danh sách
- FLT-02 Chip dài không lấn nhau
- FLT-03 Kết quả rỗng có lối thoát
- FLT-04 Không hiển thị kết quả cũ khi gõ nhanh
- FLT-05 Bộ lọc đang áp dụng dễ thấy

## GRD Lưới

- GRD-01 Cột thẳng trục
- GRD-02 Không tràn vùng chứa
- GRD-03 Khoảng cách nhóm nhất quán
- GRD-04 Thẻ cuối không méo
- GRD-05 Thứ tự đọc theo bố cục

## IMG Hình ảnh

- IMG-01 Không méo tỷ lệ
- IMG-02 Cắt ảnh giữ chủ thể
- IMG-03 Ảnh lỗi có thay thế
- IMG-04 Tải chậm không đẩy nút
- IMG-05 Ảnh trang trí không gây nhiễu trình đọc

## ICO Biểu tượng

- ICO-01 Nét đồng nhất cùng nhóm
- ICO-02 Tâm khớp nhãn
- ICO-03 Icon đơn có tên truy cập
- ICO-04 Không mất glyph
- ICO-05 Ý nghĩa nhất quán giữa trang

## CLR Màu sắc

- CLR-01 Chữ thường đủ tương phản
- CLR-02 Trạng thái không chỉ dựa màu
- CLR-03 Viền điều khiển nhận biết được
- CLR-04 Focus phân biệt với nền
- CLR-05 Liên kết dễ nhận

## KBD Bàn phím

- KBD-01 Đến được tác vụ chính
- KBD-02 Không bẫy focus
- KBD-03 Focus luôn thấy
- KBD-04 Thứ tự hợp lý khi bố cục đổi
- KBD-05 Bỏ qua khối lặp khi cần

## STA Trạng thái

- STA-01 Loading không chặn vĩnh viễn
- STA-02 Skeleton ổn định
- STA-03 Thông báo lỗi có cách khôi phục
- STA-04 Thông báo thành công không che thao tác
- STA-05 Trạng thái rỗng dễ hiểu

## CHT Biểu đồ

- CHT-01 Trục đọc được
- CHT-02 Đơn vị rõ
- CHT-03 Chú giải khớp chuỗi
- CHT-04 Điểm dữ liệu không chỉ phân biệt bằng màu
- CHT-05 Có phương án đọc số liệu thay thế

## DAT Lịch

- DAT-01 Ngày chọn phân biệt hôm nay
- DAT-02 Ngày bị khóa rõ
- DAT-03 Đổi tháng không lệch lưới
- DAT-04 Ngày cuối tháng tiếp cận được
- DAT-05 Định dạng ngày nhất quán

## ANI Chuyển động

- ANI-01 Tôn trọng giảm chuyển động
- ANI-02 Không nhấp nháy nguy hiểm
- ANI-03 Không còn lớp chắn sau hiệu ứng
- ANI-04 Không giật khi đảo thao tác
- ANI-05 Không dịch mục tiêu khi bấm

## NAV Điều hướng

- NAV-01 Back khôi phục trạng thái theo yêu cầu
- NAV-02 Liên kết đúng đích
- NAV-03 Breadcrumb đúng cấp
- NAV-04 Tiêu đề trang phản ánh nội dung
- NAV-05 Mục hoạt động nhất quán

## RWD Co giãn

- RWD-01 Không mất chức năng chính
- RWD-02 Không hiện trùng menu
- RWD-03 Không chiếm hết chiều cao bằng vùng cố định
- RWD-04 Không cuộn ngang toàn trang ngoài ý muốn
- RWD-05 Thay đổi kích thước không mất lựa chọn

