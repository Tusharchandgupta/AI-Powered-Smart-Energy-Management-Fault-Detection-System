# AI-Powered Smart Energy Management & Fault Detection System

A production-ready IoT dashboard for real-time energy monitoring, predictive analytics, and intelligent load balancing.

## 🎯 Project Overview

This system monitors and manages distributed energy resources across multiple phases with:
- Real-time transformer monitoring (PZEM-004T)
- Three-phase load monitoring and balancing
- Solar generation tracking
- Battery backup management (INA219)
- Weather-aware predictions
- AI-powered assistant (Groq API)
- Intelligent fault detection

## 🏗️ Architecture

### Frontend Stack
- **Framework**: React 19 with Vite
- **Styling**: Tailwind CSS + Custom animations
- **Animations**: Framer Motion
- **Charts**: Recharts
- **UI Icons**: React Icons
- **State Management**: React Hooks (Context ready)
- **API Client**: Axios
- **Backend**: Firebase / REST API ready

### Tech Stack Specification
```
React 19.2.6
Vite 5.3.4
Tailwind CSS 3.4.3
Framer Motion 10.16.4
Recharts 2.8.0
Axios 1.5.0
Firebase 10.6.0
```

## 📁 Project Structure

```
ENERGY MONITER/
├── frontend/                  # React Vite application
│   ├── src/
│   │   ├── components/       # All React components
│   │   │   ├── shared/
│   │   │   │   └── UIComponents.jsx       # 8 reusable UI components
│   │   │   ├── Header.jsx                 # Navigation header
│   │   │   ├── OverviewCard.jsx          # Statistics overview
│   │   │   ├── TransformerCard.jsx       # Transformer data
│   │   │   ├── PhaseCard.jsx             # Phase monitoring
│   │   │   ├── LoadBalancer.jsx          # Load balancing control
│   │   │   ├── SolarCard.jsx             # Solar panel data
│   │   │   ├── WeatherCard.jsx           # Weather information
│   │   │   ├── BatteryCard.jsx           # Battery status
│   │   │   ├── PhaseLoadGraph.jsx        # Load trend chart
│   │   │   ├── AIChat.jsx                # AI assistant
│   │   │   ├── AlertCard.jsx             # System alerts
│   │   │   ├── FaultCard.jsx             # Fault detection
│   │   │   └── SystemSummary.jsx         # System overview
│   │   ├── data/
│   │   │   └── dummyData.js              # Sample data structure
│   │   ├── pages/
│   │   │   └── Dashboard.jsx              # Main dashboard page
│   │   ├── App.jsx                       # Root component
│   │   ├── App.css                       # Global styles
│   │   ├── main.jsx                      # Entry point
│   │   └── index.css                     # Base styles
│   ├── public/                           # Static assets
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── eslint.config.js
│   └── COMPONENT_DOCS.md
│
├── backend/                   # Node.js/Express API (optional)
│   ├── server.js
│   ├── package.json
│   ├── config/
│   ├── controllers/
│   ├── routes/
│   └── services/
│
├── package.json              # Root package.json
└── README.md                 # This file
```

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm/yarn
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Installation

1. **Clone the repository**
   ```bash
   cd ENERGY\ MONITER
   ```

2. **Install frontend dependencies**
   ```bash
   cd frontend
   npm install
   ```

3. **Install backend dependencies** (optional)
   ```bash
   cd ../backend
   npm install
   ```

### Development

**Start frontend development server:**
```bash
cd frontend
npm run dev
```

The dashboard will be available at `http://localhost:5173`

**Build for production:**
```bash
npm run build
```

**Preview production build:**
```bash
npm run preview
```

## 📊 Dashboard Sections

### 1. **Header Section**
- System title and subtitle
- Current date and time (live)
- System status indicator
- WiFi signal strength
- Uptime counter

### 2. **Overview Cards** (5 cards)
- System Health Index (0-100%)
- Total Load (Watts)
- Active Phases (2/3)
- Energy Consumption Today (kWh)
- Grid Frequency & Power Factor

### 3. **Transformer + Phase Monitoring**
- **Transformer Card**: Voltage, Current, Power, Frequency, Energy
- **Phase X Card**: Voltage, Current, Load, Power, Relay status
- **Phase Y Card**: Voltage, Current, Load, Power, Relay status
- **Phase Z Card**: Inactive/Greyed out

### 4. **Load Balancing Engine**
- Auto-balance toggle
- Phase load comparison
- Animated flow visualization
- Manual transfer controls
- Load balancing history

### 5. **Solar + Weather Monitoring**
- **Solar Card**: Voltage, Current, Power, Status, Prediction gauge
- **Weather Card**: Temperature, Humidity, Wind, Rain probability, Sunrise/Sunset

### 6. **Battery + Graph + AI**
- **Battery Card**: Voltage, Current, Power, Temperature, SOC%, Remaining time
- **Load Graph**: 24-hour phase load trends with Recharts
- **AI Chat**: Groq-powered assistant for system queries

### 7. **Bottom Alerts & Summary**
- **Recent Alerts**: Latest system notifications
- **System Summary**: Key performance metrics
- **Fault Detection**: Active fault indicators and counts

## 🎨 Design System

### Color Palette
```
Primary Cyan:    #00d9ff
Primary Purple:  #a020f0
Success Green:   #10b981
Warning Yellow:  #fbbf24
Error Red:       #ef4444
Base Dark:       #0f172a (slate-950)
```

### Component Hierarchy
```
Dashboard (Page)
├── Header
├── OverviewCard
├── [Section Cards]
│   ├── TransformerCard + PhaseCards
│   ├── LoadBalancer + SolarCard + WeatherCard
│   ├── BatteryCard + PhaseLoadGraph + AIChat
│   └── AlertCard + SystemSummary + FaultCard
└── Footer
```

## 🔌 Data Integration

### Dummy Data Structure
All sample data is in `src/data/dummyData.js`:
- `transformerData` - PZEM-004T readings
- `phasesData` - Phase X, Y, Z data
- `loadBalancingData` - Load distribution
- `solarData` - Solar panel metrics
- `weatherData` - Weather information
- `batteryData` - INA219 readings
- `phaseLoadHistory` - 24-hour trends
- `recentAlerts` - System alerts
- `faultDetection` - Fault status

### Connecting to Real Backend

**Option 1: REST API**
```javascript
// In components, replace dummy data with API calls
useEffect(() => {
  axios.get('/api/transformer')
    .then(res => setTransformerData(res.data))
    .catch(err => console.error(err));
}, []);
```

**Option 2: WebSocket (Real-time)**
```javascript
const ws = new WebSocket('ws://your-server:8080');
ws.onmessage = (event) => {
  const data = JSON.parse(event.data);
  // Update component state
};
```

**Option 3: Firebase**
```javascript
import { getDatabase, ref, onValue } from 'firebase/database';

const database = getDatabase();
const dbRef = ref(database, 'transformer');
onValue(dbRef, (snapshot) => {
  setTransformerData(snapshot.val());
});
```

## 🔧 API Endpoints (Expected)

### Transformer
```
GET /api/transformer - Get current readings
POST /api/transformer/relay - Toggle relay
```

### Phases
```
GET /api/phases - Get all phase data
POST /api/phases/{phaseId}/relay - Control relay
```

### Load Balancing
```
GET /api/load-balancing/status
POST /api/load-balancing/toggle
POST /api/load-balancing/transfer
```

### Solar
```
GET /api/solar - Current generation
GET /api/solar/prediction - Generation forecast
```

### Battery
```
GET /api/battery - Current status
POST /api/battery/charge - Charging commands
```

### Weather
```
GET /api/weather - Current weather
GET /api/weather/forecast - Forecast data
```

### AI Chat
```
POST /api/ai-chat - Send message to Groq API
```

### Alerts & Faults
```
GET /api/alerts - Recent alerts
GET /api/faults - Active faults
POST /api/alerts/acknowledge - Mark alert as read
```

## 🎯 Component Props Reference

### GlassCard
```jsx
<GlassCard glow={true} delay={0.1} className="">
  Content
</GlassCard>
```

### PhaseCard
```jsx
<PhaseCard 
  phase={{
    name: "PHASE X",
    voltage: 227.6,
    current: 0.82,
    // ... other fields
  }}
  isInactive={false}
/>
```

### StatusBadge
```jsx
<StatusBadge status="ACTIVE" size="md" />
// Status options: ACTIVE, INACTIVE, CRITICAL, WARNING, GOOD, EXCELLENT
```

### LoadBalancingEngine
```jsx
<LoadBalancingEngine 
  data={{
    autoBalanceEnabled: true,
    phaseLoads: { "PHASE X": 178, "PHASE Y": 310 },
    // ... other fields
  }}
/>
```

## 📱 Responsive Design

- **Mobile**: Single column layout
- **Tablet**: 2-3 column grid
- **Desktop**: Full 4-column grid with sidebar ready

Breakpoints:
```
sm: 640px
md: 768px
lg: 1024px
xl: 1280px
```

## ⚡ Performance Optimizations

1. **Code Splitting**: Lazy load components
2. **Image Optimization**: Use WebP format
3. **Caching**: Implement browser caching
4. **Debouncing**: For API calls
5. **Memoization**: Use React.memo for heavy components

## 🔐 Security Considerations

- Validate all input data
- Use HTTPS for API calls
- Implement rate limiting
- Sanitize user inputs in chat
- Secure Firebase rules
- JWT token authentication (if needed)

## 🧪 Testing (Future)

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Coverage
npm run test:coverage
```

## 📝 Environment Variables

Create `.env` file in frontend:
```
VITE_API_URL=http://localhost:3000/api
VITE_WS_URL=ws://localhost:8080
VITE_FIREBASE_API_KEY=your_key
VITE_FIREBASE_PROJECT_ID=your_project
VITE_GROQ_API_KEY=your_groq_key
```

## 🚢 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Drag and drop the dist folder
```

### Docker
```dockerfile
FROM node:18
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "run", "preview"]
```

## 📚 Documentation

- **Component Docs**: See [COMPONENT_DOCS.md](./COMPONENT_DOCS.md)
- **API Docs**: See backend README
- **Design System**: Tailwind CSS + Custom CSS in App.css

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5173
npx kill-port 5173
npm run dev
```

### Dependencies Issues
```bash
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
```bash
npm run build -- --verbose
```

## 📈 Future Roadmap

- [ ] Historical data analytics
- [ ] Machine learning fault prediction
- [ ] Mobile app (React Native)
- [ ] Multi-site support
- [ ] Dark/Light theme toggle
- [ ] Export reports (PDF/CSV)
- [ ] Custom alerts and notifications
- [ ] User authentication
- [ ] Role-based access control
- [ ] Advanced forecasting models

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Create a pull request

## 📞 Support

For issues or questions:
- Create an issue in the repository
- Contact the development team
- Check component documentation

## 📄 License

[Your License Here]

## 👥 Team

- UI/UX Design: [Name]
- Frontend Development: [Name]
- Backend Development: [Name]
- IoT Integration: [Name]

---

**Last Updated**: June 2026
**Version**: 2.0
**Status**: Production Ready ✅
