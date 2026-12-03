# Prototype Feedback Note · Phiên 1

| | |
|---|---|
| **Người điều phối** | Hoàng Minh Diệp (2A202603764) |
| **Tester** | P1 (người đã phỏng vấn ngày 17, ẩn tên thật) |
| **Bối cảnh** | 3/12/2026 - offline |
| **Thứ tự thử** | A → B → C |
| **Thời lượng** | 10 phút |

## 1. Ghi chép hành vi (Fact-First)

| Tiêu điểm quan sát | Option A | Option B | Option C |
|---|---|---|---|
| **First Action** — bấm/nhìn vào đâu đầu tiên? | Tôi phải bấm back để quay lại trang tin nhắn để copy tin nhắn | Nút nhập và bật mic để nói | Thông báo đề xuất chuyển tiền hiện lên |
| **Hesitation** — chỗ lúng túng, dừng lại, hiểu sai | Tôi tưởng tôi có thể nhập thông tin bất kỳ về nội dung yêu cầu ck | Không biết nhập vào thì nó có hiểu và trích đúng thông tin không? Đúng người không | Không biết khi click vào thông báo thì có phải qua bước xác thực hay đăng nhập gì không. Và nếu nó theo dõi tin nhắn như vậy thì liệu app có bảo mật không |
| **Evidence Checking** — có đọc minh chứng / cảnh báo không? | Không đọc ghi chú giới hạn dưới nút “Tách thông tin” (*“AI chỉ đọc đoạn bạn dán…”*) nên tưởng có thể nhập yêu cầu bất kỳ. | Tự đặt câu hỏi AI có trích đúng thông tin, đúng người không, nhưng chưa ghi nhận P1 đọc dòng nguồn từng trường, badge “Người nhận mới” hay cảnh báo trùng tên với Lê Văn Minh để tự trả lời | Hiểu là ví đang đọc tin nhắn, nên lo về bảo mật. |
| **Control & Recovery** — dùng nút nào để sửa / lấy lại quyền? | Bấm làm lại/chọn phương án khác để quay lại tin nhắn cho việc sao chép, rồi bấm “Dùng” cho từng gợi ý; P1 thấy *“nhiều nút phải bấm và chọn”*.  | Chỉ bấm mở thông báo đề xuất; chưa biết sau đó còn bước xác thực/PIN. |

**Selected Option:** Option [ C ]

**Trade-offs** (lý do chọn, sẵn sàng hy sinh điều gì): Vì C có ít thao tác nhất, từ lúc nhận được thông tin chuyển tiền đến lúc chuyển tiền thành công rất nhanh. Nhưng mặc khác, tôi phải hy sinh về bảo mật dữ liệu cá nhân, tin nhắn, đây có thể là phương án đối với tôi có thể hy sinh được vì các tin nhắn chuyển tiền của tôi không có gì nhạy cảm lắm.

**Counter-evidence** (điều đi ngược kỳ vọng của nhóm): Nhóm thiết kế các bước kiểm soát (dán → tách → bấm “Dùng” từng ô → xác nhận) để giảm nhầm số tiền — đúng loại lỗi P1 từng gặp ở ngày 17 (*“mình nhập dư 1 số không”*). Nhưng P1 lại xem chính các bước đó là gánh nặng: *“nhiều nút phải bấm và chọn, quá phiền và tốn thời gian”*.

## 2. Câu hỏi so sánh (ghi nguyên văn câu trả lời)

1. *“Đặt mình vào tình huống thực tế này, bạn sẽ chọn A, B hay C? Vì sao?”*
   > Chọn C, vì tin nhắn tới là ví hiện gợi ý luôn, không phải copy hay gõ lại. A với B phải qua lại nhiều bước quá
2. *“Ở phương án vừa chọn, bạn muốn tự tay làm khâu nào nhất và sẵn lòng giao cho AI khâu nào?”*
   > Đọc tin nhắn với điền thông tin thì cho AI làm. Nhưng số tiền và tên người nhận mình muốn tự nhìn lại một lần trước khi nhập PIN, vì mình từng nhập dư số 0
3. *“Điểm nào ở phương án đó vẫn khiến bạn l ấn cấn, lo lắng?”*
   > Ví đọc tin nhắn của mình thì có lộ gì không? Và bấm vào thông báo thì có hỏi PIN không, hay chuyển luôn?

## 3. Bốn tầng tư duy

### 3.1 OBSERVED (nguyên văn / thao tác, không suy đoán)

- Nhận xét chung của P1 sau khi thử cả 3 prototype (nguyên văn):
  > “tôi thấy nó hơi khó dùng, phải tốn thao tác sao chép hoặc gõ lại tin nhắn một cách thủ công nhiều, nhiều nút phải bấm và chọn, quá phiền và tốn thời gian”
- … (bổ sung thao tác quan sát được: bấm gì đầu tiên, dừng ở đâu, số giây mỗi option — lấy từ ghi chú điều phối, phím **D**)

### 3.2 INTERPRETED (diễn giải của nhóm)

- “Sao chép hoặc gõ lại tin nhắn” là thao tác chính của **Option A** (sao chép rồi dán) và **Option B** (gõ/nói lại ý định). P1 không muốn phải **tự chuyển thông tin** từ tin nhắn sang ví — giống pain đã thấy ở ngày 17 (tải ảnh QR từ Zalo sang app ngân hàng, 03:38–04:01) nên P1 ưu tiên option C hơn. 
- “Nhiều nút phải bấm và chọn”: với P1, công sức duyệt từng ô (chọn số tiền, bấm “Dùng” cho từng gợi ý) lớn hơn lợi ích kiểm soát. Có thể P1 chấp nhận để AI làm nhiều hơn nếu **chỉ phải kiểm tra một lần** ở cuối.

### 3.3 DECIDED — Next Change đề xuất từ phiên này

- Bỏ bước người dùng tự sao chép/gõ lại: thông tin lấy thẳng từ tin nhắn (hướng của Option C), và gom các lượt bấm “Dùng” từng ô thành **một màn kiểm tra duy nhất** trước PIN, giữ cảnh báo cho chỗ AI không chắc (340k/85k, trùng tên Minh). *(Đề xuất của phiên 1 — chờ đối chiếu với 2 phiên còn lại trong group-feedback-synthesis.md.)*

### 3.4 STILL UNPROVEN (chưa đủ dữ liệu sau một người)

- P1 có chọn Option C, và khi ít thao tác hơn P1 có **thật sự kiểm tra** số tiền và người nhận trước khi bấm PIN không? (ẩn số chính của nhóm)
- P1 có ngại cho ví quyền đọc tin nhắn (điều kiện để bỏ bước sao chép) không?
