import express from 'express';
import {
  getAlerts,
  getBatteryData,
  getControls,
  getPhaseData,
  getSolarData,
  getWeatherData,
  updateControls,
} from '../controllers/dataController.js';

const router = express.Router();

router.get('/phase-data', getPhaseData);
router.get('/battery-data', getBatteryData);
router.get('/solar-data', getSolarData);
router.get('/weather-data', getWeatherData);
router.get('/alerts', getAlerts);
router.get('/controls', getControls);
router.put('/controls', updateControls);

export default router;
