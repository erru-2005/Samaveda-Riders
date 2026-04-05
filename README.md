# Samaveda-Riders

A robust ride-sharing platform comprising a mobile app (User & Driver), a server, and a real-time socket communication service.

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (Recommended: [v20.x or higher](https://nodejs.org/))
- **npm** (Included with Node.js)
- **Expo CLI** (`npm install -g expo-cli`)
- **Git** ([Download Git](https://git-scm.com/downloads))

---

## 📂 Project Structure

- `/server`: Node.js, Express, and TypeScript backend.
- `/socket`: Socket.io service for real-time tracking and communication.
- `/user`: React Native (Expo) app for riders.
- `/driver`: React Native (Expo) app for drivers.

---

## ⚙️ Installation & Setup

Locally clone the repository:
```bash
git clone https://github.com/erru-2005/Samaveda-Riders.git
cd Samaveda-Riders
```

For each directory (`server`, `socket`, `user`, `driver`), install the dependencies:

```bash
cd server && npm install
cd ../socket && npm install
cd ../user && npm install
cd ../driver && npm install
```

---

## 🏃 Running the Project

Follow this sequence to start the services:

### 1. Server (Backend)
```bash
cd server
npm run dev
```
*Runs on port 5000*

### 2. Socket (Real-time)
```bash
cd socket
npx nodemon
```
*Runs on port 3000*

### 3. User App
```bash
cd user
npm start
```
*Runs on port 8081*

### 4. Driver App
```bash
cd driver
npm start
```
*Runs on port 8082*

---

## 🔑 Environment Variables

Each folder require a `.env` file. Refer to the existing `.env.example` (if any) or ensure you have the following keys:

- **Server**: `PORT`, `MONGO_URL`, `JWT_SECRET`, etc.
- **User/Driver**: `EXPO_PUBLIC_SERVER_URI`, `EXPO_PUBLIC_WS_URI`, `EXPO_PUBLIC_GOOGLE_CLOUD_API_KEY`.

---

## 🛠 Prerequisites Details

| Tool | Version (Tested on) | Link |
| :--- | :--- | :--- |
| Node.js | v20.12.0+ | [Download](https://nodejs.org/en/download/) |
| Git | v2.x | [Download](https://git-scm.com/downloads) |
| Expo Go | Latest (Mobile App Store) | [iOS/Android](https://expo.dev/expo-go) |

---

## 🤝 Contributing

Contributions are welcome! Please follow the contribution guidelines.

---

## 📄 License

Internal Project. All Rights Reserved.
