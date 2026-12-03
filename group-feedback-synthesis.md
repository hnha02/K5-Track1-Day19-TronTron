# Group Feedback Synthesis · TronTron

> Tổng hợp từ 3 phiếu độc lập: [Phiên 1 · Diệp](prototype-feedback-2A202603764.md) · [Phiên 2 · Nhài](prototype-feedback-2A202603725.md) · [Phiên 3 · Hà Anh](prototype-feedback-2A202603887.md)
>
> Mọi dữ kiện dưới đây lấy từ 3 phiếu ghi; trích dẫn là nguyên văn của tester trong phiếu.

## 1. Bảng đối chiếu 3 phiên

| Nội dung | Feedback 1 (P1 · Diệp) | Feedback 2 (P2 · Nhài) | Feedback 3 (P3 · Hà Anh) | Pattern hoặc Điểm đối lập |
|---|---|---|---|---|
| **First Action** | A: bấm back về tin nhắn để copy · B: bật mic để nói · C: mở thông báo đề xuất | A: quay lại chat copy tin nhắn, dán, bấm “Tách thông tin” · B: bấm mic, không thu được âm, quay lại copy tin nhắn dán vào · C: bấm thẳng vào thông báo nổi | A: hỏi người điều phối sao chép tin nhắn ở đâu · B: bấm mic để nói · C: mở thông báo của Ví | **3/3** mở C bằng thông báo, không ai tự mở Ví. **3/3** bấm mic đầu tiên ở B. **3/3** phải tìm đường quay lại tin nhắn ở A trước khi làm được gì. |
| **Major Breakdown** | A: *“nhiều nút phải bấm và chọn, quá phiền và tốn thời gian”* · C: không biết bấm thông báo có hỏi PIN không, lo app đọc tin nhắn có bảo mật không | A: nhãn “(không bắt buộc)” khiến P2 hỏi có bỏ qua được không · B: mic không thu âm, P2 dán cả tin nhắn; prototype điền 340.000đ, P2 phải bấm “Sửa” thành 85000 | A: không biết sao chép tin nhắn ở đâu (hỏi người điều phối) · C: không hiểu vì sao Ví biết Minh đòi tiền | **Điểm bắt đầu của A không tự giải thích được (3/3).** C bị hỏi về **nguồn dữ liệu / quyền đọc tin nhắn** ở 2/3 (P1, P3). |
| **Control Taken** | A: bấm làm lại để quay về tin nhắn, bấm “Dùng” cho từng gợi ý · C: chỉ mở thông báo | A: “Dùng” từng thẻ, chọn chip 85.000đ · B: chọn đúng NGUYEN DUC MINH, “Sửa” số tiền và lời nhắn · C: không sửa gì, bấm “Chuyển 85.000đ” | Không dùng nút sửa nào ở cả A, B, C | Ở C **không ai** dùng Sửa / Nhắc tôi sau / Bỏ qua. Người dùng chỉ tự sửa khi prototype **bắt buộc phải chọn** (chip 2 số tiền ở A, 2 người tên Minh ở B) hoặc khi giá trị sai lộ rõ (340k ở B). |
| **Selected Option** | Option C | Option C | Option C | **3/3 chọn C**, cả 3 cùng lý do: không phải copy hay gõ lại thông tin từ tin nhắn. |
| **Key Trade-off** | Đổi bảo mật tin nhắn lấy tốc độ (*“các tin nhắn chuyển tiền của tôi không có gì nhạy cảm lắm”*); vẫn muốn tự nhìn lại **số tiền và tên người nhận** trước PIN | Chấp nhận rủi ro AI đề xuất sai số tiền để đổi lấy tiện lợi; muốn **tự làm phần số tiền** | Muốn **tự kiểm tra thông tin giao dịch và xác nhận thanh toán**; lo AI trích sai khi tin nhắn có nhiều STK / số tiền | **3/3 giao AI việc đọc và điền thông tin, nhưng giữ lại cho mình bước xác nhận**, và 2/3 nêu đích danh **số tiền**. |

## 2. Quy luật hành vi (Patterns)

- **Lặp lại ở ≥ 2 người:**
  - **Không muốn tự chuyển thông tin từ tin nhắn sang ví (3/3).** Cả 3 chọn C vì không phải copy/gõ lại. Đây đúng là pain ở ngày 17 (Insight 2: lấy STK/QR từ tin nhắn sang app ngân hàng). P2 và P3 đều tự kể bối cảnh thật là trả tiền shipper qua STK gửi bằng Zalo/SMS.
  - **Ranh giới niềm tin nằm ở số tiền (và người nhận).** P1: *“số tiền và tên người nhận mình muốn tự nhìn lại một lần trước khi nhập PIN, vì mình từng nhập dư số 0”*. P2: *“Tôi muốn là tự làm cái phần nhập tiền… nó hơi nhạy cảm”*. P3: *“Mình muốn tự tay làm ở bước kiểm tra thông tin giao dịch và xác nhận thanh toán”*.
  - **Ở C, kiểm tra chỉ là nhìn qua.** Cả 3 nói muốn tự kiểm tra. Ở C, P2 rà chuột qua người nhận, số tiền, lời nhắn rồi bấm chuyển, không sửa gì; P3 không dùng nút sửa nào và chỉ kiểm tên chủ tài khoản, không kiểm 4 số cuối, vì *tin rằng tên là đủ*. C điền sẵn đúng 85.000đ nên buổi test chưa cho biết người dùng có bắt được lỗi nếu AI điền sai hay không.
  - **Chỗ mơ hồ là chỗ người dùng dừng lại và đọc minh chứng.** 2 số tiền (340k / 85k) và 2 người tên Minh là nơi P2, P3 dừng, đọc cảnh báo và chọn đúng. P2 và P3 cùng lo AI trích sai khi tin nhắn có nhiều con số / nhiều STK.
  - **Điểm bắt đầu của A gây lúng túng (3/3):** P1 phải bấm back, P2 hiểu nhầm nhãn “(không bắt buộc)”, P3 hỏi người điều phối sao chép ở đâu.
- **Mâu thuẫn giữa các tester:**
  - P1 coi các bước kiểm soát của A (dán → tách → “Dùng” từng ô) là **gánh nặng**, trong khi P2, P3 lại muốn **giữ quyền kiểm tra**. Hai điều này không ngược nhau nếu đọc kỹ: P1 cũng muốn *“tự nhìn lại một lần”*. Người dùng muốn **một lần kiểm tra có trọng tâm**, không muốn duyệt từng ô.
  - Về quyền đọc tin nhắn: P1 chấp nhận vì tin nhắn chuyển tiền *“không có gì nhạy cảm lắm”* nhưng vẫn hỏi *“có lộ gì không?”*; P3 không hiểu vì sao Ví biết; P2 không nhắc tới.
- **Bất ngờ so với kỳ vọng của nhóm:**
  - Nhóm thiết kế A để giảm nhầm số tiền (đúng lỗi P1 gặp ở ngày 17), nhưng P1 lại chọn C, phương án ít bước nhất.
  - Ở B, P2 không nói một câu ngắn như ví dụ mà dán nguyên tin nhắn dài; cả 3 đều bấm mic đầu tiên. Cơ chế “nói một câu ý định” của B chưa được thử đúng cách ở phiên 2.
  - P3 dùng iPhone nhưng chọn C, phương án dựa trên quyền đọc thông báo chỉ có trên Android.
  - P1 không biết C còn bước PIN (*“bấm vào thông báo thì có hỏi PIN không, hay chuyển luôn?”*): kỳ vọng về mức tự trị của C chưa được đặt rõ.

## 3. Quyết định Next Change (đúng MỘT)

> *Đề xuất từ bản tổng hợp, cả nhóm xác nhận trước khi nộp.*

**Next Change:** Giữ cơ chế của **Option C** (Ví đọc tin nhắn và soạn sẵn người nhận, nội dung), nhưng **biến số tiền thành bước người dùng tự chọn trên thẻ đề xuất**: khi tin nhắn có nhiều hơn một con số (ví dụ 340k tổng và 85k mỗi người), thẻ liệt kê **tất cả** số tiền tìm thấy kèm câu trích từ tin nhắn, **không chọn sẵn**, và nút Chuyển chỉ bật sau khi người dùng chạm chọn. Màn xác nhận ghi rõ “Bước tiếp theo cần PIN”.

**Dữ kiện cụ thể từ 3 phiên dẫn đến quyết định này:**

- **3/3 chọn C** vì không phải copy/gõ lại thông tin từ tin nhắn → giữ hướng AI đọc tin nhắn và soạn sẵn.
- **3/3 muốn tự giữ bước kiểm tra**, 2/3 nêu đích danh số tiền (P1 *“từng nhập dư số 0”*, P2 *“tự làm cái phần nhập tiền”*) → số tiền là chỗ người dùng muốn tự quyết.
- **Ở C, P2 và P3 bấm chuyển mà không sửa gì**, P3 chỉ kiểm tên → khi số tiền đã điền sẵn, việc kiểm tra chỉ là nhìn qua và chưa chắc bắt được lỗi; P2 tự nói lo *“mình chưa kịp check lại thông tin”*. Bắt người dùng chạm chọn số tiền biến việc nhìn qua thành một quyết định chủ động.
- **Nơi người dùng đọc minh chứng và chọn đúng là nơi prototype bắt chọn** (chip 340k/85k ở A, 2 người tên Minh ở B) → dùng lại đúng cơ chế đó cho số tiền ở C.
- **P1 thấy duyệt từng ô là “quá phiền”** → chỉ thêm **một** điểm chọn (số tiền), không thêm bước duyệt cho mọi trường.
- P3 lo AI sai *“khi có nhiều hơn 1 stk/ngân hàng/số tiền”*; P1 hỏi *“có hỏi PIN không, hay chuyển luôn?”* → liệt kê mọi giá trị tìm thấy và ghi rõ bước PIN.

## 4. Still Unproven

- **Có bắt được lỗi thật không:** khi số tiền phải tự chạm chọn, người dùng có chọn đúng khi AI đề xuất sai không? Buổi test chưa có lượt nào C điền sai.
- **C còn nhanh nhất không:** thêm một bước chọn số tiền có làm C mất lợi thế “nhanh nhất, tiện nhất” mà cả 3 người dựa vào để chọn không? (P2 nêu)
- **Quyền đọc tin nhắn ngoài đời thật:** người dùng có chấp nhận cấp quyền đọc thông báo / tin nhắn trên máy thật không? P1 lo bảo mật, P3 không hiểu vì sao Ví biết, P3 dùng iPhone (không hỗ trợ cơ chế này).
- **Cơ chế “nói một câu” của B chưa được kiểm chứng:** mic không thu âm ở phiên 2, P2 dán nguyên tin nhắn; chưa biết người dùng có thật sự nói một câu ý định không, và có ngại nói thành tiếng nơi công cộng không (ẩn số từ ngày 17).
- **Tên có đủ để nhận đúng người không:** P3 chỉ kiểm tên, không kiểm 4 số cuối; buổi test không có tình huống hai người trùng cả tên chủ tài khoản.
- **3/3 chọn C chưa đủ để nói người dùng muốn mức tự trị cao.** Ba người, một tình huống, một bộ dữ liệu mẫu; cả 3 đều là người đã được phỏng vấn ở ngày 17.

## 5. Giới hạn của dữ liệu test

| Phiên | Giới hạn | Cách nhóm xử lý |
|---|---|---|
| 1 | Mục 3.1 OBSERVED chỉ có một câu nhận xét chung, chưa có thao tác chi tiết từng phương án và số giây; ô Control & Recovery của B/C chưa tách rõ; chưa ghi P1 có đọc cảnh báo trùng tên / 2 số tiền không. Thứ tự A → B → C nên C là phương án thử cuối cùng. | Chỉ dùng những gì có trong phiếu (trích dẫn nguyên văn, First Action, trade-off). Không suy ra hành vi kiểm tra minh chứng của P1. |
| 2 | Thứ tự thực tế A → B → C thay vì B → C → A như kế hoạch, giống phiên 1 nên C là phương án cuối ở 2/3 phiên. Mic ở B không thu được âm, P2 dán cả tin nhắn nên chưa thử đúng cơ chế “nói một câu”. B điền 340.000đ là do **luật của prototype lấy con số đầu tiên trong đoạn dán**, không phải hành vi thiết kế của B. Help Needed ghi 0 nhưng P2 có hỏi người điều phối về nhãn “(không bắt buộc)” ở lượt quay nháp. P2 lệch tiêu chí tuyển từ ngày 17 (chủ yếu chuyển cho shipper). | Không dùng lỗi 340k để kết luận B kém hơn C ở khâu số tiền. Coi B là chưa kiểm chứng (mục 4). Ghi chú thứ tự thử khi đọc kết quả “chọn C”. |
| 3 | Phiên ngắn (~3 phút); phần hành vi ghi bằng phiếu trắc nghiệm sau phiên. P3 dùng iPhone, C chỉ khả thi trên Android. Việc chỉ kiểm tên, không kiểm 4 số cuối chưa tách theo từng phương án. | P3 thử C đầu tiên (C → A → B) mà vẫn chọn C, nên phần nào giảm lo ngại về thứ tự thử. Ghi vấn đề Android/iPhone vào Still Unproven. |
