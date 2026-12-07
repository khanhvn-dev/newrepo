# HFR – Houses For Rent: Đặc tả thiết kế UI

> **Trước khi làm:** đọc `prompts/team-rules.md`, `docs/status.md` (tìm phiếu giao việc của mình) và `docs/decisions.md`. Khi `decisions.md` khác tài liệu này thì làm theo `decisions.md`.

## Nhiệm vụ

Thiết kế lại toàn bộ UI ứng dụng di động **HFR – Houses For Rent** trên Figma, theo phong cách **tối giản** của các ứng dụng iPhone (tuân theo Apple Human Interface Guidelines). Người lớn tuổi phải đọc và hiểu được, người trẻ thao tác nhanh. Xem mục 1.1.

- File Figma: https://www.figma.com/design/neLBf98AE0vGtJs8xOwXil/houses-for-rent
- Ngôn ngữ giao diện: tiếng Việt có dấu đầy đủ.
- Toàn bộ dữ liệu hiển thị là dữ liệu minh hoạ.

**Nhân vật mẫu dùng xuyên suốt** (để dữ liệu giữa các màn khớp nhau):
- **Người thuê – Minh Anh** (0912 ••• 678): đang ở P.101 Nhà trọ An Phú. Đồng thời đang tìm phòng mới, nên có phòng đã lưu và lịch hẹn.
- **Chủ trọ – Cô Nguyễn Mai Hương**: chủ Nhà trọ An Phú (45/12 Đường D2, Phường 25, Bình Thạnh, 12 phòng), đăng tin "Phòng trọ gác lửng đúc cao cấp", đang dùng gói **Cơ bản** (vì quản lý 12 phòng, 3 tin đăng và có 1 người phụ giúp là Chị Lan).
- **Mốc thời gian mẫu:** "hôm nay" là **Thứ Sáu 04/12/2026**. Kỳ ghi số Tháng 11/2026 (chốt 25/11, đã gửi hoá đơn), hạn đóng tiền 05/12/2026. Mọi ngày giờ mẫu tính theo "hôm nay" này và khớp đúng thứ trong tuần của năm 2026. Các frame minh hoạ trạng thái ở thời điểm khác (ví dụ "Quá hạn 3 ngày", ngày chốt số) phải có hậu tố trạng thái.
- Các chủ trọ khác chỉ xuất hiện ở tin đăng, chat và lịch hẹn: Anh Trần Quốc Bảo (Cầu Giấy), Anh Tuấn (Xô Viết Nghệ Tĩnh), Chú Lê Văn Hùng (Thủ Đức).

---

## 1. Sản phẩm

App tìm và cho thuê phòng trọ, căn hộ mini, nhà nguyên căn tại Việt Nam. Có hai vai trò, chuyển đổi được trong màn Tài khoản:
- **Người thuê:** tìm, lưu, nhắn tin, đặt lịch xem phòng, đánh giá.
- **Chủ trọ:** đăng tin, quản lý tin, duyệt lịch hẹn. Ngoài ra còn **quản lý nhà trọ đang cho thuê**: ghi chỉ số điện nước hằng tháng trên app thay cho sổ giấy, tự tính tiền, gửi hoá đơn cho người thuê và theo dõi thu tiền.

Bốn giá trị cốt lõi:
1. **Tìm nhanh:** tìm phòng ưng ý trong 1 phút, có bản đồ GPS.
2. **Minh bạch:** công khai giá thuê, tiền cọc, điện, nước, internet, phí dịch vụ.
3. **Tin cậy:** liên hệ trực tiếp chủ trọ, chủ trọ xác thực CCCD, có báo cáo tin sai phạm.
4. **Không giấy tờ:** chủ trọ ghi số điện nước, lập hoá đơn, thu tiền ngay trên điện thoại. Người thuê xem được chỉ số kèm ảnh đồng hồ nên minh bạch cả sau khi đã vào ở.

### Nguyên tắc trải nghiệm

| Nguyên tắc | Áp dụng |
|---|---|
| Rõ ràng | Mỗi màn chỉ có 1 hành động chính (một nút cam). Chữ lớn, nhiều khoảng trắng. |
| Nội dung là trọng tâm | Ảnh phòng và thông tin (giá, địa chỉ, chi phí) nổi bật. Phần khung giao diện càng ít càng tốt. |
| Phẳng | Nền đặc, phân tách bằng khoảng trắng và đường kẻ mảnh. Bóng đổ chỉ dùng cho phần nổi lên trên (bottom sheet, toast). |
| Tiết chế màu | Màu nhấn chỉ dùng cho hành động và trạng thái. Nền và chữ dùng thang xám trung tính. |
| Phản hồi tức thì | Có trạng thái nhấn, skeleton khi tải, haptic khi lưu hoặc gửi. |
| Riêng tư | SĐT và địa chỉ chính xác chỉ hiện sau khi lịch hẹn được xác nhận. Xin quyền đúng ngữ cảnh. |

### 1.1 Phong cách: tối giản, dễ dùng cho mọi lứa tuổi

Giao diện phải trông như một app iOS gọn gàng, **không lòe loẹt, không có "vẻ AI"**. Giữ đủ nội dung và ý nghĩa, chỉ bỏ phần trang trí.

**Không dùng:**
- Gradient, nền mờ kiểu kính (glassmorphism), hiệu ứng phát sáng, viền màu.
- Minh hoạ 3D, nhiều màu, nhân vật hoạt hình, hình khối trang trí (blob, sóng, chấm bi).
- Emoji, icon nhiều màu, icon đặt trong ô màu.
- Nhiều màu trên một màn. Mỗi trang onboarding một màu riêng.
- Badge, nhãn, chấm đỏ không cần thiết. Hiệu ứng chuyển động chỉ để trang trí.
- Chữ mỏng (Light, Thin), chữ xám nhạt, chữ in hoa cả câu, chữ nhỏ hơn 12 pt.

**Màu:** gần như chỉ đen, trắng, xám. Màu cam `action/cta` chỉ dùng cho **một nút chính** mỗi màn. Màu xanh `brand/primary` dùng cho link và mục đang chọn. Màu trạng thái (xanh lá, vàng, đỏ) chỉ dùng khi mang ý nghĩa (đã xác nhận, chờ, quá hạn, xoá). Giá tiền dùng chữ đen đậm, không tô màu.

**Minh hoạ và icon:** icon nét đơn sắc. Minh hoạ ở onboarding, empty state, xin quyền là icon nét lớn (48–64 pt) một màu, không vẽ cảnh.

**Dễ dùng cho người lớn tuổi:**
- Chữ nội dung tối thiểu 17 pt. Chữ phụ (mô tả, địa chỉ, ghi chú, thông số) tối thiểu 14 pt. Riêng nhãn ngắn vài chữ (badge, tag, thời gian, nhãn tab bar) được dùng Caption 13 pt và Tab Label 12 pt. Màu chữ đạt tương phản ≥ 4.5:1 (bảng màu mục 3.2 đã đạt).
- Vùng chạm tối thiểu 48 × 48 pt. Phần nhìn thấy được phép nhỏ hơn (chip, nút nhỏ cao 40; công tắc 51 × 31), khi đó vùng chạm được mở rộng bằng khoảng trống trong suốt quanh phần tử, không chồng lên vùng chạm của phần tử khác. Khoảng cách giữa hai nút tối thiểu 8 pt.
- Nút có chữ đi kèm icon. Chỉ dùng nút chỉ có icon cho các nút quen thuộc: ‹ quay lại, ✕ đóng, ♡ lưu, chia sẻ, chuông thông báo.
- Câu ngắn, từ ngữ đời thường, không dùng thuật ngữ (ví dụ viết "Tự đọc số từ ảnh", không viết "OCR").
- Mọi thao tác vuốt (vuốt để xoá, vuốt để hiện hành động) phải có thêm cách khác bằng nút hoặc menu "•••".
- Mỗi màn chỉ tập trung một việc. Thông tin quan trọng (giá, hạn đóng tiền, trạng thái) đặt ở trên cùng, chữ lớn.
- Báo lỗi bằng chữ rõ ràng, nói cách sửa, không chỉ đổi màu viền.

---

## 2. Quy ước Figma

- **Tên frame:** `[Nhóm]/[Số] – [Tên màn]`, ví dụ `Khám phá/01 – Trang chủ`.
- **Nhóm:** Onboarding · Xác thực · Khám phá · Phòng · Giao tiếp · Đăng tin · Chủ trọ · Nhà trọ · Hoá đơn · Vận hành · Tài khoản · Hệ thống · Thương hiệu · Nâng cao.
- **Trạng thái:** thêm hậu tố, ví dụ `Xác thực/02 – OTP · Lỗi`, `Khám phá/03 – Kết quả · Trống`. Bản Dark Mode thêm hậu tố `· Dark`, ví dụ `Khám phá/01 – Trang chủ · Dark`.
- **Component:** dùng Component Set với thuộc tính variant tiếng Việt, ví dụ `Button` (Loại=Primary, Trạng thái=Mặc định, Kích thước=Lớn), `Card phòng` (Kích thước=Gọn), `Chip` (Trạng thái=Đã chọn). Icon giữ chỗ đặt tên `Icon/[tên]`.
- **Màn dùng chung cho hai vai trò** (ví dụ Hoá đơn/04): vẽ hai frame với hậu tố `· Chủ trọ` và `· Người thuê`.
- **Style:** Text Styles và Effect Styles có tiền tố `HFR/` (ví dụ `HFR/Headline`, `HFR/Bóng/Card nổi`). Variables màu nằm trong collection `HFR / Màu` (Light) và `HFR / Màu (Dark)` (Dark), hai collection có cùng tên token, vì dùng Figma gói miễn phí chỉ có một mode mỗi collection (D-010). Frame Dark gắn biến của collection Dark.
- **Gói miễn phí:** đặt các nhóm màn trong Section trên ít trang, vì gói miễn phí có thể giới hạn số trang mỗi file.
- Mỗi nhóm đặt trong một **Section**, sắp xếp theo thứ tự luồng từ trái sang phải.
- Dùng **Auto Layout** cho mọi component và màn hình. Dùng **Variables** cho màu, **Text Styles** cho chữ.
- Nối **Prototype** cho 4 flow: Onboarding → Khám phá · Tìm phòng → Đặt lịch · Đăng tin · Ghi chỉ số → Lập hoá đơn → Thu tiền.

---

## 3. Design system

### 3.1 Khung hình và lưới

| Hạng mục | Giá trị |
|---|---|
| Frame | 393 × 852 (iPhone 15/16). Kiểm tra thêm ở 375 × 667 và 430 × 932. |
| Safe area | Trên 59 pt, dưới 34 pt (khoảng đệm safe area không cần là bội số của 4) |
| Status bar | Chuẩn iOS, "9:41" |
| Lề ngang | 16 pt (danh sách) / 20 pt (nội dung đọc) |
| Khoảng cách | Bội số 4 pt: 4 · 8 · 12 · 16 · 20 · 24 · 32 · 40 |
| Vùng chạm tối thiểu | 48 × 48 pt (xem mục 1.1 về phần tử nhỏ hơn 48) |

### 3.2 Màu sắc

| Token | Light | Dark | Dùng cho |
|---|---|---|---|
| `brand/primary` | #005FCC | #409CFF | Logo, link, tab đang chọn, trạng thái chọn |
| `action/cta` | #B93D0A | #FF8A3D | Chỉ dùng cho nút hành động chính |
| `status/success` | #13773A | #30D158 | Đã xác thực, đã xác nhận, minh bạch |
| `status/warning` | #9A4A06 | #FFD60A | Chờ duyệt |
| `status/danger` | #B42318 | #FF453A | Xoá, Huỷ, Đăng xuất |
| `label/primary` | #111827 | #FFFFFF | Tiêu đề, nội dung chính |
| `label/secondary` | #4B5563 | #A1A1AA | Mô tả, chú thích |
| `label/tertiary` | #636B78 | #98989D | Placeholder, metadata |
| `label/on-accent` | #FFFFFF | #000000 | Chữ và icon trên nền màu nhấn |
| `bg/primary` | #FFFFFF | #000000 | Nền màn |
| `bg/grouped` | #F2F2F7 | #1C1C1E | Nền màn dạng danh sách nhóm |
| `bg/elevated` | #FFFFFF | #1C1C1E | Card, sheet nổi trên nền grouped |
| `fill/secondary` | #F2F4F7 | #2C2C2E | Ô input, chip chưa chọn |
| `separator` | #E5E7EB | #38383A | Đường kẻ 0.5 pt |

Các màu chữ ở bảng trên đều đạt tương phản ≥ 4.5:1 trên nền tương ứng. Không thêm màu ngoài bảng này.

### 3.3 Chữ

Font: **Inter** trên Figma và trong app (cả iOS và Android). App đóng gói sẵn font để hiển thị đúng dấu tiếng Việt và giống hệt Figma.

| Style | Cỡ / Line height | Weight | Dùng cho |
|---|---|---|---|
| Large Title | 34 / 41 | Bold | Tiêu đề màn gốc của tab |
| Title 1 | 28 / 34 | Bold | Tiêu đề onboarding |
| Title 2 | 22 / 28 | Bold | Tên phòng ở trang chi tiết |
| Title 3 | 20 / 25 | Semibold | Tiêu đề section |
| Headline | 17 / 22 | Semibold | Tiêu đề card, nút |
| Body | 17 / 22 | Regular | Nội dung |
| Callout | 16 / 21 | Regular | Mô tả trong form |
| Subheadline | 15 / 20 | Regular | Địa chỉ, thông tin phụ |
| Subheadline Semibold | 15 / 20 | Semibold | Nhãn chip, nút nhỏ |
| Footnote | 14 / 19 | Regular | Ghi chú dưới input |
| Footnote Semibold | 14 / 19 | Semibold | Label của input, segmented |
| Caption | 13 / 18 | Medium | Tag, badge, thời gian |
| Tab Label | 12 / 16 | Medium | Nhãn tab bar |

**Định dạng số:** dùng chữ số đều rộng (tabular). Giá ở card và tiêu đề viết "3,6 triệu/tháng". Giá ở form viết "3.600.000 đ". Diện tích viết "28 m²".

### 3.4 Bo góc, bóng đổ, chất liệu

| Hạng mục | Giá trị |
|---|---|
| Bo góc | Nút 14 · Card 16 · Ảnh trong card 12 · Input 12 · Chip bo tròn hẳn · Bottom sheet 20 |
| Bóng đổ | Chỉ cho phần nổi lên trên: bottom sheet, toast, card trên bản đồ, ghim giá. Giá trị `0 1 2 rgba(0,0,0,.04), 0 4 16 rgba(0,0,0,.06)`. Card trong danh sách không có bóng, tách khỏi nền bằng màu `bg/elevated` trên `bg/grouped`. |
| Nền thanh | Tab bar, navigation bar, thanh hành động dưới: nền `bg/primary` đặc + đường kẻ `separator` 0.5 pt. Không dùng nền mờ. |
| Viền | Hạn chế. Nếu cần thì 0.5–1 pt màu `separator`. |

### 3.5 Icon

- Bộ icon nét 1.5–2 pt kiểu SF Symbols (Phosphor hoặc Lucide). Không dùng emoji trong UI. Các emoji trong tài liệu này (🔔 📍 📢 📷 ⚡ 💧…) chỉ để mô tả, khi vẽ phải thay bằng icon tương ứng (riêng cờ 🇻🇳 ở ô SĐT được giữ).
- Cỡ: 17 pt khi đi cùng chữ · 22 pt ở tab bar · 48–64 pt ở empty state, onboarding, xin quyền.

### 3.6 Component

| Component | Quy cách |
|---|---|
| Button Primary | Lớn: cao 52, bo 14, nền `action/cta`, chữ Headline `label/on-accent`. Nhỏ: cao 40, bo tròn hẳn, chữ Subheadline Semibold. Trạng thái: mặc định / nhấn (opacity 75%) / disabled (opacity 40%) / loading. |
| Button Secondary | Nền `fill/secondary`, chữ `brand/primary` |
| Button Text | Chỉ có chữ, màu `brand/primary`. |
| Button Destructive | Nền `fill/secondary`, chữ `status/danger` (Xoá, Huỷ, Đăng xuất). |
| Badge trạng thái | Nền màu trạng thái 8%, chữ Caption cùng màu. Loại: Thành công · Cảnh báo · Nguy hiểm · Thương hiệu · Trung tính · Ưu tiên ("Tin ưu tiên", màu `brand/primary`; màu cam chỉ dành cho nút chính). |
| Status Bar | Chuẩn iOS "9:41", cao 54 trong vùng safe area trên. |
| Navigation Bar | Màn gốc: Large Title, thu thành Inline Title khi cuộn. Màn con: "‹" kèm tên màn trước. |
| Tab Bar | 5 tab (xem 3.7), cao 49 + safe area, nền đặc + đường kẻ trên. Tab luôn có nhãn chữ. |
| Segmented Control | Chuyển vai trò, chia tab trong màn |
| List Row (Inset Grouped) | Cao 52, icon đơn sắc `label/primary` trong ô vuông bo 7 nền `fill/secondary`, chevron "›" |
| Input | Cao 48, nền `fill/secondary`, label phía trên. Trạng thái: focus (viền `brand`), lỗi (viền `danger` + chú thích đỏ), disabled. |
| Chip | Cao 40, bo tròn hẳn. Khi chọn: nền `brand` 12% + chữ `brand` + dấu ✓. |
| Card phòng – Lớn | Ảnh 16:10, tag loại hình, nút ♡, giá (Headline, `label/primary`), tên, địa chỉ, thông số, rating. Không bóng đổ. |
| Card phòng – Gọn | Ảnh vuông 88–96 bên trái, giá, tên 1 dòng, địa chỉ rút gọn, khoảng cách, ♡ |
| Bottom Sheet | Có thanh kéo 36 × 5, hai mức cao medium và large |
| Toast | Nổi phía trên, tự ẩn sau 3 giây |
| Skeleton | Khối xám có hiệu ứng shimmer |
| Empty State | Minh hoạ, tiêu đề, một dòng mô tả, một nút hành động |

### 3.7 Tab bar

- **Người thuê:** Khám phá · Bản đồ · **(+) Đăng tin** (nút tròn nền `label/primary` ở giữa, có nhãn "Đăng tin") · Tin nhắn · Tài khoản
- **Chủ trọ:** **Nhà trọ** (mặc định) · Tin của tôi · **(+) Đăng tin** · Tin nhắn · Tài khoản
- Với Chủ trọ, lịch hẹn cần duyệt nằm ở màn Tin của tôi (icon lịch có badge ở góc phải) và trong Thông báo.
- Với Người thuê đang ở trọ (đã được chủ trọ thêm vào phòng), màn Trang chủ có thêm card "Hoá đơn tháng này" ở trên cùng.
- Người thuê truy cập Thông báo và Phòng đã lưu qua icon 🔔 và ♡ ở góc phải màn Khám phá. Chủ trọ truy cập Thông báo qua icon 🔔 ở góc phải màn Nhà trọ.
- Khi Người thuê bấm nút (+) Đăng tin: hiện sheet "Bạn muốn cho thuê phòng?" với hai nút "Chuyển sang Chủ trọ và đăng tin" và "Huỷ". Nếu chưa xác minh CCCD thì chuyển qua bước Xác minh CCCD trước.

### 3.8 Chuyển động và phản hồi

- Push/pop chuẩn iOS. Modal (Đăng tin, Báo cáo) trượt từ dưới lên.
- Lưu phòng: icon tim "bung" nhẹ + haptic + toast "Đã lưu".
- Thành công (OTP, đặt lịch, đăng tin): haptic thành công + dấu ✓ có animation.
- Danh sách có pull to refresh. Vuốt ngang trên một dòng để hiện hành động nhanh, đồng thời các hành động này phải có trong menu "•••" hoặc chế độ Sửa.
- Chuyển động ngắn (≤ 0,3 giây, trừ Splash 0,6 giây), chỉ để báo kết quả. Tôn trọng tuỳ chọn Giảm chuyển động của iOS.

### 3.9 Khả năng tiếp cận và Dark Mode

- Độ tương phản chữ tối thiểu 4.5:1.
- Layout không vỡ khi tăng cỡ chữ (Dynamic Type).
- Vẽ bản Dark Mode cho: Trang chủ, Kết quả tìm kiếm, Chi tiết phòng, Cuộc trò chuyện, Tổng quan nhà trọ, Tài khoản.
- Nút chỉ có icon phải có nhãn trợ năng (accessibility label).

### 3.10 Android

Figma chỉ vẽ trên khung iPhone. App Android dùng **cùng một giao diện**, không đổi sang Material Design. Các điểm khác:
- **Status bar và thanh điều hướng của hệ thống** do Android vẽ. Nội dung chừa đủ chỗ (edge-to-edge), không bị che.
- **Nút và cử chỉ Back của hệ thống** làm giống nút "‹": quay lại màn trước, đóng sheet hoặc modal đang mở. Ở màn gốc của tab thì không thoát app ngay mà quay về tab Khám phá (Người thuê) hoặc Nhà trọ (Chủ trọ) trước. Ở màn gốc của tab đó, bấm Back lần đầu hiện toast "Bấm lần nữa để thoát", bấm lần hai trong 2 giây thì thoát app.
- **Không có hiệu ứng ripple** khi chạm; dùng trạng thái nhấn giống iOS.
- **Xin quyền:** từ Android 13 cần xin quyền thông báo. Chọn ảnh dùng trình chọn ảnh của hệ thống (Photo Picker), không cần xin quyền nên không hiện màn giải thích quyền Ảnh. Các quyền vị trí, camera, thông báo vẫn hiện màn giải thích (Hệ thống/02) trước.
- **Mua gói** dùng Google Play Billing, có "Khôi phục giao dịch mua" giống iOS.
- **Chia sẻ** dùng bảng chia sẻ của Android thay cho share sheet iOS.

---

## 4. Danh sách màn hình

| Nhóm | P0 | P1 | P2 |
|---|---|---|---|
| Onboarding | 01 Splash · 02 Giới thiệu tìm phòng · 03 Giới thiệu chi phí minh bạch · 04 Giới thiệu liên hệ trực tiếp | | |
| Xác thực | 01 Nhập số điện thoại · 02 Nhập mã OTP · 03 Hoàn tất hồ sơ | | |
| Khám phá | 01 Trang chủ · 02 Tìm kiếm · 03 Kết quả tìm kiếm · 04 Bộ lọc · 05 Bản đồ · 06 Phòng đã lưu | 07 Tìm kiếm đã lưu | |
| Phòng | 01 Chi tiết phòng · 02 Xem ảnh toàn màn hình · 03 Báo cáo tin sai phạm | 04 Đánh giá phòng | |
| Giao tiếp | 01 Danh sách tin nhắn · 02 Cuộc trò chuyện · 03 Đặt lịch xem phòng · 04 Lịch hẹn của tôi | | |
| Đăng tin | 01 Loại hình & vị trí · 02 Chi tiết & giá thuê · 03 Tiện ích & mô tả · 04 Hình ảnh · 05 Xem trước & đăng · 06 Đăng tin thành công | | |
| Chủ trọ | 01 Tin của tôi · 02 Duyệt lịch hẹn & khách quan tâm | 04 Gói dịch vụ & đẩy tin | 03 Thống kê tin đăng |
| Nhà trọ | 01 Tổng quan nhà trọ · 02 Thiết lập nhà trọ & đơn giá · 03 Chi tiết phòng & người thuê · 04 Thêm người thuê vào phòng | | |
| Hoá đơn | 01 Ghi chỉ số tháng · 02 Nhập chỉ số một phòng · 03 Xem lại & lập hoá đơn · 04 Chi tiết hoá đơn · 05 Theo dõi thu tiền · 07 Hoá đơn của tôi (Người thuê) | 06 Lịch sử tiêu thụ & báo cáo | |
| Vận hành | | 01 Phòng đang ở (Người thuê) · 02 Báo sự cố · 03 Quản lý sự cố · 04 Thông báo chung · 05 Hợp đồng điện tử · 06 Bàn giao phòng & hoàn cọc · 07 Nhắc đăng ký tạm trú · 08 Người phụ giúp | |
| Tài khoản | 01 Tài khoản · 03 Xác minh CCCD | 02 Hồ sơ công khai · 04 Cài đặt thông báo · 05 Quyền riêng tư & bảo mật | |
| Hệ thống | 01 Thông báo · 02 Xin quyền · 03 Bộ trạng thái chung | | |
| Thương hiệu | | 01 App Icon | |
| Nâng cao | | | 01 So sánh phòng |

Màn P0 có nút dẫn sang màn P1 (ví dụ "Tạo hợp đồng điện tử" ở Nhà trọ/04, link "Phòng của tôi ›" ở Trang chủ) thì vẫn vẽ nút đó. Khi chưa có màn P1, bấm vào sẽ hiện thông báo "Tính năng sắp ra mắt".

P0 = bắt buộc cho luồng chính · P1 = nên có cho bản ra mắt · P2 = nâng cao.

---

## 5. Đặc tả từng màn

### Onboarding

#### 01 – Splash
- Nền `brand/primary`. Logo HFR màu trắng ở chính giữa, khoảng 96 pt.
- Slogan: "Tìm nhà như ý, thuê nhà an tâm".
- Animation: logo phóng to nhẹ rồi mờ dần trong 0,6 giây. Người dùng mới thì chuyển sang Onboarding 02, đã đăng nhập thì vào thẳng Trang chủ.

#### 02, 03, 04 – Giới thiệu (3 trang vuốt ngang)
Bố cục chung:
- Trên cùng: logo HFR (trái), "Bỏ qua" (phải).
- Minh hoạ: icon nét đơn sắc `brand/primary` khoảng 64 pt, đặt trong vùng cao 240 pt. Thông tin minh hoạ viết thành một dòng chữ đơn giản bên dưới icon, không vẽ thẻ hay badge.
- Tiêu đề Title 1, căn giữa, gồm 2 dòng: dòng 1 màu `label/primary`, dòng 2 dùng màu `brand/primary`.
- Mô tả: Body, màu `label/secondary`, tối đa 2 dòng.
- Chấm chỉ báo trang: trang đang xem màu `label/primary`, các trang khác màu `separator`.
- Nút Primary ở dưới cùng.

| Trang | Icon | Dòng minh hoạ | Tiêu đề | Mô tả | Nút |
|---|---|---|---|---|---|
| 02 | Ghim vị trí | "3,5 triệu/tháng · cách 1,2 km" | Tìm phòng trọ, nhà thuê / **ưng ý chỉ trong 1 phút** | Hàng ngàn phòng trọ, căn hộ mini, nhà nguyên căn cập nhật liên tục trên bản đồ. | Tiếp tục |
| 03 | Hoá đơn | "Điện 3.500 đ/kWh · Nước 20.000 đ/m³ · Cọc 1 tháng" | Giá thuê minh bạch, / **chi phí điện nước rõ ràng** | Công khai tiền cọc, giá điện, nước, internet và phí dịch vụ ngay trên tin đăng. | Tiếp tục |
| 04 | Khiên | "Chủ trọ đã xác minh CCCD" | Liên hệ trực tiếp chủ trọ / **không qua trung gian** | Gọi điện, nhắn tin hoặc hẹn xem phòng ngay trong app, miễn phí và an tâm. | **Bắt đầu ngay** (Primary) + **Tôi là chủ trọ** (Text) |

### Xác thực

Luồng đăng nhập và đăng ký dùng chung: Nhập SĐT → OTP → (nếu là lần đầu) Hoàn tất hồ sơ → quay lại đúng màn đang thao tác trước đó.

#### 01 – Nhập số điện thoại
- Navigation bar: nút "✕" (đóng). Màn này được trình bày dạng modal.
- Logo HFR, tiêu đề "Chào mừng đến với HFR", mô tả "Nhập số điện thoại để tiếp tục. Chúng tôi sẽ gửi mã xác thực qua SMS."
- Ô SĐT: tiền tố "🇻🇳 +84" cố định, bàn phím số, tự định dạng "0912 345 678".
- Nút Primary "Tiếp tục", chỉ bật khi đã nhập đủ 10 số.
- Dải phân cách "hoặc".
- "Tiếp tục với Apple" (nút chuẩn nền đen, đặt trên cùng), "Tiếp tục với Google".
- Text button "Xem phòng trước, đăng nhập sau".
- Footnote: "Bằng việc tiếp tục, bạn đồng ý với **Điều khoản sử dụng** và **Chính sách bảo mật** của HFR" (link màu `brand`).
- Trạng thái: SĐT không hợp lệ (viền đỏ + "Số điện thoại chưa đúng định dạng") · Đang gửi (nút loading).

#### 02 – Nhập mã OTP
- Navigation bar "‹".
- Icon tin nhắn, tiêu đề "Nhập mã xác thực", mô tả "Mã gồm 6 số đã được gửi đến 0912 ••• 678".
- 6 ô nhập mã, hỗ trợ tự điền từ SMS. Tự xác nhận khi nhập đủ 6 số.
- "Gửi lại mã sau 0:59". Hết giờ thì chuyển thành link "Gửi lại mã".
- Link "Đổi số điện thoại".
- Footnote có icon khiên: "Không chia sẻ mã này với bất kỳ ai, kể cả người tự xưng là nhân viên HFR."
- Trạng thái:
  - Đang xác thực: loading.
  - Sai mã: các ô rung nhẹ + viền đỏ + "Mã không đúng, bạn còn 4 lần thử".
  - Bị khoá tạm: "Bạn đã nhập sai quá 5 lần. Vui lòng thử lại sau 15 phút."

#### 03 – Hoàn tất hồ sơ (chỉ ở lần đăng nhập đầu)
- Tiêu đề "Hoàn tất hồ sơ".
- Ảnh đại diện (tuỳ chọn), Họ và tên*.
- "Bạn đến HFR để…": hai thẻ lớn có minh hoạ, chọn một: **Tìm phòng để thuê** / **Cho thuê phòng**.
- Checkbox (không đánh dấu sẵn): "Tôi đồng ý với Điều khoản sử dụng và Chính sách xử lý dữ liệu cá nhân".
- Nút Primary "Hoàn tất".

### Khám phá

#### 01 – Trang chủ
- **Header:** "Xin chào, Minh Anh" (Subheadline), bên dưới là vị trí "📍 Bình Thạnh, TP.HCM ▾" (chạm để đổi). Bên phải: 🔔 (có badge số) và ♡.
- **Card "Hoá đơn tháng này"** (chỉ hiện khi người dùng đang ở trọ và đã liên kết phòng): "P.101 · Tháng 11/2026 · **4.255.500 đ** · Hạn 05/12", nhãn trạng thái, nút "Xem & thanh toán", link "Phòng của tôi ›" (mở Vận hành/01). Khi đã đóng tiền thì card thu gọn thành "✓ Đã đóng tiền tháng 11". Nếu nhà trọ có thông báo đang ghim, hiện thêm một dòng ngay dưới card, ví dụ "📢 Cúp nước 08:00–12:00 Chủ nhật 06/12".
- **Ô tìm kiếm lớn** (cao 52, bo 14, nền `fill/secondary`, không bóng): "Tìm theo khu vực, trường, công ty…" + nút bộ lọc.
- **Danh mục** (chip có icon, cuộn ngang): Phòng trọ · Căn hộ mini · Nhà nguyên căn · Ở ghép · Ký túc xá.
- **Gần bạn:** cuộn ngang các Card Lớn, có "Xem tất cả ›".
- **Mới đăng hôm nay:** danh sách Card Lớn.
- **Khu vực phổ biến:** lưới 2 cột ảnh khu vực (Bình Thạnh, Gò Vấp, Thủ Đức, Cầu Giấy) kèm số phòng.
- **Card "Mẹo thuê phòng an toàn"**, có nút đóng.
- Trạng thái: skeleton khi tải, pull to refresh.

#### 02 – Tìm kiếm
- Ô tìm kiếm được focus sẵn, nút "Huỷ" bên phải.
- Dòng đầu: "📍 Gần vị trí hiện tại".
- **Tìm kiếm gần đây** (có nút "Xoá").
- **Gợi ý phổ biến:** ĐH Bách khoa TP.HCM, KCN Tân Bình, Quận 1…
- Khi gõ: gợi ý chia 3 nhóm là Khu vực, Trường / Công ty, Tuyến đường.

#### 03 – Kết quả tìm kiếm
- Navigation bar: ô tìm kiếm rút gọn "Bình Thạnh · 2–5 triệu" + nút Bộ lọc (badge số bộ lọc đang bật).
- Hàng chip lọc nhanh: Giá · Loại hình · Diện tích · Tiện ích · Sắp xếp.
- "128 phòng phù hợp".
- Danh sách Card Gọn. Mỗi card có: giá (Headline, `label/primary`), tên phòng, địa chỉ rút gọn, "1,2 km", thông số "28 m² · 1 PN · Tầng 2", huy hiệu "Đã xác thực", ♡.
- Nút nổi ở giữa phía dưới: "Bản đồ".
- Trạng thái trống: "Không tìm thấy phòng phù hợp", "Thử bỏ bớt bộ lọc để xem thêm kết quả", nút "Xoá bộ lọc", link "Báo cho tôi khi có phòng mới ở khu vực này" (tạo Tìm kiếm đã lưu, Khám phá/07).
- Navigation bar có nút "🔔 Lưu tìm kiếm". Tin được đẩy hiện ở đầu danh sách, có nhãn "Tin ưu tiên".

#### 04 – Bộ lọc (bottom sheet large)
- Đầu sheet: "✕" (trái), tiêu đề "Bộ lọc", "Đặt lại" (phải).
- **Sắp xếp:** Phù hợp nhất · Mới nhất · Giá thấp đến cao · Gần nhất.
- **Khu vực:** ô tìm khu vực, "Gần vị trí của tôi", "Gần một địa điểm…" (trường, công ty), bán kính 1 / 3 / 5 km.
- **Loại hình:** Phòng trọ · Căn hộ mini · Nhà nguyên căn · Ở ghép.
- **Giá thuê/tháng:** thanh trượt hai đầu có biểu đồ phân bố giá phía trên, hiển thị "2 triệu – 5 triệu".
- **Diện tích:** Dưới 20 m² · 20–30 m² · 30–50 m² · Trên 50 m².
- **Phòng ngủ:** Studio · 1 · 2 · 3+.
- **Vệ sinh:** Khép kín · Chung.
- **Tiện ích** (chọn nhiều): Máy lạnh · Nóng lạnh · Tủ lạnh · Máy giặt · Giường nệm · Tủ quần áo · Chỗ nấu ăn · Ban công · Thang máy · Chỗ để xe · Khoá vân tay · Camera an ninh.
- **Quy định:** Giờ giấc tự do · Không chung chủ · Cho nuôi thú cưng · Dành cho nữ.
- Mỗi nhóm có tiêu đề Title 3, cách nhau 24–32 pt, không dùng đường kẻ.
- Nút cuối (cố định, nền đặc): **"Hiện 128 phòng"**. Số cập nhật trực tiếp khi đổi bộ lọc.

#### 05 – Bản đồ
- Bản đồ toàn màn hình. Ghim giá ("3,6tr") dạng viên thuốc trắng có bóng, ghim đang chọn chuyển sang nền `brand` chữ `label/on-accent`.
- Gom cụm khi thu nhỏ (hình tròn có số "12").
- Ô tìm kiếm nổi phía trên. Nút tròn "Vị trí của tôi" và "Bộ lọc" bên phải.
- Chạm vào ghim: Card Gọn trượt lên từ dưới, vuốt ngang để xem phòng kế bên.
- Bottom sheet kéo lên được: "128 phòng trong khu vực này", kéo lên thì hiện danh sách.
- Nút "Tìm ở khu vực này" xuất hiện khi kéo bản đồ.

#### 06 – Phòng đã lưu
- Large Title "Đã lưu", nút "Sửa" (phải).
- Chip: Tất cả (3) · Phòng trọ (1) · Căn hộ mini (1) · Nhà nguyên căn (1).
- Danh sách Card Lớn:
  1. Phòng trọ – **3,6 triệu/tháng** – Phòng trọ gác lửng đúc cao cấp – Bình Thạnh, TP.HCM – 28 m² · 1 PN · Tầng 2 – ★ 4,9 (28) – badge "Giảm 200.000 đ".
  2. Căn hộ mini – **5,2 triệu/tháng** – Căn hộ mini studio đầy đủ nội thất – Cầu Giấy, Hà Nội – 35 m² · 1 PN · Tầng 4 – ★ 4,8.
  3. Nhà nguyên căn – **8,5 triệu/tháng** – Nhà 1 trệt 1 lầu, 2 phòng ngủ – Linh Đông, Thủ Đức – 65 m² · 2 PN · 2 WC – ★ 5,0 (14).
- Phòng đã cho thuê: card mờ đi + nhãn "Đã cho thuê".
- Vuốt trái để bỏ lưu. Chế độ Sửa: chọn nhiều → "Bỏ lưu" hoặc "So sánh".
- Trạng thái trống: icon tim, "Chưa có phòng nào được lưu", "Nhấn ♡ ở phòng bạn thích để xem lại sau", nút "Khám phá ngay".
- Segmented trên cùng: **Phòng · Tìm kiếm** (chuyển sang màn 07).

#### 07 – Tìm kiếm đã lưu
- **Cách tạo:** ở màn Kết quả tìm kiếm có nút "🔔 Lưu tìm kiếm" trên navigation bar. Chạm vào thì mở sheet: đặt tên (gợi ý sẵn "Bình Thạnh · 2–5 triệu · Phòng trọ") và chọn tần suất thông báo (Ngay khi có tin mới · Mỗi ngày 1 lần · Tắt).
- **Danh sách:** mỗi dòng có tên tìm kiếm, tóm tắt bộ lọc (chip nhỏ), badge "5 phòng mới", công tắc thông báo.
  - Chạm vào dòng: mở Kết quả tìm kiếm với bộ lọc đó, các tin mới có nhãn "Mới".
  - Vuốt trái: Sửa · Xoá.
- Giới hạn 10 tìm kiếm đã lưu.
- Trạng thái trống: "Chưa có tìm kiếm nào được lưu", "Lưu tìm kiếm để nhận thông báo khi có phòng mới phù hợp."

### Phòng

#### 01 – Chi tiết phòng
Từ trên xuống:
1. **Ảnh:** tràn lên dưới status bar, tỉ lệ 4:3, vuốt ngang, "1/8". Nút tròn nền trắng đặc: ‹ (trái), Chia sẻ và ♡ (phải).
2. **Tiêu đề:** tag "Phòng trọ" + "✓ Đã xác thực". Tên "Phòng trọ gác lửng đúc cao cấp" (Title 2). Dòng ★ 4,9 · 28 đánh giá · Cập nhật 2 giờ trước. Địa chỉ khu vực: "Đường D2, Phường 25, Bình Thạnh, TP.HCM".
3. **Giá:** "3,6 triệu/tháng" (lớn) · Cọc 1 tháng. Dòng phụ: "Ước tính tổng chi phí ≈ 4,4 triệu/tháng" (kèm icon ⓘ). Chạm ⓘ mở sheet ghi rõ cách tính theo **mức dùng tham chiếu cho phòng 1–2 người** (hằng số của HFR, D-007): tiền phòng 3.600.000 đ + điện khoảng 133 kWh + nước khoảng 6 m³ + wifi + rác + giữ xe 1 xe.
4. **Thông số** (lưới 3 × 2 có icon): Diện tích 28 m² · Tầng 2 · 1 phòng ngủ · 1 WC riêng · Tối đa 2 người · Vào ở ngay.
5. **Chi phí hàng tháng** (list row, icon + tên bên trái, giá bên phải): Điện 3.500 đ/kWh · Nước 20.000 đ/m³ · Giữ xe 100.000 đ/xe · Wifi 50.000 đ/phòng · Rác 20.000 đ/phòng.
6. **Tiện ích** (lưới icon, hiện 8 cái): Máy lạnh · Giường nệm · Tủ lạnh · Tủ quần áo · Thang máy · Giờ giấc tự do · Không chung chủ · Khoá vân tay. Nút "Xem tất cả 12 tiện ích".
7. **Mô tả:** thu gọn 3 dòng + "Xem thêm".
8. **Vị trí:** bản đồ nhỏ hiển thị khu vực gần đúng (vòng tròn khoảng 200 m), địa điểm lân cận "ĐH Văn Lang 1,1 km · Chợ Bà Chiểu 1,5 km · Trạm buýt 200 m". Footnote: "Địa chỉ chính xác hiển thị sau khi lịch hẹn được xác nhận."
9. **Chủ nhà:** avatar, "Cô Nguyễn Mai Hương", huy hiệu "✓ Đã xác minh CCCD", "Thường trả lời trong 1 giờ · 3 tin đang đăng · Tham gia từ 2024", chevron để vào Hồ sơ công khai.
10. **Đánh giá:** điểm trung bình, phân bố sao, 2 đánh giá mới nhất, "Xem tất cả 28 đánh giá".
11. **Quy định:** Giờ giấc tự do · Không nuôi thú cưng · Hợp đồng tối thiểu 6 tháng.
12. **Phòng tương tự:** cuộn ngang các Card Gọn.
13. Link nhỏ màu `label/secondary`: "Báo cáo tin này".
- **Thanh hành động dưới** (nền đặc + đường kẻ trên): bên trái "3,6 triệu/tháng" + "Cọc 1 tháng"; bên phải nút icon "Nhắn tin" và nút Primary **"Hẹn xem phòng"**.
- Trạng thái phòng đã cho thuê: nội dung mờ đi, banner "Phòng đã được cho thuê", nút "Xem phòng tương tự".

#### 02 – Xem ảnh toàn màn hình
- Nền đen, vuốt ngang, chụm hai ngón để phóng to, vuốt xuống để đóng.
- Chú thích ảnh ("Khu bếp"), "3/8", nút Chia sẻ và ✕.

#### 03 – Báo cáo tin sai phạm (modal sheet)
- Đầu sheet: "Huỷ" (trái), tiêu đề "Báo cáo tin".
- Card Gọn của tin bị báo cáo.
- "Vấn đề bạn gặp phải là gì?", footnote "HFR sẽ xem xét và phản hồi trong 24 giờ."
- Danh sách chọn một (dấu ✓ màu `brand` ở dòng đang chọn):
  - Phòng đã cho thuê nhưng chưa gỡ tin
  - Giá thực tế khác với tin đăng
  - Hình ảnh hoặc địa chỉ không đúng thực tế
  - Nghi ngờ lừa đảo hoặc yêu cầu đặt cọc trước khi xem
  - Chủ trọ có hành vi không phù hợp
  - Lý do khác
- "Mô tả thêm (không bắt buộc)": textarea + "Thêm ảnh".
- Nút Primary "Gửi báo cáo".
- Màn sau khi gửi: icon ✓, "Cảm ơn bạn đã báo cáo", "Chúng tôi sẽ xem xét trong 24 giờ và thông báo kết quả cho bạn.", nút "Chặn chủ trọ này" (Text) và "Xong".

#### 04 – Đánh giá phòng
- Chỉ người đã xem phòng hoặc đã thuê mới đánh giá được (mở từ lịch hẹn đã qua).
- Card Gọn của phòng, chọn số sao (lớn, căn giữa).
- Chip tiêu chí (chọn nhiều): Đúng mô tả · Chủ nhà thân thiện · An ninh tốt · Sạch sẽ · Giá hợp lý · Yên tĩnh.
- Textarea "Chia sẻ trải nghiệm của bạn", thêm ảnh (tuỳ chọn).
- Nút Primary "Gửi đánh giá".

### Giao tiếp

#### 01 – Danh sách tin nhắn
- Large Title "Tin nhắn", ô tìm kiếm.
- Mỗi dòng: avatar (chấm xanh khi online), tên, tên phòng liên quan (Caption), tin cuối 1 dòng, thời gian, badge số tin chưa đọc.
- Vuốt trái: Ghim · Tắt thông báo · Xoá.
- Trạng thái trống: "Chưa có cuộc trò chuyện nào", "Nhắn tin cho chủ trọ từ trang chi tiết phòng."

#### 02 – Cuộc trò chuyện
- **Navigation bar:** ‹, avatar (chấm online), "Anh Tuấn" + "Chủ trọ · Đang hoạt động", nút gọi, "•••" (Xem hồ sơ, Chặn, Báo cáo).
- **Thẻ phòng ghim** (Card Gọn, thu gọn khi cuộn): ảnh, "Phòng trọ có ban công – Xô Viết Nghệ Tĩnh", "3,2 triệu/tháng · 22 m²", "Xem ›".
- **Bong bóng chat** kiểu iMessage, rộng tối đa 75% màn hình, bo 18:
  - Của mình: nền `brand`, chữ `label/on-accent`, căn phải.
  - Của đối phương: nền `fill/secondary`, căn trái.
  - Các tin liền nhau của cùng một người được gom nhóm.
- Mốc thời gian ở giữa ("Hôm nay 10:15") khi hai tin cách nhau trên 15 phút. Dưới tin cuối của mình hiện "Đã xem".
- **Hội thoại mẫu:**
  - Chủ trọ: "Chào bạn! Mình là Tuấn, chủ nhà. Bạn cần hỗ trợ gì về phòng này không?"
  - Người thuê: "Dạ em chào anh. Phòng này còn trống không ạ? Em muốn qua xem phòng."
  - Chủ trọ: "Phòng vẫn còn trống bạn nhé! Chiều nay 17h30 bạn ghé được không?"
  - Người thuê: "Dạ vâng, hẹn anh 17h30 em qua ạ!"
  - **Card lịch hẹn** trong chat: "Xem phòng · 17:30 hôm nay", nút "Đồng ý" và "Đổi giờ". Đây là đề xuất của chủ trọ, chỉ xuất hiện ở Lịch hẹn của tôi sau khi người thuê bấm "Đồng ý".
- **Banner an toàn** (do hệ thống tự chèn): "HFR khuyến nghị không chuyển tiền cọc trước khi xem phòng."
- **Gợi ý nhanh** (chip cuộn ngang, ngay trên ô nhập): Đặt lịch xem phòng · Phòng còn trống không? · Chi phí điện nước?
- **Thanh nhập:** nút (+) mở sheet (Ảnh · Vị trí · Đề xuất lịch hẹn), ô "Nhắn tin", nút gửi.

#### 03 – Đặt lịch xem phòng (bottom sheet)
- Card Gọn của phòng.
- **Chọn ngày:** dải 14 ngày cuộn ngang, mỗi ô gồm thứ và ngày (ví dụ "T2 / 07"). Ngày chủ trọ bận hiển thị mờ.
- **Chọn giờ:** lưới khung giờ 30 phút, nhóm theo Sáng / Chiều / Tối.
- Số người đi xem (stepper 1–4), ghi chú cho chủ trọ (tuỳ chọn).
- Footnote có icon khiên: "HFR không yêu cầu đặt cọc trước khi xem phòng."
- Nút Primary "Gửi yêu cầu hẹn".
- Màn thành công: dấu ✓ có animation, "Đã gửi yêu cầu hẹn", "Chủ trọ thường xác nhận trong 2 giờ", nút "Thêm vào Lịch" và "Xem lịch hẹn".

#### 04 – Lịch hẹn của tôi
- Large Title "Lịch hẹn". Segmented: **Sắp tới · Chờ duyệt · Đã qua**.
- Card lịch hẹn: khối ngày bên trái kiểu lịch iOS ("THG 12" / "05" / "T7"); bên phải giờ, tên phòng, địa chỉ rút gọn, tên chủ trọ, nhãn trạng thái.
  - *Sắp tới:* "09:30 · Thứ Bảy, 05/12" – Phòng trọ gác lửng đúc cao cấp – Bình Thạnh – Cô Nguyễn Mai Hương – "Đã xác nhận" (xanh lá). Nút "Chỉ đường", "Nhắn tin", "Gọi". Menu "•••" có: Thêm vào Lịch · Đổi lịch · Huỷ lịch.
  - *Chờ duyệt:* "16:00 · Thứ Hai, 07/12" – Căn hộ mini studio đầy đủ nội thất – Cầu Giấy – Anh Trần Quốc Bảo – "Chờ chủ trọ xác nhận" (vàng).
  - *Đã qua:* nút "Đánh giá phòng" và "Tôi đã thuê phòng này".
- Huỷ lịch phải có hộp thoại xác nhận.
- Trạng thái trống: "Chưa có lịch hẹn nào", nút "Khám phá phòng".

### Đăng tin (modal toàn màn hình)

Bố cục chung:
- Navigation bar: "✕" (trái), tiêu đề bước, "Lưu nháp" (phải).
- Thanh tiến trình mảnh bên dưới + "Bước 2/5 · Chi tiết & giá thuê".
- Ẩn tab bar.
- Nút Primary "Tiếp tục" cố định ở dưới, nền đặc.
- Tự lưu nháp. Khi đóng giữa chừng thì hỏi "Lưu nháp để tiếp tục sau?".
- Trường bắt buộc có dấu *. Lỗi hiển thị ngay dưới từng trường.

#### 01 – Loại hình & vị trí
- **Loại hình** (thẻ lớn có icon, chọn một): Phòng trọ · Căn hộ mini · Nhà nguyên căn · Ở ghép.
- **Vị trí:** ô tìm địa chỉ có gợi ý + nút "Ghim trên bản đồ" (mở bản đồ, kéo ghim). Hệ thống tự điền Tỉnh/Thành phố, Quận/Huyện, Phường/Xã.
- Số nhà*, Tên toà nhà (tuỳ chọn).
- Footnote: "Địa chỉ chính xác chỉ hiển thị cho người thuê đã được xác nhận lịch hẹn."

#### 02 – Chi tiết & giá thuê
- Diện tích* (m²), Tầng, Số phòng ngủ, Số WC, Số người ở tối đa*.
- **Giá thuê/tháng*:** tự định dạng "3.500.000 đ". Gợi ý bên dưới: "Giá phổ biến tại Bình Thạnh: 3,2 – 4,0 triệu".
- **Tiền cọc*:** chip Không cọc · 1 tháng · 2 tháng · Khác. Dòng phụ "Tương đương 3.500.000 đ".
- **Chi phí dịch vụ:**
  - Điện* (đ/kWh, có tuỳ chọn "Theo giá nhà nước")
  - Nước* (đ/m³ hoặc đ/người)
  - Wifi (đ/phòng)
  - Giữ xe (đ/xe, nhập 0 nếu miễn phí)
  - Rác / dịch vụ (đ/phòng)
- Ngày có thể vào ở.

#### 03 – Tiện ích & mô tả
- **Nội thất** (lưới chip có icon, chọn nhiều): Máy lạnh · Nóng lạnh · Tủ lạnh · Máy giặt riêng · Giường nệm · Tủ quần áo · Bàn làm việc · Bếp.
- **Tiện ích chung:** Thang máy · Máy giặt chung · Chỗ để xe · Ban công / sân phơi · Khoá vân tay / thẻ từ · Camera an ninh.
- **Quy định:** Giờ giấc tự do · Không chung chủ · Cho nuôi thú cưng · Chỉ cho nữ · Hợp đồng tối thiểu (chọn số tháng).
- **Mô tả*:** textarea tối thiểu 50 ký tự, có nút "Dùng gợi ý mẫu".

#### 04 – Hình ảnh
- Lưới 3 cột, kéo thả để sắp xếp. Ảnh đầu tiên có nhãn "Ảnh bìa". Mỗi ảnh có nút xoá.
- Ô "Thêm ảnh" (chụp mới hoặc chọn từ thư viện).
- Hướng dẫn: tối thiểu 3 ảnh (phòng, khu bếp, nhà vệ sinh), tối đa 12 ảnh, mỗi ảnh tối đa 10 MB.
- Gợi ý: "Ảnh sáng, chụp ngang giúp tin của bạn được xem nhiều hơn."

#### 05 – Xem trước & đăng
- Xem trước tin đúng như người thuê sẽ thấy (Card Lớn + rút gọn trang chi tiết).
- Danh sách kiểm tra: ✓ Thông tin cơ bản · ✓ Giá & chi phí · ✓ Tiện ích · ✓ Ít nhất 3 ảnh. Mỗi mục có nút "Sửa" để quay lại đúng bước.
- Công tắc: Cho phép gọi điện trực tiếp · Hiển thị số điện thoại.
- Checkbox: "Tôi xác nhận thông tin là chính xác và phòng đang trống."
- Nút Primary "Đăng tin".

#### 06 – Đăng tin thành công
- Animation dấu ✓, "Tin của bạn đang được duyệt", "Thường mất dưới 30 phút".
- Nút "Xem tin đăng" (Primary), "Chia sẻ tin" (Secondary), "Về trang chủ" (Text).

### Chủ trọ

#### 01 – Tin của tôi
- Large Title "Tin của tôi". Góc phải có icon lịch kèm badge số yêu cầu hẹn mới (mở màn Duyệt lịch hẹn).
- Segmented: **Đang hiển thị · Chờ duyệt · Nháp · Đã ẩn**.
- Card tin: ảnh, tên, giá, nhãn trạng thái, chỉ số nhanh "152 lượt xem · 8 tin nhắn · 3 lịch hẹn".
- Hành động: "Đã cho thuê", "Làm mới tin", "Đẩy tin" (mở Chủ trọ/04), "Sửa", "•••". Tin đang được đẩy có nhãn "Đang ưu tiên · còn 4 ngày".
- Sau khi bấm "Đã cho thuê": sheet hỏi "Thêm người thuê vào Nhà trọ để ghi điện nước và gửi hoá đơn?", nút "Thêm người thuê" (mở Nhà trọ/04) và "Để sau".
- Banner nhắc: "Tin đã 14 ngày chưa cập nhật. Phòng còn trống không?" kèm hai nút "Còn trống" và "Đã cho thuê".
- Trạng thái trống: "Bạn chưa có tin đăng nào", nút "Đăng tin đầu tiên".

#### 02 – Duyệt lịch hẹn & khách quan tâm
- Segmented: **Yêu cầu mới · Đã xác nhận · Khách quan tâm**.
- Card yêu cầu: avatar và tên người thuê (huy hiệu xác minh SĐT), phòng, ngày giờ, số người, ghi chú. Nút "Đồng ý" (Secondary, vì màn có nhiều card), "Đổi giờ" (Secondary), "Từ chối" (Text).
- Khách quan tâm: hiện số người đã lưu tin và danh sách người đã nhắn tin.
- **Khung giờ nhận xem phòng** (nút ở góc phải): chọn các ngày trong tuần và khung giờ rảnh (ví dụ T2–T6 17:00–20:00, T7–CN 08:00–18:00), thêm ngày bận đột xuất. Màn Đặt lịch của người thuê chỉ hiện các khung giờ này.

#### 03 – Thống kê tin đăng (P2)
- Biểu đồ lượt xem 7 ngày / 30 ngày. Số lượt lưu, tin nhắn, lịch hẹn.
- Gợi ý cải thiện: "Thêm 2 ảnh để tăng lượt xem", "Giá của bạn cao hơn trung bình khu vực 10%".

#### 04 – Gói dịch vụ & đẩy tin
Mức giá dưới đây là **giá minh hoạ**, sẽ chốt theo mô hình kinh doanh.
- **Đẩy tin** (từ nút "Đẩy tin" ở card Tin của tôi): bottom sheet chọn gói.
  - 3 ngày – 29.000 đ
  - 7 ngày – 59.000 đ (nhãn "Phổ biến")
  - 30 ngày – 199.000 đ
  - Mỗi gói có ước tính "Tăng khoảng 3 lần lượt xem".
  - Tin được đẩy hiện ở đầu Kết quả tìm kiếm và mục "Gần bạn", **luôn có nhãn "Tin ưu tiên"** để người thuê phân biệt với tin thường.
- **Gói quản lý nhà trọ** (màn riêng, truy cập từ Tài khoản → "Gói dịch vụ"): bảng so sánh 3 cột.

| | Miễn phí | Cơ bản (minh hoạ 49.000 đ/tháng) | Chuyên nghiệp (minh hoạ 149.000 đ/tháng) |
|---|---|---|---|
| Số tin đăng | 2 | 10 | Không giới hạn |
| Số phòng quản lý | 5 | 30 | Không giới hạn |
| Ghi số, hoá đơn, thu tiền | ✓ | ✓ | ✓ |
| Đọc số tự động từ ảnh đồng hồ | – | ✓ | ✓ |
| Hợp đồng điện tử | – | ✓ | ✓ |
| Người phụ giúp | – | 1 người | 5 người |
| Báo cáo & xuất Excel | – | ✓ | ✓ |
| Lượt đẩy tin miễn phí/tháng | – | 1 | 5 |

- Gói đang dùng được đánh dấu. Nút Primary "Nâng cấp", hỗ trợ dùng thử 14 ngày.
- Thanh toán gói trên iOS dùng **In-App Purchase** (Apple bắt buộc với dịch vụ số), trên Android dùng **Google Play Billing**. Có link "Khôi phục giao dịch mua" và "Quản lý gói".
- Lịch sử thanh toán và hoá đơn điện tử của các gói đã mua.
- Khi chạm giới hạn của gói miễn phí (ví dụ thêm phòng thứ 6): hiện sheet giải thích và đề xuất nâng cấp, kèm nút "Để sau".

### Nhà trọ (Chủ trọ quản lý phòng đang cho thuê)

Mục tiêu: thay thế sổ giấy ghi điện nước. Mỗi tháng chủ trọ đi một vòng các phòng, nhập chỉ số mới (có thể chụp ảnh đồng hồ). App tự tính tiêu thụ và số tiền, lập hoá đơn, gửi cho người thuê, rồi theo dõi ai đã đóng tiền.

Dữ liệu mẫu dùng chung: **Nhà trọ An Phú** – 45/12 Đường D2, Phường 25, Bình Thạnh – 12 phòng (10 đang thuê, 2 trống). Kỳ ghi: **Tháng 11/2026**, ngày chốt số 25 hằng tháng.

#### 01 – Tổng quan nhà trọ (tab "Nhà trọ")
- **Navigation bar:** Large Title là tên nhà trọ "Nhà trọ An Phú ▾" (chạm để chuyển nhà trọ khác hoặc "Thêm nhà trọ"). Bên phải: 🔔 (có badge số) và icon cài đặt (mở màn 02).
- **Card kỳ hiện tại** (nổi bật, nền `brand` 8%):
  - "Tháng 11/2026 · Chốt số ngày 25/11"
  - Thanh tiến trình "Đã ghi 10/10 phòng · Đã gửi hoá đơn"
  - Nút Primary **"Theo dõi thu tiền"** (mở Hoá đơn/05).
  - Card có 3 trạng thái theo tiến độ của kỳ: đang ghi số ("Đã ghi 7/10 phòng", nút "Ghi chỉ số") → đã ghi đủ ("Đã ghi 10/10 phòng", nút "Lập hoá đơn") → đã gửi hoá đơn (như trên, là trạng thái của dữ liệu mẫu). Vẽ cả 3 trạng thái, hai trạng thái đầu dùng hậu tố `· Đang ghi` và `· Chờ lập hoá đơn`.
- **Thống kê nhanh** (lưới 2 × 2 ô):
  - Phải thu tháng này: **38.450.000 đ**
  - Đã thu: 21.200.000 đ (6 phòng)
  - Chưa thu: 17.250.000 đ (4 phòng, chữ `warning`)
  - Phòng trống: 2
- **Card "Sự cố mới (2)"**: chỉ hiện khi có yêu cầu mới chưa tiếp nhận. Yêu cầu khẩn cấp có viền đỏ. Chạm để mở Vận hành/03.
- **Hàng thao tác nhanh** (icon tròn + nhãn, cuộn ngang): Gửi thông báo · Thu tiền · Hợp đồng · Báo cáo · Người phụ giúp.
- **Danh sách phòng:** chip lọc Tất cả · Đang thuê · Trống · Chưa đóng tiền. Mỗi dòng gồm:
  - Ô số phòng lớn ("P.101") bên trái.
  - Tên người thuê, "Vào ở từ 03/2026".
  - Nhãn trạng thái bên phải: "Đã đóng" (xanh lá) / "Chưa đóng" (vàng) / "Quá hạn 3 ngày" (đỏ) / "Phòng trống" (xám).
  - Chevron "›" để mở màn 03.
- Nút "+ Thêm phòng" ở cuối danh sách.
- **Lần đầu sử dụng:** màn trống có minh hoạ sổ sách → điện thoại, tiêu đề "Quản lý nhà trọ không cần sổ giấy", mô tả "Ghi điện nước, tính tiền và gửi hoá đơn cho người thuê chỉ trong vài phút mỗi tháng.", nút "Thiết lập nhà trọ".

#### 02 – Thiết lập nhà trọ & đơn giá
Dạng form Inset Grouped, dùng cho lần thiết lập đầu tiên (wizard 3 bước) và cho lần chỉnh sửa sau.
- **Thông tin nhà trọ:** Tên nhà trọ*, Địa chỉ* (chọn từ tin đăng có sẵn hoặc nhập mới), Số phòng* (tự sinh danh sách P.101… cho sửa tên).
- **Giá điện:**
  - Cách tính: segmented **Theo số (kWh)** · Theo người · Trọn gói.
  - Đơn giá: "3.500 đ/kWh". Có tuỳ chọn "Tính theo bậc thang" (mở bảng nhập nhiều bậc).
- **Giá nước:**
  - Cách tính: segmented **Theo số (m³)** · Theo người · Trọn gói.
  - Đơn giá: "20.000 đ/m³" hoặc "100.000 đ/người/tháng".
- **Phí dịch vụ cố định** (danh sách có thể thêm hoặc xoá): Wifi 50.000 đ/phòng · Rác 20.000 đ/phòng · Giữ xe 100.000 đ/xe · nút "+ Thêm khoản phí".
- **Lịch thu tiền:**
  - Ngày chốt số: 25 hằng tháng.
  - Hạn đóng tiền: 5 ngày sau khi gửi hoá đơn.
  - Nhắc tôi ghi số: công tắc + giờ nhắc (08:00 ngày chốt).
- **Thông tin nhận tiền:** Tên chủ tài khoản, ngân hàng, số tài khoản (hiển thị che "•••• 6789"). Từ đó tạo mã QR chuyển khoản (VietQR) in trên hoá đơn. Footnote: "HFR không giữ tiền. Người thuê chuyển khoản trực tiếp cho bạn."
- Đơn giá có thể đặt riêng cho từng phòng (ghi đè ở màn 03).
- Khi đổi đơn giá: hỏi "Áp dụng từ kỳ nào?" (Kỳ này / Từ kỳ sau). Hoá đơn đã gửi không bị thay đổi.

#### 03 – Chi tiết phòng & người thuê
- Navigation bar: "P.101", menu "•••" (Sửa phòng · Trả phòng · Xoá phòng).
- **Người thuê:** avatar, tên "Minh Anh", "0912 ••• 678", nút gọi và nhắn tin. Bên dưới là "Đang ở: 2 người".
- **Hợp đồng:**
  - Giá phòng: 3.500.000 đ/tháng
  - Tiền cọc: 3.500.000 đ
  - Ngày vào ở: 01/03/2026
  - Hết hạn: 28/02/2027 (nhãn "còn 2 tháng"; thời gian còn lại làm tròn xuống theo tháng, dưới 1 tháng thì ghi số ngày)
  - Trạng thái hợp đồng điện tử ("Đã ký hai bên") + nút "Xem hợp đồng" (mở Vận hành/05). Nếu dùng hợp đồng giấy thì có nút "Xem ảnh hợp đồng".
  - Tạm trú: "Đã đăng ký" hoặc "Chưa đăng ký" (mở Vận hành/07).
- **Đồng hồ:** Điện – số đồng hồ "ĐH-101", chỉ số gần nhất 1.378 kWh (25/11). Nước – chỉ số gần nhất 318 m³ (25/11). Nút "Thay đồng hồ" (nhập chỉ số cuối của đồng hồ cũ và chỉ số đầu của đồng hồ mới, để không tính sai).
- **Đơn giá riêng:** "Dùng đơn giá chung" (công tắc). Tắt thì cho sửa riêng cho phòng này.
- **Hoá đơn gần đây:** 3 tháng gần nhất, mỗi dòng là tháng, số tiền, trạng thái. "Xem tất cả ›".
- **Biểu đồ tiêu thụ nhỏ:** cột điện kWh 6 tháng gần nhất.
- **Sự cố của phòng:** danh sách yêu cầu sửa chữa gần đây.
- **Trả phòng:** bàn giao (Vận hành/06, so sánh lúc nhận và lúc trả) → chốt chỉ số cuối → lập hoá đơn cuối kỳ (tính theo ngày ở) → tính hoàn cọc → hai bên xác nhận → phòng chuyển về "Trống". Đồng thời gợi ý "Đăng tin cho thuê lại phòng này".

#### 04 – Thêm người thuê vào phòng
- Mở từ phòng trống, hoặc từ thông báo "Tin của bạn đã cho thuê" sau khi chủ trọ đánh dấu "Đã cho thuê".
- **Mời qua app:** nhập SĐT người thuê. Nếu người đó đã có tài khoản HFR, gửi lời mời và người thuê bấm chấp nhận để liên kết phòng. Nếu chưa có, gửi SMS kèm link tải app.
- **Hoặc thêm thủ công:** Họ tên*, SĐT*, Số người ở.
- Giá phòng*, Tiền cọc*, Ngày vào ở*, Thời hạn hợp đồng.
- **Chỉ số đầu kỳ*** (bắt buộc): Điện ___ kWh, Nước ___ m³, kèm nút chụp ảnh đồng hồ. Footnote: "Chỉ số này dùng để tính tiền tháng đầu tiên."
- **Hợp đồng:** "Tạo hợp đồng điện tử" (mở Vận hành/05, khuyên dùng) hoặc "Tải ảnh hợp đồng giấy".
- **Bàn giao nhận phòng:** nút "Lập biên bản nhận phòng" (Vận hành/06), có thể làm sau.
- Sau khi thêm xong: hiện nhắc "Đăng ký tạm trú cho người thuê" (Vận hành/07).
- Footnote quyền riêng tư: "Chỉ thu thập thông tin cần thiết để lập hoá đơn. Người thuê có thể xem và yêu cầu xoá thông tin của mình."
- Nút Primary "Thêm người thuê".

### Hoá đơn (ghi chỉ số điện nước và thu tiền)

#### 01 – Ghi chỉ số tháng
- Mở từ nút "Ghi chỉ số" ở Tổng quan, hoặc từ thông báo nhắc "Hôm nay là ngày chốt số điện nước".
- Navigation bar: "‹", tiêu đề "Ghi số · Tháng 11/2026", nút "Xong".
- Thanh tiến trình "7/10 phòng" + segmented **Chưa ghi (3) · Đã ghi (7)**. (Màn này minh hoạ lúc đang ghi số giữa chừng, khớp với trạng thái `· Đang ghi` của card kỳ hiện tại ở Nhà trọ/01.)
- Danh sách phòng, sắp theo thứ tự đi ghi (theo tầng). Mỗi dòng có:
  - "P.101 · Minh Anh"
  - Hai ô nhỏ: "⚡ 1.245 → 1.378" và "💧 312 → 318" (icon thay cho emoji). Nếu chưa ghi, các ô hiện "—".
  - Nhãn "Đã ghi" (✓ xanh lá) hoặc nút "Ghi".
  - Cảnh báo bất thường (icon ⚠ màu `warning`) nếu tiêu thụ tăng trên 50% so với trung bình 3 tháng.
- Chạm vào một dòng thì mở màn 02.
- **Chế độ ghi nhanh:** nút "Ghi lần lượt" mở màn 02 cho phòng chưa ghi đầu tiên. Lưu xong tự chuyển sang phòng kế tiếp, không cần quay lại danh sách.
- **Ghi khi mất sóng:** banner "Đang ngoại tuyến · Dữ liệu sẽ được đồng bộ khi có mạng" (hay gặp khi đồng hồ đặt ở tầng hầm hoặc hành lang).
- Khi đã ghi đủ: nút Primary cố định ở dưới "Lập hoá đơn cho 10 phòng".

#### 02 – Nhập chỉ số một phòng (bottom sheet large)
- Đầu sheet: "P.101 · Minh Anh", "Phòng 1/10" và mũi tên ‹ › để chuyển phòng.
- **Khối Điện:**
  - Chỉ số cũ (tự lấy từ kỳ trước, không sửa được): **1.245**
  - Chỉ số mới: ô nhập lớn (Title 1, bàn phím số), placeholder "Nhập số trên đồng hồ".
  - Kết quả tính ngay: "Tiêu thụ **133 kWh** × 3.500 đ = **465.500 đ**".
  - Nút "📷 Chụp đồng hồ": mở camera có khung hướng dẫn, tự đọc số trên ảnh rồi điền vào ô và cho sửa lại. Ảnh được lưu kèm hoá đơn làm bằng chứng.
- **Khối Nước:** bố cục giống khối Điện: cũ 312 → mới ___ → "6 m³ × 20.000 đ = 120.000 đ".
- **Khoản phát sinh** (tuỳ chọn, có thể thêm nhiều): tên khoản + số tiền (+ hoặc −). Ví dụ "Sửa vòi nước +150.000 đ", "Giảm trừ mất nước 2 ngày −30.000 đ".
- **Kiểm tra và cảnh báo:**
  - Chỉ số mới nhỏ hơn chỉ số cũ: viền đỏ + "Chỉ số mới nhỏ hơn kỳ trước. Đồng hồ đã được thay?" kèm link "Thay đồng hồ".
  - Tiêu thụ bất thường: thông báo màu vàng "Cao hơn 64% so với trung bình 3 tháng (81 kWh). Kiểm tra lại số?" Vẫn cho lưu.
  - Chưa có ảnh: không bắt buộc, nhưng có gợi ý "Chụp ảnh đồng hồ giúp người thuê tin tưởng hơn".
- Nút Primary "Lưu & sang phòng tiếp" và nút Text "Lưu".
- Haptic nhẹ khi lưu thành công.

#### 03 – Xem lại & lập hoá đơn
- Tiêu đề "Lập hoá đơn · Tháng 11/2026".
- Tóm tắt: "10 phòng · Tổng **38.450.000 đ**".
- Danh sách phòng, mỗi dòng có số phòng, tên, tổng tiền, và mũi tên mở rộng xem chi tiết (Tiền phòng · Điện · Nước · Dịch vụ · Phát sinh).
- Có thể bỏ chọn phòng chưa muốn gửi.
- Hạn đóng tiền: "05/12/2026" (sửa được).
- Lời nhắn kèm hoá đơn (tuỳ chọn), ví dụ "Cảm ơn các bạn, nhớ đóng tiền trước ngày 5 nhé!".
- **Cách gửi:**
  - Qua app HFR: người thuê đã liên kết nhận thông báo đẩy.
  - Chia sẻ ảnh hoặc PDF hoá đơn: mở share sheet iOS để gửi qua Zalo hoặc Messenger, dùng cho người thuê chưa dùng app.
- Nút Primary **"Gửi 10 hoá đơn"**.
- Màn thành công: "Đã gửi hoá đơn tháng 11", "Bạn sẽ nhận thông báo khi người thuê xác nhận đã chuyển khoản", nút "Theo dõi thu tiền".

#### 04 – Chi tiết hoá đơn
Màn này dùng chung cho cả Chủ trọ và Người thuê (Người thuê không thấy các nút quản lý).
- Đầu trang: "Hoá đơn tháng 11/2026", "P.101 · Nhà trọ An Phú", nhãn trạng thái (Chưa đóng / Chờ xác nhận / Đã đóng / Quá hạn).
- Số tiền lớn: **4.255.500 đ**, "Hạn đóng: 05/12/2026".
- **Bảng chi tiết** (list row):
  - Tiền phòng: 3.500.000 đ
  - Điện: 1.245 → 1.378 = 133 kWh × 3.500 đ: 465.500 đ (chạm để xem ảnh đồng hồ)
  - Nước: 312 → 318 = 6 m³ × 20.000 đ: 120.000 đ (chạm để xem ảnh đồng hồ)
  - Wifi: 50.000 đ
  - Rác: 20.000 đ
  - Giữ xe (1 xe): 100.000 đ
  - Phát sinh: 0 đ
  - **Tổng cộng: 4.255.500 đ**
- **Ảnh đồng hồ:** 2 thumbnail (Điện, Nước) kèm ngày giờ chụp. Chạm để xem toàn màn hình.
- **Thanh toán:**
  - Mã QR chuyển khoản (VietQR) đã điền sẵn số tiền và nội dung "P101 T11 2026".
  - Tên chủ tài khoản, ngân hàng, nút "Sao chép số tài khoản" và "Sao chép nội dung".
  - Footnote: "HFR không thu hộ tiền. Vui lòng kiểm tra đúng tên chủ trọ trước khi chuyển."
- **Nút theo vai trò:**
  - Người thuê: Primary "Tôi đã chuyển khoản" (có thể đính kèm ảnh biên lai) · Text "Thắc mắc về hoá đơn" (mở chat với chủ trọ, tự đính kèm hoá đơn).
  - Chủ trọ: Primary "Xác nhận đã nhận tiền" (chọn Tiền mặt / Chuyển khoản, ngày nhận) · Secondary "Nhắc đóng tiền" · "•••" có Sửa hoá đơn · Chia sẻ · Huỷ hoá đơn.
- Sửa một hoá đơn đã gửi sẽ tạo phiên bản mới, người thuê nhận thông báo "Hoá đơn đã được cập nhật" và xem được lịch sử thay đổi.

#### 05 – Theo dõi thu tiền
- Tiêu đề "Thu tiền · Tháng 11/2026", chọn tháng ‹ ›.
- Vòng tròn tiến độ: "Đã thu 21.200.000 / 38.450.000 đ (55%)".
- Segmented: **Chưa đóng (3) · Chờ xác nhận (1) · Đã đóng (6)**.
- Mỗi dòng: số phòng, tên, số tiền, hạn đóng hoặc ngày đã đóng, phương thức (Tiền mặt / Chuyển khoản).
  - "Chờ xác nhận": người thuê đã bấm "Tôi đã chuyển khoản". Dòng có nút "Xác nhận" nhanh, chạm để xem ảnh biên lai.
  - "Quá hạn": chữ đỏ "Quá hạn 3 ngày", nút "Nhắc".
- Nút "Nhắc tất cả phòng chưa đóng" (gửi thông báo cho cả nhóm).
- Vuốt trái trên một dòng: "Đã nhận tiền mặt".

#### 06 – Lịch sử tiêu thụ & báo cáo (P1)
- Segmented: **Tiêu thụ · Doanh thu**.
- **Tiêu thụ:** biểu đồ cột điện (kWh) và nước (m³) theo 12 tháng, cho toàn nhà hoặc lọc theo phòng. Đánh dấu tháng bất thường.
- **Doanh thu:** tổng thu theo tháng, tách Tiền phòng / Điện / Nước / Dịch vụ. Tỉ lệ đóng đúng hạn.
- Bảng "Sổ ghi điện nước" dạng lưới: Phòng × Tháng, mỗi ô ghi chỉ số. Đây là bản số hoá của sổ giấy.
- Nút "Xuất Excel" và "Xuất PDF" theo tháng hoặc năm (để lưu trữ hoặc kê khai).

#### 07 – Hoá đơn của tôi (Người thuê)
- Truy cập từ: card "Hoá đơn tháng này" ở Trang chủ, mục "Hoá đơn tiền phòng" ở Tài khoản, hoặc thông báo đẩy.
- Card trên cùng: "Tháng 11/2026 · **4.255.500 đ** · Hạn 05/12", nhãn trạng thái, nút Primary "Thanh toán" (mở Chi tiết hoá đơn, cuộn tới phần mã QR).
- Danh sách các tháng trước: tháng, số tiền, trạng thái "Đã đóng ✓".
- Biểu đồ nhỏ điện và nước tiêu thụ 6 tháng, kèm mẹo "Tháng này bạn dùng điện nhiều hơn 20% so với tháng trước".
- Thông tin phòng đang ở: "P.101 · Nhà trọ An Phú", chủ trọ, hợp đồng đến 28/02/2027, nút nhắn tin chủ trọ.
- Trạng thái trống (chưa liên kết phòng): "Chưa có hoá đơn nào", "Khi chủ trọ thêm bạn vào phòng trên HFR, hoá đơn hằng tháng sẽ hiện ở đây.", nút "Tìm phòng ngay".

### Vận hành nhà trọ (sự cố, thông báo, hợp đồng, bàn giao, tạm trú, phân quyền)

#### 01 – Phòng đang ở (Người thuê)
Màn tổng hợp cho người thuê đang ở trọ. Truy cập từ card "Hoá đơn tháng này" ở Trang chủ (link "Phòng của tôi ›") hoặc mục "Phòng đang ở" trong Tài khoản.
- Đầu trang: ảnh nhà trọ, "P.101 · Nhà trọ An Phú", chủ trọ Cô Nguyễn Mai Hương (nút gọi, nhắn tin).
- **Lưới lối tắt 2 × 3:** Hoá đơn (badge "Chờ xác nhận") · Báo sự cố · Hợp đồng · Thông báo nhà trọ (badge số) · Tạm trú · Nội quy.
- **Thông báo mới nhất** của nhà trọ (1 dòng), "Xem tất cả ›".
- **Yêu cầu sửa chữa đang xử lý:** card trạng thái nếu có.
- Hợp đồng: "Còn 2 tháng · Hết hạn 28/02/2027".

#### 02 – Báo sự cố (Người thuê)
- Modal sheet, tiêu đề "Báo sự cố".
- **Loại sự cố** (lưới icon, chọn một): Điện · Nước · Máy lạnh · Thiết bị khác · Cửa / khoá · Vệ sinh chung · An ninh · Khác.
- Mô tả* (textarea), ảnh hoặc video (tối đa 5 tệp; ảnh ≤ 10 MB; video ≤ 30 giây và ≤ 50 MB). Vượt giới hạn thì báo ngay dưới ô đính kèm, ví dụ "Video dài quá 30 giây. Vui lòng chọn video ngắn hơn."
- **Mức độ:** Bình thường · Cần sửa sớm · Khẩn cấp (màu `danger`, dùng cho chập điện, vỡ ống nước).
- Thời gian thuận tiện để thợ vào phòng (chọn khung giờ), công tắc "Cho phép vào phòng khi tôi vắng nhà".
- Nút Primary "Gửi yêu cầu".
- **Theo dõi yêu cầu** (danh sách của người thuê): mỗi yêu cầu có timeline trạng thái **Đã gửi → Chủ trọ đã nhận → Đang sửa → Đã xong**. Khi Đã xong, người thuê bấm "Xác nhận đã sửa xong" hoặc "Chưa ổn, báo lại", rồi đánh giá nhanh 1–5 sao.

#### 03 – Quản lý sự cố (Chủ trọ)
- Truy cập từ card "Sự cố mới (2)" ở Tổng quan nhà trọ.
- Segmented: **Mới (2) · Đang xử lý (1) · Đã xong**.
- Card: phòng, loại sự cố (icon), mô tả 2 dòng, ảnh thumbnail, mức độ (yêu cầu khẩn cấp luôn nằm trên cùng, viền đỏ), thời gian gửi.
- Chi tiết: ảnh, mô tả, khung giờ người thuê rảnh. Hành động:
  - "Tiếp nhận" (kèm lịch hẹn sửa)
  - "Cập nhật tiến độ" (ghi chú + ảnh sau khi sửa)
  - "Hoàn thành"
- Chi phí sửa chữa (tuỳ chọn): "Chủ trọ chịu" hoặc "Tính vào hoá đơn" (tự thêm vào Khoản phát sinh của kỳ hiện tại, ghi rõ lý do).
- Mọi thay đổi trạng thái đều gửi thông báo cho người thuê.

#### 04 – Thông báo chung cả nhà trọ (Chủ trọ)
- Truy cập từ nút "Gửi thông báo" ở Tổng quan nhà trọ.
- **Mẫu nhanh** (chip): Cúp điện · Cúp nước · Đóng cổng muộn · Vệ sinh / phun thuốc · Nhắc đóng tiền · Họp nhà trọ.
- Tiêu đề*, nội dung*, ảnh đính kèm (tuỳ chọn), thời gian áp dụng (ví dụ "08:00–12:00, 06/12").
- **Gửi đến:** Tất cả phòng · Chọn tầng · Chọn phòng.
- Tuỳ chọn "Ghim lên đầu" (hiện ở Phòng đang ở của người thuê đến khi hết thời gian áp dụng).
- Gửi ngay hoặc hẹn giờ gửi.
- Danh sách thông báo đã gửi, mỗi thông báo có số người đã xem ("8/10 đã xem").
- Phía người thuê: thông báo đẩy + danh sách "Thông báo nhà trọ" trong màn Phòng đang ở.

#### 05 – Hợp đồng thuê điện tử
- Truy cập từ Thêm người thuê (bước tạo hợp đồng), Chi tiết phòng (mục Hợp đồng), Phòng đang ở (người thuê).
- **Tạo hợp đồng (Chủ trọ):** chọn mẫu "Hợp đồng thuê phòng trọ". App tự điền thông tin hai bên, phòng, giá thuê, tiền cọc, đơn giá điện nước, phí dịch vụ, thời hạn, ngày đóng tiền. Chủ trọ sửa được các điều khoản, thêm điều khoản riêng và nội quy.
- **Xem trước:** văn bản trình bày như tài liệu (Body 17, lề rộng), mục lục nhảy nhanh tới từng điều.
- **Ký:** mỗi bên xác nhận bằng OTP, có thể kèm chữ ký vẽ tay. Trạng thái: **Nháp → Chờ người thuê ký → Đã ký hai bên → Sắp hết hạn → Đã kết thúc**.
- **Sau khi ký:** tải PDF, chia sẻ, xem lịch sử ký (thời gian, thiết bị).
- **Gia hạn:** 30 ngày trước khi hết hạn, nhắc cả hai bên. Chủ trọ tạo "Phụ lục gia hạn" (có thể đổi giá thuê), người thuê ký xác nhận.
- Footnote: "Hợp đồng điện tử có giá trị như hợp đồng giấy khi hai bên đã ký xác nhận." Nội dung mẫu hợp đồng cần được pháp chế duyệt trước khi phát hành.

#### 06 – Bàn giao phòng & hoàn cọc
Dùng cho hai thời điểm: **Nhận phòng** (khi thêm người thuê) và **Trả phòng**.
- **Checklist tình trạng** theo khu vực (Phòng chính · Nhà vệ sinh · Bếp · Thiết bị). Mỗi mục, ví dụ "Máy lạnh", "Vòi sen", "Khoá cửa", có ba mức: Tốt · Có vấn đề · Hư hỏng, kèm ghi chú và ảnh.
- Danh sách tài sản bàn giao: chìa khoá (số lượng), thẻ từ, remote máy lạnh…
- Chỉ số điện nước tại thời điểm bàn giao (tự lấy, chụp ảnh đồng hồ).
- **Khi trả phòng:** app hiện song song "Lúc nhận" và "Lúc trả" cho từng mục (ảnh trước/sau), tô vàng các mục thay đổi.
- **Tính hoàn cọc:**
  - Tiền cọc: 3.500.000 đ
  - Trừ hoá đơn cuối kỳ: −1.250.000 đ
  - Trừ hư hỏng: "Thay khoá cửa −200.000 đ" (có ảnh làm bằng chứng)
  - **Hoàn lại: 2.050.000 đ**
- Hai bên cùng xác nhận bằng OTP. Nếu người thuê không đồng ý, bấm "Có ý kiến", mở chat kèm biên bản.
- Sau khi xác nhận, tạo **Biên bản bàn giao** dạng PDF lưu trong hồ sơ phòng.

#### 07 – Nhắc đăng ký tạm trú
- Sau khi thêm người thuê, card nhắc hiện ở Chi tiết phòng (Chủ trọ) và Phòng đang ở (Người thuê): "Đăng ký tạm trú cho P.101".
- Màn hướng dẫn: các bước đăng ký qua ứng dụng **VNeID** hoặc tại công an phường, giấy tờ cần chuẩn bị, nút "Mở VNeID".
- Footnote: "HFR chỉ nhắc và hướng dẫn, không thay bạn nộp hồ sơ."
- Người thuê hoặc chủ trọ đánh dấu "Đã đăng ký" (tuỳ chọn đính kèm ảnh xác nhận). Trạng thái hiện ở danh sách phòng: "Tạm trú: Đã đăng ký / Chưa đăng ký".
- Nhắc lại khi tạm trú sắp hết hạn, hoặc khi có thêm người ở mới trong phòng.

#### 08 – Người phụ giúp (phân quyền)
- Truy cập từ Thiết lập nhà trọ → "Người phụ giúp".
- Mời bằng SĐT. Chọn nhà trọ được phép quản lý.
- **Quyền** (công tắc):
  - Ghi chỉ số điện nước (mặc định bật)
  - Xác nhận đã nhận tiền mặt
  - Gửi thông báo chung
  - Xử lý sự cố
  - Xem doanh thu
- Không bao giờ có quyền: sửa đơn giá, sửa hoặc huỷ hoá đơn đã gửi, sửa tài khoản nhận tiền, xoá phòng.
- Người phụ giúp đăng nhập thì chỉ thấy tab **Nhà trọ** với các chức năng được cấp.
- **Nhật ký thao tác:** ai ghi số phòng nào, lúc nào ("Chị Lan ghi số P.203 · 08:15 25/11").
- Thu hồi quyền bất kỳ lúc nào.

### Tài khoản

#### 01 – Tài khoản (kiểu Cài đặt iPhone, Inset Grouped)
- **Thẻ hồ sơ:** avatar 64 "MA", "Minh Anh", "0912 ••• 678", huy hiệu "✓ Đã xác minh SĐT", dòng "Xác minh CCCD ›" (nếu chưa xác minh), chevron để vào Hồ sơ công khai.
- **Segmented Control:** Người thuê | Chủ trọ.
- **Nhóm theo vai trò:**
  - Người thuê: Phòng đang ở · Hoá đơn tiền phòng · Yêu cầu sửa chữa · Phòng đã lưu · Tìm kiếm đã lưu · Lịch hẹn của tôi · Đánh giá của tôi.
  - Chủ trọ: Nhà trọ của tôi · Ghi chỉ số điện nước · Thu tiền · Sự cố · Hợp đồng · Tin của tôi · Duyệt lịch hẹn · Người phụ giúp · **Gói dịch vụ** (hiện gói đang dùng) · Thống kê.
- **Cài đặt:** Thông báo · Quyền riêng tư & bảo mật · Ngôn ngữ · Giao diện (Sáng / Tối / Tự động).
- **Hỗ trợ:** Trung tâm trợ giúp · Mẹo thuê phòng an toàn · Liên hệ HFR · Điều khoản & chính sách.
- **"Đăng xuất"**: nhóm riêng cuối cùng, chữ đỏ, căn giữa.
- Footnote: "HFR · Phiên bản 1.0.0".

#### 02 – Hồ sơ công khai
- Avatar lớn, tên, huy hiệu xác minh, "Tham gia từ 2024", tỉ lệ phản hồi, thời gian phản hồi trung bình.
- Điểm đánh giá trung bình và danh sách đánh giá.
- Tin đang cho thuê (với chủ trọ).
- Nút "Nhắn tin". Menu "•••": Báo cáo · Chặn.

#### 03 – Xác minh CCCD
- **Giới thiệu:** lợi ích (huy hiệu "Đã xác minh", tăng uy tín, bắt buộc với chủ trọ). Nêu rõ mục đích thu thập, thời gian lưu trữ, quyền rút lại đồng ý. Checkbox đồng ý xử lý dữ liệu cá nhân nhạy cảm (không đánh dấu sẵn).
- **Các bước:** chụp mặt trước → chụp mặt sau → quét khuôn mặt. Có khung hướng dẫn, tự chụp khi căn đúng khung.
- **Xác nhận thông tin đọc được:** họ tên, ngày sinh, số CCCD chỉ hiện 4 số cuối.
- **Kết quả:** Đang xét duyệt → Thành công hoặc Thất bại (nêu lý do, nút "Thử lại").

#### 04 – Cài đặt thông báo
- Công tắc: Tin nhắn mới · Lịch hẹn · Hoá đơn & nhắc đóng tiền · Phòng đã lưu thay đổi giá · Phòng mới theo tìm kiếm đã lưu · Khuyến mãi & tin tức.
- Người thuê đang ở trọ: Thông báo nhà trọ · Tiến độ sửa chữa · Hợp đồng cần ký hoặc sắp hết hạn · Nhắc tạm trú.
- Riêng Chủ trọ: Nhắc ngày chốt số điện nước · Người thuê báo đã chuyển khoản · Hoá đơn quá hạn · Sự cố mới · Hợp đồng sắp hết hạn · Gói dịch vụ sắp hết hạn.

#### 05 – Quyền riêng tư & bảo mật
- Bật Face ID khi mở app · Thiết bị đã đăng nhập · Ẩn số điện thoại với người chưa đặt lịch · Danh sách đã chặn.
- Tải xuống dữ liệu của tôi · Rút lại đồng ý xử lý dữ liệu.
- **Xoá tài khoản** (chữ đỏ, nằm cuối): màn cảnh báo hậu quả → xác nhận bằng OTP.

### Hệ thống

#### 01 – Thông báo
- Navigation bar "Thông báo", nút "Đọc tất cả" (phải).
- Chip: Tất cả · Tin nhắn · Lịch hẹn · Hoá đơn · Nhà trọ · Phòng đã lưu · Hệ thống.
- Gom theo mốc: **Hôm nay / Hôm qua / Tuần này / Trước đó**.
- Mỗi dòng: icon nét đơn sắc, tiêu đề (đậm nếu chưa đọc), nội dung 2 dòng, thời gian. Thông báo chưa đọc có chấm `brand` bên trái.
- Dữ liệu mẫu:
  - Hôm nay – **Lịch hẹn đã được xác nhận**: Cô Nguyễn Mai Hương đã đồng ý lịch xem phòng lúc 09:30 ngày mai. · 15 phút trước
  - Hôm nay – **Tin nhắn mới từ chủ nhà**: Anh Trần Quốc Bảo: "Chào bạn, căn studio Cầu Giấy còn trống, bạn qua xem nhé?" · 1 giờ trước
  - Hôm qua – **Phòng bạn lưu vừa giảm giá**: Phòng trọ gác lửng Bình Thạnh giảm từ 3,8 xuống 3,6 triệu/tháng.
  - Tuần này – **Xác minh tài khoản thành công**: Tài khoản của bạn đã được gắn huy hiệu xác minh số điện thoại.
- Dữ liệu mẫu bổ sung theo vai trò:
  - Người thuê – **Hoá đơn tháng 11/2026**: P.101 · 4.255.500 đ · Hạn đóng 05/12. Nút "Xem hoá đơn".
  - Chủ trọ – Trước đó (25/11) – **Hôm nay là ngày chốt số điện nước**: Nhà trọ An Phú còn 10 phòng chưa ghi. Nút "Ghi ngay".
  - Chủ trọ – **Minh Anh báo đã chuyển khoản**: P.101 · 4.255.500 đ. Nút "Xác nhận".
  - Chủ trọ – **Hợp đồng sắp hết hạn**: P.203 hết hạn sau 30 ngày. Nút "Tạo phụ lục gia hạn".
  - Chủ trọ – **Sự cố khẩn cấp ở P.105**: Rò nước nhà vệ sinh. Nút "Xem".
  - Người thuê – **Thông báo từ Nhà trọ An Phú**: Cúp nước 08:00–12:00 Chủ nhật 06/12 để vệ sinh bồn chứa.
  - Người thuê – **Máy lạnh đã sửa xong**: Chủ trọ đã cập nhật yêu cầu sửa chữa của bạn. Nút "Xác nhận".
  - Người thuê – **5 phòng mới** phù hợp tìm kiếm "Bình Thạnh · 2–5 triệu".
- Vuốt để xoá hoặc đánh dấu đã đọc.
- Trạng thái trống: "Bạn chưa có thông báo nào".

#### 02 – Xin quyền
Hiện màn giải thích ngay trước hộp thoại hệ thống:
- **Vị trí** (hỏi khi chạm "Gần tôi" hoặc mở Bản đồ): minh hoạ bản đồ, "Tìm phòng gần bạn", "HFR dùng vị trí để gợi ý phòng và tính khoảng cách. Vị trí của bạn không được chia sẻ với chủ trọ."
- **Thông báo** (hỏi sau lần nhắn tin hoặc đặt lịch đầu tiên): minh hoạ chuông, "Không bỏ lỡ phản hồi", "Nhận thông báo khi chủ trọ trả lời hoặc xác nhận lịch hẹn."
- **Camera** (hỏi khi chạm "Chụp đồng hồ", chụp CCCD hoặc chụp ảnh tin đăng): minh hoạ máy ảnh, "Chụp ảnh ngay trong app", "HFR dùng camera để chụp đồng hồ điện nước, ảnh phòng và giấy tờ xác minh. Ảnh chỉ được lưu khi bạn bấm lưu."
- **Ảnh** (hỏi khi chạm "Chọn từ thư viện"): minh hoạ thư viện ảnh, "Chọn ảnh có sẵn", "HFR chỉ truy cập những ảnh bạn chọn."
- Nút "Cho phép" (Primary), "Để sau" (Text).

#### 03 – Bộ trạng thái chung
Vẽ thành component dùng lại ở mọi màn:
- **Đang tải:** skeleton Card Lớn, Card Gọn, dòng chat, dòng danh sách.
- **Trống:** minh hoạ + tiêu đề + mô tả + nút.
- **Lỗi:** "Đã có lỗi xảy ra", "Vui lòng thử lại sau ít phút", nút "Thử lại".
- **Mất mạng:** banner trên cùng "Không có kết nối mạng", tự ẩn khi có mạng trở lại.
- **Toast:** "Đã lưu phòng" · "Đã bỏ lưu" · "Đã gửi báo cáo" · "Đã sao chép liên kết".

### Thương hiệu

#### 01 – App Icon
- Kích thước 1024 × 1024, không tự bo góc (iOS tự áp mask).
- Nền `brand/primary` phẳng (không gradient), biểu tượng mái nhà kết hợp ghim vị trí màu trắng. Không dùng chữ, vì sẽ khó đọc khi icon nhỏ.
- Có bản Light, Dark và Tinted.
- Kiểm tra hiển thị ở 60, 40 và 29 pt trên nền sáng và tối.

### Nâng cao

#### 01 – So sánh phòng (P2)
- Bảng 2–3 cột: ảnh, giá, ước tính tổng chi phí, diện tích, điện, nước, tiện ích (✓ / –), khoảng cách đến địa điểm người dùng chọn.
- Giá trị tốt nhất ở mỗi hàng được tô nhẹ màu `status/success`.

---

## 6. Luồng người dùng

```
Khởi động:
Splash → Giới thiệu 02 → 03 → 04
  → [Bắt đầu ngay] → Trang chủ (chế độ khách)
  → [Tôi là chủ trọ] → Nhập SĐT → OTP → Hoàn tất hồ sơ (Cho thuê phòng) → Xác minh CCCD → Đăng tin

Người thuê:
Trang chủ → Tìm kiếm → Kết quả ⇄ Bản đồ (→ Bộ lọc) → Chi tiết phòng
  → ♡ Lưu (yêu cầu đăng nhập nếu là khách)
  → Nhắn tin → Cuộc trò chuyện → Card lịch hẹn
  → Hẹn xem phòng → Đặt lịch → Thành công → Lịch hẹn của tôi
  → Sau buổi xem → Đánh giá phòng / Tôi đã thuê phòng này
  → Báo cáo tin → Cảm ơn

Chủ trọ:
Tài khoản → [Chủ trọ] → Xác minh CCCD (nếu chưa) → Đăng tin 01 → 02 → 03 → 04 → 05 → Thành công
  → Tin của tôi → Duyệt lịch hẹn → Đồng ý / Đổi giờ → Đánh dấu "Đã cho thuê" → Thêm người thuê vào phòng

Chủ trọ – quản lý hằng tháng (thay sổ giấy):
Lần đầu: Nhà trọ → Thiết lập nhà trọ & đơn giá → Thêm phòng → Thêm người thuê (nhập chỉ số đầu kỳ)
Mỗi tháng: Thông báo "Ngày chốt số" → Ghi chỉ số tháng → Nhập chỉ số từng phòng (chụp đồng hồ → tự đọc số → Lưu & sang phòng tiếp)
  → Xem lại & lập hoá đơn → Gửi qua app / chia sẻ Zalo
  → Theo dõi thu tiền → Xác nhận đã nhận tiền / Nhắc đóng tiền
Trả phòng: Chi tiết phòng → Trả phòng → Bàn giao (so sánh lúc nhận/lúc trả) → Chốt chỉ số cuối → Hoá đơn cuối kỳ → Tính hoàn cọc → Hai bên xác nhận OTP → Phòng trống → Đăng tin lại
Vào ở mới: Thêm người thuê → Tạo hợp đồng điện tử → Người thuê ký → Biên bản nhận phòng → Nhắc đăng ký tạm trú
Sự cố: Người thuê Báo sự cố → Chủ trọ Tiếp nhận → Đang sửa → Hoàn thành (tuỳ chọn tính phí vào hoá đơn) → Người thuê xác nhận
Thông báo chung: Tổng quan nhà trọ → Gửi thông báo → Chọn mẫu → Chọn phòng → Gửi / hẹn giờ
Phân quyền: Thiết lập nhà trọ → Người phụ giúp → Mời SĐT → Chọn quyền → Người phụ giúp ghi số
Gói & đẩy tin: Tin của tôi → Đẩy tin → Chọn gói → In-App Purchase → Tin có nhãn "Tin ưu tiên"

Người thuê đang ở trọ:
Thông báo "Hoá đơn tháng 11" → Chi tiết hoá đơn (xem chỉ số + ảnh đồng hồ) → Quét QR chuyển khoản → "Tôi đã chuyển khoản"
  → (nếu có thắc mắc) Thắc mắc về hoá đơn → Chat với chủ trọ

Người thuê – tìm kiếm đã lưu:
Kết quả tìm kiếm → Lưu tìm kiếm → Thông báo "5 phòng mới" → Kết quả với nhãn "Mới"

Đăng nhập (khi cần):
Nhập SĐT → OTP → (lần đầu) Hoàn tất hồ sơ → quay lại đúng màn trước đó
```

---

## 7. Tiêu chí hoàn thành

- [ ] Có đủ Variables màu (Light và Dark), Text Styles, bộ component theo mục 3
- [ ] Toàn bộ màn P0 ở mục 4 đã thiết kế, đặt tên đúng quy ước mục 2
- [ ] Mọi chữ hiển thị là tiếng Việt có dấu, định dạng giá và số thống nhất
- [ ] Mọi màn dùng chung một Tab Bar, Status Bar iOS, font Inter, lưới 4 pt
- [ ] Đúng phong cách tối giản mục 1.1: không gradient, không nền mờ, không emoji, không minh hoạ nhiều màu, mỗi màn chỉ một nút cam, giá chữ đen
- [ ] Dễ dùng cho người lớn tuổi: chữ phụ ≥ 14 pt, vùng chạm ≥ 48 pt, mọi thao tác vuốt có cách thay thế bằng nút
- [ ] Mọi component có đủ các trạng thái mà mục 3.6 yêu cầu cho component đó
- [ ] Có empty state cho: Đã lưu, Tin nhắn, Lịch hẹn, Thông báo, Kết quả tìm kiếm, Tin của tôi, Nhà trọ (lần đầu), Hoá đơn của tôi
- [ ] Có bản Dark Mode cho 6 màn chính (mục 3.9)
- [ ] Dữ liệu mẫu khớp nhau giữa các màn theo nhân vật mẫu ở đầu file
- [ ] (việc T-012) Đã nối Prototype cho 3 flow chính, cộng thêm flow **Ghi chỉ số → Lập hoá đơn → Thu tiền**
- [ ] Nhóm Nhà trọ và Hoá đơn có đủ trạng thái: lần đầu sử dụng, ngoại tuyến, chỉ số sai (nhỏ hơn kỳ trước), tiêu thụ bất thường, hoá đơn quá hạn
- [ ] (P1) Nhóm Vận hành có đủ trạng thái: sự cố khẩn cấp, hợp đồng chờ ký / đã ký / sắp hết hạn, bàn giao có tranh chấp, người phụ giúp bị giới hạn quyền
- [ ] Tin được đẩy luôn có nhãn "Tin ưu tiên".
- [ ] (P1) Màn Gói dịch vụ có link "Khôi phục giao dịch mua".
- [ ] (P1) App Icon 1024, có bản Light, Dark và Tinted

---

## 8. Bàn giao cho QA

Sau khi vẽ xong, kết quả sẽ được kiểm tra bằng `prompts/2-qa-tester.md`. Để không phải sửa nhiều vòng:

- **Tự kiểm trước:** đi lại toàn bộ mục 7 và mục "Lỗi hay gặp ở Figma" trong `2-qa-tester.md` trước khi bàn giao.
- **Không tự ý đổi đặc tả:** chữ, số liệu, màu, kích thước lấy đúng như tài liệu này. Chỗ nào đặc tả mơ hồ hoặc mâu thuẫn thì ghi vào mục "Câu hỏi" của file bàn giao, không tự đoán. Chỉ Điều phối được sửa tài liệu này.
- **Nếu AI không ghi được vào Figma** (kết nối chỉ đọc): viết plugin dựng màn trong `figma-plugin/T-xxx/` (gồm `manifest.json` và `code.js`, cách làm giống plugin Design System), ghi cách chạy trong file bàn giao. Chủ dự án chạy plugin đó trên Figma rồi báo lại.
- **Bàn giao** vào `docs/handoff/T-xxx.md` theo mẫu trong `prompts/team-rules.md`, kèm link Figma và danh sách frame đã vẽ theo nhóm.
- **Khi nhận báo cáo QA:** sửa hết các lỗi trong một lần, theo từng mã lỗi. Lỗi lặp ở nhiều màn thì sửa ở component gốc. Không đổi những phần QA không nêu. Khi bàn giao lại, ghi rõ mã lỗi nào đã sửa và sửa ở đâu.
