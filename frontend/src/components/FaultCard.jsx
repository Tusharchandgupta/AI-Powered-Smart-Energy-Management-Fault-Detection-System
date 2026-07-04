import React from "react";
import { motion } from "framer-motion";
import { GlassCard } from "./shared/UIComponents";

export const FaultDetectionCard = ({ faults = {} }) => {
  const faultTypes = [
    { name: "Over Load", value: faults.overLoad || 0, color: "text-red-400" },
    {
      name: "Over Voltage",
      value: faults.overVoltage || 0,
      color: "text-orange-400",
    },
    {
      name: "Under Voltage",
      value: faults.underVoltage || 0,
      color: "text-yellow-400",
    },
    {
      name: "Phase Imbalance",
      value: faults.phaseImbalance || 0,
      color: "text-blue-400",
    },
    { name: "Relay Failure", value: faults.relayFailure || 0, color: "text-red-400" },
  ];

  const totalAlerts = faultTypes.reduce((sum, f) => sum + f.value, 0);

  return (
    <GlassCard>
      <div className="space-y-6">
        {/* Header */}
        <div className="pb-4 border-b border-slate-700/50">
          <h3 className="text-xl font-bold text-white">
            FAULT DETECTION & ALERTS
          </h3>
          <p className="text-xs text-slate-400 mt-1">System diagnostics</p>
        </div>

        {/* Total Alerts Summary */}
        <div className="text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.6 }}
            className={`text-4xl font-bold mb-2 ${
              totalAlerts === 0 ? "text-green-400" : "text-red-400"
            }`}
          >
            {totalAlerts}
          </motion.div>
          <p className="text-sm text-slate-400">Active Faults</p>
          {totalAlerts === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="mt-3 text-emerald-400 font-semibold text-sm"
            >
              ✅ All Systems Normal
            </motion.div>
          )}
        </div>

        {/* Fault Types */}
        <div className="space-y-2 pt-4 border-t border-slate-700/50">
          {faultTypes.map((fault, index) => (
            <motion.div
              key={fault.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-800/20 transition-colors"
            >
              <span className="text-sm text-slate-300">{fault.name}</span>
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.05 + 0.2 }}
                className={`text-lg font-bold ${fault.color}`}
              >
                {fault.value}
              </motion.span>
            </motion.div>
          ))}
        </div>
      </div>
    </GlassCard>
  );
};

export default FaultDetectionCard;
