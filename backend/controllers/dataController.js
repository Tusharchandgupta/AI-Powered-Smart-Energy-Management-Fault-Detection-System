import {
  fetchAlerts,
  fetchBatteryData,
  fetchPhaseData,
  fetchSolarData,
  fetchWeatherData,
} from '../services/dataService.js';
import { getControlState, updateControlState } from '../services/controlService.js';

export const getPhaseData = (req, res) => {
  return res.json(fetchPhaseData());
};

export const getBatteryData = (req, res) => {
  return res.json(fetchBatteryData());
};

export const getSolarData = (req, res) => {
  return res.json(fetchSolarData());
};

export const getWeatherData = (req, res) => {
  return res.json(fetchWeatherData());
};

export const getAlerts = (req, res) => {
  return res.json(fetchAlerts());
};

export const getControls = (req, res) => {
  return res.json(getControlState());
};

export const updateControls = async (req, res, next) => {
  try {
    return res.json(await updateControlState(req.body));
  } catch (error) {
    return next(error);
  }
};
