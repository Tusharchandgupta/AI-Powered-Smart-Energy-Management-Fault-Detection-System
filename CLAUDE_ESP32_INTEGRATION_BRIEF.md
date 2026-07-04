# Claude ESP32 / Arduino Integration Brief

Use this file as the main context when asking Claude to generate ESP32 Arduino code for this project.

This brief is based on the current React frontend and Express backend code in this repository. The dashboard is primarily wired for Firebase Realtime Database. The Express backend currently provides mock REST API data and an in-memory control service; it is not yet the live hardware bridge.

Do not paste Wi-Fi passwords, Firebase private keys, Groq keys, or other secrets into Claude. Use placeholders and environment variables.

## 1. Project summary

Project name: AI-Powered Smart Energy Management and Fault Detection System

Main goal:

- ESP32 reads electrical sensors.
- ESP32 writes live monitoring data to Firebase Realtime Database.
- React frontend reads Firebase live data and displays dashboard cards.
- React frontend writes control booleans to Firebase.
- ESP32 listens to those control booleans and drives relays safely.
- Backend can later be used for REST APIs, weather, AI/Groq, logging, and hardware abstraction.

## 2. Current folder structure

```text
ENERGY MONITER/
+-- package.json
+-- scripts/
|   +-- start-dev.js
+-- frontend/
|   +-- package.json
|   +-- .env.local
|   +-- src/
|       +-- main.jsx
|       +-- App.jsx
|       +-- pages/
|       |   +-- Dashboard.jsx
|       +-- firebase/
|       |   +-- firebase.js
|       +-- hooks/
|       |   +-- useFirebaseData.js
|       +-- data/
|       |   +-- dummyData.js
|       +-- components/
|           +-- Header.jsx
|           +-- TransformerCard.jsx
|           +-- PhaseCard.jsx
|           +-- LoadBalancer.jsx
|           +-- SolarCard.jsx
|           +-- WeatherCard.jsx
|           +-- BatteryCard.jsx
|           +-- PhaseLoadGraph.jsx
|           +-- AIChat.jsx
|           +-- AlertCard.jsx
|           +-- FaultCard.jsx
|           +-- SystemSummary.jsx
|           +-- shared/
|               +-- UIComponents.jsx
+-- backend/
    +-- package.json
    +-- server.js
    +-- routes/
    |   +-- api.js
    +-- controllers/
    |   +-- dataController.js
    +-- services/
        +-- dataService.js
        +-- controlService.js
```

## 3. Important source files Claude should understand

Frontend:

- `frontend/src/firebase/firebase.js`
  - Defines Firebase config and `DATABASE_PATHS`.
  - Paths under `monitoring/*` are intended to be written by ESP32.
  - Paths under `controls/*` are written by React and read by ESP32.
- `frontend/src/hooks/useFirebaseData.js`
  - Subscribes to these top-level Firebase paths:
    - `monitoring`
    - `controls`
    - `weather`
    - `history`
    - `system`
  - Provides fallback demo data when Firebase is missing/empty.
- `frontend/src/pages/Dashboard.jsx`
  - Reads `monitoring`, `controls`, `weather`, `history`, and `system`.
  - Builds Phase X and Phase Y cards.
- `frontend/src/components/PhaseCard.jsx`
  - Writes relay control booleans to:
    - `/controls/relayX`
    - `/controls/relayY`
- `frontend/src/components/LoadBalancer.jsx`
  - Writes load-balancing controls to:
    - `/controls/autoBalance`
    - `/controls/relayLoadX`
    - `/controls/relayLoadY`

Backend:

- `backend/server.js`
  - Express app on port `5000`.
- `backend/routes/api.js`
  - Routes mock API endpoints.
- `backend/services/dataService.js`
  - Current mock sensor data.
- `backend/services/controlService.js`
  - Current in-memory control state.
  - Has `applyToHardware()` placeholder, but no real hardware is connected here yet.

## 4. Firebase Realtime Database paths

These are defined in `frontend/src/firebase/firebase.js`.

```js
const DATABASE_PATHS = {
  transformer:      "monitoring/transformer",
  phases:           "monitoring/phases",
  phaseX:           "monitoring/phases/phaseX",
  phaseY:           "monitoring/phases/phaseY",
  socket:           "monitoring/phases/socket",
  battery:          "monitoring/battery",
  solar:            "monitoring/solar",

  controls:         "controls",
  relayX:           "controls/relayX",
  relayY:           "controls/relayY",
  relayLoadX:       "controls/relayLoadX",
  relayLoadY:       "controls/relayLoadY",
  relayMain:        "controls/relayMain",
  autoBalance:      "controls/autoBalance",

  history:          "history",
  historyX:         "history/phaseX",
  historyY:         "history/phaseY",

  weather:          "weather",

  system:           "system",
  systemOnline:     "system/online",
  systemLastUpdate: "system/lastUpdate",
  systemIP:         "system/ip",

  alerts:           "alerts",
};
```

## 5. Exact Firebase data contract for ESP32

Claude should generate ESP32 code that writes this shape.

Use numbers for sensor values, not strings with units. The React UI adds units itself.

### 5.1 `monitoring/transformer`

Written by ESP32 from PZEM-004T or equivalent transformer meter.

```json
{
  "status": true,
  "voltage": 228.4,
  "current": 1.82,
  "power": 410.0,
  "frequency": 50.02,
  "pf": 0.98,
  "energy": 1.23,
  "updatedAt": 1710000000000
}
```

Field meanings:

- `status`: boolean, true if sensor reading is valid and transformer/main supply is available.
- `voltage`: AC voltage in volts.
- `current`: AC current in amps.
- `power`: active power in watts.
- `frequency`: grid frequency in Hz.
- `pf`: power factor.
- `energy`: cumulative or daily energy in kWh.
- `updatedAt`: Unix epoch milliseconds.

### 5.2 `monitoring/phases/phaseX`

Written by ESP32.

```json
{
  "voltage": 227.6,
  "current": 0.82,
  "load": 178.0,
  "power": 186.0,
  "relay": true,
  "status": "ACTIVE",
  "updatedAt": 1710000000000
}
```

### 5.3 `monitoring/phases/phaseY`

Written by ESP32.

```json
{
  "voltage": 224.3,
  "current": 1.40,
  "load": 310.0,
  "power": 314.0,
  "relay": true,
  "status": "ACTIVE",
  "updatedAt": 1710000000000
}
```

Phase field meanings:

- `voltage`: volts.
- `current`: amps.
- `load`: watts or load estimate used for balancing.
- `power`: watts.
- `relay`: actual relay feedback/state if available; otherwise commanded state.
- `status`: `"ACTIVE"`, `"INACTIVE"`, `"WARNING"`, or `"FAULT"`.
- `updatedAt`: Unix epoch milliseconds.

### 5.4 `monitoring/phases/socket`

Written by ESP32.

```json
{
  "connectedTo": "PHASE_X",
  "current": 0.82,
  "power": 186.0,
  "relayLoadX": true,
  "relayLoadY": false,
  "updatedAt": 1710000000000
}
```

Important:

- `connectedTo` should be exactly `"PHASE_X"`, `"PHASE_Y"`, or `"NONE"`.
- `relayLoadX` and `relayLoadY` must never both be true.

### 5.5 `monitoring/battery`

Written by ESP32 from INA219 or equivalent.

```json
{
  "soc": 82,
  "voltage": 4.12,
  "current": 280.0,
  "power": 1.15,
  "shunt": 12.0,
  "status": "Good",
  "updatedAt": 1710000000000
}
```

Field meanings:

- `soc`: battery percentage, 0 to 100.
- `voltage`: volts.
- `current`: milliamps if using current dashboard labels.
- `power`: watts.
- `shunt`: millivolts.
- `status`: `"Excellent"`, `"Good"`, `"Fair"`, `"Low"`, or `"FAULT"`.

### 5.6 `monitoring/solar`

Written by ESP32. Current UI expects voltage; solar current and power may be unavailable.

```json
{
  "voltage": 22.8,
  "status": "Good",
  "prediction": 78,
  "updatedAt": 1710000000000
}
```

If solar current/power sensors are not installed, do not fake them. Leave them absent or use `null`.

### 5.7 `system`

Written by ESP32 as heartbeat/status.

```json
{
  "online": true,
  "heartbeat": 1710000000000,
  "lastUpdate": 1710000000000,
  "ip": "192.168.1.50",
  "wifiRssi": -45,
  "firmware": "energy-esp32-v1.0.0"
}
```

Important:

- `heartbeat` should be Unix epoch milliseconds.
- The React header treats the device as online only when `online === true` and the heartbeat is fresh.
- Update `heartbeat` every 2-5 seconds.

### 5.8 `history/phaseX` and `history/phaseY`

Optional but useful for graphing.

Recommended simple format:

```json
{
  "1710000000000": 186.0,
  "1710000005000": 190.0
}
```

Or, if Claude chooses array format, it must also update the React graph later. The safest current Firebase format is key-by-timestamp object.

### 5.9 `alerts`

Optional. ESP32 or backend can push alerts.

```json
{
  "1710000000000": {
    "type": "warning",
    "message": "Phase imbalance detected",
    "timestamp": "2026-06-29T01:55:00.000Z",
    "source": "esp32"
  }
}
```

Use `type` values:

- `"info"`
- `"success"`
- `"warning"`
- `"error"`

## 6. Firebase controls ESP32 must read

React writes these booleans:

```json
{
  "autoBalance": true,
  "relayX": true,
  "relayY": true,
  "relayLoadX": true,
  "relayLoadY": false,
  "relayMain": true
}
```

Exact meanings:

- `controls/relayMain`
  - Master transformer/supply relay.
  - `true` means main supply ON.
  - `false` means main supply OFF.
- `controls/relayX`
  - Phase X relay command.
  - `true` means Phase X relay ON.
- `controls/relayY`
  - Phase Y relay command.
  - `true` means Phase Y relay ON.
- `controls/relayLoadX`
  - Socket/load connected to Phase X.
- `controls/relayLoadY`
  - Socket/load connected to Phase Y.
- `controls/autoBalance`
  - If true, ESP32 should choose lower-load phase automatically.
  - If false, ESP32 should obey manual `relayLoadX` / `relayLoadY`.

## 7. Mandatory relay safety rules

Claude must implement these in ESP32 code:

1. Socket relay X and socket relay Y must never be ON at the same time.
2. Use break-before-make switching:
   - turn both socket relays OFF,
   - wait at least 300-1000 ms,
   - turn only the selected socket relay ON.
3. If `relayMain` is false, turn all output relays OFF.
4. On boot, start in a safe state:
   - all relays OFF until Firebase values are read and valid.
5. If Firebase/Wi-Fi disconnects for more than a configured timeout:
   - turn socket relays OFF,
   - optionally keep phase relays OFF or follow a chosen safe policy.
6. In Auto Balance mode:
   - compare `phaseX.load` and `phaseY.load`.
   - connect socket to lower-load phase.
   - use hysteresis, for example switch only if load difference is greater than 50 W.
   - use minimum switch interval, for example 10 seconds.
7. Do not switch if sensor values are stale.
8. Publish actual relay states back to Firebase after applying commands.
9. If relay feedback pins exist, publish feedback state, not just command state.
10. Never fake sensor values in production code; if a sensor read fails, publish a fault status or null.

## 8. Suggested ESP32 pin configuration placeholders

Claude should ask the user to confirm pins, or use this clearly marked placeholder mapping:

```cpp
// Relay outputs
const int PIN_RELAY_MAIN   = 25;
const int PIN_RELAY_X      = 26;
const int PIN_RELAY_Y      = 27;
const int PIN_RELAY_LOAD_X = 32;
const int PIN_RELAY_LOAD_Y = 33;

// I2C for INA219
const int PIN_I2C_SDA = 21;
const int PIN_I2C_SCL = 22;

// PZEM-004T UART
const int PIN_PZEM_RX = 16; // ESP32 RX connected to PZEM TX
const int PIN_PZEM_TX = 17; // ESP32 TX connected to PZEM RX

// Analog sensors, if used
const int PIN_SOLAR_VOLTAGE = 34;
const int PIN_PHASE_X_SENSOR = 35;
const int PIN_PHASE_Y_SENSOR = 36;
```

Relay modules may be active LOW. Claude must include this setting:

```cpp
const bool RELAY_ACTIVE_LOW = true;
```

and a safe relay write function:

```cpp
void writeRelay(int pin, bool on) {
  digitalWrite(pin, RELAY_ACTIVE_LOW ? !on : on);
}
```

## 9. Recommended Arduino libraries

Claude can generate code for Arduino IDE or PlatformIO using:

- `WiFi.h`
- `Firebase_ESP_Client` by Mobizt
- `addons/TokenHelper.h`
- `addons/RTDBHelper.h`
- `PZEM004Tv30.h`
- `Adafruit_INA219.h`
- `Wire.h`

If the user cannot use Firebase client libraries, fallback options:

- ESP32 HTTPS REST calls to Firebase Realtime Database REST API.
- MQTT broker between ESP32 and backend.
- ESP32 HTTP POST to Express backend.

For this current project, Firebase RTDB is the best fit because the frontend already listens to Firebase paths.

## 10. ESP32 firmware behavior Claude should generate

The firmware should include these modules/functions:

```text
setup()
  - initialize Serial
  - configure relay GPIO pins
  - set all relays OFF
  - initialize Wi-Fi
  - initialize Firebase
  - initialize PZEM and INA219
  - publish boot status

loop()
  - maintain Wi-Fi/Firebase connection
  - read control values from /controls
  - read sensors on interval
  - apply relay logic safely
  - publish monitoring values
  - publish heartbeat
  - publish alerts/faults if needed
```

Required helper functions:

```text
connectWiFi()
initFirebase()
readControlsFromFirebase()
readPzemTransformer()
readBatteryIna219()
readPhaseSensors()
readSolarVoltage()
applyRelayCommandsSafely()
applySocketPhaseBreakBeforeMake(targetPhase)
runAutoBalance()
publishMonitoring()
publishSystemHeartbeat()
publishAlert(type, message)
allRelaysOff()
writeRelay(pin, on)
isSensorDataFresh()
```

## 11. Exact prompt to give Claude

Copy this prompt into Claude along with this file.

```text
You are generating ESP32 Arduino firmware for my existing React/Vite + Firebase + Express energy monitoring project.

First read and follow CLAUDE_ESP32_INTEGRATION_BRIEF.md exactly.

My current app expects Firebase Realtime Database paths:
- monitoring/transformer
- monitoring/phases/phaseX
- monitoring/phases/phaseY
- monitoring/phases/socket
- monitoring/battery
- monitoring/solar
- controls/relayX
- controls/relayY
- controls/relayLoadX
- controls/relayLoadY
- controls/relayMain
- controls/autoBalance
- system
- history/phaseX
- history/phaseY
- alerts

Generate precise ESP32 Arduino code that:
1. Connects ESP32 to Wi-Fi.
2. Connects ESP32 to Firebase Realtime Database.
3. Reads PZEM-004T transformer readings.
4. Reads INA219 battery readings.
5. Reads solar voltage from an analog input.
6. Reads or calculates Phase X and Phase Y voltage/current/load/power.
7. Writes numeric sensor values to the exact Firebase JSON schema in the brief.
8. Reads /controls booleans from Firebase.
9. Drives relays safely.
10. Never allows relayLoadX and relayLoadY to be ON together.
11. Uses break-before-make switching with a delay.
12. Implements autoBalance with hysteresis and minimum switch interval.
13. Publishes system heartbeat every few seconds.
14. Publishes actual relay states back to monitoring/phases and monitoring/phases/socket.
15. Has clear placeholders for Wi-Fi SSID/password, Firebase API key, database URL, and user email/password if needed.
16. Has clear pin constants and RELAY_ACTIVE_LOW setting.
17. Does not fake production sensor values. If a sensor read fails, publish null/fault status.

Use Arduino IDE compatible code unless I ask for PlatformIO.

Before giving the code, list:
- exact libraries I must install,
- exact wiring assumptions,
- Firebase rules required for testing,
- every placeholder I must replace,
- safety warnings for relay mains voltage.

My hardware:
- Board: ESP32 DevKit V1
- Transformer meter: PZEM-004T v3
- Battery sensor: INA219
- Solar sensor: analog voltage divider
- Relay module: [ACTIVE LOW or ACTIVE HIGH - ask me if unknown]
- Relay pins: [ask me if unknown]
- PZEM UART pins: [ask me if unknown]
- INA219 I2C pins: [ask me if unknown]

If any pin or relay active mode is missing, ask me before finalizing the exact code.
```

## 12. Minimal Firebase rules for local testing only

For quick local testing, Claude may suggest permissive rules like this, but only temporarily:

```json
{
  "rules": {
    ".read": true,
    ".write": true
  }
}
```

For a real project, do not leave rules open. Use authenticated users and restrict writes.

## 13. Frontend/backend notes for Claude

- The frontend currently runs at `http://localhost:5173`.
- The backend currently runs at `http://localhost:5000`.
- Root command starts both:

```bash
npm run dev
```

- The frontend build command is:

```bash
npm run build
```

- React already has Firebase config variables in `frontend/.env.local`.
- The backend `.env` currently appears empty.
- Express API is not the primary live data path yet.
- If Claude wants to move hardware through backend instead of Firebase, it must update frontend hooks/API usage too. Otherwise use Firebase.

## 14. Real vs simulated status

Real/current:

- React dashboard UI exists.
- Firebase frontend config exists.
- Frontend reads Firebase paths via `useFirebaseData.js`.
- Frontend writes controls to Firebase.
- Express backend starts and returns mock data.

Simulated/not real yet:

- ESP32 firmware is not present in this repo.
- Physical relay logic is not implemented in backend.
- Backend `applyToHardware()` is only a placeholder.
- Sensor data currently falls back to demo data when Firebase is empty.
- Weather/AI/Groq are not live hardware dependencies for ESP32 firmware.

Claude must not claim hardware is working until the generated firmware is flashed and tested.
