# Prototype Feedback Note · Phiên 2

| | |
|---|---|
| **Người điều phối** | Phùng Thị Nhài (2A202603725) |
| **Tester** | P2 (người đã phỏng vấn ngày 17, ẩn tên thật) |
| **Bối cảnh** | Ngồi tại lớp học/phòng lab, thử nghiệm prototype tính năng chuyển tiền thông minh qua tin nhắn (tình huống nhóm 4 người đi ăn cơm trưa, Minh trả hộ 340k và nhắn STK qua chat, chia mỗi người 85k). Tester chia sẻ thói quen thực tế từng đặt cơm trưa qua Zalo, phải copy thủ công từng thông tin (STK, tên chủ tài khoản) vào app ngân hàng nên thấy tốn thời gian và lười. |
| **Thứ tự thử** | A → B → C (lưu ý: trong video thực tế Tester bấm thử lần lượt từ Phương án A, sang B, rồi tới C) |
| **Thời lượng** | ~5 phút 30 giây (video_3: 00:55–03:00 thử A & đầu B; video_2: 00:00–02:58 hoàn tất B, thử C & phỏng vấn cuối phiên; video_1 ghi lại phần mở đầu/nháp ở lượt quay trước) |
| **Help Needed** | A: 0 · B: 0 · C: 0 lần |

## 1. Ghi chép hành vi (Fact-First)

| Tiêu điểm quan sát | Option A | Option B | Option C |
|---|---|---|---|
| **First Action** — bấm/nhìn vào đâu đầu tiên? | Nhìn ô "Dán thông tin từ tin nhắn (không bắt buộc)", quay lại màn hình chat copy toàn bộ tin nhắn, dán vào ô rồi bấm nút "+ Tách thông tin". | Đọc hộp nhập "Nói hoặc gõ", nhấp vào nút micro nhưng nhận ra bản mô phỏng không thu âm được nên quay lại màn hình chat copy tin nhắn, dán vào ô và bấm "Soạn lệnh". | Ở màn hình chat thấy thanh thông báo nổi của Ví TronPay ("Minh vừa nhắn đôi tiền cơm..."), bấm trực tiếp vào thông báo để mở màn hình chuyển tiền đã điền sẵn. |
| **Hesitation** — chỗ lúng túng, dừng lại, hiểu sai | Ở lượt quay nháp (video_1), Tester phân vân khi thấy nhãn (không bắt buộc): "Cái này không bắt buộc, mình không làm được không?... Tại vì nó kêu không bắt buộc thì mình hiểu là mình không làm cũng được". Khi AI tách ra 2 mức tiền (340.000đ và 85.000đ), Tester dừng lại cân nhắc và chọn 85.000đ. | Bấm biểu tượng micro để thử ra lệnh giọng nói nhưng bị khựng lại ("Xin lỗi nha, cái này mình nhầm khi nãy..."), phải quay lại màn chat copy đoạn tin nhắn dán vào. Sau đó thấy AI gợi ý tới 2 người tên Minh nên dừng lại đối chiếu thông tin. | Dừng lại khá lâu ở màn hình kết quả AI đề xuất sẵn; con trỏ chuột rà qua lại giữa tên người nhận (NGUYEN DUC MINH với cảnh báo màu vàng về Lê Văn Minh trong danh bạ), số tiền 85.000đ và nội dung "Tiền cơm trưa" trước khi bấm chuyển. |
| **Evidence Checking** — có đọc minh chứng / cảnh báo không? | Có. Đối chiếu kỹ các chip thông tin AI tách được (Techcombank, 1903 6688 2024, NGUYEN DUC MINH) với đoạn tin nhắn gốc và xác nhận: "Nó khớp với lại cái thông tin ở trên đây nên ra mình sẽ dùng". Đọc mô tả 2 mức tiền để chọn 85.000đ. | Có. Đối chiếu 2 thẻ người nhận AI gợi ý (NGUYEN DUC MINH - 2024 từ Messenger vs LE VAN MINH - 5512 trong danh bạ) để chọn đúng người nhận từ tin nhắn. Phát hiện AI điền sẵn tổng bill 340.000đ nên đọc dòng giải thích bên dưới và bấm "Sửa" thành 85.000đ. | Có. Đọc khung trích dẫn tin nhắn gốc ở đầu màn hình, kiểm tra thông tin người nhận, đọc dòng giải thích dưới số tiền (Tổng hóa đơn 340.000đ, chia 4 người...) và kiểm tra nội dung chuyển khoản. |
| **Control & Recovery** — dùng nút nào để sửa / lấy lại quyền? | Bấm nút "Dùng" trên từng thẻ gợi ý (ngân hàng, STK), bấm chọn chip 85.000đ để ghi đè ô số tiền, bấm "Dùng" ở gợi ý nội dung "Tiền cơm trưa", sau đó kiểm tra màn hình xác nhận và nhập PIN. | Tích chọn radio button đúng người nhận (NGUYEN DUC MINH), bấm nút "Sửa" ở mục Số tiền để nhập tay 85000, bấm "Sửa" ở mục Lời nhắn để sửa thành "gửi tiền cơm", rồi bấm "Tiếp tục". | Kiểm tra các trường đã điền sẵn và bấm trực tiếp nút chính "Chuyển 85.000đ" (không cần dùng tới các nút "Sửa", "Nhắc tôi sau", "Bỏ qua" ở dưới), sau đó bấm "Xác nhận" và nhập PIN. |

**Selected Option:** Option C

**Trade-offs** (lý do chọn, sẵn sàng hy sinh điều gì):

- **Lý do chọn:** Nhanh và tiện nhất vì AI tự đọc tin nhắn ngay trên màn hình chat, hiển thị thông báo nổi và soạn sẵn toàn bộ thông tin (người nhận, số tiền đã chia, nội dung), chỉ cần bấm chuyển.
- **Sẵn sàng hy sinh / chấp nhận đánh đổi:** Chấp nhận đánh đổi rủi ro AI có thể trích xuất/đề xuất sai số tiền (như tổng hóa đơn thay vì tiền chia đầu người) hoặc phải tự tay kiểm tra, nhập lại số tiền để đổi lấy sự tiện lợi, không phải copy-paste thủ công nhiều lần.

**Counter-evidence** (điều đi ngược kỳ vọng của nhóm):

- **Nhãn "(không bắt buộc)" ở Option A gây hiểu nhầm mục đích tính năng:** Nhóm thiết kế dòng "Dán thông tin từ tin nhắn (không bắt buộc)" nhằm giữ luồng nhập tay truyền thống, nhưng khiến Tester tưởng rằng có thể bỏ qua luôn bước dán tin nhắn của bài test.
- **Option B không nhận được câu lệnh ngắn như kỳ vọng:** Thay vì gõ/nói câu lệnh tự nhiên như ví dụ trên màn hình ("chuyển 85k cho Minh..."), Tester lại quay về màn hình chat copy nguyên văn đoạn tin nhắn dài để dán vào ô "Nói hoặc gõ".
- **Thứ tự thử thực tế đảo ngược so với kịch bản dự kiến (A → B → C thay vì B → C → A):** Tester chủ động bấm lần lượt từ trái sang phải (A → B → C) trên màn hình chọn phương án.

## 2. Câu hỏi so sánh (ghi nguyên văn câu trả lời)

1. *“Đặt mình vào tình huống thực tế này, bạn sẽ chọn A, B hay C? Vì sao?”*
   > “Tôi sẽ chọn phương án C bởi vì là phương án C là phương án nhanh nhất. AI nó sẽ đọc cái đoạn tin nhắn, sau đó nó soạn gợi ý ra hết tất cả các thông tin người nhận và cả số tiền và cả nội dung luôn, và chỉ cần việc bấm chuyển thôi thì tôi thấy nó rất là tiện.”
2. *“Ở phương án vừa chọn, bạn muốn tự tay làm khâu nào nhất và sẵn lòng giao cho AI khâu nào?”*
   > “Tôi muốn là tự làm cái phần nhập tiền, tại vì nhập tiền kiểu là cái tiền nó hơi rủi ro, nó hơi nhạy cảm một xíu, nên là mình cần tự là người xác nhận lại cái số tiền đó và muốn AI sẽ là người đọc thông tin của người nhận.”
3. *“Điểm nào ở phương án đó vẫn khiến bạn lấn cấn, lo lắng?”*
   > “Tôi nghĩ là về phần lấn cấn thì có thể là nhiều khi AI nó sẽ không có đề xuất đúng cái số tiền theo cái đoạn tin nhắn, thì nó hơi rủi ro lỡ mình chuyển lộn hay sao đó. Có thể là mình chưa kịp check lại thông tin.”

## 3. Bốn tầng tư duy

### 3.1 OBSERVED (nguyên văn / thao tác, không suy đoán)

- Tester không cần bất kỳ trợ giúp nào (0 lần ở cả 3 phương án) và hoàn thành chuyển tiền thành công ở cả 3 luồng.
- Ở Option A, Tester đọc dòng chữ "Dán thông tin từ tin nhắn (không bắt buộc)" và hỏi người điều phối: "Cái này không bắt buộc, mình không làm được không?". Khi AI tách 2 số tiền (340.000đ và 85.000đ), Tester chọn chip 85.000đ.
- Ở Option B, Tester bấm vào biểu tượng micro, sau đó dừng lại nói "Xin lỗi nha, cái này mình nhầm...", quay lại màn hình chat copy toàn bộ tin nhắn dán vào ô "Nói hoặc gõ". Khi kết quả hiện ra, AI điền mặc định 340.000đ (tổng bill) kèm cảnh báo, buộc Tester phải bấm "Sửa" thành 85000 và sửa lời nhắn thành "gửi tiền cơm".
- Ở Option C, Tester bấm vào thông báo nổi ngay trên màn hình chat, rà chuột qua phần người nhận, số tiền 85.000đ và lời nhắn "Tiền cơm trưa", rồi bấm "Chuyển 85.000đ" mà không chỉnh sửa trường nào.
- Ở phần phỏng vấn cuối phiên, Tester chọn Option C vì nhanh và tiện nhất, nhưng nêu rõ muốn giao cho AI khâu đọc thông tin người nhận và tự tay nhập/xác nhận phần số tiền vì sợ AI đề xuất sai số tiền dẫn đến chuyển nhầm khi chưa kịp kiểm tra lại.

### 3.2 INTERPRETED (diễn giải của nhóm)

- **Giá trị cốt lõi của AI nằm ở việc loại bỏ thao tác copy-paste thông tin tài khoản:** Nỗi đau lớn nhất của người dùng là phải chuyển qua lại giữa app chat và ví điện tử để sao chép từng trường (tên ngân hàng, STK, tên chủ tài khoản) — những dữ liệu cố định, ít rủi ro nhầm lẫn ngữ cảnh.
- **Ranh giới niềm tin (Human–AI Boundary) nằm ở "Số tiền":** Người dùng sẵn sàng giao quyền tự động điền thông tin người nhận cho AI, nhưng coi số tiền là biến số nhạy cảm, rủi ro tài chính cao (nhất là trong các tin nhắn chia tiền nhóm có nhiều con số như tổng bill 340k vs chia đầu người 85k).
- **Tiện lợi quá mức (1-tap prefill ở Option C) đi kèm nỗi lo "chuyển nhầm do quên kiểm tra":** Dù thích tốc độ của Option C, người dùng vẫn lo ngại thói quen bấm nhanh sẽ khiến họ bỏ qua bước kiểm tra nếu AI chia sai tiền.

### 3.3 DECIDED — Next Change đề xuất từ phiên này

- **Làm nổi bật trường "Số tiền" như một điểm dừng kiểm tra bắt buộc (friction có chủ đích) trong Option C:** Thay vì điền sẵn số tiền như một trường tĩnh dễ bị bấm lướt qua, thiết kế ô Số tiền ở trạng thái chờ người dùng xác nhận chủ động (ví dụ: hiển thị các chip gợi ý 85.000đ / 340.000đ hoặc yêu cầu chạm để xác nhận/nhập số tiền) trong khi vẫn tự động điền sẵn toàn bộ thông tin người nhận và nội dung.
- **Sửa microcopy ở Option A:** Đổi "Dán thông tin từ tin nhắn (không bắt buộc)" thành "Dán tin nhắn để AI điền nhanh (hoặc nhập tay bên dưới)" để tránh gây hiểu nhầm cho người dùng.
- **Cải thiện khả năng chia tiền mặc định ở Option B:** Khi tin nhắn có ngữ cảnh chia đều ("chia 4 mỗi người 85k"), AI cần ưu tiên điền sẵn số tiền của cá nhân (85.000đ) thay vì tổng hóa đơn (340.000đ), đồng thời làm rõ gợi ý prompt mẫu ở ô "Nói hoặc gõ".

### 3.4 STILL UNPROVEN (chưa đủ dữ liệu sau một người)

- Nếu áp dụng cơ chế yêu cầu người dùng tự nhập hoặc chạm xác nhận lại số tiền trong Option C (như Tester P2 đề xuất), tốc độ và cảm nhận "nhanh nhất, tiện nhất" của Option C có còn vượt trội so với Option A hay không?
- Trong tình huống thực tế bên ngoài môi trường mô phỏng, người dùng có cảm thấy phiền hoặc lo ngại về quyền riêng tư khi ứng dụng ví tự động đọc nội dung tin nhắn chat để bật thông báo nổi (Option C) hay không?
- Với các tin nhắn có cấu trúc phức tạp hơn (nhiều người nhận, nhiều món đồ, không ghi sẵn số tiền đã chia), tỷ lệ phát hiện lỗi và sửa lại của người dùng ở Option C sẽ thay đổi như thế nào?
