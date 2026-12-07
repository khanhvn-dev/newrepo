# HFR – Houses For Rent

Bộ prompt và mã nguồn của app tìm và cho thuê phòng trọ HFR. Mỗi vai trò là một AI riêng, làm việc theo prompt của mình. Điều phối giữ cho cả đội làm đúng thứ tự và luôn nắm cùng một thông tin.

## Đội

| Số | Vai trò | Prompt | Làm gì |
|---|---|---|---|
| 0 | Điều phối | `prompts/0-orchestrator.md` | Chia việc, giao việc, theo dõi, chuyển lỗi, gom câu hỏi cho chủ dự án |
| 1 | Designer | `prompts/1-designer.md` | Thiết kế Figma. File này cũng là **đặc tả** |
| 2 | QA Tester | `prompts/2-qa-tester.md` | Kiểm tra Figma, API, App |
| 3 | Database | `prompts/3-database.md` | PostgreSQL + PostGIS |
| 4 | Backend | `prompts/4-backend.md` | Java Spring Boot |
| 5 | Frontend | `prompts/5-frontend.md` | Flutter (iOS + Android) |
| 6 | DevOps | `prompts/6-devops.md` | CI, máy chủ, phát hành lên store |

Số chỉ là mã vai trò, không phải thứ tự làm. Thứ tự do Điều phối quyết định theo giai đoạn (DevOps làm việc đầu tiên, QA làm xuyên suốt).

Thứ bậc: **Chủ dự án → Điều phối → các vai trò**. QA kiểm tra độc lập.

Quy tắc chung cho mọi vai trò (thứ bậc, nguồn thông tin, quyền ghi, cách hỏi, mẫu bàn giao) nằm trong `prompts/team-rules.md`.

## Cấu trúc

```
hfr/
├── README.md
├── CLAUDE.md                 ← Claude Code tự đọc ở mọi phiên: trỏ tới quy tắc chung
├── run-guide.md              ← lời nhắn chép-dán để chạy đội AI tuần tự từng bước
├── AGENTS.md                 ← Antigravity (Gemini) tự đọc ở mọi phiên: cùng nội dung với CLAUDE.md
├── .claude/                  ← agent con và lệnh /hfr-run cho Claude Code
├── .agents/                  ← agent con và lệnh /hfr-run cho Antigravity (giữ giống .claude/)
├── docker-compose.yml        ← chạy DB + Backend ở máy local
├── codemagic.yaml            ← build iOS trên cloud (DevOps)
├── .gitlab-ci.yml, ci/       ← CI trên GitLab (DevOps)
│
├── prompts/                  ← prompt của từng vai trò
│   ├── team-rules.md         ← quy tắc chung, mọi agent đọc đầu tiên
│   ├── 0-orchestrator.md … 6-devops.md
│
├── docs/                     ← nơi các agent trao đổi thông tin
│   ├── status.md             ← bảng việc + phiếu giao việc (Điều phối ghi)
│   ├── decisions.md          ← quyết định + câu hỏi đang chờ (Điều phối ghi)
│   ├── handoff/              ← bàn giao của từng việc: T-001.md, T-002.md…
│   ├── database.md           ← sơ đồ DB (Database ghi)
│   ├── api.yaml              ← hợp đồng API (Backend ghi, Frontend dùng)
│   └── release.md            ← checklist phát hành (DevOps ghi)
│
├── figma-plugin/             ← plugin Figma dựng sẵn Design System
├── qa-reports/               ← báo cáo QA: figma/, api/, app/ (tên file: T-xxx-lan-01.md)
├── qa-tests/                 ← bộ test của QA: database/, api/, app/
├── database/                 ← migration SQL, dữ liệu mẫu
├── backend/                  ← mã nguồn Spring Boot
├── app/                      ← mã nguồn Flutter
└── deploy/                   ← cấu hình máy chủ staging, production (DevOps)
```

## Các agent trao đổi với nhau thế nào

```
              ┌──────────── docs/status.md, docs/decisions.md ────────────┐
              │                     (chỉ Điều phối ghi)                    │
              ▼                                                            │
  Phiếu giao việc  ──►  Vai trò làm việc  ──►  docs/handoff/T-xxx.md  ──►  Điều phối
                                                                            │
  Điều phối  ──►  QA kiểm tra  ──►  qa-reports/…  ──►  Điều phối  ──────────┘
                                                        │
                    Đạt: mở việc tiếp theo · Không đạt: chuyển "Yêu cầu sửa" cho đúng vai trò
```

- Mọi agent đọc `team-rules.md`, `status.md`, `decisions.md` trước khi làm, nên luôn dùng cùng một thông tin mới nhất.
- Agent không hỏi thẳng nhau. Câu hỏi ghi vào file bàn giao, Điều phối trả lời hoặc gom lại hỏi chủ dự án một lần.
- Chỉ Điều phối ghi `status.md` và `decisions.md`, nên không có chuyện hai agent ghi đè lên nhau.

## Chạy tự động bằng Claude Code

Mở Claude Code tại thư mục `hfr`, gõ `/hfr-run`. Điều phối sẽ tự giao việc cho các subagent trong `.claude/agents/` (`hfr-designer`, `hfr-qa`, `hfr-database`, `hfr-backend`, `hfr-frontend`, `hfr-devops`), gọi QA, rồi chạy tiếp cho đến khi cần con người. Lần sau gõ lại `/hfr-run` để chạy tiếp từ `docs/status.md`.

## Chạy bằng Antigravity (Gemini)

Mở thư mục `hfr` trong Antigravity, gõ `/hfr-run`. Antigravity đọc `AGENTS.md`, các agent con trong `.agents/agents/` và lệnh trong `.agents/skills/hfr-run/`. Nếu lệnh `/hfr-run` không hiện ra, nhắn cho agent: "Đọc `.agents/skills/hfr-run/SKILL.md` và làm theo".

Trước khi chạy:
- Kết nối Figma MCP trong Antigravity và làm lại việc T-011 (thử quyền ghi).
- Đặt quyền cho agent tự chạy `docker`, `./mvnw`, `flutter`. Giữ bước hỏi trước với lệnh xoá, push, deploy.
- Không mở Claude Code cùng lúc trên thư mục này.

## Cách bắt đầu (làm tay, không dùng Claude Code hay Antigravity)

1. Mở một phiên AI, giao `prompts/0-orchestrator.md`. Điều phối đọc toàn bộ prompt và `docs/status.md`, rồi đưa ra các phiếu giao việc của giai đoạn 1.
2. Với mỗi phiếu: mở phiên AI của vai trò đó và dán phiếu vào. Nếu công cụ cho phép gọi agent con thì Điều phối tự gọi.
3. Làm xong mỗi việc, quay lại phiên Điều phối và báo mã việc. Điều phối sẽ gọi QA, rồi giao việc tiếp theo.
   Với việc của chính bạn (chạy plugin, tạo tài khoản, duyệt Figma), nhắn "T-xxx xong".
4. Trả lời các câu hỏi trong mục "Cần chủ dự án" của `docs/status.md`. Câu hỏi đang chờ nằm trong `docs/decisions.md`.

Nên dùng một phiên AI riêng cho mỗi vai trò, để không vai trò nào tự chấm bài của mình.

## Vì sao chọn PostgreSQL

- Dữ liệu của HFR có quan hệ chặt (phòng – người thuê – hoá đơn – thanh toán) và liên quan đến tiền, nên cần cơ sở dữ liệu quan hệ có transaction.
- PostGIS (đi kèm PostgreSQL) xử lý tìm phòng theo bản đồ và khoảng cách.
- Miễn phí, phổ biến, Spring Boot hỗ trợ tốt, có thể thuê dạng dịch vụ ở các nhà cung cấp cloud tại Việt Nam.

## Khi sửa đặc tả

Chủ dự án báo cho Điều phối. Điều phối ghi quyết định vào `docs/decisions.md`, sửa `prompts/1-designer.md`, rồi mở việc cho các vai trò bị ảnh hưởng. Nếu đổi token màu, kiểu chữ hoặc component (mục 3) thì Designer sửa cả `figma-plugin/code.js`.
