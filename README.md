# K5-Track1-Day19-TronTron

> Báo cáo nhóm Lab ngày 19 · Three Prototypes, One Next Change
> Danh sách thành viên: [TEAM.md](TEAM.md) · Dữ liệu đầu vào: [Day19-input-pack.md](Day19-input-pack.md)

**Mục lục**

1. [Case của nhóm](#1-case-của-nhóm)
2. [Hypothesis Problem](#2-hypothesis-problem)
3. [Three Solution Options](#3-three-solution-options)
4. [Đóng góp của từng thành viên](#4-đóng-góp-của-từng-thành-viên)
5. [Dữ liệu kiểm thử & Bài học](#5-dữ-liệu-kiểm-thử--bài-học)
6. [AI Support Log](#6-ai-support-log)

**Tệp trong repo**

| Tệp | Nội dung |
|---|---|
| [TEAM.md](TEAM.md) | Tên nhóm, họ tên, mã học viên |
| [three-option-design-sheet.md](three-option-design-sheet.md) | Comparison Contract, Distance Check, Human–AI Decision Table |
| [prototype-link.md](prototype-link.md) | Link 3 micro-prototype A/B/C |
| [prototype-feedback-2A202603764.md](prototype-feedback-2A202603764.md) | Phiếu ghi phiên thử · Hoàng Minh Diệp |
| [prototype-feedback-2A202603725.md](prototype-feedback-2A202603725.md) | Phiếu ghi phiên thử · Phùng Thị Nhài |
| [prototype-feedback-2A202603887.md](prototype-feedback-2A202603887.md) | Phiếu ghi phiên thử · Trần Thị Hà Anh |
| [group-feedback-synthesis.md](group-feedback-synthesis.md) | Tổng hợp 3 phiên, Next Change, Still Unproven |
| [ai-support-log.md](ai-support-log.md) | Nhật ký dùng AI của cả nhóm |

---

## 1. Case của nhóm

**Case 3 — Ví điện tử: Chuyển tiền bằng một câu** (giữ nguyên từ ngày 17).

Ô “Nói hoặc gõ” trên ví: người dùng gõ/nói một câu như *“chuyển 200 nghìn cho Lan tiền cơm hôm qua”*, AI dùng câu đó + danh bạ + lịch sử để điền sẵn người nhận, số tiền, lời nhắn; người dùng xác nhận bằng PIN/vân tay.

**Thu hẹp phạm vi ở ngày 19:** dữ liệu ngày 17 cho thấy với người nhận quen, việc chuyển đã đủ nhanh nhờ danh sách đã lưu (Insight 1). Nhóm giữ nguyên case nhưng tập trung vào **người nhận mới gửi STK/QR qua tin nhắn** (Insight 2) và **rủi ro chuyển nhầm người/số tiền** (Insight 3).

## 2. Hypothesis Problem

> **Câu phát biểu 5 thành tố chốt ngày 19:**
> Khi **cần trả một khoản nhỏ cho người chưa có trong danh sách người nhận, chỉ có STK/ảnh QR gửi qua tin nhắn**, **người dùng ví/app ngân hàng chuyển tiền nhiều lần mỗi tuần** gặp khó khăn trong việc **tạo lệnh chuyển đúng người, đúng số tiền** vì **phải tự chép thông tin từ app nhắn tin sang app ngân hàng và tự gõ lại số tiền, trong khi app có thể tự điền một người nhận đã lưu nhưng sai người**, dẫn đến **mất 30 giây – 5 phút mỗi lần và đã có ca chuyển nhầm người/nhầm số tiền phải nhắn hỏi, tra soát**.

**Dữ kiện ngày 17 làm điểm tựa (Gate 1):**

- P2: *“shipper mà, có thể là hôm nay anh này, có thể là hôm nay anh khác… mình hơi bị lười trong cái việc mà lưu số tài khoản và vào ngân hàng paste lại rồi mình dán rồi mình điền số tiền.”* → pain nằm ở người nhận mới.
- P3 (01:42–01:48): *“Mình thấy trong việc chuyển tiền thì mất thời gian nhất có lẽ là việc nhập số tài khoản và số tiền.”*; ước lượng 3–5 phút nếu người mới (00:56–01:09).
- P1 (02:45–02:48): *“mình nhập dư 1 số không”* → chuyển nhầm số tiền, phải chụp lịch sử gửi bạn xử lý.
- P2: *“mình điền tài khoản của trung tâm vào nhưng mà khi mà chuyển khoản thì nó lại nhảy sang tài khoản của bạn mình và lúc đấy mình lại không biết.”* → app tự lấy người nhận đã lưu gây chuyển nhầm.

**Giới hạn đã biết:** 2/3 ví dụ người nhận mới là người bán/shipper (P1, P2), P2 không đúng tiêu chí tuyển, P3 có độ tin cậy thấp. Các dữ kiện này chỉ là điểm tựa, **chưa** chứng minh bài toán.

**Ẩn số còn chưa biết mà ngày 19 muốn kiểm:**

- Khi AI điền sẵn người nhận và số tiền, người dùng muốn giao cho AI khâu nào, và họ có thực sự kiểm tra người nhận/số tiền trước khi xác nhận không?
- Người dùng có chấp nhận nói số tiền, tên người nhận thành tiếng, hoặc cho ví đọc tin nhắn, để đổi lấy ít thao tác hơn không?

## 3. Three Solution Options

Chi tiết cơ chế và Human–AI Decision Table: [three-option-design-sheet.md](three-option-design-sheet.md). Link trải nghiệm: [prototype-link.md](prototype-link.md).

| | Cơ chế hoạt động (ngắn gọn) | Mức tự trị Người – AI | Link prototype |
|---|---|---|---|
| **Option A** | Người dùng dán tin nhắn, bấm “Tách thông tin”; AI chỉ tách STK/ngân hàng/số tiền thành gợi ý cạnh từng ô, người dùng duyệt từng ô | Thấp · User-led / In-line copilot | https://claude.ai/artifact/Xdi55yv5qyrdf6iTFgbbMW (chọn A) |
| **Option B** | Người dùng nói/gõ một câu ý định; AI dùng câu + danh bạ + lịch sử + tin nhắn soạn trọn lệnh nháp, hỏi lại khi trùng tên | Trung bình · Co-creation | https://claude.ai/artifact/Xdi55yv5qyrdf6iTFgbbMW (chọn B) |
| **Option C** | Ví đọc thông báo tin nhắn (quyền Notification access trên Android), tự phát hiện yêu cầu đòi tiền, soạn sẵn lệnh và gửi đề xuất; người dùng chỉ duyệt | Cao · AI-initiated with review | https://claude.ai/artifact/Xdi55yv5qyrdf6iTFgbbMW (chọn C) |

Ở cả 3 option, **chỉ người dùng mới chuyển được tiền** (PIN), và màn hình xác nhận chung luôn hiện tên chủ tài khoản, 4 số cuối STK và nhãn “chưa từng chuyển”.

## 4. Đóng góp của từng thành viên

### Hoàng Minh Diệp · 2A202603764

- **Option phụ trách:** Option A — Tự điền, AI tách khi được gọi (tự trị thấp)
- **Đóng góp vào Human–AI Decision Table:** Duyệt bản nháp Decision Table cùng nhóm; dựng Option A theo cột A của bảng (ai-support-log #3).
- **Hỗ trợ đồng đội:** Tạo khung repo và template các tệp nộp bài (commit `bc4afae`); đưa đề bài vào repo (`363605a`, `5b45a98`); gộp code của nhóm (các commit merge).
- **Phiên test chủ trì:** Tester P1 → [prototype-feedback-2A202603764.md](prototype-feedback-2A202603764.md)

### Phùng Thị Nhài · 2A202603725

- **Option phụ trách:** Option B — Nói/gõ một câu, AI soạn lệnh (tự trị trung bình)
- **Đóng góp vào Human–AI Decision Table:** Soạn bản nháp Hypothesis, Comparison Contract, Distance Check và Decision Table cho cả 3 option để nhóm duyệt (commit `d032c0f`, ai-support-log #2).
- **Hỗ trợ đồng đội:** Dựng màn hình bối cảnh chung, data fixture, màn xác nhận + PIN dùng chung cho cả 3 option (`7ee07f4`); tổng hợp 3 phiếu thành Group Feedback Synthesis và điền README mục 5 (`abfaef9`, `0e1cb8c`).
- **Phiên test chủ trì:** Tester P2 → [prototype-feedback-2A202603725.md](prototype-feedback-2A202603725.md)

### Trần Thị Hà Anh · 2A202603887

- **Option phụ trách:** Option C — AI phát hiện và soạn sẵn (tự trị cao)
- **Đóng góp vào Human–AI Decision Table:** Duyệt bản nháp Decision Table cùng nhóm; dựng Option C và cập nhật cơ chế đọc thông báo (commit `0a8a651`).
- **Hỗ trợ đồng đội:** Đưa đề bài và bộ dữ liệu đầu vào ngày 17 vào repo (`dbffe13`, `33dd82f`); gộp 3 prototype A/B/C vào một link chung, dùng chung giao diện và dữ liệu mẫu (`5c132b0`); soạn kịch bản test Chặng 5 làm mẫu (`b417a3b`).
- **Phiên test chủ trì:** Tester P3 → [prototype-feedback-2A202603887.md](prototype-feedback-2A202603887.md)

## 5. Dữ liệu kiểm thử & Bài học

### 5.1 Dữ kiện quan sát từ từng phiên

| Phiên | Người điều phối | Dữ kiện quan sát chính (OBSERVED) | Option được chọn |
|---|---|---|---|
| 1 | Hoàng Minh Diệp | Thứ tự A → B → C. Ở A phải bấm back về tin nhắn để copy; nhận xét nguyên văn: *“nhiều nút phải bấm và chọn, quá phiền và tốn thời gian”*. Ở C hỏi *“bấm vào thông báo thì có hỏi PIN không, hay chuyển luôn?”* và lo ví đọc tin nhắn có lộ gì không. | C |
| 2 | Phùng Thị Nhài | Thứ tự thực tế A → B → C. Ở A hỏi nhãn “(không bắt buộc)” có bỏ qua được không. Ở B mic không thu âm, P2 dán cả tin nhắn; prototype điền 340.000đ, P2 bấm “Sửa” thành 85000. Ở C rà chuột qua người nhận, số tiền, lời nhắn rồi bấm “Chuyển 85.000đ”, không sửa gì. | C |
| 3 | Trần Thị Hà Anh | Thứ tự C → A → B. Ở A hỏi người điều phối sao chép tin nhắn ở đâu. Dừng và đọc cảnh báo ở cả 3 chỗ mơ hồ (2 số tiền, 2 người tên Minh), chuyển đúng ở cả 3 lượt. Ở C không hiểu vì sao Ví biết Minh đòi tiền. Ở màn xác nhận chỉ kiểm tên, không kiểm 4 số cuối. | C |

### 5.2 Bảng tổng hợp 3 phiên

Xem đầy đủ: [group-feedback-synthesis.md](group-feedback-synthesis.md).

| Nội dung | Phiên 1 | Phiên 2 | Phiên 3 | Pattern / Đối lập |
|---|---|---|---|---|
| First Action | A: back về tin nhắn để copy · B: bật mic · C: mở thông báo | A: quay lại chat copy, dán, “Tách thông tin” · B: bấm mic (không thu âm), dán tin nhắn · C: bấm thông báo | A: hỏi người điều phối copy ở đâu · B: bấm mic · C: mở thông báo | 3/3 mở C bằng thông báo; 3/3 bấm mic đầu tiên ở B; 3/3 phải tìm đường về tin nhắn ở A |
| Major Breakdown | A quá nhiều nút; C không rõ có PIN không, lo bảo mật | A hiểu nhầm “(không bắt buộc)”; B mic hỏng, điền 340k | A không biết copy ở đâu; C không hiểu vì sao Ví biết | Điểm bắt đầu của A không tự giải thích được (3/3); nguồn dữ liệu của C chưa rõ (2/3) |
| Control Taken | Làm lại để về tin nhắn; “Dùng” từng gợi ý | Chọn chip 85k (A); chọn đúng Minh, “Sửa” số tiền và lời nhắn (B); không sửa gì ở C | Không dùng nút sửa nào | Ở C không ai dùng Sửa / Nhắc sau / Bỏ qua; chỉ sửa khi prototype bắt chọn hoặc giá trị sai lộ rõ |
| Selected Option | C | C | C | 3/3 chọn C: không phải copy/gõ lại thông tin |
| Key Trade-off | Đổi bảo mật tin nhắn lấy tốc độ; muốn tự nhìn lại số tiền và tên trước PIN | Chấp nhận rủi ro AI sai số tiền để tiện; muốn tự làm phần số tiền | Muốn tự kiểm tra và xác nhận thanh toán; lo AI sai khi có nhiều STK/số tiền | 3/3 giao AI việc đọc và điền, giữ lại bước xác nhận; 2/3 nêu đích danh số tiền |

### 5.3 Next Change (đúng một)

**Giữ cơ chế của Option C** (Ví đọc tin nhắn và soạn sẵn người nhận, nội dung), nhưng **biến số tiền thành bước người dùng tự chọn trên thẻ đề xuất**: khi tin nhắn có nhiều hơn một con số (ví dụ 340k tổng và 85k mỗi người), thẻ liệt kê tất cả số tiền tìm thấy kèm câu trích từ tin nhắn, **không chọn sẵn**, và nút Chuyển chỉ bật sau khi người dùng chạm chọn. Màn xác nhận ghi rõ “Bước tiếp theo cần PIN”.

**Vì sao:** 3/3 chọn C vì không phải copy/gõ lại, nhưng 3/3 muốn tự giữ bước kiểm tra và 2/3 nêu đích danh số tiền. Ở C, P2 và P3 bấm chuyển mà không sửa gì, P3 chỉ kiểm tên, nên khi số tiền đã điền sẵn thì việc kiểm tra chỉ là nhìn qua. Nơi người dùng thực sự đọc minh chứng và chọn đúng là nơi prototype bắt họ chọn (chip 340k/85k ở A, 2 người tên Minh ở B). P1 thấy duyệt từng ô là quá phiền, nên chỉ thêm **một** điểm chọn.

*Cả nhóm đã xác nhận Next Change này.* Chi tiết dữ kiện: [group-feedback-synthesis.md](group-feedback-synthesis.md#3-quyết-định-next-change-đúng-một).

### 5.4 Still Unproven

- **Tính khả thi của Option C:** cơ chế chỉ làm được trên Android qua quyền đọc thông báo; iOS không cho, và Messenger mã hoá đầu cuối nên ví không đọc được hộp thư. Ví chỉ thấy nội dung hiện trên thông báo (có thể bị rút gọn). Buổi test chỉ đo phản ứng của người dùng với mức tự trị cao, không chứng minh C làm được.
- **Có bắt được lỗi thật không:** buổi test chưa có lượt nào C điền sai, nên chưa biết khi phải tự chọn số tiền người dùng có chọn đúng lúc AI đề xuất sai không.
- **C còn nhanh nhất không:** thêm bước chọn số tiền có làm C mất lợi thế “nhanh nhất, tiện nhất” mà cả 3 người dựa vào để chọn không.
- **Quyền đọc tin nhắn ngoài đời thật:** P1 lo bảo mật, P3 không hiểu vì sao Ví biết; chưa biết người dùng có chấp nhận cấp quyền trên máy thật không.
- **Cơ chế “nói một câu” của B chưa được kiểm chứng:** mic không thu âm ở phiên 2, P2 dán nguyên tin nhắn; chưa biết người dùng có ngại nói thành tiếng nơi công cộng không.
- **3/3 chọn C chưa đủ để nói người dùng muốn mức tự trị cao:** ba người, một tình huống, một bộ dữ liệu mẫu; 2/3 phiên thử C cuối cùng (A → B → C).

## 6. AI Support Log

Chi tiết: [ai-support-log.md](ai-support-log.md).

- **Công cụ đã dùng (ai dùng):** Claude Code — Hoàng Minh Diệp (#1, #3, #5), Phùng Thị Nhài (#2, #4, #6, #7, #12); Claude — Trần Thị Hà Anh (#8–#11, theo commit).
- **AI hỗ trợ hiệu quả ở khâu:** tạo khung repo; soạn bộ dữ liệu đầu vào ngày 19; soạn nháp chặng 1–3 để nhóm duyệt; dựng nhanh micro-prototype HTML/JS với canned AI output và gộp 3 prototype vào một link chung; định dạng phiếu ghi sang Markdown; tổng hợp 3 phiếu thành bảng đối chiếu.
- **Điểm AI sai, nhóm đã tự sửa:** lỗi CSS làm dòng “Đang tách…” không ẩn ở Option A; nút 🎤 ở Option B tự điền câu dựng sẵn dù người dùng chưa nói (đổi sang nhận giọng nói thật); khung điện thoại che nút “Điền tay”; bản tổng hợp viết quá tay rằng ở C người dùng “không thực sự kiểm tra” (sửa thành “kiểm tra chỉ là nhìn qua”); bản nháp design sheet giả định ví đọc được tin nhắn Messenger, không khả thi (đổi sang quyền đọc thông báo Android); code prototype dùng `alert()` và micro trình duyệt không chạy được trong link chung (chuyển sang nhận giọng nói của nền tảng).
