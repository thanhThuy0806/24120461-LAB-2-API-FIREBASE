## 1. Cài đặt environment:

**Đối với backend:**

1. Cài đặt dependencies:

```bash
pip install -r requirements.txt
```

2. Di chuyển vào thư mục backend:

```bash
cd backend
```

3. Cấu hình biến môi trường:

- Tạo file `.env` trong thư mục `backend`

```bash
FIREBASE_API_KEY=your_api_key_here
FIREBASE_AUTH_DOMAIN=your_auth_domain.firebaseapp.com
FIREBASE_DATABASE_URL=https://your_db.firebaseio.com
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_STORAGE_BUCKET=your_bucket.appspot.com
FIREBASE_MESSAGING_SENDER_ID=your_sender_id
FIREBASE_APP_ID=your_app_id
```

4. Thêm file `firebase_key.json` vào thư mục `backend`

**Đối với frontend:**

1. Di chuyển vào thư mục frontend:

```bash
cd frontend
```

2. Cài đặt dependencies:

```bash
npm install
```

## 2. Hướng dẫn khởi chạy:

**Lưu ý:** Cần mở 2 terminal song song để chạy đồng thời Backend và Frontend

**Chạy Frontend:**

```bash
cd frontend
npm run dev
```

- Ứng dụng sẽ chạy tại `http://localhost:5173`

**Chạy Backend:**

```bash
cd backend
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

- API sẽ chạy tại `http://localhost:8000`
- API documentation: `http://localhost:8000/docs`

## 3. Video demo

https://github.com/user-attachments/assets/2afaf792-ebd1-4484-9acf-d2a55c932759


