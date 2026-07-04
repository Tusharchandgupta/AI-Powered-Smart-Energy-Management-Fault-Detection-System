export const fetchPhaseData = () => ({
  phaseX: { voltage: '228 V', current: '2.4 A', power: '520 W', load: 62, status: 'BALANCED' },
  phaseY: { voltage: '214 V', current: '4.8 A', power: '1020 W', load: 92, status: 'OVERLOADED' },
  phaseZ: { voltage: '226 V', current: '1.8 A', power: '400 W', load: 48, status: 'BALANCED' },
});

export const fetchBatteryData = () => ({
  soc: 82,
  voltage: '6.2 V',
  current: '1.4 A',
  status: 'CHARGING',
  backupTime: '5.0 Hours',
});

export const fetchSolarData = () => ({
  voltage: '6.5 V',
  current: '2.1 A',
  power: '13.6 W',
  efficiency: '88%',
});

export const fetchWeatherData = () => ({
  temperature: '34°C',
  humidity: '72%',
  rainProbability: '65%',
  windSpeed: '12 km/h',
  status: 'Partly Cloudy',
});

export const fetchAlerts = () => ([
  { id: 1, type: 'ALERT', title: 'Colony 2 Voltage Low', description: 'Voltage dropped to 214V' },
  { id: 2, type: 'ALERT', title: 'Pole 05 Temperature High', description: 'Temperature: 82°C' },
  { id: 3, type: 'WARNING', title: 'Phase Imbalance Detected', description: 'Imbalance: 18%' },
  { id: 4, type: 'ALERT', title: 'Transformer 2 Overload', description: 'Load: 92%' },
]);
