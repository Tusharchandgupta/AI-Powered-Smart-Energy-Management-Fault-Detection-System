import { getApp, getApps, initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey:            import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain:        import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  databaseURL:       import.meta.env.VITE_FIREBASE_DATABASE_URL,
  projectId:         import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket:     import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId:             import.meta.env.VITE_FIREBASE_APP_ID,
};

const missingConfig = Object.entries(firebaseConfig)
  .filter(([, value]) => !value)
  .map(([key]) => key);

let app = null;
let database = null;

if (missingConfig.length > 0) {
  console.warn(`Missing Firebase configuration: ${missingConfig.join(", ")}`);
} else {
  try {
    // Vite hot reload can evaluate this module more than once.
    app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
    database = getDatabase(app);
  } catch (error) {
    console.warn("Firebase initialization failed. Showing local fallback data.", error);
  }
}

export { app, database };

// Backward-compatible alias
export { database as db };
export const isFirebaseConfigured = Boolean(database);

export const DATABASE_PATHS = {
  // ── Monitoring (read-only from React, written by ESP32) ──
  transformer:      "monitoring/transformer",
  phases:           "monitoring/phases",
  phaseX:           "monitoring/phases/phaseX",
  phaseY:           "monitoring/phases/phaseY",
  socket:           "monitoring/phases/socket",
  battery:          "monitoring/battery",
  solar:            "monitoring/solar",

  // ── Controls (React writes, ESP32 reads) ──
  controls:         "controls",
  relayX:           "controls/relayX",
  relayY:           "controls/relayY",
  relayLoadX:       "controls/relayLoadX",
  relayLoadY:       "controls/relayLoadY",
  relayMain:        "controls/relayMain",
  autoBalance:      "controls/autoBalance",

  // ── History (for PhaseLoadGraph) ──
  history:          "history",
  historyX:         "history/phaseX",
  historyY:         "history/phaseY",

  // ── Weather (written by backend/Node.js) ──
  weather:          "weather",

  // ── System status (written by ESP32 heartbeat) ──
  system:           "system",
  systemOnline:     "system/online",
  systemLastUpdate: "system/lastUpdate",
  systemIP:         "system/ip",

  // ── Alerts (written by backend or ESP32) ──
  alerts:           "alerts",
};
