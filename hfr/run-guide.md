# Hướng dẫn chạy đội AI tuần tự

Mỗi bước dưới đây là **một lời nhắn** để dán vào Antigravity (Gemini) hoặc Claude Code. Làm xong bước này, đạt yêu cầu, mới sang bước sau.

- **Antigravity:** dán nguyên lời nhắn.
- **Claude Code:** thay dòng đầu "Đọc .agents/skills/hfr-run/SKILL.md và làm Điều phối…" bằng `/hfr-run`, giữ nguyên phần còn lại.
- Chữ trong `[ ]` là chỗ bạn tự điền.
- Không mở Claude Code và Antigravity cùng lúc trên thư mục này.

---

## Bước 0 – Việc bạn tự làm trước

| Việc | Làm gì | Cần cho bước |
|---|---|---|
| T-002 | Mở file Figma bằng **ứng dụng Figma trên máy tính**, chọn Plugins → Development → Import plugin from manifest → `figma-plugin/manifest.json`, chạy "HFR Design System" | 1 |
| T-011 | Bật kết nối Figma (MCP) cho AI, nhờ AI thử tạo rồi xoá một frame nháp, ghi lại kết quả: **ghi được** hay **chỉ đọc** | 1 |
| T-009 | Tạo project Private `hfr` trên gitlab.com, bật 2FA, cài `glab` và chạy `glab auth login` (token quyền api) | 2 |
| — | Cài Docker Desktop, JDK, Flutter SDK, Android Studio (có máy ảo Android), Maestro | 3–5 |
| — | Lấy khoá Google Maps API, tạo tài khoản Codemagic | 5 |

---

## Bước 1 – Thiết kế Figma

```
Đọc .agents/skills/hfr-run/SKILL.md và làm Điều phối theo đúng hướng dẫn đó, với giới hạn sau của chủ dự án:

- Chỉ làm phần Figma, theo thứ tự: T-003, T-004, T-005, T-006, T-012. Không giao việc cho Database, Backend, Frontend, DevOps.
- Làm lần lượt từng việc, không chạy song song.
- Mỗi việc: giao cho Designer, rồi gọi QA Figma đúng phạm vi việc đó. Xong một lần kiểm của QA thì DỪNG, báo tôi kết luận, số lỗi theo mức và đường dẫn báo cáo, rồi chờ tôi nhắn "tiếp".
- T-002 và T-011 đã xong. Kết quả T-011: [ghi được / chỉ đọc].
- Ghi giới hạn này vào docs/decisions.md và cập nhật docs/status.md.
```

Khi đủ T-003 đến T-012 Đạt, Điều phối sẽ gửi bạn link để duyệt (T-010):
- Duyệt xong: nhắn `T-010 xong`.
- Có góp ý: nhắn `T-010 có góp ý: [nội dung]`. Điều phối giao Designer sửa, QA kiểm lại, rồi hỏi bạn duyệt lại.

---

## Bước 2 – Kho mã nguồn (cần T-009)

```
Đọc .agents/skills/hfr-run/SKILL.md và làm Điều phối, với giới hạn sau:

- Chỉ làm T-001 (DevOps: kho mã nguồn gitlab.com và khung CI). T-009 đã xong.
- Đưa toàn bộ thư mục hiện tại lên nhánh dev theo mục "Git" trong prompts/team-rules.md.
- Xong thì DỪNG, gửi tôi link project, link pipeline và link Merge Request mẫu, chờ tôi nhắn "tiếp".
```

---

## Bước 3 – Database

```
Đọc .agents/skills/hfr-run/SKILL.md và làm Điều phối, với giới hạn sau:

- Chỉ làm T-007 rồi T-008 (Database), lần lượt. QA kiểm theo phần B0.
- Sau mỗi lần kiểm của QA thì DỪNG, báo tôi kết luận và số lỗi, chờ tôi nhắn "tiếp".
```

---

## Bước 4 – Backend (cần bước 1 duyệt xong và bước 3 Đạt)

```
Đọc .agents/skills/hfr-run/SKILL.md và làm Điều phối, với giới hạn sau:

- Sang giai đoạn 2. Tạo các việc Backend cho P0, chia theo nhóm, đúng thứ tự trong prompts/4-backend.md: auth + user, listing, chat + appointment, property, billing, notification.
- Làm lần lượt từng nhóm. Mỗi nhóm: Backend làm, rồi QA API kiểm.
- Sau mỗi lần kiểm của QA thì DỪNG, báo tôi kết luận và số lỗi, chờ tôi nhắn "tiếp".
- Chưa giao việc cho Frontend.
```

---

## Bước 5 – Frontend (cần bước 4 Đạt toàn bộ các nhóm P0)

```
Đọc .agents/skills/hfr-run/SKILL.md và làm Điều phối, với giới hạn sau:

- Tạo các việc Frontend cho P0: đầu tiên là core/theme và core/ui, sau đó các màn theo thứ tự luồng trong prompts/5-frontend.md.
- Làm lần lượt từng việc. Mỗi việc: Frontend làm, rồi QA App kiểm trên máy ảo Android.
- Sau mỗi lần kiểm của QA thì DỪNG, báo tôi kết luận và số lỗi, chờ tôi nhắn "tiếp".
```

---

## Bước 6 – Các màn P1, rồi P2

```
Đọc .agents/skills/hfr-run/SKILL.md và làm Điều phối, với giới hạn sau:

- Toàn bộ P0 đã Đạt. Sang giai đoạn 4: làm các màn P1 ở mục 4 của đặc tả, theo từng nhóm, theo thứ tự Figma → API → App.
- Làm lần lượt. Sau mỗi lần kiểm của QA thì DỪNG, báo tôi, chờ tôi nhắn "tiếp".
```

---

## Bước 7 – Phát hành bản thử

```
Đọc .agents/skills/hfr-run/SKILL.md và làm Điều phối, với giới hạn sau:

- Sang giai đoạn 5: DevOps dựng staging, chuẩn bị bản thử TestFlight và Google Play nội bộ.
- Trước mỗi việc cần tài khoản, chi phí hoặc ký thoả thuận, DỪNG và liệt kê cho tôi những gì tôi phải tự làm.
```

---

## Các lời nhắn dùng giữa chừng

| Khi nào | Nhắn |
|---|---|
| Đã xem báo cáo, muốn làm bước sau | `tiếp` |
| QA chấm Không đạt, muốn sửa | `Giao sửa theo mục "Yêu cầu sửa" của báo cáo, rồi QA kiểm lại. Dừng sau khi kiểm xong.` |
| Đã làm xong một việc của bạn | `T-xxx xong` |
| Muốn biết tình hình | `Báo tiến độ: việc đã Đạt, đang làm, bị chặn, cần tôi làm gì.` |
| Muốn dừng hẳn | `Dừng. Cập nhật docs/status.md rồi tóm tắt cho tôi.` |
| Mở phiên mới để làm tiếp | dán lại lời nhắn của bước đang làm, thêm dòng `Tiếp tục từ docs/status.md.` |
| Thấy agent làm sai hướng | `Dừng việc đang làm. [mô tả chỗ sai]. Ghi vào docs/decisions.md rồi chờ tôi.` |
