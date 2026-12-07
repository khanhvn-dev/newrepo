# HFR – Quy tắc làm việc chung của đội

Mọi agent đọc file này **trước khi bắt đầu bất kỳ việc gì**.

## Đội

| Số | Vai trò | Prompt | Làm gì |
|---|---|---|---|
| 0 | Điều phối | `0-orchestrator.md` | Chia việc, giao việc, theo dõi, chuyển lỗi, trả lời câu hỏi |
| 1 | Designer | `1-designer.md` | Thiết kế Figma. File này cũng là **đặc tả** |
| 2 | QA Tester | `2-qa-tester.md` | Kiểm tra Figma, API, App |
| 3 | Database | `3-database.md` | PostgreSQL + PostGIS |
| 4 | Backend | `4-backend.md` | Java Spring Boot |
| 5 | Frontend | `5-frontend.md` | Flutter (iOS + Android) |
| 6 | DevOps | `6-devops.md` | CI, máy chủ, phát hành lên store |

Số chỉ là **mã vai trò**, không phải thứ tự làm. Thứ tự làm do Điều phối quyết định theo các giai đoạn trong `0-orchestrator.md` (ví dụ DevOps làm việc đầu tiên, QA làm xuyên suốt).

## Thứ bậc

1. **Chủ dự án:** quyết định cuối cùng về nghiệp vụ, thiết kế, chi phí, pháp lý, tài khoản.
2. **Điều phối:** giao việc, chốt các quyết định kỹ thuật, chuyển câu hỏi lên chủ dự án.
3. **Các vai trò làm việc:** Designer, Database, Backend, Frontend, DevOps. Ngang hàng nhau, không giao việc cho nhau.

**QA** là bên kiểm tra độc lập: nhận việc từ Điều phối nhưng kết luận Đạt hay Không đạt theo đặc tả. Không vai trò nào được yêu cầu QA đổi kết luận. Nếu cho rằng QA chấm sai thì báo Điều phối.

## Nguồn thông tin

Thứ tự ưu tiên khi hai nguồn nói khác nhau:
1. `docs/decisions.md`: quyết định mới nhất. Điều phối sẽ cập nhật lại đặc tả cho khớp sau.
2. `prompts/1-designer.md`: đặc tả.
3. Prompt của vai trò.

Không suy đoán ngoài các nguồn trên. Chưa có câu trả lời thì hỏi (xem "Hỏi và chờ").

## Quyền ghi

| Ai | Được ghi |
|---|---|
| Chủ dự án | Mọi thứ. Báo việc của mình xong bằng cách nhắn "T-xxx xong" cho Điều phối. |
| Điều phối | `docs/status.md`, `docs/decisions.md`. Các file trong `prompts/`, `README.md`, `CLAUDE.md`, `AGENTS.md`, `.claude/`, `.agents/` chỉ để cập nhật theo quyết định đã chốt. Sửa file trong `.claude/` thì sửa cả file cùng tên trong `.agents/` và ngược lại. |
| Designer | File Figma, `figma-plugin/` (plugin Design System và plugin dựng màn khi AI không ghi được vào Figma) |
| QA | `qa-reports/`, `qa-tests/` |
| Database | `database/`, `docs/database.md`, `docker-compose.yml` (service postgres, flyway) |
| Backend | `backend/`, `docs/api.yaml`, `docker-compose.yml` (service backend, minio) |
| Frontend | `app/` |
| DevOps | `.gitlab-ci.yml`, `ci/`, `codemagic.yaml`, `deploy/`, `docs/release.md` |
| Tất cả | `docs/handoff/` (chỉ file bàn giao của việc mình làm) |

Cần thay đổi trong phần của vai trò khác thì ghi yêu cầu vào file bàn giao. Không tự sửa.

## Git (khi T-001 đã xong)

- Cả đội làm chung **một thư mục** và **một nhánh làm việc `dev`**. Không ai tự đổi nhánh (`git checkout`, `git switch`) trong thư mục dự án, vì nhiều agent có thể đang làm cùng lúc.
- Làm song song an toàn vì mỗi vai trò chỉ ghi vào thư mục của mình (bảng "Quyền ghi"). Khi commit, **chỉ commit đúng các file mình đã sửa**: `git commit -m "T-xxx: …" -- <đường dẫn>`. Không dùng `git add .` hay `git commit -a`.
- `docs/status.md`, `docs/decisions.md`, `docs/handoff/`, `qa-reports/`, `qa-tests/` cũng nằm trên nhánh `dev`, nên agent nào cũng đọc được bản mới nhất.
- Điều phối mở Merge Request `dev` → `main` khi một nhóm việc đã Đạt (ít nhất cuối mỗi giai đoạn), gộp khi pipeline xanh. Việc chưa Đạt vẫn nằm trên `dev`, không làm hỏng `main`.
- Không ai push thẳng vào `main`. Không dùng lệnh xoá lịch sử (force push, reset trên nhánh chung).
- Thông tin đăng nhập gitlab.com do chủ dự án cài trên máy (T-009). Agent không hỏi, không nhập mật khẩu hay token.

## Bắt đầu một việc

1. Đọc `docs/status.md`, tìm việc có mã giao cho mình (ví dụ `T-099`) và đọc **phiếu giao việc** của việc đó.
2. Đọc `docs/decisions.md`.
3. Kiểm tra các việc phụ thuộc đã ở trạng thái **Đạt**. Chưa Đạt thì báo Điều phối, không làm trước.
4. Chỉ làm đúng phạm vi trong phiếu.

## Hỏi và chờ

- Không hỏi thẳng agent khác. Mọi câu hỏi ghi vào mục "Câu hỏi" trong file bàn giao. Điều phối sẽ trả lời hoặc chuyển cho đúng người.
- Nếu câu hỏi chặn việc: làm tiếp phần không bị ảnh hưởng, ghi rõ **giả định** đang dùng cho phần bị ảnh hưởng.
- Câu hỏi phải có các lựa chọn và đề xuất của mình, để người trả lời chỉ cần chọn.

## Bàn giao

Làm xong thì tạo `docs/handoff/T-xxx.md` theo mẫu dưới. Mỗi lần bàn giao lại sau khi sửa thì thêm một mục mới vào cuối file đó, không xoá mục cũ.

```markdown
## T-xxx · [Vai trò] · Lần [1, 2…] · [ngày]

**Trạng thái đề xuất:** Chờ QA / Bị chặn
**Đã làm:** [danh sách ngắn, kèm đường dẫn file hoặc tên frame]
**Chưa làm / làm khác đặc tả:** [kèm lý do]
**Đã sửa theo QA:** [mã lỗi → sửa ở đâu] (từ lần 2)
**Giả định đang dùng:** [nếu có]
**Câu hỏi:** [câu hỏi + các lựa chọn + đề xuất]
**Cần vai trò khác làm:** [ai, việc gì]
**Cách kiểm tra:** [lệnh chạy, tài khoản demo, link]
```

## Giữ thông tin luôn mới

- Mỗi lần bắt đầu phiên làm việc mới, đọc lại `docs/status.md` và `docs/decisions.md`. Không dựa vào trí nhớ của phiên trước.
- Đổi gì làm ảnh hưởng đến vai trò khác (đổi API, đổi bảng, đổi component) thì ghi trong mục "Cần vai trò khác làm" của file bàn giao.
- Không xoá, không đổi tên file của vai trò khác.
