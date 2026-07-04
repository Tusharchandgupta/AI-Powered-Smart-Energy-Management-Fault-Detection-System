# Energy Dashboard - Component Documentation

## Project Structure

```
frontend/src/
├── components/
│   ├── shared/
│   │   └── UIComponents.jsx      # Reusable UI components
│   ├── Header.jsx                 # Top navigation header
│   ├── OverviewCard.jsx          # System overview statistics
│   ├── TransformerCard.jsx       # Transformer monitoring
│   ├── PhaseCard.jsx             # Phase X, Y, Z cards
│   ├── LoadBalancer.jsx          # Load balancing engine
│   ├── SolarCard.jsx             # Solar monitoring
│   ├── WeatherCard.jsx           # Weather information
│   ├── BatteryCard.jsx           # Battery monitoring
│   ├── PhaseLoadGraph.jsx        # Load trend graph
│   ├── AIChat.jsx                # AI chat interface
│   ├── AlertCard.jsx             # Recent alerts
│   ├── FaultCard.jsx             # Fault detection
│   └── SystemSummary.jsx         # System overview
├── data/
│   └── dummyData.js              # Sample data
├── pages/
│   └── Dashboard.jsx              # Main dashboard page
├── App.jsx
├── App.css
└── main.jsx
```

## Reusable UI Components

### GlassCard
Glass morphism card container with animations.
```jsx
<GlassCard delay={0.1}>
  Content here
</GlassCard>
```

### StatusBadge
Status indicator badge.
```jsx
<StatusBadge status="ACTIVE" size="md" />
```

### AnimatedCounter
Animated number counter.
```jsx
<AnimatedCounter value={89} suffix="%" duration={1} />
```

### CircularProgress
Animated circular progress indicator.
```jsx
<CircularProgress value={89} size={120} thickness={8} />
```

### MetricDisplay
Display a metric label and value.
```jsx
<MetricDisplay 
  label="Voltage" 
  value={228.4} 
  unit="V" 
  color="cyan" 
/>
```

### LiveIndicator
Live status indicator with animation.
```jsx
<LiveIndicator label="LIVE" />
```

### ToggleSwitch
Interactive toggle switch.
```jsx
<ToggleSwitch 
  enabled={true} 
  onChange={(value) => console.log(value)} 
/>
```

### AnimatedFlowLine
Animated flow visualization.
```jsx
<AnimatedFlowLine active={true} direction="right" />
```

### WaveformAnimation
Animated waveform bars.
```jsx
<WaveformAnimation color="#00D9FF" height={60} />
```

## Integration with Backend

### Data Flow
1. Components receive props from Dashboard
2. Dashboard imports data from `data/dummyData.js`
3. Replace dummy data with real API calls using Axios

### API Integration Example
```javascript
// In Dashboard.jsx
const [transformerData, setTransformerData] = useState(null);

useEffect(() => {
  axios.get('/api/transformer')
    .then(res => setTransformerData(res.data))
    .catch(err => console.error(err));
}, []);
```

### WebSocket Integration (Real-time Data)
```javascript
// For live data streaming
const ws = new WebSocket('ws://your-server/live-data');
ws.onmessage = (event) => {
  const newData = JSON.parse(event.data);
  setTransformerData(newData);
};
```

## Styling

- **Framework**: Tailwind CSS
- **Animations**: Framer Motion
- **Theme**: Dark theme (slate-950 base) with cyan/purple accents
- **Colors**:
  - Cyan: `#00d9ff` (analytics)
  - Green: `#10b981` (active/normal)
  - Red: `#ef4444` (critical)
  - Purple: `#a020f0` (AI)
  - Yellow: `#fbbf24` (warning)

## Features

✅ Modular component architecture
✅ Glassmorphism design
✅ Smooth animations with Framer Motion
✅ Responsive grid layouts
✅ Real-time data ready
✅ API integration ready
✅ WebSocket support ready
✅ Dark theme optimized
✅ Accessibility conscious
✅ Production-ready code

## Future Enhancements

- [ ] Connect to real backend API
- [ ] Implement WebSocket for real-time updates
- [ ] Add Redux/Context for state management
- [ ] Add data export functionality
- [ ] Add multi-user support
- [ ] Add historical data analytics
- [ ] Implement notifications
- [ ] Add mobile responsive improvements

## Performance Tips

1. Use React.memo for heavy components
2. Implement lazy loading for large datasets
3. Use useMemo for expensive calculations
4. Debounce API calls
5. Implement virtual scrolling for large lists

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```
