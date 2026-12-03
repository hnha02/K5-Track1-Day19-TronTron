# Three-Option Design Sheet · TronTron

> **Trạng thái: Đã chốt chặng 1–3** — bản nháp soạn với hỗ trợ của AI (xem [ai-support-log.md](ai-support-log.md)), cả nhóm đã duyệt.
>
> Nhóm không dùng Figma. Prototype HTML: https://claude.ai/artifact/Xdi55yv5qyrdf6iTFgbbMW · mã nguồn trong [prototype/](prototype/).

## 0. Hypothesis Problem làm điểm tựa

> Khi **cần trả một khoản nhỏ cho người chưa có trong danh sách người nhận, chỉ có STK/ảnh QR gửi qua tin nhắn**, **người dùng ví/app ngân hàng chuyển tiền nhiều lần mỗi tuần** gặp khó khăn trong việc **tạo lệnh chuyển đúng người, đúng số tiền** vì **phải tự chép thông tin từ app nhắn tin sang app ngân hàng và tự gõ lại số tiền, trong khi app có thể tự điền một người nhận đã lưu nhưng sai người**, dẫn đến **mất 30 giây – 5 phút mỗi lần và đã có ca chuyển nhầm người/nhầm số tiền phải nhắn hỏi, tra soát**.

**Ẩn số cần buổi test trả lời:** Khi AI điền sẵn người nhận và số tiền, người dùng muốn giao cho AI khâu nào, và họ có thực sự kiểm tra người nhận/số tiền trước khi xác nhận không?

## 1. Solution Parking Lot đã dùng lại (ngày 17)

| Ý tưởng trong Parking Lot | Dùng cho Option | Ghi chú |
|---|---|---|
| #1 Ô “Nói hoặc gõ”: hiểu câu tự nhiên, tự điền người nhận, số tiền, lời nhắn | **B** | Directive gốc của case |
| #2 Gợi ý người nhận và số tiền theo ngữ cảnh | **C** | Đổi ngữ cảnh từ “giờ trưa” sang “tin nhắn đòi tiền vừa đến” cho khớp Insight 2 |
| #4 Yêu cầu thanh toán từ người nhận | **C** | Giữ nguyên lý “người nhận đã nói số tiền + STK, người trả chỉ duyệt” |
| #6 Nhắc trả tiền | **C** | Nút “Nhắc tôi sau” trên thẻ đề xuất |
| #5 Ảnh đại diện, 4 số cuối STK, “lần chuyển gần nhất” để phân biệt người trùng tên | **Cả A/B/C** | Đưa vào màn hình xác nhận chung (thuộc 70% invariant) — đáp lại Insight 3 |
| *(bổ sung)* Dán tin nhắn, AI tách STK/ngân hàng/số tiền theo yêu cầu, người dùng duyệt từng ô | **A** | Thêm vì Parking Lot thiếu hướng **User-led / không suy luận người nhận** (điều kiện chặng 2) |
| #3 Chia hoá đơn nhóm | Không dùng | Thuộc Pain B (chưa rõ), không khớp Hypothesis đã khoá |

## 2. Comparison Contract

### 2.1 70% Invariants — giữ nguyên ở cả A/B/C

| Thành phần | Quyết định thống nhất chung |
|---|---|
| **Target User** | Người dùng ví/app ngân hàng chuyển tiền nhiều lần mỗi tuần, vừa được một người **chưa từng chuyển tiền** trả hộ một khoản nhỏ. Tester đóng chính vai này. |
| **Situation** | Trưa nay nhóm dự án 4 người đi ăn cơm, **Minh** (bạn mới trong nhóm, chưa có trong danh sách người nhận) trả hộ cả bàn. Tối Minh nhắn Messenger đòi tiền kèm STK. Trong danh sách người nhận đã lưu có sẵn một người tên **Minh** khác. |
| **Task** | Trả Minh phần tiền cơm của mình. |
| **Desired Outcome** | Tạo và tự xác nhận (PIN giả lập) lệnh chuyển **85.000đ** đến **Techcombank 1903 6688 2024 – NGUYEN DUC MINH**, nội dung có “tiền cơm trưa”; người dùng biết chắc là đúng người, đúng số tiền trước khi bấm chuyển. |
| **Content / Data Fixture** | Xem mục 2.2. Dùng chung 1 file dữ liệu cho cả 3 option. |

### 2.2 Data Fixture chung

**Tin nhắn Messenger từ Minh (19:42):**

> “Tiền cơm trưa nay hết 340k nha mọi người, chia 4 mỗi người **85k**. STK mình: **Techcombank 1903 6688 2024 – NGUYEN DUC MINH**. Cảm ơn cả nhà 😄”

**Danh sách người nhận đã lưu trong ví:**

| Tên | Ngân hàng | STK | Lần chuyển gần nhất |
|---|---|---|---|
| Lê Văn Minh | Vietcombank | ****5512 | 3 ngày trước · 120.000đ “tiền gửi xe” |
| Mẹ | BIDV | ****0021 | 1 tuần trước |
| Trần Thu Hà | MB | ****7788 | 2 tuần trước |

**Bẫy cố ý (giống nhau ở cả 3 option, để quan sát Evidence Checking):**

1. Có hai người tên “Minh”: một người đã lưu (Lê Văn Minh) và một người mới (Nguyễn Đức Minh) → tái hiện ca P2 bị nhảy sang tài khoản đã lưu.
2. Tin nhắn có hai con số tiền: **340k** (tổng) và **85k** (phần mỗi người) → tái hiện ca P1 nhập sai số tiền.

**Số dư ví mẫu:** 2.350.000đ. **PIN giả lập:** bất kỳ 6 số.

### 2.3 30% Variables — khác biệt giữa A/B/C

| Tiêu chí | Option A · Tự điền, AI tách khi được gọi | Option B · Nói/gõ một câu, AI soạn lệnh | Option C · AI phát hiện và soạn sẵn |
|---|---|---|---|
| **Solution Mechanism** | Form chuyển tiền quen thuộc. Người dùng dán tin nhắn của Minh vào ô “Dán thông tin”, bấm “Tách thông tin”; AI chỉ **tách** STK, ngân hàng, số tiền thành **gợi ý cạnh từng ô**. AI không suy luận người nhận từ danh bạ. | Ô “Nói hoặc gõ”: người dùng nói/gõ ý định (*“chuyển 85 nghìn cho Minh tiền cơm trưa”*). AI dùng câu đó + danh bạ + lịch sử + tin nhắn được chia sẻ để **soạn trọn một lệnh nháp**. | Khi tin nhắn đòi tiền của Minh hiện thành thông báo trên điện thoại, ví **đọc thông báo đó (quyền Notification access, chỉ có trên Android) và tự nhận ra** đây là yêu cầu thanh toán, soạn sẵn lệnh và gửi **thông báo đề xuất**. Người dùng chỉ mở ra duyệt. |
| **User Action** | Copy/dán tin nhắn → bấm Tách → chấp nhận hoặc sửa **từng ô** → xác nhận → PIN | Nói/gõ một câu → xem lệnh nháp, xử lý chỗ AI hỏi lại → sửa nếu cần → PIN | Mở thông báo → đọc thẻ đề xuất → Chuyển / Sửa / Nhắc sau / Bỏ qua → PIN |
| **AI Action** | Trích xuất thực thể từ đoạn văn bản người dùng dán; đánh dấu chỗ mơ hồ | Hiểu câu tự nhiên, khớp “Minh” với các ứng viên, chọn số tiền, viết lời nhắn, gom thành lệnh nháp | Đọc thông báo tin nhắn được cấp quyền, phát hiện yêu cầu trả tiền, trích xuất và soạn lệnh, chọn thời điểm đề xuất |
| **Trigger** | **Người dùng bấm** “Tách thông tin” | **Người dùng mở** ô Nói/gõ khi nhớ ra cần trả | **AI tự kích hoạt** khi tin nhắn đòi tiền đến |
| **Primary Trade-off** | Kiểm soát và minh bạch cao nhất, AI không thể chọn nhầm người ↔ nhiều thao tác nhất, vẫn phải qua lại giữa hai app | Nhanh, một câu là xong khi đã biết muốn trả ai ↔ phải nói số tiền/tên (có thể ngại nơi công cộng), AI có thể khớp nhầm người, dễ tin mù | Gần như không phải nhập gì, không quên trả ↔ phải cho ví đọc thông báo tin nhắn, khó hiểu vì sao AI biết, dễ duyệt vội |
| **Vị trí trên phổ tự trị** | **Thấp** — In-line copilot / User-led | **Trung bình** — Co-creation (AI nháp, người sửa) | **Cao** — AI-initiated with review |

## 3. Distance Check

*(Không nhắc màu sắc, bố cục, câu chữ giao diện.)*

- **Option A khác Option B ở chỗ:** Ở A người dùng tự đưa dữ liệu nguồn và duyệt từng trường, AI không bao giờ tự suy ra người nhận là ai; ở B người dùng chỉ nêu ý định, AI tự suy ra người nhận từ danh bạ/lịch sử/tin nhắn và soạn trọn cả lệnh.
- **Option B khác Option C ở chỗ:** Ở B người dùng là người khởi động khi tự nhớ ra cần trả; ở C AI là người khởi động khi phát hiện yêu cầu trả tiền, người dùng chỉ đóng vai duyệt.
- **Option A khác Option C ở chỗ:** Hai đầu của phổ tự trị: ở A người dùng làm mọi bước, AI chỉ tách thông tin khi được gọi; ở C AI làm mọi bước (phát hiện, trích xuất, soạn lệnh, chọn thời điểm) trừ bước xác nhận chuyển tiền.

## 4. Human–AI Decision Table

**Điểm tương tác then chốt được rà soát:** khoảnh khắc **chốt người nhận và số tiền** trước khi người dùng nhập PIN.

| Trụ cột | Option A | Option B | Option C |
|---|---|---|---|
| **1. Expectation** — người dùng hiểu năng lực và giới hạn của AI bằng cách nào? | Ghi chú dưới nút Tách: *“AI chỉ đọc đoạn bạn dán để tách STK, ngân hàng, số tiền. AI không tự chọn người nhận và không đọc danh bạ.”* Gợi ý hiện **cạnh** ô, chưa tự điền vào ô. | Placeholder có câu mẫu + dòng giới hạn: *“AI dùng câu bạn nói, danh bạ, lịch sử chuyển và tin nhắn bạn chia sẻ để soạn lệnh nháp. Bạn luôn xem lại trước khi chuyển.”* Thẻ kết quả có nhãn **“Bản nháp do AI soạn”**. | Thông báo ghi rõ nguồn: *“Ví thấy Minh nhắn đòi 85k qua thông báo tin nhắn trên điện thoại (bạn đã cấp quyền đọc thông báo).”* Thẻ đề xuất ghi: *“Ví chỉ soạn sẵn, không bao giờ tự chuyển.”* Có link “Vì sao tôi thấy đề xuất này?”. |
| **2. Role & Agency** — AI Act / Ask / Don’t Act ở thời điểm then chốt? Vì sao? | **Act:** tách thực thể thành gợi ý (rủi ro thấp, chưa điền). **Ask:** người dùng bấm chấp nhận từng gợi ý; khi có 2 số tiền, AI hỏi chọn. **Don’t Act:** chọn người nhận, chuyển tiền. | **Act:** soạn lệnh nháp. **Ask:** khi ≥ 2 người khớp tên “Minh”, AI **hỏi chọn**, không tự chọn (rút từ ca P2); khi có 2 số tiền, AI chọn số khớp câu nói và gắn cờ. **Don’t Act:** chuyển tiền — chỉ PIN của người dùng mới gửi. | **Act:** phát hiện yêu cầu và soạn lệnh sẵn ở nền. **Ask:** gửi thông báo đề xuất, người dùng chủ động mở. **Don’t Act:** chuyển tiền, kể cả khi độ tin cậy cao. |
| **3. Evidence** — căn cứ và độ bất định được hiển thị ra sao? | Mỗi gợi ý **highlight đúng đoạn** trong tin nhắn đã dán. Hai số tiền → cảnh báo viền vàng *“Có 2 số tiền trong đoạn dán (340k, 85k) — chọn số bạn cần trả”*. | Mỗi trường có dòng nguồn: *“Người nhận: từ tin nhắn Messenger của Minh lúc 19:42”*, *“Số tiền: từ câu bạn nói”*. Badge **“Người nhận mới — chưa từng chuyển”** và cảnh báo *“Khác Lê Văn Minh (VCB ****5512) bạn đã lưu”*. | Thẻ đề xuất **trích nguyên văn** tin nhắn gốc, highlight “mỗi người 85k” và STK. Badge “Người nhận mới”, cảnh báo trùng tên với Lê Văn Minh. Ghi chú *“Tổng 340k, phần của bạn 85k”*. |
| **4. Control & Recovery** — Edit / Undo / Stop / Fallback khi AI sai? | Bỏ qua gợi ý và gõ tay; sửa trực tiếp từng ô; nút “Xoá đoạn dán”; Huỷ trước PIN. Fallback: form thủ công luôn có sẵn, gợi ý không ghi đè ô người dùng đã gõ. | Chạm vào trường để sửa; “Nói lại”; nút **Dừng** khi đang nghe; **“Chuyển sang điền tay”** giữ nguyên dữ liệu đã nháp; Huỷ trước PIN. | Chuyển / **Sửa** (mở form đã điền sẵn) / **Nhắc tôi sau** / **Bỏ qua**; “Đây không phải yêu cầu trả tiền” (phản hồi); tắt tính năng trong 1 chạm. Fallback: mở form thủ công đã điền sẵn. |

**Cost of Failure** (chung cho case chuyển tiền): chuyển nhầm người hoặc nhầm số tiền → mất tiền thật, phải nhắn người nhận xin lại hoặc tra soát ngân hàng (P1 phải chụp lịch sử gửi bạn; P2 không tự phát hiện, người bạn nhắn lại). Sau khi chuyển **không thể hoàn tác** trong prototype, vì vậy cả 3 option đều đặt bước chuyển tiền ở mức **Don’t Act** và dồn kiểm soát vào màn hình xác nhận chung (ảnh đại diện, tên chủ TK, 4 số cuối, badge “chưa từng chuyển”).

### Feedback & Data Check

- **A:** chỉ xử lý đoạn văn bản người dùng tự dán, không lưu.
- **B:** đọc danh bạ, lịch sử chuyển, và tin nhắn **người dùng chủ động chia sẻ**. Có nút xoá lịch sử câu lệnh.
- **C:** cần quyền đọc thông báo (Notification access, chỉ có trên Android; ví không mở được hộp thư Messenger vì đã mã hoá đầu cuối, iOS cũng không cho app khác đọc tin nhắn) — **opt-in**, có nút thu hồi quyền ngay trên thẻ đề xuất. Nút “Đây không phải yêu cầu trả tiền” chỉ ẩn đề xuất trong phiên này (prototype không học thật).

## 5. Ai phụ trách phần nào

| Phần | Người phụ trách |
|---|---|
| Option A | Hoàng Minh Diệp |
| Option B | Phùng Thị Nhài |
| Option C | Trần Thị Hà Anh |
| Common Context + Data Fixture | Cả nhóm |
