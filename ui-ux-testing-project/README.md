# UI/UX Testing Project với Claude Code + MCP Chrome

Project demo sử dụng Claude Code kết hợp MCP Chrome DevTools để test UI/UX và Frontend.

## Cấu trúc Project

```
ui-ux-testing-project/
├── demo/                 # Demo website
│   ├── index.html       # Trang HTML chính
│   ├── styles.css       # CSS styles
│   └── script.js        # JavaScript
├── tests/               # Test cases
│   └── test-cases.md    # Danh sách test cases
├── reports/             # Thư mục lưu báo cáo test
└── README.md            # File này
```

## Yêu cầu

1. **Chrome Browser** - Cài đặt Google Chrome
2. **MCP Chrome DevTools** - Đã cấu hình trong Claude Code
3. **Claude Code CLI** - Phiên bản hỗ trợ MCP

## Cách sử dụng

### Bước 1: Mở Demo Website

Có thể mở trực tiếp file HTML trong Chrome hoặc dùng local server:

```bash
# Dùng Python
cd ui-ux-testing-project/demo
python -m http.server 8000

# Hoặc dùng Node.js
npx serve demo
```

### Bước 2: Kết nối MCP Chrome

Đảm bảo Chrome đang chạy và MCP Chrome đã kết nối. Bạn có thể kiểm tra bằng cách yêu cầu Claude Code:

```
Liệt kê các trang đang mở trong Chrome
```

### Bước 3: Chạy Tests

Yêu cầu Claude Code thực hiện các test cases. Ví dụ:

```
Mở trang http://localhost:8000 và test form validation
```

## Các Test Cases Có Sẵn

| Category | Test Cases |
|----------|------------|
| Navigation | Links, Smooth Scroll |
| Form | Validation, Submit, Reset |
| Interactive | Tabs, Accordion, Modal, Toast |
| Accessibility | Keyboard, ARIA, Focus |
| Responsive | Mobile, Tablet, Desktop |
| Visual | Hover, Focus, Contrast |
| Performance | Load Time, CWV, Animations |
| Data | Table, Pagination |

Chi tiết xem tại: `tests/test-cases.md`

## Ví dụ Commands

### Test Form Validation
```
Điều hướng đến trang demo và test form validation:
1. Để trống form và click Submit
2. Chụp screenshot các lỗi hiển thị
3. Điền email không hợp lệ và test lại
```

### Test Responsive
```
Test responsive design:
1. Resize viewport về 375px
2. Chụp screenshot mobile view
3. Resize về 1200px
4. Chụp screenshot desktop view
5. So sánh và báo cáo sự khác biệt
```

### Test Accessibility
```
Kiểm tra accessibility của trang:
1. Chụp snapshot của trang
2. Kiểm tra các ARIA attributes
3. Test keyboard navigation với Tab
4. Báo cáo các vấn đề a11y
```

### Test Performance
```
Đo performance của trang:
1. Bắt đầu performance trace với reload
2. Đợi trang load xong
3. Dừng trace và phân tích kết quả
4. Báo cáo Core Web Vitals
```

## MCP Chrome Tools Thường Dùng

| Tool | Mô tả |
|------|-------|
| `navigate_page` | Điều hướng đến URL |
| `take_snapshot` | Chụp text snapshot (a11y tree) |
| `take_screenshot` | Chụp ảnh màn hình |
| `click` | Click vào element |
| `fill` | Điền text vào input |
| `fill_form` | Điền nhiều fields cùng lúc |
| `hover` | Hover vào element |
| `press_key` | Nhấn phím |
| `resize_page` | Thay đổi viewport size |
| `evaluate_script` | Chạy JavaScript |
| `list_console_messages` | Xem console logs |
| `list_network_requests` | Xem network requests |
| `performance_start_trace` | Bắt đầu đo performance |
| `performance_stop_trace` | Dừng và lấy kết quả |

## Demo Website Features

Website demo bao gồm các thành phần UI phổ biến:

- **Navigation** - Menu với smooth scroll
- **Hero Section** - Banner với CTA buttons
- **Feature Cards** - Grid layout với hover effects
- **Form** - Các loại input, validation, submit
- **Tabs** - Tab navigation với ARIA
- **Accordion** - Collapsible sections
- **Modal** - Dialog với focus trap
- **Progress Bar** - Animated progress
- **Toast Notifications** - Success/Warning/Error
- **Data Table** - Table với pagination
- **Footer** - Links và copyright

## Tips

1. **Dùng snapshot trước screenshot** - Snapshot nhanh hơn và cung cấp thông tin về structure
2. **Sử dụng uid từ snapshot** - Các uid ổn định và chính xác hơn CSS selector
3. **Kết hợp nhiều tools** - Ví dụ: snapshot -> click -> screenshot
4. **Lưu reports** - Lưu screenshots và kết quả vào thư mục `reports/`

## Troubleshooting

**MCP Chrome không kết nối:**
- Đảm bảo Chrome đang chạy
- Kiểm tra MCP server đã start
- Restart Claude Code

**Element không tìm thấy:**
- Sử dụng `take_snapshot` để xem các element hiện có
- Kiểm tra uid có đúng không
- Đợi page load xong trước khi tương tác

**Performance test không chạy:**
- Đảm bảo chỉ có 1 trace đang chạy
- Dùng `performance_stop_trace` nếu có trace cũ

---

Happy Testing!
