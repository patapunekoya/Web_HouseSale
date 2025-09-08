# HouseSale Mini-Shop / Price Prediction

Ứng dụng full-stack gồm:
- **API**: Node.js + Express
- **Frontend**: React + Vite
- **ML service**: FastAPI (Python) phục vụ dự đoán giá (port 8001)

> Chạy độc lập từng phần: API, Frontend và ML service. Hướng dẫn chi tiết bên dưới.

---

## 1) Kiến trúc & Thư mục

```
root/
├─ api/               # Backend Node.js/Express
├─ frontend/          # Frontend React/Vite
└─ ml_service/        # FastAPI (Python)
```

- **API** lắng nghe cổng ví dụ `8888` (tùy `.env`).
- **Frontend** lắng nghe cổng Vite `5173` (mặc định).
- **ML service** lắng nghe `8001`.

---

## 2) Yêu cầu hệ thống

- Node.js >= 18
- npm >= 9
- Python >= 3.10 (đề xuất dùng venv)
- (Nếu có DB) PostgreSQL hoặc dịch vụ DB tương ứng

---

## 3) Biến môi trường

### 3.1. API (`api/.env`)
Ví dụ:
```
NODE_ENV=development
PORT=8888

DB_HOST=localhost
DB_PORT=5432
DB_NAME=your_db
DB_USER=your_user
DB_PASSWORD=your_password

JWT_SECRET=your_jwt_secret
JWT_REFRESH_SECRET=your_refresh_secret
JWT_EXPIRES_IN=7d
JWT_REFRESH_EXPIRES_IN=30d

FRONTEND_URL=http://localhost:5173

GEMINI_API_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
```

### 3.2. Frontend (`frontend/.env`)
```
VITE_API_BASE_URL=http://localhost:8888/api
VITE_ML_BASE_URL=http://localhost:8001
```

### 3.3. ML service (`ml_service/.env`)
```
MODEL_PATH=./models/house_price_rf.joblib
```

---

## 4) Cài đặt & Chạy cục bộ

### 4.1. API (Node.js/Express)
```bash
cd api
npm install
npm run dev
```
Mặc định chạy ở `http://localhost:8888` → Base URL: `http://localhost:8888/api`

---

### 4.2. Frontend (React/Vite)
```bash
cd frontend
npm install
npm run dev
```
Mặc định chạy ở `http://localhost:5173` → gọi API dựa trên `VITE_API_BASE_URL`

---

### 4.3. ML service (FastAPI/Uvicorn)

**Windows (PowerShell/CMD)**:
```bash
cd ml_service
.\.venv\Scripts\activate
uvicorn app:app --reload --port 8001
```

**macOS/Linux**:
```bash
cd ml_service
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app:app --reload --port 8001
```

Chạy ở `http://localhost:8001`

---

## 5) Quy trình chuẩn khi phát triển

1. **Chạy ML service** trước (nếu frontend/API cần gọi sang).
2. **Chạy API**:
   ```bash
   cd api
   npm run dev
   ```
3. **Chạy Frontend**:
   ```bash
   cd frontend
   npm run dev
   ```
4. Mở trình duyệt `http://localhost:5173`

---

## 6) Kiểm thử nhanh

- API health: `GET http://localhost:8888/api/health`
- ML health: `GET http://localhost:8001/health`
- Frontend: mở `http://localhost:5173` và thử các tính năng

---

## 7) Troubleshooting

- **CORS lỗi**: Kiểm tra `FRONTEND_URL` ở API và `VITE_API_BASE_URL` ở Frontend.
- **Port đang dùng**: Đổi `PORT` trong `.env` hoặc dừng tiến trình cũ.
- **ML không phản hồi**: Kiểm tra đã kích hoạt venv và đúng `requirements.txt`.
- **DB không kết nối**: Kiểm tra host/port/user/password/ssl.
- **.env không ăn**: File đúng tên và app có `dotenv.config()`.

---

## 8) truy cập website

https://web-housesale-wtpp.onrender.com
<img width="1879" height="972" alt="image" src="https://github.com/user-attachments/assets/c27b0b98-37d2-4d73-90e2-cb664b772d4f" />


