# Tasky - Task Management Application

Ứng dụng quản lý công việc đơn giản và hiệu quả với React + Node.js + MongoDB.

## 🚀 Tech Stack

**Frontend:**
- React + Vite
- Tailwind CSS
- shadcn/ui components
- Axios

**Backend:**
- Node.js + Express
- MongoDB + Mongoose
- CORS

## 📋 Prerequisites

- Node.js (v18 trở lên)
- MongoDB (local hoặc MongoDB Atlas)
- npm hoặc yarn

## 🛠️ Installation

### 1. Clone repository

```bash
git clone https://github.com/TheVu09/tasky.git
cd tasky
```

### 2. Setup Backend

```bash
cd backend
npm install

# Tạo file .env từ .env.example
cp .env.example .env

# Sửa file .env với MongoDB connection string của bạn
```

**File .env:**
```env
MONGODB_CONNECTIONSTRING=mongodb+srv://username:password@cluster.mongodb.net/tasky
PORT=5001
NODE_ENV=development
```

### 3. Setup Frontend

```bash
cd ../frontend
npm install
```

### 4. Chạy Development

Từ thư mục root:

```bash
# Chạy cả backend và frontend
npm run dev

# Hoặc chạy riêng lẻ
npm run backend  # Backend only (port 5001)
npm run frontend # Frontend only (port 5173)
```

## 📦 Production Deployment

### Build Production

```bash
# Build frontend và cài đặt dependencies
npm run build
```

### Deploy lên Render/Railway/Heroku

1. **Push code lên GitHub**

2. **Tạo service mới trên platform**

3. **Environment Variables cần thiết:**
   ```
   MONGODB_CONNECTIONSTRING=mongodb+srv://...
   PORT=5001
   NODE_ENV=production
   ```

4. **Build Command:**
   ```bash
   npm run build
   ```

5. **Start Command:**
   ```bash
   npm start
   ```

### Deploy lên VPS

```bash
# Clone repo
git clone https://github.com/TheVu09/tasky.git
cd tasky

# Setup môi trường
cd backend
cp .env.example .env
# Chỉnh sửa .env với thông tin production

# Build và chạy
cd ..
npm run build
npm start
```

**Sử dụng PM2 để chạy production:**

```bash
npm install -g pm2

# Chạy với PM2
cd backend
pm2 start src/server.js --name tasky-backend

# Auto restart khi reboot
pm2 startup
pm2 save
```

## 🌐 Nginx Configuration (Optional)

Nếu deploy trên VPS với Nginx:

```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:5001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## 📝 API Endpoints

- `GET /api/tasks` - Lấy tất cả tasks
- `POST /api/tasks` - Tạo task mới
- `PUT /api/tasks/:id` - Cập nhật task
- `DELETE /api/tasks/:id` - Xóa task

## 🎨 Features

✅ Thêm/Sửa/Xóa công việc
✅ Đánh dấu hoàn thành
✅ Lọc theo trạng thái (Tất cả/Đang làm/Hoàn thành)
✅ Tìm kiếm công việc
✅ Lọc theo thời gian (Hôm nay/Tuần này/Tháng này)
✅ Phân trang
✅ Thống kê tổng quan
✅ Toast notifications
✅ Responsive design

## 🐛 Troubleshooting

**Port đã được sử dụng:**
```bash
# Windows
netstat -ano | findstr :5001
taskkill /PID <PID> /F

# Linux/Mac
lsof -i :5001
kill -9 <PID>
```

**MongoDB connection error:**
- Kiểm tra connection string trong .env
- Kiểm tra IP whitelist trong MongoDB Atlas
- Kiểm tra username/password

## 📄 License

ISC

## 👤 Author

TheVu09
