// Dummy data for AI-Powered Smart Energy Management Dashboard

export const systemOverview = {
  healthIndex: 89,
  status: "Excellent",
  totalLoad: 496,
  activePhasesCount: 2,
  activePhasesTotal: 3,
  energyToday: 1.23,
  frequency: 50.02,
  powerFactor: 0.98,
};

export const transformerData = {
  status: "ON",
  voltage: 228.4,
  current: 1.82,
  power: 410,
  frequency: 50.02,
  powerFactor: 0.98,
  energyToday: 1.23,
  lastUpdated: new Date().toLocaleTimeString(),
};

export const phasesData = [
  {
    id: "phase-x",
    name: "PHASE X",
    status: "ACTIVE",
    voltage: 227.6,
    current: 0.82,
    totalLoad: 178,
    totalPower: 186,
    relayStatus: "ON",
    waveformColor: "#00D9FF",
  },
  {
    id: "phase-y",
    name: "PHASE Y",
    status: "ACTIVE",
    voltage: 224.3,
    current: 1.4,
    totalLoad: 310,
    totalPower: 314,
    relayStatus: "ON",
    waveformColor: "#A020F0",
  },
];

export const loadBalancingData = {
  autoBalanceEnabled: true,
  currentSocketPhase: "PHASE X",
  lastAutoBalance: "12:40:58 PM",
  phaseLoads: {
    "PHASE X": 178,
    "PHASE Y": 310,
  },
  recommendation: "Phase X (Lower Load)",
};

export const solarData = {
  voltage: 22.8,
  current: null,
  power: null,
  status: "Good",
  prediction: 78,
  predictionLabel: "Good",
  peakGenerationEstimate: "2.4 kWh (Est.)",
  sunlightHours: "7.2 Hrs",
};

export const weatherData = {
  condition: "Partly Cloudy",
  temperature: 34,
  humidity: 65,
  windSpeed: 11,
  rainProbability: 20,
  sunrise: "05:28 AM",
  sunset: "07:12 PM",
  icon: "cloud", // cloud, sun, rain, wind, etc
};

export const batteryData = {
  voltage: 4.12,
  loadCurrent: 0.28,
  loadPower: 1.15,
  remainingTime: 6.2,
  temperature: 30,
  status: "Good",
  soc: 82,
};

export const phaseLoadHistory = [
  { time: "12:00 PM", phaseX: 150, phaseY: 200, total: 350 },
  { time: "04:00 PM", phaseX: 180, phaseY: 280, total: 460 },
  { time: "08:00 PM", phaseX: 200, phaseY: 310, total: 510 },
  { time: "12:00 AM", phaseX: 120, phaseY: 150, total: 270 },
  { time: "04:00 AM", phaseX: 90, phaseY: 100, total: 190 },
  { time: "08:00 AM", phaseX: 140, phaseY: 180, total: 320 },
  { time: "12:00 PM", phaseX: 178, phaseY: 310, total: 488 },
];

export const recentAlerts = [
  {
    id: 1,
    message: "Load balanced to Phase X",
    timestamp: "12:40 PM",
    type: "info",
    icon: "balance",
  },
  {
    id: 2,
    message: "Transformer turned ON",
    timestamp: "12:35 PM",
    type: "success",
    icon: "power",
  },
  {
    id: 3,
    message: "System started",
    timestamp: "12:10 PM",
    type: "success",
    icon: "start",
  },
];

export const systemSummary = {
  totalLoad: "500 W",
  totalEnergy: "1.23 kWh",
  activePhases: "2 / 2",
  efficiency: "96.2%",
  systemHealth: "Excellent",
};

export const faultDetection = {
  overLoad: 0,
  overVoltage: 0,
  underVoltage: 0,
  phaseImbalance: 0,
  relayFailure: 0,
  totalAlerts: 0,
  status: "All Systems Normal",
};

export const aiChatMessages = [
  {
    id: 1,
    type: "assistant",
    message:
      "Hello! I'm your AI Energy Assistant. Ask me anything about your system status, load balancing, solar generation, or fault detection.",
    timestamp: new Date(Date.now() - 300000),
  },
  {
    id: 2,
    type: "user",
    message: "Which phase has the highest load?",
    timestamp: new Date(Date.now() - 240000),
  },
  {
    id: 3,
    type: "assistant",
    message:
      "Phase Y currently has the highest load with 314W. The system is recommending load balancing to Phase X which is at 186W for optimal distribution.",
    timestamp: new Date(Date.now() - 200000),
  },
];

export const systemStatus = {
  online: true,
  timestamp: new Date(),
  uptime: "15d 7h 42m",
  wifiSignal: -45,
};
