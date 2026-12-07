# Quyết định và câu hỏi

Chỉ Điều phối sửa file này. Khi file này khác đặc tả thì làm theo file này (xem `prompts/team-rules.md`).

## Đã quyết

### D-001 · 07/12/2026 · Công nghệ
**Quyết định:** Frontend dùng Flutter (một mã nguồn cho iOS và Android). Backend dùng Java Spring Boot, build bằng Maven. Database dùng PostgreSQL + PostGIS, migration bằng Flyway.
**Người quyết:** Chủ dự án
**Ảnh hưởng:** Database, Backend, Frontend, DevOps

### D-002 · 07/12/2026 · Phong cách tối giản, dễ dùng cho người lớn tuổi
**Quyết định:** Áp dụng mục 1.1 của đặc tả: không lòe loẹt, không có "vẻ AI", màu cam chỉ dùng cho một nút chính mỗi màn, giá tiền là chữ đen, chữ phụ ≥ 14 pt, vùng chạm ≥ 48 pt, không dùng nền mờ.
**Người quyết:** Chủ dự án
**Ảnh hưởng:** Designer, Frontend, QA

### D-003 · 07/12/2026 · Bảng màu đạt tương phản 4.5:1
**Quyết định:** Làm đậm các màu nhấn và màu chữ phụ (mục 3.2 đặc tả) để mọi chữ đạt ≥ 4.5:1. Plugin Figma đã cập nhật theo.
**Người quyết:** Chủ dự án (đi kèm D-002)
**Ảnh hưởng:** Designer, Frontend

### D-004 · 07/12/2026 · Mốc thời gian dữ liệu mẫu
**Quyết định:** Dữ liệu mẫu nằm trong khoảng cuối tháng 11 – đầu tháng 12/2026, thứ trong tuần phải đúng với lịch năm 2026.
**Người quyết:** Điều phối (sửa lỗi lệch ngày trong đặc tả)
**Ảnh hưởng:** Designer, Database

### D-005 · 07/12/2026 · Kỳ tháng 11 đã ghi đủ và đã gửi hoá đơn (từ Q-001)
**Quyết định:** Chọn phương án B. Dữ liệu mẫu ở thời điểm đã ghi đủ 10/10 phòng và đã gửi hoá đơn tháng 11/2026. Card kỳ hiện tại ở Nhà trọ/01 hiện "Đã ghi 10/10 phòng · Đã gửi hoá đơn" với nút "Theo dõi thu tiền". Card có thêm 2 trạng thái "Đang ghi" và "Chờ lập hoá đơn". Màn Hoá đơn/01 giữ 7/10 để minh hoạ lúc đang ghi.
**Người quyết:** Chủ dự án
**Ảnh hưởng:** Designer (T-006), Database (T-008). Đặc tả đã sửa: mục 5 › Nhà trọ/01, Hoá đơn/01. Prompt Database đã sửa: mục Dữ liệu mẫu.

### D-006 · 07/12/2026 · Đổi phòng của Anh Tuấn (từ Q-002)
**Quyết định:** Phòng của Anh Tuấn trong màn Cuộc trò chuyện đổi thành "Phòng trọ có ban công – Xô Viết Nghệ Tĩnh", 3,2 triệu/tháng, 22 m².
**Người quyết:** Chủ dự án
**Ảnh hưởng:** Designer (T-005), Database (T-008). Đặc tả đã sửa: mục 5 › Giao tiếp/02.

### D-007 · 07/12/2026 · Ước tính tổng chi phí 4,4 triệu (từ Q-003)
**Quyết định:** Chi tiết phòng ghi "Ước tính tổng chi phí ≈ 4,4 triệu/tháng". Nút ⓘ mở sheet ghi rõ cách tính theo mức dùng trung bình.
**Người quyết:** Chủ dự án
**Ảnh hưởng:** Designer (T-004), Backend (cách tính ước tính khi làm nhóm listing). Đặc tả đã sửa: mục 5 › Phòng/01.

### D-008 · 07/12/2026 · Lưu mã nguồn trên GitLab
**Quyết định:** Mã nguồn lưu trên GitLab, CI dùng GitLab CI/CD (`.gitlab-ci.yml` + thư mục `ci/`). Build iOS qua Codemagic kết nối với GitLab.
**Người quyết:** Chủ dự án
**Ảnh hưởng:** DevOps (T-001). Prompt DevOps và team-rules đã sửa cho GitLab.

### D-009 · 07/12/2026 · Dùng gitlab.com (từ Q-004)
**Quyết định:** Lưu mã nguồn trên **gitlab.com**, project Private tên `hfr`. Dùng runner dùng chung (SaaS) của gitlab.com.
**Người quyết:** Chủ dự án
**Ghi chú cho DevOps:**
- Kiểm tra hạn mức phút chạy CI của gói đang dùng trên gitlab.com, ước tính số phút mỗi tháng của các pipeline, báo lại nếu có nguy cơ vượt. Ưu tiên cache Maven, Flutter, Docker để giảm thời gian chạy.
- Chỉ chạy job nặng (build iOS, QA toàn bộ) ở nhánh `main` hoặc khi chạy tay.
- Không đưa dữ liệu thật, bí mật hay tài liệu nội bộ của công ty lên kho này.
- Khuyên chủ dự án bật xác thực hai lớp (2FA) cho tài khoản gitlab.com.
**Ảnh hưởng:** DevOps (T-001).

### D-010 · 07/12/2026 · Dùng Figma gói miễn phí
**Quyết định:** Dùng Figma gói miễn phí. Vì mỗi collection chỉ có một mode, màu Dark nằm ở collection riêng `HFR / Màu (Dark)`, cùng tên token với `HFR / Màu`. Frame Dark gắn biến của collection Dark. QA chấp nhận cách này.
**Người quyết:** Chủ dự án
**Lưu ý:**
- Gói miễn phí có thể giới hạn số trang mỗi file: đặt các nhóm màn trong Section trên ít trang.
- Kết nối Figma cho AI (Figma MCP) có thể bị giới hạn ở gói miễn phí, nhất là quyền ghi vào file. Kiểm tra trước khi chạy Designer. Nếu AI không ghi được thì Designer chỉ chuẩn bị được nội dung, chủ dự án phải tự thao tác trên Figma.
**Ảnh hưởng:** Designer, QA, Frontend. Đặc tả đã sửa: mục 2.

### D-011 · 07/12/2026 · Làm rõ vùng chạm, cỡ chữ nhãn, màu chữ trên nền màu, badge
**Quyết định:**
- Vùng chạm 48 × 48 pt. Phần tử nhìn thấy nhỏ hơn (chip, nút nhỏ 40, công tắc) mở rộng vùng chạm bằng khoảng trống trong suốt.
- Chữ phụ ≥ 14 pt. Nhãn ngắn (badge, tag, thời gian, nhãn tab) được 12–13 pt.
- Chữ trên nền `brand` (bong bóng chat của mình, ghim đang chọn) dùng `label/on-accent`, không ghi cứng "chữ trắng", để bản Dark vẫn đạt tương phản.
- Badge nền 8% (trước là 14%). `status/warning` Light đổi thành #9A4A06 (trước là #B45309), để chữ trên badge đạt ≥ 4.5:1 cả trên nền trắng và nền xám.
- Badge "Tin ưu tiên" dùng màu `brand/primary`, không dùng màu cam.
**Người quyết:** Điều phối (sửa mâu thuẫn kỹ thuật, không đổi nghiệp vụ)
**Ảnh hưởng:** Designer, Frontend, QA. Đặc tả đã sửa: mục 1.1, 3.1, 3.2, 3.6, Khám phá/05, Giao tiếp/02. Plugin Figma đã sửa.

### D-012 · 07/12/2026 · Ghi rõ ưu tiên của từng màn
**Quyết định:** Bảng mục 4 đổi sang ba cột P0 / P1 / P2, ghi rõ từng màn. Tài khoản/01 và Tài khoản/03 lên P0, vì luồng P0 "Đăng tin" phải đổi vai trò ở Tài khoản và xác minh CCCD trước. Khám phá/06 và Phòng/03 xếp P0 vì nằm trong luồng chính của người thuê. Nút trên màn P0 dẫn sang màn P1 hiện "Tính năng sắp ra mắt" cho đến khi có màn đó.
**Người quyết:** Điều phối (làm rõ phạm vi). Chủ dự án có thể đổi lại.
**Ảnh hưởng:** Designer (T-004 đến T-006), QA (kiểm kê A1), Frontend. Đặc tả đã sửa: mục 4.

### D-013 · 07/12/2026 · Giới hạn tệp khi báo sự cố (từ Q-005)
**Quyết định:** Báo sự cố đính kèm tối đa 5 tệp. Ảnh ≤ 10 MB. Video ≤ 30 giây và ≤ 50 MB.
**Người quyết:** Chủ dự án
**Ảnh hưởng:** Designer, Backend (kiểm tra khi upload), Frontend, QA (phần B5, C6). Đặc tả đã sửa: mục 5 › Vận hành/02.

### D-014 · 07/12/2026 · Làm rõ sau vòng rà soát độc lập
**Quyết định:**
- "Hôm nay" của dữ liệu mẫu là **Thứ Sáu 04/12/2026**. Thông báo cúp nước dời sang Chủ nhật 06/12. Không có hoá đơn quá hạn trong seed; "Quá hạn" chỉ là frame trạng thái.
- Nhà trọ/03 hiện chỉ số gần nhất của kỳ 11 (1.378 kWh, 318 m³, ngày 25/11).
- Minh Anh dùng SĐT giả `0912 000 678` trong seed để khớp "0912 ••• 678".
- Ước tính tổng chi phí (D-007) dùng mức tham chiếu cố định 133 kWh và 6 m³ cho phòng 1–2 người, không phải trung bình thật.
- Báo cáo QA đặt tên theo mã việc (`T-xxx-lan-NN.md`), mã lỗi có mã việc (`FIG-T004-001`).
- QA không đếm số màu nhấn; chỉ bắt lỗi khi màu dùng sai vai trò.
- Chủ trọ/02: nút "Đồng ý" trên mỗi card là Secondary. Màn dùng chung hai vai trò vẽ hai frame có hậu tố `· Chủ trọ`, `· Người thuê`.
- Thêm việc T-011 (kết nối Figma) và T-012 (nối prototype). Designer được ghi `figma-plugin/` và có cách dự phòng khi AI không ghi được vào Figma.
- Thêm quy tắc git vào `team-rules.md`. Điều phối được cập nhật các prompt theo quyết định đã chốt.
**Người quyết:** Điều phối (sửa mâu thuẫn, không đổi nghiệp vụ)
**Ảnh hưởng:** tất cả vai trò.

### D-015 · 07/12/2026 · Sửa sau vòng rà soát độc lập thứ hai
**Quyết định:**
- **Git:** cả đội làm chung một thư mục, một nhánh `dev`; không ai tự đổi nhánh; mỗi vai trò chỉ commit đúng file của mình. Điều phối gộp `dev` → `main` khi nhóm việc đã Đạt. Thay cho cách "mỗi việc một nhánh" trước đó, vì nhiều agent chạy song song trên cùng thư mục sẽ đổi nhánh của nhau.
- **gitlab.com:** bắt buộc `glab auth login` với token quyền api (T-009), vì cần mở và gộp Merge Request, cấu hình nhánh bảo vệ.
- **OTP:** không in mã ra log ở mọi profile; dev dùng mã cố định `123456`.
- **Dữ liệu mẫu bổ sung:** hoá đơn gửi 30/11; tiêu thụ điện P.101 các tháng 6–11 là 70, 68, 66, 66, 111, 133 kWh; khung giờ xem phòng của Cô Hương và Anh Bảo; sự cố, thông báo ghim, tạm trú, tìm kiếm đã lưu. T-007 có thêm các bảng tương ứng.
- **Hợp đồng còn lại:** làm tròn xuống theo tháng ("còn 2 tháng" đến 28/02/2027). Nhập chỉ số P.101 là "Phòng 1/10".
- **Android:** Back ở màn gốc bấm hai lần để thoát; chọn ảnh qua Photo Picker không cần màn giải thích quyền.
- **Plugin:** đệm 4 pt cho nút nhỏ và tab bar; mỗi icon trên thanh điều hướng có vùng chạm 48 × 48 riêng; nút (+) gọn trong tab bar; núm công tắc trắng cố định; empty state đúng chữ đặc tả.
- **Ví dụ trong prompt** dùng mã `T-099`, `T-0xx` để không trùng việc thật.
**Người quyết:** Điều phối (sửa mâu thuẫn, không đổi nghiệp vụ)
**Ảnh hưởng:** tất cả vai trò.

## Đang chờ chủ dự án

Hiện không có câu hỏi nào đang chờ.
