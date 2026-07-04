# Energy Monitoring System — Architecture Guide

## 1. What this project does

This dashboard monitors and controls a small energy-management prototype:

1. A single AC supply enters through a transformer master relay.
2. A Peacefair PZEM-004T measures transformer voltage, current, power,
   frequency, power factor, and energy.
3. The supply is divided into Phase X and Phase Y.
4. Each phase has voltage/current sensing and a phase relay.
5. A three-pin socket can receive power from either Phase X or Phase Y through
   two interlocked relays. Only one socket relay may be ON at a time.
6. Automatic balancing compares the phase loads and connects the socket to the
   phase with the lower load.
7. Solar voltage is measured, while solar current and power remain `NA`.
8. Weather data is used to estimate solar generation.
9. An INA219 measures battery voltage, load current, load power, and state of
   charge.
10. A Groq-powered assistant should answer questions using current and
    historical system data.

Phase Z is not part of the current application.

## 2. Technology

- Frontend: React 19, Vite, Tailwind CSS, Framer Motion, Recharts, Axios
- Backend: Node.js, Express, CORS
- Optional/existing integration: Firebase
- Planned hardware connection: ESP32/Arduino over HTTP, MQTT, serial, or a
  database (the exact method must be selected)
- AI: Groq API, called from the backend so the secret key is never exposed

## 3. Folder structure

```text
ENERGY MONITER/
├── PROJECT_ARCHITECTURE.md       # This guide
├── README.md
├── backend/
│   ├── server.js                 # Creates Express server and middleware
│   ├── routes/
│   │   └── api.js                # Maps URLs to controller functions
│   ├── controllers/
│   │   └── dataController.js     # Handles HTTP request/response
│   ├── services/
│   │   ├── dataService.js        # Current mock monitoring data
│   │   └── controlService.js     # Control state, validation, hardware adapter
│   ├── .env                      # Backend secrets; never send or commit it
│   └── package.json
└── frontend/
    ├── src/
    │   ├── main.jsx              # React entry point
    │   ├── App.jsx               # Root component
    │   ├── App.css               # Dashboard-wide compact styling
    │   ├── index.css             # Tailwind and global styling
    │   ├── pages/
    │   │   └── Dashboard.jsx     # Main dashboard layout and component grid
    │   ├── api/
    │   │   └── api.js            # All frontend-to-backend Axios calls
    │   ├── data/
    │   │   └── dummyData.js      # Current frontend demonstration data
    │   ├── firebase/
    │   │   └── firebase.js       # Firebase configuration/integration
    │   └── components/
    │       ├── TransformerCard.jsx
    │       ├── PhaseCard.jsx
    │       ├── LoadBalancer.jsx  # Advanced Control Center
    │       ├── SolarCard.jsx
    │       ├── WeatherCard.jsx
    │       ├── BatteryCard.jsx
    │       ├── PhaseLoadGraph.jsx
    │       ├── AIChat.jsx
    │       ├── AlertCard.jsx
    │       ├── FaultCard.jsx
    │       ├── SystemSummary.jsx
    │       └── shared/
    │           └── UIComponents.jsx
    └── package.json
```

## 4. Application layers

```text
Sensors / Relay Controller
          ↕
backend/services (hardware, database, rules)
          ↕
backend/controllers (validate HTTP input and return output)
          ↕
backend/routes (/api/...)
          ↕
frontend/src/api/api.js
          ↕
React dashboard components
```

Keep this direction. A React component should not talk directly to Firebase,
an ESP32, serial hardware, or Groq.

## 5. Current backend API

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/phase-data` | Read phase measurements |
| GET | `/battery-data` | Read battery/INA219 measurements |
| GET | `/solar-data` | Read solar measurements |
| GET | `/weather-data` | Read weather data |
| GET | `/alerts` | Read system alerts |
| GET | `/controls` | Read current relay/control state |
| PUT | `/controls` | Send a control command |

Control state:

```json
{
  "autoBalance": true,
  "socketPhase": "PHASE X",
  "transformerOff": false,
  "updatedAt": "ISO date"
}
```

Example commands:

```json
{ "autoBalance": true }
{ "socketPhase": "PHASE X" }
{ "socketPhase": "PHASE Y" }
{ "transformerOff": true }
{ "transformerOff": false }
```

The backend automatically disables Auto mode when a phase is selected
manually. It accepts only `PHASE X` and `PHASE Y`.

## 6. Required control and safety logic

These rules must remain true when real hardware is connected:

1. Socket Relay X and Socket Relay Y must never be ON simultaneously.
2. Use break-before-make switching: turn the active socket relay OFF, wait a
   safe interval, and only then turn the other relay ON.
3. Auto mode selects the phase with the lower measured load.
4. Add a minimum load difference (hysteresis) and minimum switching delay to
   prevent rapid relay switching.
5. Manual selection disables Auto mode.
6. Transformer OFF is a master cutoff and must require confirmation in the UI.
7. On communication loss, use a defined safe relay state.
8. Reject commands if sensor values are stale or invalid.
9. Record every command with time, requested action, result, and source.
10. Backend state must be confirmed by hardware feedback; do not treat a sent
    command as proof that a relay changed.

## 7. Important current limitations

- Most monitoring cards still display `frontend/src/data/dummyData.js`.
- `backend/services/dataService.js` also returns mock data.
- Control state is stored in backend memory and resets when the server restarts.
- `applyToHardware()` in `backend/services/controlService.js` is the prepared
  hardware integration point, but it does not yet operate physical relays.
- Groq chat is not yet connected to live database/system context.
- Weather and Firebase configuration must use environment variables.

Do not let an AI claim the physical relay is connected until
`applyToHardware()` is implemented and relay feedback is tested.

## 8. Recommended next implementation order

1. Decide the controller and communication protocol: ESP32 HTTP, MQTT, serial,
   or Firebase.
2. Define one normalized sensor payload shared by hardware and backend.
3. Replace `dataService.js` mock values with live readings.
4. Make `Dashboard.jsx` fetch monitoring APIs instead of `dummyData.js`.
5. Implement interlocked relay commands in `applyToHardware()`.
6. Add persistent history storage and connect the load graph.
7. Connect a weather API and calculate solar prediction.
8. Connect Groq from the backend with current readings and history as context.
9. Add authentication before exposing control endpoints on a network.
10. Test relay failure, stale sensor values, lost connection, and restart cases.

## 9. Prompt to give another AI

Copy the following and add your exact request below it:

```text
I have a React/Vite frontend and Node/Express backend energy-monitoring
project. Read PROJECT_ARCHITECTURE.md before changing anything.

System:
- One incoming AC supply is measured by a Peacefair PZEM-004T.
- A master relay turns the transformer supply ON/OFF.
- The supply splits into Phase X and Phase Y. Each has voltage/current sensing
  and a relay.
- A socket is fed through two interlocked relays: Phase X or Phase Y, never
  both.
- Auto balance must connect the socket to the lower-load phase using
  break-before-make switching, hysteresis, a switching delay, stale-data
  checks, and hardware feedback.
- Solar has voltage sensing only; current and power must display NA.
- Weather data provides solar prediction.
- INA219 provides battery/load measurements.
- Groq must be called only by the backend and should answer from live and
  historical data.
- Phase Z does not exist in the current UI.

Architecture rules:
- React components call only frontend/src/api/api.js.
- api.js calls Express endpoints.
- Routes call controllers, controllers call services.
- Hardware/database/Groq secrets and logic stay in backend services.
- Never put API keys in React.
- Preserve TransformerCard.jsx and PhaseCard.jsx unless I explicitly ask.
- Never allow both socket relays ON simultaneously.
- Do not claim hardware is connected unless physical command and feedback are
  implemented and tested.
- Keep the UI compact and responsive.
- After changes, run backend syntax checks and npm run build in frontend.

My hardware/controller and communication protocol:
[WRITE ESP32/ARDUINO AND HTTP/MQTT/SERIAL/FIREBASE HERE]

My requested task:
[WRITE THE CHANGE YOU WANT HERE]

Before coding, inspect the relevant existing files. Then implement the change,
explain exactly what is real versus simulated, list edited files, API changes,
required environment variables, wiring assumptions, and tests performed.
```

## 10. Information to provide when asking for hardware integration

Give the AI all of these:

- Controller model (for example ESP32 DevKit V1)
- Communication method (HTTP, MQTT, serial, Firebase)
- Relay module type and whether it is active-HIGH or active-LOW
- GPIO pin for transformer relay
- GPIO pins for Phase X and Phase Y relays
- GPIO pins for Socket X and Socket Y relays
- PZEM model/version and UART pins
- Voltage/current sensor models and pins
- INA219 I2C address and SDA/SCL pins
- Sensor update interval
- Safe relay state after reboot or connection loss
- Backend/controller IP addresses or MQTT broker details
- A sample JSON message currently sent by the controller

Never publish Wi-Fi passwords, Groq keys, Firebase private keys, or MQTT
passwords in chat. Put secrets in `.env` and share only the variable names.
