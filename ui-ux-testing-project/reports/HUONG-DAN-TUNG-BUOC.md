# HƯỚNG DẪN TỪNG BƯỚC
## Ứng dụng Claude Code + MCP Chrome để Test UI/UX và Frontend

---

**Ngày:** 20/01/2026
**Phiên bản:** 1.0

---

## MỤC LỤC

1. [Giới thiệu](#1-giới-thiệu)
2. [Bước 1: Cài đặt Claude Code CLI](#bước-1-cài-đặt-claude-code-cli)
3. [Bước 2: Cài đặt MCP Chrome DevTools](#bước-2-cài-đặt-mcp-chrome-devtools)
4. [Bước 3: Cấu hình MCP trong Claude Code](#bước-3-cấu-hình-mcp-trong-claude-code)
5. [Bước 4: Khởi động và kiểm tra kết nối](#bước-4-khởi-động-và-kiểm-tra-kết-nối)
6. [Bước 5: Tạo Project Demo](#bước-5-tạo-project-demo)
7. [Bước 6: Chạy Test UI/UX](#bước-6-chạy-test-uiux)
8. [Bước 7: Xem kết quả và báo cáo](#bước-7-xem-kết-quả-và-báo-cáo)
9. [Các lệnh thường dùng](#các-lệnh-thường-dùng)
10. [Troubleshooting](#troubleshooting)

---

## 1. GIỚI THIỆU

### Mục đích
Hướng dẫn này giúp bạn thiết lập môi trường để sử dụng Claude Code kết hợp MCP Chrome DevTools nhằm tự động hóa việc test UI/UX và Frontend.

### Yêu cầu hệ thống
- Windows 10/11 hoặc macOS hoặc Linux
- Node.js >= 18.x
- Google Chrome browser
- Kết nối internet

---

## BƯỚC 1: CÀI ĐẶT CLAUDE CODE CLI

### 1.1 Cài đặt qua npm (khuyến nghị)

```bash
npm install -g @anthropic-ai/claude-code
```

### 1.2 Kiểm tra cài đặt

```bash
claude --version
```

Kết quả mong đợi:
```
Claude Code v1.x.x
```

### 1.3 Đăng nhập tài khoản Anthropic

```bash
claude login
```

- Mở browser và đăng nhập tài khoản Anthropic
- Cho phép quyền truy cập
- Quay lại terminal, đăng nhập thành công

### 1.4 Kiểm tra đăng nhập

```bash
claude auth status
```

---

## BƯỚC 2: CÀI ĐẶT MCP CHROME DEVTOOLS

### 2.1 Cài đặt MCP Chrome DevTools Server

```bash
npm install -g @anthropic-ai/mcp-chrome-devtools
```

### 2.2 Hoặc cài đặt từ source

```bash
git clone https://github.com/anthropics/mcp-chrome-devtools.git
cd mcp-chrome-devtools
npm install
npm run build
```

### 2.3 Kiểm tra cài đặt

```bash
npx @anthropic-ai/mcp-chrome-devtools --version
```

---

## BƯỚC 3: CẤU HÌNH MCP TRONG CLAUDE CODE

> **Lưu ý:** Có 2 cách cấu hình MCP tùy thuộc vào bạn đang dùng Claude CLI hay Claude Desktop App.

---

### CÁCH 1: CẤU HÌNH CHO CLAUDE CLI (Khuyến nghị)

#### 3.1.1 Thêm MCP bằng lệnh `claude mcp add`

Mở terminal và chạy lệnh:

```bash
claude mcp add chrome-devtools -s user -- npx -y @anthropic-ai/mcp-chrome-devtools
```

**Giải thích tham số:**
- `chrome-devtools`: Tên của MCP server
- `-s user`: Scope là user (áp dụng cho tất cả projects)
- `--`: Phân cách giữa options và command
- `npx -y @anthropic-ai/mcp-chrome-devtools`: Command để chạy MCP server

#### 3.1.2 Hoặc thêm MCP cho project cụ thể

```bash
claude mcp add chrome-devtools -s project -- npx -y @anthropic-ai/mcp-chrome-devtools
```

#### 3.1.3 Kiểm tra MCP đã được thêm

```bash
claude mcp list
```

Kết quả mong đợi:
```
User settings (~/.claude/settings.json):
  - chrome-devtools: npx -y @anthropic-ai/mcp-chrome-devtools
```

#### 3.1.4 Xóa MCP (nếu cần)

```bash
claude mcp remove chrome-devtools
```

#### 3.1.5 File cấu hình Claude CLI

MCP được lưu trong file:

**Windows:**
```
%USERPROFILE%\.claude\settings.json
```

**macOS/Linux:**
```
~/.claude/settings.json
```

Nội dung file sau khi add MCP:
```json
{
  "mcpServers": {
    "chrome-devtools": {
      "command": "npx",
      "args": ["-y", "@anthropic-ai/mcp-chrome-devtools"]
    }
  }
}
```

---

### CÁCH 2: CẤU HÌNH CHO CLAUDE DESKTOP APP

#### 3.2.1 Mở file cấu hình Claude Desktop

**Windows:**
```
%APPDATA%\Claude\claude_desktop_config.json
```

**macOS:**
```
~/Library/Application Support/Claude/claude_desktop_config.json
```

**Linux:**
```
~/.config/Claude/claude_desktop_config.json
```

#### 3.2.2 Thêm cấu hình MCP Chrome

Mở file và thêm nội dung sau:

```json
{
  "mcpServers": {
    "chrome-devtools": {
      "command": "npx",
      "args": [
        "-y",
        "@anthropic-ai/mcp-chrome-devtools"
      ]
    }
  }
}
```

#### 3.2.3 Lưu file và khởi động lại Claude Desktop

---

### BẢNG SO SÁNH 2 CÁCH

| Tiêu chí | Claude CLI | Claude Desktop |
|----------|------------|----------------|
| Cách thêm MCP | Lệnh `claude mcp add` | Sửa file JSON |
| File config | `~/.claude/settings.json` | `claude_desktop_config.json` |
| Scope | user / project | global |
| Kiểm tra | `claude mcp list` | Mở file xem |
| Khuyến nghị | Dùng cho development | Dùng cho end-user |

---

### CẤU HÌNH NÂNG CAO (Tùy chọn)

#### Thêm tham số port cho MCP:

**CLI:**
```bash
claude mcp add chrome-devtools -s user -- npx -y @anthropic-ai/mcp-chrome-devtools --port 9222
```

**Desktop (JSON):**
```json
{
  "mcpServers": {
    "chrome-devtools": {
      "command": "npx",
      "args": [
        "-y",
        "@anthropic-ai/mcp-chrome-devtools",
        "--port", "9222"
      ]
    }
  }
}
```

---

## BƯỚC 4: KHỞI ĐỘNG VÀ KIỂM TRA KẾT NỐI

### 4.1 Mở Chrome với Remote Debugging

**Windows (Command Prompt):**
```cmd
"C:\Program Files\Google\Chrome\Application\chrome.exe" --remote-debugging-port=9222
```

**Windows (PowerShell):**
```powershell
& "C:\Program Files\Google\Chrome\Application\chrome.exe" --remote-debugging-port=9222
```

**macOS:**
```bash
/Applications/Google\ Chrome.app/Contents/MacOS/Google\ Chrome --remote-debugging-port=9222
```

**Linux:**
```bash
google-chrome --remote-debugging-port=9222
```

### 4.2 Khởi động Claude Code

```bash
claude
```

### 4.3 Kiểm tra MCP đã kết nối

Trong Claude Code, gõ:
```
Liệt kê các trang đang mở trong Chrome
```

Nếu thành công, Claude sẽ hiển thị danh sách các tab đang mở.

### 4.4 Test nhanh

```
Chụp screenshot trang hiện tại
```

---

## BƯỚC 5: TẠO PROJECT DEMO

### 5.1 Yêu cầu Claude tạo project

Trong Claude Code, gõ:

```
Tạo một project demo UI/UX testing với các thành phần:
- Form với validation
- Modal dialog
- Tabs và Accordion
- Progress bar
- Responsive design
```

### 5.2 Cấu trúc project được tạo

```
ui-ux-testing-project/
├── demo/
│   ├── index.html      # Demo website
│   ├── styles.css      # CSS styles
│   └── script.js       # JavaScript
├── tests/
│   └── test-cases.md   # Test cases
├── reports/            # Screenshots & báo cáo
└── README.md           # Hướng dẫn
```

### 5.3 Mở demo trong Chrome

```
Mở file demo/index.html trong Chrome
```

Hoặc chạy local server:
```bash
cd ui-ux-testing-project/demo
python -m http.server 8000
```

Sau đó yêu cầu Claude:
```
Navigate đến http://localhost:8000
```

---

## BƯỚC 6: CHẠY TEST UI/UX

### 6.1 Test Form Validation

**Prompt:**
```
Test form validation:
1. Để trống form và click Submit
2. Kiểm tra hiển thị lỗi
3. Chụp screenshot kết quả
```

**Kết quả demo:**
- Claude tự động click nút Submit
- Phát hiện alert "Please fill out this field"
- Chụp screenshot làm evidence

### 6.2 Test Form Submit thành công

**Prompt:**
```
Điền form với thông tin:
- Họ tên: Nguyen Van Test
- Email: test@example.com
- Nội dung: Day la noi dung test
- Check đồng ý điều khoản
Sau đó submit và chụp screenshot
```

**Kết quả demo:**
- Form được điền tự động
- Submit thành công
- Hiển thị "Form đã được gửi thành công!"
- Toast notification xuất hiện

### 6.3 Test Modal

**Prompt:**
```
Click nút "Mở Modal" và chụp screenshot
Sau đó đóng modal
```

**Kết quả demo:**
- Modal hiển thị với overlay
- Screenshot được lưu
- Modal đóng khi click Hủy

### 6.4 Test Responsive

**Prompt:**
```
Test responsive:
1. Resize về 375px (mobile) và chụp screenshot
2. Resize về 1200px (desktop) và chụp screenshot
```

**Kết quả demo:**
- Mobile: Hamburger menu, layout dọc
- Desktop: Full navigation, layout ngang

### 6.5 Test Progress Bar

**Prompt:**
```
Click nút "Bắt đầu Progress" và theo dõi progress bar chạy
Chụp screenshot khi đang chạy và khi hoàn tất
```

**Kết quả demo:**
- Nút chuyển thành "Đang chạy..." (disabled)
- Progress bar chạy từ 0% đến 100%
- Nút reset về "Bắt đầu Progress"

---

## BƯỚC 7: XEM KẾT QUẢ VÀ BÁO CÁO

### 7.1 Screenshots được lưu tại

```
reports/
├── homepage.png
├── modal-open.png
├── mobile-view.png
├── desktop-view.png
├── progress-running.png
└── progress-complete.png
```

### 7.2 Xem screenshot

**Prompt:**
```
Mở và hiển thị các screenshot trong thư mục reports
```

### 7.3 Tạo báo cáo

**Prompt:**
```
Tạo báo cáo tổng hợp kết quả test
```

### 7.4 Kết quả test

| Test Case | Kết quả |
|-----------|---------|
| Form validation (empty) | PASS |
| Form submit (valid) | PASS |
| Modal open/close | PASS |
| Responsive mobile | PASS |
| Responsive desktop | PASS |
| Progress bar | PASS |

---

## CÁC LỆNH THƯỜNG DÙNG

### Navigation
```
Navigate đến [URL]
Quay lại trang trước
Reload trang
```

### Tương tác
```
Click vào [element]
Điền "[text]" vào [field]
Chọn "[option]" trong dropdown [name]
Hover vào [element]
```

### Screenshot & Snapshot
```
Chụp screenshot
Chụp snapshot của trang
Chụp screenshot element [selector]
```

### Responsive
```
Resize viewport về [width]x[height]
Test responsive trên mobile (375px)
Test responsive trên tablet (768px)
```

### Performance
```
Bắt đầu đo performance
Dừng đo và báo cáo kết quả
Kiểm tra Core Web Vitals
```

### Debug
```
Xem console logs
Xem network requests
Kiểm tra element [selector]
```

---

## TROUBLESHOOTING

### Lỗi 1: MCP không kết nối

**Triệu chứng:**
```
Error: Cannot connect to Chrome DevTools
```

**Giải pháp:**
1. Đảm bảo Chrome đang chạy với `--remote-debugging-port=9222`
2. Kiểm tra không có Chrome instance khác đang chạy
3. Restart Chrome và Claude Code

### Lỗi 2: Element không tìm thấy

**Triệu chứng:**
```
Error: Element not found
```

**Giải pháp:**
1. Chạy `take_snapshot` để xem danh sách elements
2. Sử dụng uid từ snapshot thay vì CSS selector
3. Đợi page load xong trước khi tương tác

### Lỗi 3: Screenshot không lưu được

**Triệu chứng:**
```
Error: Failed to save screenshot
```

**Giải pháp:**
1. Kiểm tra thư mục tồn tại
2. Kiểm tra quyền ghi file
3. Sử dụng đường dẫn tuyệt đối

### Lỗi 4: Timeout khi đợi element

**Triệu chứng:**
```
Error: Timed out waiting for element
```

**Giải pháp:**
1. Tăng timeout trong lệnh
2. Kiểm tra element có tồn tại không
3. Sử dụng `wait_for` với text cụ thể

---

## TÓM TẮT QUY TRÌNH

```
┌─────────────────────────────────────────────────────────────┐
│  BƯỚC 1: Cài đặt Claude Code CLI                            │
│  npm install -g @anthropic-ai/claude-code                   │
│  claude login                                               │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│  BƯỚC 2: Cài đặt MCP Chrome DevTools                        │
│  npm install -g @anthropic-ai/mcp-chrome-devtools           │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│  BƯỚC 3: Thêm MCP vào Claude Code                           │
│                                                             │
│  [CLI] claude mcp add chrome-devtools -s user -- \          │
│        npx -y @anthropic-ai/mcp-chrome-devtools             │
│                                                             │
│  [Desktop] Sửa file claude_desktop_config.json              │
│            Thêm mcpServers > chrome-devtools                │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│  BƯỚC 4: Khởi động Chrome + Claude Code                     │
│  chrome --remote-debugging-port=9222                        │
│  claude                                                     │
│  Kiểm tra: claude mcp list                                  │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│  BƯỚC 5: Tạo/Mở Project Demo                                │
│  Navigate đến trang cần test                                │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│  BƯỚC 6: Chạy Test UI/UX                                    │
│  - Test form, modal, responsive, performance                │
│  - Chụp screenshots làm evidence                            │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│  BƯỚC 7: Xem kết quả & Báo cáo                              │
│  - Review screenshots                                       │
│  - Tạo báo cáo test                                         │
└─────────────────────────────────────────────────────────────┘
```

---

## QUICK START (TÓM TẮT LỆNH)

```bash
# 1. Cài đặt
npm install -g @anthropic-ai/claude-code
npm install -g @anthropic-ai/mcp-chrome-devtools

# 2. Đăng nhập
claude login

# 3. Thêm MCP (chọn 1 trong 2)
claude mcp add chrome-devtools -s user -- npx -y @anthropic-ai/mcp-chrome-devtools

# 4. Kiểm tra
claude mcp list

# 5. Mở Chrome với debug port
# Windows:
"C:\Program Files\Google\Chrome\Application\chrome.exe" --remote-debugging-port=9222
# macOS:
/Applications/Google\ Chrome.app/Contents/MacOS/Google\ Chrome --remote-debugging-port=9222

# 6. Chạy Claude Code
claude

# 7. Test kết nối (trong Claude)
# > Liệt kê các trang đang mở trong Chrome
```

---

## LIÊN HỆ HỖ TRỢ

- **Claude Code Documentation:** https://docs.anthropic.com/claude-code
- **MCP Chrome DevTools:** https://github.com/anthropics/mcp-chrome-devtools
- **Issues:** https://github.com/anthropics/claude-code/issues

---

*Tài liệu này được tạo bởi Development Team với sự hỗ trợ của Claude Code AI.*
