# Bộ dữ liệu đầu vào Lab ngày 19 · Nhóm TronTron

> Kế thừa từ lab ngày 17. **Case giữ nguyên: Case 3 — Ví điện tử: Chuyển tiền bằng một câu.**
> Thành viên: Trần Thị Hà Anh (2A202603887) · Hoàng Minh Diệp (2A202603764) · Phùng Thị Nhài (2A202603725)
> Nguồn gốc: [README.md](README.md) và thư mục [interview/](interview/) của repo ngày 17.

**Mục lục**

1. [Insight Summary ngày 17](#1-insight-summary-ngày-17) (tài liệu chính của Chặng 1)
2. [Hypothesis Problem](#2-hypothesis-problem)
3. [Ba bản Practice Notes (P1, P2, P3)](#3-ba-bản-practice-notes)
4. [Solution Parking Lot](#4-solution-parking-lot)
5. [Conversation Guide ngày 17](#5-conversation-guide-ngày-17) (chỉ để tra ngữ cảnh)

---

## 0. Tóm tắt nhanh để mở đầu Chặng 1

| | Nội dung |
|---|---|
| **Case** | Ô “Nói hoặc gõ” trên ví: gõ/nói một câu như *“chuyển 200 nghìn cho Lan tiền cơm hôm qua”*, AI dùng câu đó + danh bạ + lịch sử để điền sẵn người nhận, số tiền, lời nhắn; user xác nhận bằng PIN/vân tay. |
| **Capability trung tính** | Giúp người dùng đi từ ý định “trả tiền cho người này, khoản này” đến một lệnh chuyển **đúng người, đúng số tiền, có lý do rõ ràng**, với ít công sức và ít sai sót hơn hiện tại. Người dùng vẫn giữ quyền quyết định cuối cùng. |
| **Giả thuyết A** (thao tác tạo lệnh) với người nhận quen | Bị làm yếu / bác bỏ một phần |
| **A’** — vướng khi người nhận **mới** | Được ủng hộ (nhưng 2/3 ví dụ là người bán/shipper) |
| **B** — không biết số tiền / bận rồi quên | Chưa rõ |
| **Sai sót nhập liệu có hậu quả** | Được ủng hộ (2/3 ca là nhầm **số tiền**, 1 ca nhầm người do app tự lấy người nhận đã lưu) |

---

## 1. Insight Summary ngày 17

### 1.1 Gom insight

| Thành viên | Người dùng đã nói hoặc làm gì? (nguyên văn) | Nhóm hiểu điều đó nghĩa là gì? | Với giả thuyết của nhóm |
|---|---|---|---|
| **Hoàng Minh Diệp** (P1) | **Làm:** khoảng một tháng trước chuyển nhầm cho bạn vì nhập thừa một số 0, phải vào lịch sử giao dịch chụp màn hình gửi bạn để xử lý (02:36–03:07). **Nói:** *“mình nhập dư 1 số không”* (02:45–02:48). **Làm:** đặt đồ ăn qua Zalo, người bán gửi ảnh mã, P1 tải ảnh rồi mở app ngân hàng để quét (03:38–04:01). | Sai sót nằm ở **số tiền**, không chỉ ở người nhận. Bước tốn công với người mới là **đưa ảnh QR từ app nhắn tin sang app ngân hàng**, và người mới đó là **người bán**. | **Chưa rõ.** Ủng hộ phần “dễ sai khi nhập”, nhưng sai ở số tiền chứ không ở người nhận; ví dụ người mới không phải bạn bè. |
| **Phùng Thị Nhài** (P2) | **Nói:** *“về người thân hay bạn bè thì mình cũng… hiện tại mình chưa thấy gặp vấn đề gì.”* **Nói:** *“shipper mà, có thể là hôm nay anh này, có thể là hôm nay anh khác… mình hơi bị lười trong cái việc mà lưu số tài khoản và vào ngân hàng paste lại rồi mình dán rồi mình điền số tiền.”* **Làm:** định chuyển tiền học cho trung tâm, giao dịch lại đi sang STK một người bạn đã lưu: *“nó lại nhảy sang tài khoản của bạn mình và lúc đấy mình lại không biết.”* | Với người nhận quen, việc chuyển đã đủ nhanh nhờ danh sách đã lưu. Công sức dồn vào **người nhận mới mỗi lần** (shipper). Danh sách người nhận đã lưu **có thể gây chuyển nhầm** khi người dùng vội. | **Bác bỏ** A ở nhóm người nhận quen. **Ủng hộ** A ở nhóm người nhận mới, nhưng ngoài bối cảnh P2P. **B không thấy** (số tiền luôn biết trước). |
| **Trần Thị Hà Anh** (P3) | **Nói:** *“…mình cũng hay sử dụng các cái [app ngân] hàng để thực hiện [chuyển] khoảng 2-3 lần một ngày.”* (00:32–00:43) · *“Mình thấy trong việc chuyển tiền thì mất thời gian nhất có lẽ là việc nhập số tài khoản và số tiền.”* (01:42–01:48) · *“…mình thường chọn những [người] mà mình hay chuyển từ danh sách gần đây thì việc đấy mình cảm thấy có tiện lợi hơn.”* (04:31–04:43) · *“…đến khi các bạn đã nhắc thì mình mới nhớ ra là phải chuyển lại.”* (03:33–03:37) | Chuyển cho bạn bè rất thường xuyên khi chia tiền ăn. Lặp lại pattern của P2: người quen thì chọn từ danh sách gần đây, người mới thì phải tìm thông tin tài khoản trong tin nhắn. Có tín hiệu B khi chia tiền nhóm. *Tất cả là mô tả chung, chưa có một lần cụ thể.* | **Chưa rõ.** Ủng hộ A với người nhận mới, bác bỏ A với người quen, có tín hiệu B. Độ tin cậy thấp. |

### 1.2 Điều lặp lại ở 2 người trở lên

| Hành vi hoặc tình huống | P1 | P2 | P3 |
|---|---|---|---|
| Người nhận quen đã được lưu sẵn hoặc chọn từ danh sách gần đây | ✓ | ✓ | ✓ |
| Với người nhận mới: lấy STK hoặc ảnh QR từ tin nhắn rồi chuyển sang app ngân hàng | ✓ (người bán, Zalo) | ✓ (shipper) | ✓ (bạn gửi mã hoặc STK qua tin nhắn) |
| Đã chuyển nhầm hoặc suýt nhầm | ✓ nhầm số tiền | ✓ nhầm người nhận | ✓ suýt nhầm người, suýt nhầm số tiền |
| Quên chuyển và được người kia nhắc | ✓ (gắn với app, Wi-Fi) | | ✓ (chia tiền nhóm) |

### 1.3 Ba insight kèm bằng chứng nguyên văn

**Insight 1 — Với người nhận quen, bước “tìm người nhận” gần như đã được giải.**
Cả 3 đều đã có workaround cho người hay chuyển (lưu tài khoản, danh sách người nhận, chuyển gần đây).

> P2: *“về người thân hay bạn bè thì mình cũng… hiện tại mình chưa thấy gặp vấn đề gì.”*
> P3: *“…mình thường chọn những [người] mà mình hay chuyển từ danh sách gần đây thì việc đấy mình cảm thấy có tiện lợi hơn.”* (transcript tự động, 04:31–04:43)

**Insight 2 — Pain thao tác có thật nhưng nằm ở người nhận mới, không phải người trong danh bạ/lịch sử.**
Cả 3 đều kể việc lấy STK hoặc ảnh QR từ tin nhắn rồi chuyển sang app ngân hàng. Tuy nhiên ví dụ của P1 và P2 là người bán/shipper (không phải P2P), và directive dựa vào danh bạ + lịch sử nên không giúp được trường hợp này.

> P2: *“shipper mà, có thể là hôm nay anh này, có thể là hôm nay anh khác… mình hơi bị lười trong cái việc mà lưu số tài khoản và vào ngân hàng paste lại rồi mình dán rồi mình điền số tiền.”*
> P3: *“Đặc biệt là khi mình chưa từng [giao] dịch cho tài khoản đó thì mình cũng phải tìm lại thông tin… chính xác.”* (transcript tự động, 01:48–01:56)

**Insight 3 — Sai sót có hậu quả thật, và một ca nhầm xảy ra chính vì app tự lấy người nhận đã lưu.**

> P1: *“mình nhập dư 1 số không”* (transcript tự động, 02:45–02:48)
> P2: *“mình điền tài khoản của trung tâm vào nhưng mà khi mà chuyển khoản thì nó lại nhảy sang tài khoản của bạn mình và lúc đấy mình lại không biết.”*

Đây là cảnh báo cho cách “AI tự chọn người nhận”: nếu tự động hoá việc chọn người, rủi ro chuyển nhầm có thể tăng chứ không giảm.

### 1.4 Kết luận về giả thuyết

| Giả thuyết | Trạng thái | Căn cứ |
|---|---|---|
| **A** — vướng ở bước xác định người nhận, nhập thông tin (với người quen) | **Bị làm yếu / bác bỏ một phần** | Người quen đã có danh sách lưu sẵn; P2 nói “chưa thấy gặp vấn đề gì” |
| **A’** — vướng ở nhập thông tin khi người nhận **mới** | **Được ủng hộ** | Cả 3 kể; nhưng 2/3 ví dụ là người bán/shipper, ngoài phạm vi P2P |
| **B** — không biết số tiền / bận rồi quên | **Chưa rõ** | P1, P3 có nhắc quên và bị nhắc nhưng không kể được một lần cụ thể; số tiền thường biết trước |
| Sai sót nhập liệu có hậu quả | **Được ủng hộ** | Cả 3 có ca nhầm/suýt nhầm |

### 1.5 Điều bất ngờ, nằm ngoài giả thuyết ban đầu

- Pain về người nhận mới xuất hiện rõ nhất khi **trả tiền cho người bán, shipper** qua ảnh QR hoặc STK gửi trong tin nhắn, không phải khi trả tiền cho bạn bè.
- **Danh sách người nhận đã lưu là một nguồn gây nhầm** (P2). Đây là cảnh báo trực tiếp cho solution directive, vốn dựa vào danh bạ và lịch sử để tự chọn người nhận.
- P1 nhắc tới chuyện **app ngân hàng hoặc Wi-Fi không ổn định** làm chuyển trễ. Đây là một barrier nhóm chưa hề nghĩ tới.

### 1.6 Ẩn số còn lại (cần kiểm ở ngày 19)

- Tỉ lệ các lần chuyển cho **người nhận mới** so với **người nhận quen** trong một tuần là bao nhiêu? Có thể đếm từ lịch sử giao dịch của người dùng.
- B có thật không, nếu hỏi kỹ **một lần quên cụ thể** (khoản gì, trễ bao lâu, bị nhắc mấy lần)?
- Với tình huống chia tiền nhóm, pain có nằm ở **người ứng tiền trước** (phải nhắc, phải đối soát) hơn là ở người chuyển không?
- Người dùng mất bao lâu, thực tế đo được, để đưa ảnh QR hoặc STK từ app nhắn tin sang app ngân hàng?
- Chưa rõ thời gian/chi phí xử lý các vụ chuyển nhầm (đã lấy lại tiền chưa, mất bao lâu).
- Chưa kiểm chứng user có thoải mái nói số tiền, tên người nhận thành tiếng nơi công cộng hay tin AI chọn người không.

### 1.7 Giới hạn của dữ liệu

| Record | Giới hạn | Cách nhóm xử lý |
|---|---|---|
| P1 | Bản ghi chỉ khoảng 5 phút 16 giây, ngắn hơn lượt 15 phút. Nhiều chi tiết của lần trả tiền cơm chưa được hỏi (số tiền, chuyển ngay hay để sau) | Chỉ dùng những gì có trong bản ghi, kèm mốc thời gian. Không tự suy thêm |
| P2 | Không đúng tiêu chí tuyển: 7 ngày qua chỉ chuyển cho shipper, không chuyển cho bạn bè hay người thân | Giữ làm **evidence biên**: cho thấy pain ở người nhận mới, và cho thấy người nhận quen không có vấn đề. Không dùng để kết luận về hành vi chuyển P2P |
| P3 | Bản ghi chỉ khoảng 6 phút 33 giây. Câu hỏi dạng “bạn thường…”, chưa neo vào một lần cụ thể; có câu gợi ý sẵn (Messenger/Zalo, “không tiện thao tác”). Từ 04:46 interviewer nhắc thẳng solution | Mức tin cậy thấp. Phần từ 04:46 không tính là evidence về pain. Không dùng các chi tiết do câu hỏi gợi ý làm bằng chứng |

---

## 2. Hypothesis Problem

**Problem Hypothesis nhóm chốt ngày 17:**

> Người dùng ví thường xuyên phải trả lại các khoản nhỏ cho bạn bè hoặc người thân (tiền cơm, tiền góp chung). Họ tốn công và dễ sai nhất ở **bước xác định người nhận và nhập thông tin chuyển tiền**, đặc biệt khi người nhận chưa có trong danh sách gần đây hoặc trùng tên. Hậu quả là họ trì hoãn, đôi khi chuyển nhầm, hoặc phải nhắn hỏi lại.

**JTBD Hypothesis:**

> Khi **tôi vừa được người khác trả hộ một khoản nhỏ**, tôi muốn **trả lại đúng người, đúng số tiền ngay lúc đó mà không mất công**, để có thể **không phải nhớ khoản nợ và giữ quan hệ sòng phẳng**.

**Hai cách giải thích cạnh tranh:**

- **Pain A — barrier nằm ở thao tác tạo lệnh:** Khi cần trả lại một khoản nhỏ cho người quen, người chuyển tiền gặp khó khăn trong việc tạo lệnh chuyển nhanh và đúng vì phải đi qua nhiều bước để xác định người nhận (tìm STK, chọn ngân hàng, phân biệt người trùng tên) và tự gõ số tiền, nội dung, dẫn đến mất thời gian, đôi khi chuyển nhầm người, hoặc ngại thao tác nên để sau.
- **Pain B — barrier nằm ở thông tin và thời điểm:** Khi cần trả lại một khoản chi chung, người chuyển tiền gặp khó khăn trong việc trả đúng và đúng lúc vì không biết chính xác phần mình là bao nhiêu và lúc phát sinh khoản nợ thì đang bận nên không chuyển ngay, dẫn đến quên trả, người ứng tiền phải nhắc, cả hai bên đều ngại.

**Actor chính:** người chuyển tiền (user ví đã chuyển P2P cho bạn bè/người thân trong 7 ngày qua). **Nhánh giữ lại:** người ứng tiền trước (phải nhắc, phải đối soát).

**Chuỗi thay đổi kỳ vọng:** Solution → User chọn gõ hoặc nói một câu thay vì đi luồng chuyển tiền cũ → Lệnh được tạo nhanh hơn, ít nhầm người hơn, có lời nhắn rõ hơn → User chuyển ngay lúc phát sinh, ít phải sửa hay tra soát → Outcome. *Mắt xích yếu nhất: user có tin máy đoán đúng người nhận và chịu đổi thói quen không.*

**Điều có thể khiến nhóm sửa hoặc bác bỏ giả thuyết (đặt từ ngày 17):**

- Đa số user nói chuyển cho người quen chỉ mất vài giây nhờ “chuyển gần đây” hoặc QR → bác bỏ A. *(Ngày 17: đã thấy điều này ở người quen.)*
- Lý do chuyển trễ chủ yếu là chưa biết phải trả bao nhiêu hoặc lúc đó bận → chuyển sang B.
- Pain lớn nhất được kể từ phía người ứng tiền → đổi actor.
- User ngại nói số tiền, tên người nhận thành tiếng nơi công cộng, hoặc không tin AI chọn đúng người → pain có thể có thật, nhưng hình thức nhập bằng câu không phù hợp.

---

## 3. Ba bản Practice Notes

> Bản gốc, bản ghi âm và transcript: [interview/](interview/). Trích dẫn lấy từ **transcript tự động**; chữ trong `[ ]` là chỗ sửa lỗi nhận dạng rõ ràng, không đổi ý. Không ghi tên thật người được phỏng vấn.

### 3.1 P1 · Interviewer: Hoàng Minh Diệp (2A202603764)

Bản ghi khoảng 5 phút 16 giây. **Đúng tiêu chí tuyển:** Có — chuyển cho bạn cùng phòng hôm qua, sau khi bạn đặt cơm giúp (00:02–00:18).

| Điều cần giữ lại | Ghi chép |
|---|---|
| Câu chuyện gần nhất | Tối hôm qua chuyển tiền cho bạn cùng phòng sau khi nhờ bạn đặt cơm/mua đồ ăn giúp (00:12–00:18, 00:50–00:58). Địa điểm và chuyển ngay hay để sau: chưa được làm rõ. |
| Các bước thực tế | Sau khi nhận mã hoặc thông tin chuyển tiền, cần khoảng **30 giây–1 phút** để lưu mã hoặc nhập thông tin tài khoản, rồi nhập số tiền (00:58–01:21; ước lượng, không đo). Gặp trực tiếp thì mở app quét mã; nhận mã qua tin nhắn thì tải ảnh, mở app chọn ảnh để quét; không có mã thì nhập STK rồi số tiền (01:28–02:06). |
| Khó khăn và workaround | Nhập thông tin người nhận/quét mã mất thời gian hơn nhập số tiền (02:07–02:27). Với người mới: đặt đồ ăn qua Zalo, người bán gửi ảnh mã, tải ảnh rồi mở app ngân hàng quét (03:38–04:01). Với người hay chuyển: dùng chức năng lưu tài khoản, nhưng vẫn phải nhập số tiền (04:03–04:33). |
| Hậu quả | Khoảng một tháng trước chuyển nhầm số tiền do **nhập dư một số 0**; vào lịch sử giao dịch, chụp màn hình gửi bạn để xử lý; tốn thời gian và công sức (02:36–03:07). Chưa rõ kết quả hoàn tiền. Vài lần quên và được bạn nhắc, gắn với app bảo trì hoặc Wi-Fi không ổn định (03:08–03:26); không có chi tiết một lần cụ thể. |
| Exact quote | “mình nhập dư 1 số không” (02:45–02:48); “nó cũng hơi tốn thời gian bất tiện cho mình thật” (01:19–01:21). |
| Nghiêng về | **A có tín hiệu, chưa đủ kết luận.** B/khác cần tìm hiểu thêm. Lần chuyển cho người mới là trả người bán, không phải P2P. |

### 3.2 P2 · Interviewer: Phùng Thị Nhài (2A202603725)

**Đúng tiêu chí tuyển:** Không — 7 ngày qua chỉ chuyển khoản cho shipper (đơn Shopee). Evidence dùng được nhưng **lệch tiêu chí**.

| Điều cần giữ lại | Ghi chép |
|---|---|
| Câu chuyện gần nhất | Mua hàng trên Shopee, chuyển khoản trả shipper. Shipper gửi sẵn **số tiền** và **STK** (có lúc gửi QR). Chưa xác định ngày cụ thể và địa điểm. |
| Các bước thực tế | Mở app VietinBank → đăng nhập → lưu QR hoặc copy STK shipper gửi → dán STK vào app ngân hàng → điền số tiền → chuyển. Số tiền biết chính xác từ đầu. Rảnh thì chuyển luôn, bận thì để sau (nói chung chung). |
| Khó khăn và workaround | Ngại bước lưu QR/STK rồi dán sang app ngân hàng, vì mỗi lần là một shipper khác (**người nhận mới**). Với bạn bè/người thân: lưu vào danh sách “Người nhận”, lần sau chỉ chọn rồi chuyển — *chưa gặp vấn đề gì*. |
| Hậu quả | **Chuyển nhầm một lần**: định chuyển tiền học (khá lớn) cho trung tâm, nhập STK trung tâm nhưng giao dịch lại đi sang STK một người bạn đã lưu; user không phát hiện, người bạn tự thấy và nhắn lại. User cho là do *quá vội*. Chưa hỏi: thời điểm, cách lấy lại tiền, mất bao lâu. |
| Exact quote | *“về người thân hay bạn bè thì mình cũng… hiện tại mình chưa thấy gặp vấn đề gì.”* · *“shipper mà, có thể là hôm nay anh này, có thể là hôm nay anh khác… mình hơi bị lười trong cái việc mà lưu số tài khoản và vào ngân hàng paste lại rồi mình dán rồi mình điền số tiền.”* · *“mình điền tài khoản của trung tâm vào nhưng mà khi mà chuyển khoản thì nó lại nhảy sang tài khoản của bạn mình và lúc đấy mình lại không biết.”* |
| Nghiêng về | **A, chỉ với người nhận mới** (shipper, không phải P2P). Với người quen A **yếu**. **B không thấy.** Hai câu “đúng rồi” cuối buổi trả lời câu hỏi dẫn dắt nên **không tính là evidence**. |

### 3.3 P3 · Interviewer: Trần Thị Hà Anh (2A202603887)

Bản ghi khoảng 6 phút 33 giây. **Đúng tiêu chí tuyển:** Có, một phần — chuyển cho bạn bè 2–3 lần/ngày khi chia tiền ăn (00:27–00:43), nhưng **chưa kể được một lần cụ thể**.

> ⚠️ Câu hỏi chủ yếu dạng “bạn thường…”; có câu gợi ý sẵn (“messenger hoặc là [Zalo]” 02:07–02:10; “không tiện thao tác” 02:27–02:34). **Từ 04:46 interviewer nói thẳng solution** → phần này không tính là evidence về pain, chỉ giữ làm tham khảo thiết kế (lo nhận sai số tiền, lo người khác nghe thấy, muốn xem lại toàn bộ thông tin trước khi chuyển).

| Điều cần giữ lại | Ghi chép |
|---|---|
| Câu chuyện gần nhất | Chưa có câu chuyện cụ thể. Sau các lần đi chơi, đi ăn thì chia tiền và chuyển trả phần mình (00:27–00:43). Tuần vừa rồi chủ yếu chuyển cho bạn bè, tiền ăn uống, chia đồ (04:08–04:21). |
| Các bước thực tế | Mở app ngân hàng → đăng nhập → chuyển tiền → nhập số tiền, xác nhận người nhận → nhập nội dung → xác nhận (01:16–01:33). Người hay chuyển: chọn từ danh sách gần đây (04:31–04:43). Người mới: bạn gửi mã/STK qua tin nhắn, qua lại giữa hai app (02:10–02:27). Ước lượng **1–2 phút** nếu đã có tài khoản, **3–5 phút** nếu người mới (00:56–01:09). |
| Khó khăn và workaround | Nhập STK và số tiền, nhất là tài khoản chưa từng giao dịch (01:42–02:00). Bất tiện khi đang ăn ngoài, bận tay (02:34–02:50; trả lời câu có gợi ý). Workaround: chọn từ danh sách gần đây; kiểm tra lại số tiền và tên trước khi xác nhận (03:03–03:12, 03:54–04:00). |
| Hậu quả | **Suýt nhầm** người giống tên, kịp sửa nhờ kiểm tra lại (02:56–03:12). **Từng nhập nhầm số tiền**, sửa trước khi hoàn tất (03:13–03:20). **Quên chuyển sau bữa ăn nhóm, chia bill**, đến khi bạn nhắc (03:25–03:37). Chưa hỏi: lần quên là khi nào, bao nhiêu, bị nhắc mấy lần. |
| Exact quote | *“…khoảng 2-3 lần một ngày.”* (00:32–00:43) · *“Mình thấy trong việc chuyển tiền thì mất thời gian nhất có lẽ là việc nhập số tài khoản và số tiền.”* (01:42–01:48) · *“…mình thường chọn những [người] mà mình hay chuyển từ danh sách gần đây thì việc đấy mình cảm thấy có tiện lợi hơn.”* (04:31–04:43) · *“…đến khi các bạn đã nhắc thì mình mới nhớ ra là phải chuyển lại.”* (03:33–03:37) |
| Nghiêng về | **Cả A và B, chưa tách được.** A khi người nhận mới; A yếu với người quen; B khi chia tiền nhóm. Mức tin cậy **thấp**. |

### 3.4 Bảng so sánh P1, P2, P3

| | P1 | P2 | P3 |
|---|---|---|---|
| Đúng tiêu chí? | Có — trả bạn cùng phòng tiền cơm hôm qua | Không — chỉ chuyển cho shipper | Một phần — 2–3 lần/ngày, chưa có lần cụ thể |
| Vướng ở đâu | A: lưu mã/nhập thông tin người nhận tốn hơn nhập số tiền | A, chỉ với người nhận mới (shipper) | A khi người nhận mới · B khi chia tiền nhóm |
| Hậu quả cụ thể | Nhập dư một số 0, phải chụp lịch sử gửi bạn xử lý | Chuyển nhầm tiền học sang STK bạn đã lưu | Suýt nhầm người tên giống; quên trả bị nhắc |
| Người nhận | Bạn cùng phòng (quen); người mới là người bán | Shipper mới mỗi lần; bạn bè/người thân đã lưu | Cả hai |
| Workaround | Lưu tài khoản người hay chuyển; tải ảnh QR để quét | Danh sách “Người nhận” | Danh sách gần đây; lấy mã/STK từ tin nhắn; kiểm tra lại trước khi xác nhận |

---

## 4. Solution Parking Lot

| # | Hướng giải quyết có thể có | AI / Không sử dụng AI |
|---|---|---|
| 1 | Ô “Nói hoặc gõ”: hiểu câu tự nhiên, tự điền người nhận, số tiền, lời nhắn (directive gốc) | AI |
| 2 | Gợi ý người nhận và số tiền theo ngữ cảnh: giờ trưa gợi ý người hay ăn cùng, kèm số tiền thường chuyển | AI |
| 3 | Chia hoá đơn nhóm: người trả chụp hoá đơn, app tách phần từng người và gửi yêu cầu thanh toán | AI (đọc hoá đơn) hoặc không AI (nhập tay) |
| 4 | Yêu cầu thanh toán từ người nhận: Lan gửi link hoặc QR có sẵn số tiền và nội dung, người trả chỉ cần bấm xác nhận | Không sử dụng AI |
| 5 | Hiện ảnh đại diện, 4 số cuối STK và “lần chuyển gần nhất” để phân biệt người trùng tên trước khi xác nhận | Không sử dụng AI |
| 6 | Nhắc trả tiền: đặt lời nhắn “trả Lan 200k” khi chưa chuyển được ngay, đến giờ bấm một chạm là chuyển | Không sử dụng AI |

---

## 5. Conversation Guide ngày 17

> Chỉ để tra ngữ cảnh. Ngày 19 **không** lặp lại problem interview mà tập trung kiểm thử giải pháp.

### 5.1 Big 3

| # | Điều cần học | Evidence cần tìm | Điều gì khiến nhóm xem lại giả thuyết? |
|---|---|---|---|
| 1 ⚠️ | Trong lần chuyển gần nhất, chỗ vướng thật nằm ở đâu: tìm người nhận và nhập thông tin (A), hay chốt số tiền và nhớ để trả (B)? | Trình tự cụ thể từ lúc phát sinh khoản nợ đến lúc tiền đi; bước nào phải dừng lại, mở app khác, nhắn hỏi; mất bao lâu | Chọn người nhận trong “chuyển gần đây” hoặc quét QR, xong trong vài giây; chỗ vướng là “chưa biết phần mình bao nhiêu” hoặc “để tối về chuyển” → chuyển sang B |
| 2 | Pain có gây hậu quả thật không? | Lần chuyển nhầm, phải tra soát; lần phải xin STK; lần hoãn rồi quên và bị nhắc | Không kể được lần nào; “cũng bình thường, quen rồi” → pain quá nhỏ |
| 3 | Tình huống có lặp với người nhận mới/đa dạng không, user tự xoay xở thế nào? | Số lần chuyển P2P/tuần; người nhận lần đầu; workaround | Chỉ chuyển cho 1–2 người cố định đã ghim sẵn → A yếu |

### 5.2 Tiêu chí tuyển và mở đầu

- **Tiêu chí:** đã chuyển tiền cho bạn bè hoặc người thân bằng ví điện tử hoặc app ngân hàng trong 7 ngày gần đây. Ưu tiên người chuyển cho người ngoài gia đình và từng góp/trả lại khoản chi chung.
- **Recruitment check:** “Trong tuần vừa rồi bạn có chuyển tiền cho bạn bè hay người thân qua app không? Lần đó là chuyển cho ai, khoản gì?”
- **Lời mở đầu:** “Chào bạn, cảm ơn bạn dành khoảng 15 phút. Nhóm mình đang tìm hiểu xem mọi người trả tiền qua lại với bạn bè, người thân trong cuộc sống hằng ngày như thế nào. Không có câu trả lời đúng sai, mình chỉ muốn nghe lại những chuyện đã thật sự xảy ra, càng chi tiết càng tốt. Mình ghi chú lại nhé? Mình sẽ không ghi tên hay số tài khoản của bạn.”
- **Story opener:** “Kể mình nghe về lần gần nhất bạn chuyển tiền cho bạn bè hoặc người thân, từ lúc bạn biết mình cần chuyển cho đến lúc chuyển xong?”

### 5.3 Câu hỏi chính

| # | Điều cần học | Câu hỏi |
|---|---|---|
| 1 | Chỗ vướng (A hay B) | a. “Lúc biết là phải trả, bạn đã biết chính xác số tiền chưa? Biết bằng cách nào?” · b. “Bạn chuyển ngay lúc đó hay để sau? Vì sao?” · c. “Bạn mở app lên rồi làm những bước nào? Có bước nào phải dừng lại, mở chỗ khác hoặc hỏi ai không?” |
| 2 | Hậu quả thật | a. “Đã có lần nào bạn chuyển nhầm người, nhầm tài khoản hoặc nhầm số tiền chưa? Lần gần nhất là khi nào, xử lý thế nào?” · b. “Có lần nào bạn quên trả, hoặc bị người ta nhắc chưa?” |
| 3 | Pattern và workaround | a. “Tuần vừa rồi bạn đã chuyển cho những ai? Có ai là lần đầu không?” · b. “Lần chuyển cho người mới gần nhất, bạn lấy STK của họ thế nào?” · c. “Với những người hay chuyển, bạn có làm gì để chuyển cho nhanh không?” |

### 5.4 Ba phản xạ khi data lệch

| User đưa ra | Phản xạ | Ví dụ |
|---|---|---|
| Lời khen | **Deflect** | “Cảm ơn bạn! Quay lại lần chuyển cho [tên] hôm đó, sau khi mở app thì bạn làm gì?” |
| Câu chung chung / hứa tương lai | **Anchor** | “Lần gần nhất bạn quên là khi nào? Khoản gì, cho ai?” |
| Feature request | **Dig** | “Nếu được vậy thì bạn làm được gì mà giờ chưa làm được? Hiện tại bạn đang xử lý chuyện đó ra sao?” |

### 5.5 Bài học về cách hỏi (từ reflection ngày 17)

- Neo vào **một lần cụ thể**, nhờ user mở lịch sử giao dịch; hỏi “rồi sao nữa?” thay vì nhảy câu.
- Không đưa ví dụ/gợi ý sẵn trong câu hỏi; không hỏi dạng chọn đáp án.
- Dùng đủ thời gian; phân biệt lời kể sự kiện cụ thể với thói quen chung; kiểm tra transcript với bản ghi trước khi trích.

---

## Chuẩn mực kết luận ngày 19

- **Được phép:** “Với Hypothesis Problem này, nhóm đã thử nghiệm ba hướng giải quyết đối lập. Người dùng thực tế đã thao tác [hành vi A] và gặp trở ngại ở [điểm B], do đó ở vòng phát triển tiếp theo nhóm quyết định sẽ [Next Change]…”
- **Cấm:** “Người dùng đã hoàn toàn đồng ý và xác nhận giải pháp của nhóm là hoàn hảo.”
