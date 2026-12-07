# Bảng trạng thái

Chỉ Điều phối sửa file này. Các vai trò ghi bàn giao vào `docs/handoff/T-xxx.md`.

**Giai đoạn hiện tại:** 1 – Nền móng
**Cập nhật:** 07/12/2026

Trạng thái: Chưa bắt đầu · Đang làm · Chờ QA · Cần sửa · Đạt · Bị chặn

## Bảng việc

| Mã | Việc | Giao cho | Phụ thuộc | Trạng thái | Vòng QA | Báo cáo |
|---|---|---|---|---|---|---|
| T-001 | Kho mã nguồn + khung CI | DevOps | T-009 | Chưa bắt đầu | — | — |
| T-002 | Chạy plugin Design System trên Figma | Chủ dự án | — | Chưa bắt đầu | — | — |
| T-003 | Design System trên Figma (mục 3) | Designer | T-002, T-011 | Chưa bắt đầu | — | — |
| T-004 | Figma P0: Onboarding, Xác thực, Khám phá, Phòng | Designer | T-003 | Chưa bắt đầu | — | — |
| T-005 | Figma P0: Giao tiếp, Đăng tin, Chủ trọ | Designer | T-003 | Chưa bắt đầu | — | — |
| T-006 | Figma P0: Nhà trọ, Hoá đơn, Tài khoản (01, 03), Hệ thống | Designer | T-003 | Chưa bắt đầu | — | — |
| T-007 | Database: lược đồ + migration P0 (gồm các bảng seed cần) | Database | — | Chưa bắt đầu | — | — |
| T-008 | Database: seed dữ liệu mẫu | Database | T-007 | Chưa bắt đầu | — | — |
| T-009 | Tạo project Private `hfr` trên gitlab.com, cài đăng nhập `glab` trên máy | Chủ dự án | — | Chưa bắt đầu | — | — |
| T-010 | Duyệt toàn bộ Figma P0 | Chủ dự án | T-012 | Chưa bắt đầu | — | — |
| T-011 | Kết nối Figma cho AI và thử quyền ghi vào file | Chủ dự án | — | Chưa bắt đầu | — | — |
| T-012 | Nối prototype 4 flow ở mục 2 | Designer | T-004, T-005, T-006 | Chưa bắt đầu | — | — |

Các việc của giai đoạn 2 trở đi sẽ được tạo khi giai đoạn 1 gần xong (xem kế hoạch trong `prompts/0-orchestrator.md`).

## Phiếu giao việc

### T-001 · DevOps · Kho mã nguồn + khung CI
**Đọc trước:** prompts/team-rules.md · prompts/6-devops.md (mục 1, 2)
**Phụ thuộc:** T-009 (chủ dự án đã tạo project trên gitlab.com)
**Làm:** khởi tạo git, `.gitignore`, protected branch `main`. Tạo `.gitlab-ci.yml` và khung pipeline trong `ci/` cho Backend, Database, App (chạy được khi thư mục còn trống). Lưu ý D-008, D-009.
**Không làm:** máy chủ, phát hành app.
**Xong khi:** có Merge Request mẫu chạy pipeline xanh.
**Bàn giao:** docs/handoff/T-001.md → Điều phối

### T-002 · Chủ dự án · Chạy plugin Design System
**Làm:** mở file Figma của dự án bằng **ứng dụng Figma trên máy tính** (bản trình duyệt không nạp được plugin từ file trên máy). Chọn Plugins → Development → Import plugin from manifest → `figma-plugin/manifest.json`, rồi chạy "HFR Design System".
**Xong khi:** có trang "🎨 Design System" trong file Figma.

### T-009 · Chủ dự án · Chuẩn bị gitlab.com
**Làm:**
1. Tạo project Private `hfr` trên gitlab.com, bật xác thực hai lớp (2FA) cho tài khoản.
2. Hoàn tất xác minh tài khoản nếu gitlab.com yêu cầu trước khi cho dùng runner dùng chung.
3. Cài `glab` trên máy này, chạy `glab auth login` với token có quyền **api** (bắt buộc: Điều phối cần mở và gộp Merge Request, DevOps cần cấu hình nhánh bảo vệ và CI/CD Variables). Có thể cài thêm SSH key để push.
**Xong khi:** nhắn "T-009 xong".

### T-010 · Chủ dự án · Duyệt Figma P0
**Phụ thuộc:** T-012 Đạt (Điều phối gửi link Figma và danh sách màn)
**Làm:** xem toàn bộ màn P0 trên Figma. Góp ý gửi cho Điều phối.
**Xong khi:** nhắn "T-010 xong" (không có góp ý) hoặc gửi góp ý. Có góp ý thì Điều phối ghi quyết định, mở việc sửa cho Designer, QA kiểm lại, rồi hỏi duyệt lại.

### T-011 · Chủ dự án · Kết nối Figma cho AI
**Làm:** trong app Claude, bật kết nối Figma (Figma MCP) cho phiên làm việc, đăng nhập bằng tài khoản có quyền sửa file Figma của dự án. Nhờ AI thử tạo một frame nháp rồi xoá đi để biết có ghi được không.
**Xong khi:** biết rõ AI ghi được hay chỉ đọc được vào file. Nhắn "T-011 xong, ghi được" hoặc "T-011 xong, chỉ đọc".

### T-012 · Designer · Nối prototype
**Đọc trước:** prompts/1-designer.md (mục 2, 6)
**Phụ thuộc:** T-004, T-005, T-006 Đạt
**Làm:** nối prototype cho 4 flow ở mục 2 (Onboarding → Khám phá · Tìm phòng → Đặt lịch · Đăng tin · Ghi chỉ số → Lập hoá đơn → Thu tiền).
**Xong khi:** QA Figma Đạt phần prototype (A7).
**Bàn giao:** docs/handoff/T-012.md → QA Figma

### T-003 · Designer · Design System trên Figma
**Đọc trước:** prompts/team-rules.md · prompts/1-designer.md (mục 1.1, 2, 3) · D-002, D-003
**Phụ thuộc:** T-002, T-011 (nếu AI không ghi được vào Figma thì dùng cách dự phòng ở mục 8 đặc tả)
**Làm:** kiểm tra và hoàn thiện trang Design System do plugin tạo: đủ Variables, Text Styles, component và trạng thái theo mục 3. Thay icon giữ chỗ bằng icon thật.
**Không làm:** các màn hình.
**Xong khi:** QA Figma Đạt phần A2, cùng các mục ở A5–A7 áp dụng cho component (vùng chạm, gắn Variable, tương phản, Dark).
**Bàn giao:** docs/handoff/T-003.md → QA Figma

### T-004, T-005, T-006 · Designer · Các màn P0
**Đọc trước:** prompts/1-designer.md (mục 1.1, 2, 5 của các nhóm tương ứng, mục 7, 8) · decisions.md
**Phụ thuộc:** T-003 Đạt. Lưu ý D-005 (T-006), D-006 (T-005), D-007 (T-004).
**Làm:** vẽ đủ các màn ở cột **P0** của mục 4 (chỉ cột P0) và các trạng thái của chúng, thuộc các nhóm ghi trong tên việc, kèm bản Dark của các màn ở mục 3.9 thuộc nhóm đó.
**Xong khi:** QA Figma Đạt cho các nhóm đó.
**Bàn giao:** docs/handoff/T-00x.md → QA Figma

### T-007 · Database · Lược đồ + migration P0
**Đọc trước:** prompts/team-rules.md · prompts/3-database.md · đặc tả mục 4, 5 · D-001
**Phụ thuộc:** —
**Làm:** `docker-compose.yml` (postgres + PostGIS, service flyway), các migration cho các bảng phục vụ màn P0, **cộng thêm** các bảng mà seed T-008 cần dù thuộc màn P1: `plans`, `subscriptions`, `property_helpers`, `helper_permissions`, `contracts`, `contract_signatures`, `incidents`, `incident_updates`, `announcements`, `residence_registrations`, `saved_searches`. Viết `docs/database.md`.
**Không làm:** seed (T-008).
**Xong khi:** migration chạy sạch trên DB rỗng, đủ ràng buộc bắt buộc.
**Bàn giao:** docs/handoff/T-007.md → QA API (phần B0)

### T-008 · Database · Seed dữ liệu mẫu
**Đọc trước:** prompts/3-database.md (mục Dữ liệu mẫu) · đặc tả phần Nhân vật mẫu, mục 5 › Nhà trọ (01–03), Hoá đơn, Khám phá/01, Khám phá/06, Phòng/01, Giao tiếp/02, Giao tiếp/04, Hệ thống/01 · D-004, D-005, D-006, D-014
**Phụ thuộc:** T-007 Đạt. Lưu ý D-005, D-006.
**Làm:** `database/seed/R__demo_data.sql` theo mục "Dữ liệu mẫu" của prompts/3-database.md.
**Xong khi:** câu SQL kiểm tra cho đúng các tổng số.
**Bàn giao:** docs/handoff/T-008.md → QA API (phần B0)

## Cần chủ dự án

Làm xong việc nào thì nhắn cho Điều phối "T-xxx xong".

| Mã | Việc | Hạn mong muốn |
|---|---|---|
| T-002 | Chạy plugin Design System trên Figma | Giai đoạn 1 |
| T-009 | Tạo project Private `hfr` trên gitlab.com; bật 2FA; hoàn tất xác minh tài khoản để dùng runner dùng chung (nếu gitlab.com yêu cầu); cài `glab auth login` với token quyền api trên máy này (xem phiếu T-009) | Trước T-001 |
| T-011 | Kết nối Figma cho AI và thử quyền ghi | Trước T-003 |
| T-010 | Duyệt Figma P0 khi QA đã Đạt (Điều phối sẽ gửi link và danh sách màn) | Trước khi Frontend dựng màn |
| — | Trước giai đoạn 3: khoá Google Maps API (cần bật thanh toán trên Google Cloud), tài khoản Codemagic để build iOS | Giai đoạn 3 |
| — | Về sau: tài khoản Apple Developer, Google Play, Firebase; nhà cung cấp SMS, máy chủ; pháp chế duyệt mẫu hợp đồng thuê | Giai đoạn 3–5 |
