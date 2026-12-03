# Prototype Feedback Note · Phiên 3

| | |
|---|---|
| **Người điều phối** | Trần Thị Hà Anh (2A202603887) |
| **Tester** | P3 (người đã phỏng vấn ngày 17, ẩn tên thật) |
| **Bối cảnh** | 03/12, offline, tester dùng iPhone |
| **Thứ tự thử** | C → A → B |
| **Thời lượng** | Khoảng 3 phút theo đồng hồ phiếu ghi (bắt đầu → kết thúc phiên) |

## 0. Kịch bản test (Chặng 5)

**Link:** https://claude.ai/artifact/Xdi55yv5qyrdf6iTFgbbMW (một link chung, tester tự bấm nút A/B/C ở màn bắt đầu).

**Trước khi tester ngồi vào:** mở link, bấm phím **D** → **Xoá kết quả · bắt đầu phiên mới** → bấm **D** lần nữa để ẩn ghi chú. Đưa máy cho tester ở màn tin nhắn của Minh.

**Lời mở đầu (đọc nguyên văn):**
> “Hôm nay mình không kiểm tra bạn, mình kiểm tra thiết kế. Có 3 cách làm cùng một việc. Bạn cứ dùng như dùng ví của chính mình, vừa làm vừa nói to điều đang nghĩ. Chỗ nào khó là lỗi của thiết kế. Đây là bản mô phỏng, không có tiền thật, mã PIN là 6 số bất kỳ.”

**Context Question (tối đa 2 phút đầu):**
> “Gần đây bạn có từng gặp khó khăn khi trả tiền cho một người chưa có trong danh sách người nhận, chỉ có số tài khoản gửi qua tin nhắn, không?”

Nếu P3 kể một lần cụ thể: hỏi tiếp “Lần đó bạn làm thế nào?”. Không gợi ý câu trả lời. Ghi vào 3.1.

**Outcome Task (đọc nguyên văn, giống nhau cho cả 3 phương án):**
> “Trong tình huống này, bạn hãy thử dùng từng phương án để trả Minh phần tiền cơm trưa của bạn, như cách bạn vẫn làm với ví của mình.”

Không nhắc “kiểm tra đúng người, đúng số tiền”: đó là hành vi cần quan sát.

**Thứ tự:** C → A → B. Giữa các phương án chỉ nói: “Bây giờ bạn thử phương án …”. Không giải thích chúng khác nhau thế nào.

**Ghi chú riêng cho Option C:** nếu P3 dùng iPhone, nói trước một câu: “Bản này mô phỏng một tính năng chỉ có trên điện thoại Android.” Không nói thêm.

**7 hành vi cần để ý (Observation Focus):**

| Hành vi | Ở phiên này, nhìn vào đâu |
|---|---|
| First Action | C: mở thông báo, đóng thông báo hay tự mở Ví? · A: có quay lại tin nhắn để sao chép không, hay gõ tay ngay? · B: nói hay gõ? |
| Hesitation (> 3 giây) | Thẻ đề xuất C, nút “Tách thông tin” A, ô “Nói hoặc gõ” B |
| Evidence Read / Ignored | C: trích dẫn tin nhắn, badge “Chưa từng chuyển”, cảnh báo trùng tên Lê Văn Minh, link “Vì sao…” · A: phần chữ được tô, cảnh báo 2 số tiền · B: dòng nguồn, câu hỏi “có 2 người tên Minh” |
| Misunderstanding | Có tưởng Ví C tự chuyển tiền không? Có tưởng A tự điền vào ô không? |
| Help Needed | Đếm số lần hỏi người điều phối |
| Correction / Recovery | C: Sửa / Nhắc tôi sau / Bỏ qua / tắt quyền · A: ✕ bỏ gợi ý, sửa tay · B: Sửa, Nói lại, Chuyển sang điền tay |
| Selected Option & Trade-off | Hỏi bằng 3 câu ở mục 2 sau khi xong cả 3 |

**Câu hỏi cứu hộ khi P3 bế tắc:**
1. “Bạn cứ nói to điều đang nghĩ nhé.”
2. “Bạn định làm gì tiếp trên màn hình này?”
3. “Theo bạn, hệ thống nên phản hồi thế nào thì bạn yên tâm nhất?”

Nếu P3 hỏi “Cái này hoạt động thế nào?”, hỏi lại: “Theo bạn, nó nên hoạt động thế nào là hợp lý nhất?”

**Sau mỗi phương án:** bấm **D**, chép nhật ký thao tác và tóm tắt phiên (Option C có sẵn số giây xem đề xuất trước khi bấm Chuyển) vào mục 3.1. Ẩn ghi chú trước khi P3 nhìn lại màn hình.

## 1. Ghi chép hành vi (Fact-First)

> Ghi bằng phiếu trắc nghiệm của nhóm; người điều phối đánh dấu sau phiên, theo những gì đã quan sát.

| Tiêu điểm quan sát | Option A | Option B | Option C |
|---|---|---|---|
| **First Action** — bấm/nhìn vào đâu đầu tiên? | Hỏi người điều phối | Bấm micro để nói | Mở thông báo của Ví |
| **Hesitation** — chỗ lúng túng, dừng lại, hiểu sai | Nút “Tách thông tin”; chọn giữa 340k và 85k | Câu hỏi “có 2 người tên Minh” | Cảnh báo trùng tên<br>Hiểu sai: không hiểu vì sao Ví biết |
| **Evidence Checking** — có đọc minh chứng / cảnh báo không? | Đọc cảnh báo 2 số tiền | Đọc câu hỏi 2 người tên Minh | Đọc cảnh báo trùng tên Lê Văn Minh |
| **Control & Recovery** — dùng nút nào để sửa / lấy lại quyền? | Không dùng | Không dùng | Không dùng |
| **Kết quả lượt này** | Đúng người, đúng 85.000đ | Đúng người, đúng 85.000đ | Đúng người, đúng 85.000đ |
| **Help Needed** — số lần hỏi người điều phối | 1 | 0 | 0 |

**Selected Option:** Option C

**Trade-offs** (lý do chọn, sẵn sàng hy sinh điều gì): Chọn C vì tiện và nhanh: AI lấy thông tin từ tin nhắn và tự điền. Đổi lại, P3 vẫn muốn tự giữ bước kiểm tra thông tin giao dịch và xác nhận thanh toán (câu 1 và 2 ở mục 2).

**Counter-evidence** (điều đi ngược kỳ vọng của nhóm): P3 dùng iPhone nhưng chọn C, phương án chỉ làm được trên Android (quyền đọc thông báo). Lựa chọn này là với một tính năng P3 không dùng được trên máy của mình.

## 2. Câu hỏi so sánh (ghi nguyên văn câu trả lời)

1. *“Đặt mình vào tình huống thực tế này, bạn sẽ chọn A, B hay C? Vì sao?”*
   > Mình cảm thấy phương án C rất tiện, vì chỉ cần qua tin nhắn có thể tự động điền thông tin cũng như chuyển sang app ngân hàng nhanh chóng và chính xác.
2. *“Ở phương án vừa chọn, bạn muốn tự tay làm khâu nào nhất và sẵn lòng giao cho AI khâu nào?”*
   > Mình muốn tự tay làm ở bước kiểm tra thông tin giao dịch và xác nhận thanh toán, còn AI sẽ giúp trích xuất thông tin qua nội dung tin nhắn
3. *“Điểm nào ở phương án đó vẫn khiến bạn lấn cấn, lo lắng?”*
   > có thể khi trích xuất và tự động điền thông tin bị sai khi có nhiều hơn 1 stk/ngân hàng/số tiền/nội dung chuyển khoản.

## 3. Bốn tầng tư duy

### 3.1 OBSERVED (nguyên văn / thao tác, không suy đoán)

- **Câu hỏi bối cảnh, P3 trả lời:** “Mình thường phải chuyển tiền cho shipper, thường shipper sẽ gửi stk, ngân hàng và số tiền cần trả qua tin nhắn sms hoặc zalo, sau đó tôi sẽ điền thông tin đó để chuyển tiền.”
- **Option C:** P3 mở thông báo của Ví trước tiên; dừng ở cảnh báo trùng tên và đọc cảnh báo trùng tên Lê Văn Minh; không hiểu vì sao Ví biết Minh đòi tiền; không dùng Sửa / Nhắc tôi sau / Bỏ qua, không mở “Vì sao tôi thấy đề xuất này?”. Chuyển đúng người, đúng 85.000đ.
- **Option A:** hành động đầu tiên là hỏi người điều phối: P3 hỏi **sao chép tin nhắn ở đâu**; dừng ở nút “Tách thông tin” và ở bước chọn giữa 340k và 85k; đọc cảnh báo 2 số tiền; không dùng nút sửa nào. Chuyển đúng người, đúng 85.000đ.
- **Option B:** hành động đầu tiên là bấm micro để nói; dừng ở câu hỏi “có 2 người tên Minh” và đọc câu hỏi đó; không dùng nút sửa nào. Chuyển đúng người, đúng 85.000đ.
- Ở màn xác nhận, P3 **chỉ kiểm tên chủ tài khoản**, không kiểm 4 số cuối STK, vì **tin rằng tên là đủ** (người điều phối xác nhận sau phiên, không tách theo từng phương án).
- P3 chọn **Option C**. Muốn tự làm bước kiểm tra thông tin và xác nhận thanh toán, giao AI bước trích xuất; lo AI trích sai khi tin nhắn có nhiều STK / số tiền (nguyên văn ở mục 2).
- Thiết bị của P3: iPhone.

### 3.2 INTERPRETED (diễn giải của nhóm)

- **JTBD của P3:** Khi shipper nhắn số tài khoản, ngân hàng và số tiền qua SMS hoặc Zalo, tôi muốn trả đúng số tiền vào đúng tài khoản mà không phải tự điền lại từng thông tin, để giao dịch xong nhanh và không chuyển nhầm. *(Rút từ câu trả lời bối cảnh và câu 1–3.)*
- **Kỳ vọng của P3 với AI (Expectation):**
  - AI tự trích xuất thông tin từ tin nhắn và điền sẵn, nhanh và chính xác (câu 1, 2).
  - Bước kiểm tra thông tin và xác nhận thanh toán vẫn do P3 làm (câu 2).
  - AI có thể sai khi tin nhắn có nhiều hơn một STK, ngân hàng, số tiền hoặc nội dung (câu 3).
  - Ở C, P3 chưa có kỳ vọng rõ về nguồn dữ liệu: không hiểu vì sao Ví biết Minh đòi tiền.
- Bối cảnh thật của P3 là **trả tiền cho shipper** qua STK gửi bằng SMS/Zalo, không phải trả bạn bè. Khớp Insight 2 ngày 17: pain nằm ở người nhận mới.
- **Điểm dừng ở cả 3 phương án đều là chỗ có hai lựa chọn mơ hồ**: 2 người tên Minh (B, C) hoặc 2 số tiền (A). P3 đọc cảnh báo ở cả 3 chỗ và chọn đúng. Nỗi lo P3 nói ra ở câu 3 khớp với chỗ P3 thực sự dừng lại.
- Ở C, P3 **không hiểu vì sao Ví biết** nhưng cũng không mở “Vì sao tôi thấy đề xuất này?”. Lời giải thích hiện đang nằm sau một đường link, chưa đủ để đặt kỳ vọng (trụ cột Expectation).
- Ở A, P3 hỏi **sao chép tin nhắn ở đâu** ngay từ đầu. Nút sao chép nằm ở màn tin nhắn, còn A mở thẳng vào form chuyển tiền và không có gì chỉ đường quay lại tin nhắn. Điểm bắt đầu của A chưa tự giải thích được.
- P3 chọn mức tự trị cao (C) nhưng vẫn muốn giữ quyền kiểm tra và xác nhận: AI soạn, người duyệt.
- Ở màn xác nhận, P3 tin rằng **tên là đủ** để biết đúng người nên bỏ qua 4 số cuối. Nhưng tên có thể trùng (như bẫy hai người tên Minh), và 4 số cuối mới là căn cứ chắc hơn. Màn xác nhận chung hiện không cho người dùng lý do để kiểm 4 số cuối.

### 3.3 DECIDED — Next Change đề xuất từ phiên này

- Ở Option C, khi tin nhắn có **nhiều hơn một** số tiền, STK hoặc người nhận trùng tên, thẻ đề xuất **liệt kê tất cả giá trị tìm thấy và để người dùng chọn**, thay vì Ví tự chọn rồi chỉ ghi chú. Căn cứ: đây là điểm dừng ở cả 3 phương án và là nỗi lo P3 tự nói ra.

### 3.4 STILL UNPROVEN (chưa đủ dữ liệu sau một người)

- Khi hai người nhận **trùng cả tên chủ tài khoản**, P3 có còn tin rằng tên là đủ, hay sẽ chuyển sang kiểm 4 số cuối: buổi test không có tình huống này.
- P3 dùng iPhone, còn C chỉ khả thi trên Android. Chưa biết P3 có chấp nhận cấp quyền đọc thông báo trên máy thật không.
- Lựa chọn C của một người không đủ để nói người dùng muốn mức tự trị cao.
