import React from "react";
import { motion } from "framer-motion";
import { GlassCard, MetricDisplay, LiveIndicator } from "./shared/UIComponents";

export const SolarCard = ({ data, weather = {} }) => {
  const isOffline = data.status === "OFFLINE";
  return (
    <GlassCard>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-700/50">
          <div className="flex items-center gap-3">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="text-3xl"
            >
              ☀️
            </motion.div>
            <div>
              <h3 className="text-xl font-bold text-white">SOLAR MONITORING</h3>
              <p className="text-xs text-slate-400 mt-1">Real-time generation</p>
            </div>
          </div>
          {isOffline
            ? <span className="text-xs font-bold text-red-400">OFFLINE</span>
            : <LiveIndicator />}
        </div>

        {/* Solar Metrics */}
        <div className="space-y-4">
          <MetricDisplay
            label="Solar Voltage"
            value={data.voltage}
            unit="V"
            color="yellow"
          />
          <MetricDisplay label="Current" value={isOffline ? null : "NA"} color="cyan" />
          <MetricDisplay label="Power" value={isOffline ? null : "NA"} color="green" />
        </div>

        {/* Solar Status */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-700/50">
          <div>
            <div className="text-sm text-slate-400">Status</div>
            <div className={`mt-2 text-lg font-bold ${isOffline ? "text-red-400" : "text-green-400"}`}>
              {data.status}
            </div>
          </div>
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-4xl"
          >
            ✨
          </motion.div>
        </div>

        {/* Solar Prediction Gauge */}
        <div className="space-y-3 pt-4 border-t border-slate-700/50">
          <div className="text-sm font-semibold text-slate-300">
            TODAY'S PREDICTION
          </div>
          <div className="flex items-center gap-4">
            <div>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.6 }}
                className="text-4xl font-bold text-yellow-400 mb-2"
              >
                {data.prediction == null ? "--" : `${data.prediction}%`}
              </motion.div>
              <div className="text-xs text-slate-400">Expected Generation</div>
            </div>
            <div className="flex-1 space-y-2">
              {["Poor", "Moderate", "Good", "Excellent"].map((label) => (
                <div
                  key={label}
                  className={`text-xs py-1 px-3 rounded-full ${
                    label.toUpperCase() === String(data.status || "").toUpperCase()
                      ? "bg-green-500/30 text-green-400 border border-green-500/50 font-semibold"
                      : "bg-slate-800/30 text-slate-400"
                  }`}
                >
                  {label}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Peak Generation Info */}
        <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-700/50">
          <div className="bg-slate-800/30 p-3 rounded-lg">
            <div className="text-xs text-slate-400 mb-2">Weather</div>
            <div className="text-sm font-bold text-cyan-400">
              {weather.condition || "Unknown"}
            </div>
          </div>
          <div className="bg-slate-800/30 p-3 rounded-lg">
            <div className="text-xs text-slate-400 mb-2">Sunlight Hours</div>
            <div className="text-sm font-bold text-yellow-400">
              {weather.sunlightHours ?? 0}h
            </div>
          </div>
        </div>
        <div className="border-t border-slate-700/50 pt-3 text-xs text-slate-400">
          Temperature: <span className="font-bold text-yellow-400">{weather.temperature ?? 0}°C</span>
        </div>
      </div>
    </GlassCard>
  );
};

export default SolarCard;
