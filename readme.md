
```markdown
#  Post Logger (MERN Stack + React Native Expo)



---

## 🔧 Installation & Setup

### **1. Backend Setup**

1. Navigate to the backend folder:
```bash
cd backend

```


2. Install dependencies:
```bash
npm install

```


3. Create a `.env` file in the `backend` root directory with the following content:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string_here
JWT_SECRET=your_super_secret_key_here

```


*(Note: Replace `your_mongodb_connection_string_here` with your actual MongoDB Atlas URI or local connection string)*
4. Start the server:
```bash
npm run dev
# OR
node server.js

```


*Ensure you see "MongoDB Connected" in the terminal.*

### **2. Frontend Setup**

1. Navigate to the frontend folder:
```bash
cd post-logger

```


2. Install dependencies:
```bash
npm install

```


3. **⚠️ CRITICAL: Configure API URL**
Open `src/utils/api.js` and set the `baseURL` correctly based on your testing environment:
* **Android Emulator:** Use `http://10.0.2.2:5000/api`


4. Start the app:
```bash
npx expo start

```


5. Scan the QR code with the **Expo Go** app on your phone or press `a` to run on Android Emulator.

---

## 📸 API Endpoints

| Method | Endpoint | Description | Auth Required |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Register a new user | No |
| `POST` | `/api/auth/login` | Login & receive Token | No |
| `GET` | `/api/posts` | Fetch feed (supports `?page=1&limit=10`) | No |
| `POST` | `/api/posts` | Create a new post | **Yes** |
| `GET` | `/api/posts/:id` | Get single post details | No |



```