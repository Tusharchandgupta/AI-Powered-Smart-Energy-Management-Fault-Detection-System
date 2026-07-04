# AI-Powered Smart Energy Management & Fault Detection

## Overview
This project is a futuristic smart energy dashboard built with React, Vite, Tailwind CSS, Recharts, Axios, and Express.

## Project Structure

```
smart-energy-management/
├── frontend/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Header.jsx
│   │   │   ├── PhaseCard.jsx
│   │   │   ├── ColonyCard.jsx
│   │   │   ├── BatteryCard.jsx
│   │   │   ├── SolarCard.jsx
│   │   │   ├── WeatherCard.jsx
│   │   │   ├── PredictionCard.jsx
│   │   │   ├── AlertCard.jsx
│   │   │   ├── AIChat.jsx
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   ├── api/
│   │   │   ├── api.js
│   │   ├── firebase/
│   │   │   ├── firebase.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   ├── index.css
├── backend/
│   ├── routes/
│   │   ├── api.js
│   ├── controllers/
│   │   ├── dataController.js
│   ├── services/
│   │   ├── dataService.js
│   ├── server.js
├── README.md
```

## Setup

### Frontend

```bash
cd frontend
npm install
npm run dev
```

Your app will be available at `http://localhost:3000`.

### Backend

```bash
cd backend
npm install
npm run dev
```

The backend API listens on `http://localhost:5000`.

## Firebase

Update `frontend/src/firebase/firebase.js` with your Firebase configuration values:

```js
const firebaseConfig = {
  apiKey: 'YOUR_FIREBASE_API_KEY',
  authDomain: 'YOUR_FIREBASE_AUTH_DOMAIN',
  projectId: 'YOUR_FIREBASE_PROJECT_ID',
  storageBucket: 'YOUR_FIREBASE_STORAGE_BUCKET',
  messagingSenderId: 'YOUR_FIREBASE_MESSAGING_SENDER_ID',
  appId: 'YOUR_FIREBASE_APP_ID',
};
```

## API Endpoints

- `GET /api/phase-data`
- `GET /api/battery-data`
- `GET /api/solar-data`
- `GET /api/weather-data`
- `GET /api/alerts`

## Notes

- The frontend includes a polished dashboard UI and responsive card layout.
- The backend returns dummy JSON data for easy local development.
- Replace Firebase placeholder values with your own project credentials.
