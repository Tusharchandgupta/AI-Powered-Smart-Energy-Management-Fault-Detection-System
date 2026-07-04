import { useEffect, useRef, useState } from "react";
import { onValue, ref } from "firebase/database";
import { db, DATABASE_PATHS } from "../firebase/firebase";
import {
  batteryData,
  phaseLoadHistory,
  phasesData,
  solarData,
  systemStatus,
  transformerData,
  weatherData,
} from "../data/dummyData";

const initialData = {
  monitoring: {
    transformer: {
      status: transformerData.status === "ON",
      voltage: transformerData.voltage,
      current: transformerData.current,
      power: transformerData.power,
      frequency: transformerData.frequency,
      pf: transformerData.powerFactor,
      energy: transformerData.energyToday,
    },
    phases: {
      phaseX: {
        voltage: phasesData[0].voltage,
        current: phasesData[0].current,
        load: phasesData[0].totalLoad,
        power: phasesData[0].totalPower,
        relay: phasesData[0].relayStatus === "ON",
        status: "ACTIVE",
        updatedAt: 0,
      },
      phaseY: {
        voltage: phasesData[1].voltage,
        current: phasesData[1].current,
        load: phasesData[1].totalLoad,
        power: phasesData[1].totalPower,
        relay: phasesData[1].relayStatus === "ON",
        status: "ACTIVE",
        updatedAt: 0,
      },
      socket: {
        current: phasesData[0].current,
        power: phasesData[0].totalPower,
        connectedTo: "PHASE_X",
        relayLoadX: true,
        relayLoadY: false,
        updatedAt: 0,
      },
    },
    solar: { ...solarData, status: solarData.status || "ACTIVE", prediction: solarData.prediction || 0, updatedAt: 0 },
    battery: {
      ...batteryData,
      current: batteryData.loadCurrent,
      power: batteryData.loadPower,
      shunt: 0,
      status: batteryData.status || "Good",
      updatedAt: 0,
    },
  },
  controls: {
    autoBalance: true,
    relayX: true,
    relayY: true,
    relayLoadX: true,
    relayLoadY: false,
  },
  weather: weatherData,
  history: {
    phaseX: phaseLoadHistory.map((point, index) => ({ time: index, power: point.phaseX })),
    phaseY: phaseLoadHistory.map((point, index) => ({ time: index, power: point.phaseY })),
  },
  system: {
    online: systemStatus.online,
    heartbeat: Date.now(),
    lastUpdate: Date.now(),
    ip: "",
    wifiRssi: 0,
    firmware: "",
  },
};

const offlineMonitoring = {
  transformer: {
    status: false,
    voltage: null,
    current: null,
    power: null,
    energy: null,
    frequency: null,
    pf: null,
  },
  phases: {
    phaseX: {
      voltage: null,
      current: null,
      load: null,
      power: null,
      relay: false,
      status: "OFFLINE",
    },
    phaseY: {
      voltage: null,
      current: null,
      load: null,
      power: null,
      relay: false,
      status: "OFFLINE",
    },
    socket: {
      power: null,
      current: null,
      connectedTo: "NONE",
      relayLoadX: false,
      relayLoadY: false,
    },
  },
  solar: {
    voltage: null,
    current: null,
    power: null,
    prediction: null,
    status: "OFFLINE",
  },
  battery: {
    voltage: null,
    current: null,
    power: null,
    shunt: null,
    soc: null,
    status: "OFFLINE",
  },
};

export const useFirebaseData = () => {
  const [data, setData] = useState(initialData);
  const [isOffline, setIsOffline] = useState(true);
  const [lastHeartbeatWallTime, setLastHeartbeatWallTime] = useState(0);
  const lastHeartbeatValue = useRef(null);
  const lastHeartbeatWallTimeRef = useRef(0);

  useEffect(() => {
    if (!db) {
      return undefined;
    }

    const paths = [
      ["monitoring", "monitoring"],
      ["controls", DATABASE_PATHS.controls],
      ["weather", DATABASE_PATHS.weather],
      ["history", DATABASE_PATHS.history],
    ];
    const unsubscribes = paths.map(([key, path]) =>
      onValue(
        ref(db, path),
        (snapshot) => {
          const value = snapshot.val();
          setData((current) => ({
            ...current,
            [key]: key === "history" && value
              ? {
                  phaseX: Object.entries(value.phaseX || {}).map(([time, power]) => ({ time: Number(time), power: Number(power) || 0 })),
                  phaseY: Object.entries(value.phaseY || {}).map(([time, power]) => ({ time: Number(time), power: Number(power) || 0 })),
                }
              : value || initialData[key],
          }));
        },
        (error) => {
          console.warn(`Firebase read failed for "${path}". Using fallback data.`, error);
        }
      )
    );

    const unsubscribeSystem = onValue(
      ref(db, DATABASE_PATHS.system),
      (snapshot) => {
        const value = snapshot.val() || {};
        setData((current) => ({ ...current, system: value }));

        if (
          value.heartbeat !== undefined &&
          value.heartbeat !== null &&
          value.heartbeat !== lastHeartbeatValue.current
        ) {
          const now = Date.now();
          lastHeartbeatValue.current = value.heartbeat;
          lastHeartbeatWallTimeRef.current = now;
          setLastHeartbeatWallTime(now);
          setIsOffline(false);
        }
      },
      (error) => {
        console.warn(`Firebase read failed for "${DATABASE_PATHS.system}".`, error);
        setIsOffline(true);
      }
    );

    const heartbeatTimer = setInterval(() => {
      const lastSeen = lastHeartbeatWallTimeRef.current;
      if (lastSeen === 0 || Date.now() - lastSeen > 15000) {
        setIsOffline(true);
      }
    }, 5000);

    return () => {
      unsubscribes.forEach((unsubscribe) => unsubscribe());
      unsubscribeSystem();
      clearInterval(heartbeatTimer);
    };
  }, []);

  return {
    ...data,
    monitoring: isOffline ? offlineMonitoring : data.monitoring,
    lastMonitoring: data.monitoring,
    history: isOffline ? { phaseX: [], phaseY: [] } : data.history,
    system: { ...data.system, online: !isOffline },
    isOffline,
    lastHeartbeatWallTime,
  };
};

export default useFirebaseData;
