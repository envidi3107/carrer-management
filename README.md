# Quản lý công việc cá nhân - Personal Task Management

Ứng dụng web hiện đại cho quản lý công việc cá nhân được xây dựng bằng **React JS** + **TailwindCSS** với lưu trữ dữ liệu cục bộ (LocalStorage).

## 🎯 Các tính năng chính

### 1. **Quản lý Dự án (Project)**

- ✅ Xem danh sách tất cả các dự án
- ✅ Tạo dự án mới
- ✅ Chỉnh sửa thông tin dự án
- ✅ Xóa dự án
- ✅ Hiển thị thống kê dự án (số công việc, tổng giờ, tổng tiền)

### 2. **Quản lý Công việc (Task)**

- ✅ Xem danh sách công việc trong từng dự án
- ✅ Thêm công việc mới
- ✅ Tính thời gian làm việc (hours)
- ✅ Nhập chi phí/lợi nhuận
- ✅ Chỉnh sửa công việc
- ✅ Xóa công việc
- ✅ Tính toán tổng giờ và tổng tiền tự động

### 3. **Lưu trữ dữ liệu**

- ✅ Tất cả dữ liệu được lưu lại trong LocalStorage của trình duyệt
- ✅ Dữ liệu tự động được lưu ngay khi có thay đổi
- ✅ Không cần máy chủ backend

### 4. **Giao diện và UX**

- ✅ Thiết kế hiện đại với TailwindCSS
- ✅ Bố cục responsive (mobile-friendly)
- ✅ Hiệu ứng mượt mà (smooth animations)
- ✅ Icons từ Lucide React
- ✅ Gradients và shadows đẹp
- ✅ Dark mode ready

## 🛠️ Công nghệ sử dụng

- **React 18** - JavaScript library
- **TypeScript** - Type safety
- **Vite** - Fast build tool
- **TailwindCSS** - Utility-first CSS
- **Lucide React** - Icons
- **LocalStorage API** - Data persistence

## 📦 Cài đặt

### Yêu cầu

- Node.js 16+
- npm hoặc yarn

### Bước cài đặt

1. **Clone hoặc tải dự án**

```bash
cd career_management
```

2. **Cài đặt dependencies**

```bash
npm install
```

3. **Chạy dev server**

```bash
npm run dev
```

4. **Mở trình duyệt**

```
http://localhost:5173/
```

## 🚀 Sử dụng ứng dụng

### Tạo dự án mới

1. Nhấn nút **"Tạo dự án mới"** trên trang chủ
2. Nhập tên và mô tả dự án
3. Nhấn **"Tạo"** để lưu

### Thêm công việc vào dự án

1. Nhấn vào một dự án để xem chi tiết
2. Nhấn nút **"Thêm công việc"**
3. Nhập:
   - Tên công việc
   - Số giờ làm việc
   - Chi phí/Lợi nhuận
4. Nhấn **"Thêm"**

### Chỉnh sửa hoặc xóa

- Hover vào card để thấy các nút **Chỉnh sửa** (Edit) và **Xóa** (Delete)
- Nhấn để chỉnh sửa hoặc xóa

### Thống kê

- Trang chủ hiển thị thống kê tổng hợp:
  - Tổng dự án
  - Tổng công việc
  - Tổng giờ làm
  - Tổng tiền

## 📁 Cấu trúc dự án

```
src/
├── components/          # React components
│   ├── ProjectCard.tsx
│   ├── ProjectForm.tsx
│   ├── ProjectList.tsx
│   ├── ProjectDetail.tsx
│   ├── TaskForm.tsx
│   ├── TaskList.tsx
│   └── index.ts
├── hooks/              # Custom hooks
│   └── useAppStorage.ts
├── types/              # TypeScript types
│   └── index.ts
├── App.tsx             # Main app component
├── main.tsx            # React entry point
├── index.css           # Tailwind styles
└── App.css
```

## 🎨 Tùy chỉnh

### Đổi màu sắc chính

Chỉnh sửa `tailwind.config.js`:

```javascript
colors: {
  primary: {
    500: '#6366f1',  // Đổi màu chính ở đây
    // ...
  }
}
```

### Thêm hiệu ứng animation

Thêm vào `tailwind.config.js`:

```javascript
animation: {
  'your-animation': 'yourKeyframes 0.3s ease-in-out',
}
```

## 📱 Compatibility

- Chrome, Firefox, Safari, Edge (latest versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 💾 Lưu ý quan trọng

- Dữ liệu được lưu trong LocalStorage - nếu xóa cache trình duyệt, dữ liệu sẽ mất
- Dữ liệu chỉ được lưu trên thiết bị hiện tại
- Nếu muốn chia sẻ dữ liệu, cần phải thêm tính năng export/import

## 🔄 Build cho production

```bash
npm run build
```

Output sẽ được tạo tại thư mục `dist/`

## 📄 License

MIT

## 🤝 Hỗ trợ

Nếu có bất kỳ vấn đề nào, vui lòng báo cáo.

---

**Phiên bản:** 1.0.0  
**Cập nhật lần cuối:** 2024
