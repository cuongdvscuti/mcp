# UI/UX Test Cases cho MCP Chrome

Các test cases dưới đây có thể được thực hiện bằng cách yêu cầu Claude Code sử dụng MCP Chrome tools.

---

## 1. Navigation Tests

### Test 1.1: Kiểm tra Navigation Links
```
Mở trang demo và kiểm tra tất cả các navigation links:
1. Click vào từng link trong menu
2. Xác nhận trang scroll đến đúng section
3. Kiểm tra active state được cập nhật đúng
```

### Test 1.2: Smooth Scroll
```
Kiểm tra smooth scroll hoạt động khi:
1. Click "Bắt đầu ngay" -> scroll đến Form section
2. Click "Tìm hiểu thêm" -> scroll đến Features section
```

---

## 2. Form Tests

### Test 2.1: Form Validation - Empty Fields
```
1. Không điền gì vào form
2. Click nút "Gửi"
3. Xác nhận hiển thị lỗi validation
```

### Test 2.2: Form Validation - Invalid Email
```
1. Điền tên hợp lệ
2. Điền email không hợp lệ (ví dụ: "abc")
3. Điền nội dung hợp lệ
4. Click gửi
5. Xác nhận hiển thị lỗi email
```

### Test 2.3: Form Submit Success
```
1. Điền đầy đủ thông tin hợp lệ:
   - Họ tên: "Nguyễn Văn Test"
   - Email: "test@example.com"
   - Nội dung: "Đây là nội dung test đủ dài"
2. Check checkbox đồng ý điều khoản
3. Click gửi
4. Xác nhận hiển thị thông báo thành công
```

### Test 2.4: Form Reset
```
1. Điền một số trường trong form
2. Click nút "Xóa form"
3. Xác nhận tất cả trường được reset
```

---

## 3. Interactive Components Tests

### Test 3.1: Tabs
```
1. Mặc định Tab 1 đang active
2. Click Tab 2 -> nội dung Tab 2 hiển thị
3. Click Tab 3 -> nội dung Tab 3 hiển thị
4. Quay lại Tab 1 -> nội dung Tab 1 hiển thị
```

### Test 3.2: Accordion
```
1. Tất cả accordion đang đóng
2. Click câu hỏi 1 -> mở accordion 1
3. Click câu hỏi 2 -> đóng accordion 1, mở accordion 2
4. Click câu hỏi 2 lần nữa -> đóng accordion 2
```

### Test 3.3: Modal
```
1. Click "Mở Modal"
2. Xác nhận modal hiển thị
3. Click nút X hoặc overlay -> modal đóng
4. Mở lại modal, click "Xác nhận" -> hiển thị toast success
```

### Test 3.4: Progress Bar
```
1. Click "Bắt đầu Progress"
2. Xác nhận progress bar chạy từ 0% đến 100%
3. Xác nhận nút hiển thị "Hoàn tất!" khi xong
```

### Test 3.5: Toast Notifications
```
1. Click nút "Success" -> hiển thị toast xanh
2. Click nút "Warning" -> hiển thị toast vàng
3. Click nút "Error" -> hiển thị toast đỏ
4. Xác nhận toast tự động ẩn sau 3 giây
```

---

## 4. Accessibility Tests

### Test 4.1: Keyboard Navigation
```
1. Dùng Tab để di chuyển qua các phần tử
2. Xác nhận focus visible trên mỗi phần tử
3. Dùng Enter để activate buttons/links
4. Dùng Escape để đóng modal
```

### Test 4.2: ARIA Attributes
```
Kiểm tra các ARIA attributes:
- role="tablist", role="tab", role="tabpanel" cho tabs
- aria-expanded cho accordion
- aria-modal, aria-labelledby cho modal
- aria-required cho required fields
```

### Test 4.3: Focus Management
```
1. Mở modal -> focus di chuyển vào modal
2. Đóng modal -> focus quay lại nút mở modal
```

---

## 5. Responsive Tests

### Test 5.1: Mobile View (375px)
```
1. Resize viewport về 375px width
2. Xác nhận menu mobile hiển thị (hamburger icon)
3. Xác nhận layout stack dọc
4. Xác nhận các button full width
```

### Test 5.2: Tablet View (768px)
```
1. Resize viewport về 768px width
2. Xác nhận layout responsive phù hợp
3. Xác nhận table có thể scroll ngang
```

### Test 5.3: Desktop View (1200px)
```
1. Resize viewport về 1200px width
2. Xác nhận navigation links hiển thị
3. Xác nhận grid 4 columns cho features
```

---

## 6. Visual Tests

### Test 6.1: Hover States
```
Kiểm tra hover effects trên:
1. Navigation links
2. Buttons
3. Feature cards
4. Table rows
5. Accordion headers
```

### Test 6.2: Active/Focus States
```
Kiểm tra visual feedback khi:
1. Input được focus
2. Button được click
3. Tab được chọn
```

### Test 6.3: Color Contrast
```
Xác nhận text đủ contrast với background:
- Heading text
- Body text
- Button text
- Form labels
```

---

## 7. Performance Tests

### Test 7.1: Page Load
```
1. Sử dụng performance_start_trace để đo thời gian tải
2. Kiểm tra Core Web Vitals (LCP, FID, CLS)
3. Xác nhận không có layout shift lớn
```

### Test 7.2: Animation Performance
```
Kiểm tra animations smooth:
1. Modal animation
2. Toast animation
3. Progress bar animation
4. Hover transitions
```

---

## 8. Data Display Tests

### Test 8.1: Table Rendering
```
1. Xác nhận table hiển thị đúng dữ liệu
2. Xác nhận status badges có màu đúng
3. Xác nhận action buttons hoạt động
```

### Test 8.2: Pagination
```
1. Kiểm tra pagination buttons
2. Xác nhận active page được highlight
3. Xác nhận disabled state cho "Trước" khi ở trang 1
```

---

## Cách sử dụng với Claude Code

### Ví dụ prompt:
```
Sử dụng MCP Chrome để test form validation trên trang demo:
1. Navigate đến file:///path/to/demo/index.html
2. Để trống tất cả các fields
3. Click nút Submit
4. Chụp screenshot kết quả
5. Báo cáo các lỗi validation hiển thị
```

### MCP Chrome tools thường dùng:
- `navigate_page` - Điều hướng trang
- `take_snapshot` - Chụp text snapshot của trang
- `take_screenshot` - Chụp ảnh màn hình
- `click` - Click vào element
- `fill` - Điền text vào input
- `hover` - Hover vào element
- `press_key` - Nhấn phím
- `resize_page` - Thay đổi kích thước viewport
- `performance_start_trace` - Bắt đầu đo performance
- `list_console_messages` - Xem console logs
