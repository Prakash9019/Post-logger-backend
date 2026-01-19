Here is the final, ready-to-copy `README.md` file.

```markdown
# LinkedIn-Style Post Logger (MERN Stack + React Native Expo)

A full-stack mobile application designed to mimic LinkedIn's core functionality. It allows users to log professional updates, view a global feed with infinite scrolling, and manage their profiles in multiple languages (English, Hindi, Telugu).

**Built with:** MongoDB, Express.js, React Native (Expo Router), and Node.js.

---

## 🚀 Features

### **Frontend (Mobile App)**
* **Authentication:** Secure Login & Sign Up with JWT token management.
* **Feed:** "LinkedIn-style" scrolling feed with **pagination** (infinite scroll) and pull-to-refresh.
* **Post Creation:** Create text-based posts with tags.
* **Multilingual Support:** Instant switching between **English, Hindi, and Telugu**.
* **Profile:** View user details, logout functionality, and language settings.
* **UI/UX:** **Animated Splash Screen**, clean styling, loading indicators, and tab-based navigation.

### **Backend (API)**
* **RESTful API:** Robust Node.js & Express structure.
* **Database:** MongoDB (Mongoose) schemas for Users and Posts.
* **Security:** Password hashing (`bcryptjs`) and JWT Authentication middleware.
* **Performance:** Pagination support for the feed endpoint (`limit` & `page` queries).

---

## 🛠 Tech Stack

**Frontend:**
* React Native (Expo Router)
* Axios (Network requests)
* AsyncStorage (Local data persistence)
* React Native Safe Area Context
* Expo Vector Icons (Ionicons)

**Backend:**
* Node.js & Express.js
* MongoDB (Mongoose)
* JsonWebToken (JWT) & Bcryptjs
* Cors & Dotenv

---

## 📂 Project Structure

```text
PostLogger/
├── backend/                 # Node.js API
│   ├── models/              # Database Schemas (User, Post)
│   ├── routes/              # API Routes (Auth, Posts)
│   ├── middleware/          # Auth Middleware
│   ├── .env                 # Environment variables
│   └── server.js            # Entry point
│
├── ClientApp/               # React Native Expo App
│   ├── app/                 # Expo Router Screens
│   │   ├── (tabs)/          # Main Tab Navigation (Feed, Profile)
│   │   ├── _layout.tsx      # Root Layout & Splash Logic
│   │   ├── index.tsx        # Login/Signup Screen
│   │   ├── create.tsx       # Post Creation Screen
│   │   └── post-detail.tsx  # Post Details Screen
│   ├── src/
│   │   ├── components/      # Reusable UI (AnimatedSplash)
│   │   ├── context/         # Global State (Auth, Language)
│   │   └── utils/           # API Config & Translations
│   └── package.json

```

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
cd ClientApp

```


2. Install dependencies:
```bash
npm install

```


3. **⚠️ CRITICAL: Configure API URL**
Open `src/utils/api.js` and set the `baseURL` correctly based on your testing environment:
* **Android Emulator:** Use `http://10.0.2.2:5000/api`
* **iOS Simulator:** Use `http://localhost:5000/api`
* **Physical Device:** Use your computer's local IP address (e.g., `http://192.168.1.5:5000/api`).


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

---

## 🐞 Troubleshooting

**"Network Error" or API calls failing?**

1. Ensure your Backend server is running (`node server.js`).
2. Check the `baseURL` in `src/utils/api.js`. If you are using a physical phone, `localhost` will **not** work. You must use your computer's IP address.
3. Ensure your phone and computer are on the same Wi-Fi network.

---

## 👤 Author

**Post Logger Project** - Built with the MERN Stack.

```

```