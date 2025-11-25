# Attendance App - Frontend (Mobile)

This is the **mobile frontend** for the Attendance System.
Built using **Expo (React Native)**.

## 1. Dependencies / Prerequisites
- Node.js v18+
- npm or yarn
- Expo CLI

Install Expo CLI:
```bash
npm install -g expo-cli
```

## 2. How to Run Locally

### 2.1 Install Dependencies
```bash
git clone https://github.com/limwlee/attendance-frontend.git
cd attendance-frontend
compose install
```

### 2.2 Start the App
```bash
npx expo start
```

## 3. Backend API List Used by Frontend

### POST /login
Authenticate user.

### POST /clock-in
Create clock‑in record.

### POST /clock-out
Create clock‑out record.

### GET /history
Fetch attendance history.

## 4. Configure Backend URL
Modify:
```
services/api.js
```

## 5. Other Information
- Simple UI for interview assessment.
