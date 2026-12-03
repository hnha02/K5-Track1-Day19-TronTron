# AI Support Log · TronTron

> Ghi trung thực: ai dùng, công cụ gì, vào việc gì, AI sai ở đâu và nhóm đã sửa thế nào.

## 1. Nhật ký chi tiết

| # | Thành viên | Công cụ AI | Chặng / Việc | Yêu cầu chính | Kết quả dùng được | Điểm AI sai & cách nhóm sửa |
|---|---|---|---|---|---|---|
| 1 | Hoàng Minh Diệp | Claude Code | Tạo khung thư mục và template các tệp nộp bài | Tạo cấu trúc repo đúng hướng dẫn nộp bài | Khung 8 tệp theo cấu trúc repo | … |
| 2 | Phùng Thị Nhài | Claude Code | Chặng 1–3: nháp Hypothesis, Comparison Contract, Data Fixture, Distance Check, Human–AI Decision Table | Soạn bản nháp chặng 1–3 từ Day19-input-pack.md để nhóm duyệt | Bản nháp trong three-option-design-sheet.md, README mục 1–3, TEAM.md, prototype-link.md (nhiệm vụ mẫu) | Cả nhóm đã đọc và duyệt bản nháp trước khi dựng prototype · … (ghi thêm nếu phát hiện chỗ AI sai) |
| 3 | Hoàng Minh Diệp | Claude Code | Chặng 4: dựng prototype Option A (HTML/JS) | Dựng Option A theo cột A của Human–AI Decision Table | Bản đầu `prototype/a.html`, sau được gộp thành `prototype/option-a.html` | AI để lọt lỗi CSS khiến dòng “Đang tách…” không ẩn sau khi tách xong — phát hiện qua ảnh chụp thử, đã sửa · … (ghi thêm sau khi tự bấm thử) |
| 4 | Phùng Thị Nhài | Claude Code | Chặng 4: dựng micro-prototype Option B (HTML/CSS/JS) | Dựng màn hình bối cảnh, Option B “Nói hoặc gõ”, màn hình xác nhận + PIN giả, canned AI output | `prototype/index.html`, `prototype/option-b.html`, `prototype/shared/` | (1) Nút 🎤 tự điền một câu dựng sẵn dù người dùng chưa nói → tester sẽ hiểu sai là AI “nghe” được; Nhài phát hiện khi bấm thử, đã đổi sang nhận giọng nói thật, không nghe được thì báo để gõ. (2) Khung điện thoại cao hơn màn hình làm khuất nút “Điền tay” → đã cho khung co theo màn hình. |
| 5 | Hoàng Minh Diệp | Claude Code | Chặng 6: chuyển câu nói của P1 vào phiếu ghi đúng 4 tầng | Đưa nguyên văn feedback P1 vào prototype-feedback-2A202603764.md | Câu nguyên văn ở OBSERVED; phần diễn giải tách riêng | Phần OBSERVED chỉ chép nguyên văn lời P1, AI không thêm hành vi chưa được ghi lại |
| 6 | Phùng Thị Nhài | Claude Code | Chặng 6: định dạng phiếu ghi phiên 2 sang Markdown | Chuyển phiếu ghi Nhài tự viết vào prototype-feedback-2A202603725.md | Phiếu đúng khung mẫu | AI chỉ đổi định dạng (bảng, gạch đầu dòng, trích dẫn), không thêm/bớt/sửa nội dung quan sát |
| 7 | Phùng Thị Nhài | Claude Code | Chặng 6: nháp Group Feedback Synthesis | Tổng hợp 3 phiếu feedback thành bảng đối chiếu, pattern, Next Change, Still Unproven, giới hạn dữ liệu | Bản nháp group-feedback-synthesis.md để cả nhóm duyệt | AI chỉ dùng dữ kiện có trong 3 phiếu; AI ban đầu viết “bước kiểm tra không thực sự diễn ra” ở C, trong khi P2 có rà chuột kiểm tra → đã sửa thành “kiểm tra chỉ là nhìn qua”. Next Change do cả nhóm xác nhận. Dùng lại nội dung này để điền README mục 5 |

## 2. Tóm tắt

- **Công cụ đã dùng (ai dùng):** …
- **AI hỗ trợ hiệu quả ở khâu:** …
- **AI KHÔNG được dùng cho:** ghi chép phiên test (phần OBSERVED do người điều phối tự ghi), …
- **Các sai sót của AI nhóm đã tự sửa:** …
