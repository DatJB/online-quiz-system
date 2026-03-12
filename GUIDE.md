# Hệ Thống Thi Trắc Nghiệm Trực Tuyến - PTIT

## Giới Thiệu

Đây là một hệ thống thi trắc nghiệm trực tuyến được xây dựng với React, TypeScript, và Tailwind CSS, sử dụng màu sắc đặc trưng của Học viện Công nghệ Bưu chính Viễn thông (PTIT).

## Tính Năng Chính

### Phần Sinh Viên
- **Đăng nhập/Đăng ký**: Xác thực người dùng với validation form
- **Trang chủ**: Hiển thị danh sách kỳ thi, tìm kiếm và lọc
- **Làm bài thi**: 
  - Giao diện làm bài với đếm thời gian
  - Điều hướng giữa các câu hỏi
  - Đánh dấu câu đã trả lời
  - Cảnh báo trước khi nộp bài
- **Xem kết quả**: 
  - Hiển thị điểm số và thống kê
  - Xem lại đáp án chi tiết
  - Giải thích cho từng câu hỏi

### Phần Admin
- **Dashboard**: Tổng quan hệ thống với các chỉ số thống kê
- **Quản lý kỳ thi**: Thêm, sửa, xóa kỳ thi
- **Tạo đề thi**: 
  - Thêm câu hỏi từng câu
  - Hỗ trợ import từ Excel (mock)
  - Cấu hình thời gian và loại kỳ thi
- **Thống kê**: 
  - Biểu đồ phân phối điểm
  - Tỷ lệ đạt/không đạt
  - Xu hướng điểm số
  - Xuất báo cáo PDF/Excel
- **Kết quả sinh viên**: Xem chi tiết điểm và bài làm của từng sinh viên

## Thông Tin Đăng Nhập Demo

### Sinh viên
- Bất kỳ username/password nào (ít nhất 3 ký tự cho username, 6 ký tự cho password)

### Admin
- **Username**: admin
- **Password**: admin123

## Cấu Trúc Dữ Liệu

Hệ thống sử dụng dữ liệu mock được định nghĩa trong `/src/app/data/mockData.ts`:
- 4 kỳ thi mẫu với các loại: Luyện tập, Giữa kỳ, Cuối kỳ
- 5 sinh viên mẫu
- 5 kết quả thi mẫu

## Màu Sắc PTIT

- **Primary (Xanh dương)**: #0B3B7A
- **Secondary (Cam)**: #FF8C00

## Công Nghệ Sử Dụng

- **React 18** với TypeScript
- **React Router 7** cho routing
- **Tailwind CSS v4** cho styling
- **Recharts** cho biểu đồ
- **Radix UI** cho các component UI
- **Lucide React** cho icons
- **Sonner** cho notifications

## Cấu Trúc Thư Mục

```
src/app/
├── pages/
│   ├── Login.tsx
│   ├── Register.tsx
│   ├── student/
│   │   ├── Home.tsx
│   │   ├── ExamPage.tsx
│   │   └── ResultPage.tsx
│   └── admin/
│       ├── AdminLogin.tsx
│       ├── Dashboard.tsx
│       ├── ManageExams.tsx
│       ├── CreateEditExam.tsx
│       ├── Statistics.tsx
│       └── StudentResults.tsx
├── components/
│   └── ui/
├── data/
│   └── mockData.ts
├── routes.ts
└── App.tsx
```

## Tính Năng Nổi Bật

1. **Responsive Design**: Hoạt động tốt trên mọi thiết bị
2. **Real-time Timer**: Đồng hồ đếm ngược trong bài thi
3. **Rich Validation**: Kiểm tra dữ liệu đầu vào chi tiết
4. **Interactive Charts**: Biểu đồ thống kê đầy đủ và trực quan
5. **User-friendly**: Giao diện thân thiện, dễ sử dụng
6. **Complete CRUD**: Đầy đủ chức năng thêm, sửa, xóa
7. **Detailed Results**: Xem chi tiết từng câu trả lời

## Lưu Ý

- Đây là phiên bản demo với dữ liệu mock
- Kết quả bài thi được lưu trong localStorage
- Chức năng import Excel là mock (chỉ hiển thị thông báo)
- Chức năng xuất PDF/Excel là mock (chỉ hiển thị thông báo)
