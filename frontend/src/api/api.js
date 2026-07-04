import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  timeout: 8000,
});

export const fetchPhaseData = async () => {
  const response = await api.get('/phase-data');
  return response.data;
};

export const fetchBatteryData = async () => {
  const response = await api.get('/battery-data');
  return response.data;
};

export const fetchSolarData = async () => {
  const response = await api.get('/solar-data');
  return response.data;
};

export const fetchWeatherData = async () => {
  const response = await api.get('/weather-data');
  return response.data;
};

export const fetchAlerts = async () => {
  const response = await api.get('/alerts');
  return response.data;
};

export const fetchControls = async () => {
  const response = await api.get('/controls');
  return response.data;
};

export const updateControls = async (command) => {
  const response = await api.put('/controls', command);
  return response.data;
};

export default api;
