# Kiểm thử giao diện website với AI

[ui-ux-audit](skills/ui-ux-audit/SKILL.md) hướng dẫn AI kiểm thử độc lập và viết báo cáo tiếng Việt. Mặc định giữ nguyên mã ứng dụng. [Ma trận](skills/ui-ux-audit/references/matrix.md) có 130 tiêu chí × 4 bối cảnh. Script chỉ tự động đo một phần.

## Cài cho từng máy

Dùng Node.js 22.20+ và Git. Chạy từ tài khoản người dùng muốn cài. Với Codex:

    npx skills add thach76/skill_ai --skill ui-ux-audit -g -a codex

Để chọn AI khác hỗ trợ Agent Skills:

    npx skills add thach76/skill_ai --skill ui-ux-audit -g

Cập nhật bằng cách chạy lại lệnh cài và xác nhận thay thế khi cần. Kiểm tra bằng `npx skills list -g`. Cài theo người dùng không tự đồng bộ máy khác.

## Gọi trong Codex

> $ui-ux-audit Kiểm thử độc lập website hiện tại, kiểm tra bảng, ngắt chữ tiếng Việt, nút và cuộn trang. Báo cáo bằng tiếng Việt, không sửa mã.

Nếu dự án có yêu cầu riêng, có thể thêm ui-audit.config.yaml ở gốc dự án. AI đọc cấu hình này, script đo trực tiếp nhận tham số dòng lệnh.

```yaml
routes: ["/", "/orders"]
layout:
  footer: fixed
  scroll_container: main
  body_scroll: false
```

## Chạy thử bằng PowerShell

Từ thư mục mới, dùng bản sao riêng để không sửa phụ thuộc của ứng dụng. Cần Node.js và quyền tải Chromium.

```powershell
git clone https://github.com/thach76/skill_ai.git
Set-Location skill_ai
npm install --no-save --package-lock=false playwright
npx playwright install chromium
node ./skills/ui-ux-audit/scripts/audit.cjs --demo
```

Mẫu thử tạo một nút ngắt chữ, một ô lệch và footer cố định. Xem mã thoát và mở report.html trong thư mục được in ra. Khi website thử nghiệm đã chạy, thay URL bên dưới bằng địa chỉ thực.

    node ./skills/ui-ux-audit/scripts/audit.cjs http://localhost:3000

Chỉ dùng lệnh sau nếu footer phải sát đáy và main là vùng cuộn.

    node ./skills/ui-ux-audit/scripts/audit.cjs http://localhost:3000 "footer" "main"

Mỗi lần chạy đo một URL ở bốn kích thước Chromium. HTML, JSON và ảnh là bằng chứng sơ bộ. AI cần xác minh thủ công các nghi vấn, kiểm tra tương tác và các trang còn lại. Không có cảnh báo chưa đủ kết luận đạt. Dùng dữ liệu giả vì ảnh có thể chứa thông tin riêng tư. Không đưa báo cáo vào kho công khai.

[Tài liệu Agent Skills](https://agentskills.io/specification) · [Skills CLI](https://github.com/vercel-labs/skills) · [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [Playwright](https://playwright.dev/docs/input)
