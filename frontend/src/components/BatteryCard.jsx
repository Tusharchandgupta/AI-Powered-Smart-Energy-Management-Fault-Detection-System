import React from "react";
import { motion } from "framer-motion";
import { GlassCard, MetricDisplay } from "./shared/UIComponents";

export const BatteryCard = ({ data }) => {
  const isOffline = data.status === "OFFLINE";
  // Determine battery health color
  const getHealthColor = (soc) => {
    if (soc >= 80) return "text-green-400";
    if (soc >= 60) return "text-cyan-400";
    if (soc >= 40) return "text-yellow-400";
    return "text-red-400";
  };

  // Determine battery health status
  const getHealthStatus = (soc) => {
    if (soc >= 80) return "Excellent";
    if (soc >= 60) return "Good";
    if (soc >= 40) return "Fair";
    return "Low";
  };

  return (
    <GlassCard>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-700/50">
          <div className="flex items-center gap-3">
            <motion.div
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-3xl"
            >
              🔋
            </motion.div>
            <div>
              <h3 className="text-xl font-bold text-white">
                BATTERY MONITORING
              </h3>
              <p className="text-xs text-slate-400 mt-1">INA219 Module</p>
            </div>
          </div>
        </div>

        {/* Battery SOC Display */}
        <div className="flex items-center gap-6">
          <div className="flex-1">
            <div className="text-sm text-slate-400 mb-3">State of Charge</div>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.6 }}
              className={`text-5xl font-bold ${isOffline ? "text-red-400" : getHealthColor(data.soc)} mb-2`}
            >
              {isOffline || data.soc === null ? "--" : `${data.soc}%`}
            </motion.div>
            <div className="text-sm font-semibold text-slate-300">
              Status:{" "}
              <span className={isOffline ? "text-red-400" : "text-green-400"}>
                {isOffline ? "OFFLINE" : getHealthStatus(data.soc)}
              </span>
            </div>
          </div>

          {/* Battery Animation */}
          <div className="w-20 h-32 border-4 border-slate-400 rounded-lg flex flex-col justify-end overflow-hidden bg-slate-800/30 p-1">
            <motion.div
              initial={{ height: 0 }}
              animate={{ height: `${isOffline ? 0 : data.soc}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className={`w-full bg-gradient-to-t ${
                data.soc >= 80
                  ? "from-green-500 to-green-400"
                  : data.soc >= 60
                  ? "from-cyan-500 to-cyan-400"
                  : data.soc >= 40
                  ? "from-yellow-500 to-yellow-400"
                  : "from-red-500 to-red-400"
              } rounded-sm`}
            />
          </div>
        </div>

        {/* Battery Metrics */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-700/50">
          <MetricDisplay
            label="Voltage"
            value={data.voltage}
            unit="V"
            color="cyan"
          />
          <MetricDisplay
            label="Load Current"
            value={data.current}
            unit="mA"
            color="cyan"
          />
          <MetricDisplay
            label="Load Power"
            value={data.power}
            unit="W"
            color="green"
          />
          <MetricDisplay
            label="Shunt Voltage"
            value={data.shunt}
            unit="mV"
            color="yellow"
          />
        </div>

        {/* Remaining Time */}
        <div className="pt-4 border-t border-slate-700/50">
          <div className="text-sm text-slate-400 mb-2">Remaining Backup Time</div>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-3xl font-bold text-cyan-400"
          >
            {isOffline || data.soc === null
              ? "--"
              : `${(Math.max(0, Math.min(100, Number(data.soc))) / 100 * 6).toFixed(1)}h`}
          </motion.div>
        </div>
      </div>
    </GlassCard>
  );
};

export default BatteryCard;
