import React from "react";
import { motion } from "framer-motion";
import { GlassCard } from "./shared/UIComponents";

export const SystemSummary = ({ summary = {} }) => {
  const stats = [
    { label: "Total Load", value: summary.totalLoad || "500 W", icon: "⚡" },
    {
      label: "Total Energy",
      value: summary.totalEnergy || "1.23 kWh",
      icon: "🔋",
    },
    {
      label: "Active Phases",
      value: summary.activePhases || "2 / 3",
      icon: "⚙️",
    },
    {
      label: "Efficiency",
      value: summary.efficiency || "96.2%",
      icon: "📊",
    },
    {
      label: "System Health",
      value: summary.systemHealth || "Excellent",
      icon: "❤️",
    },
  ];

  return (
    <GlassCard>
      <div className="space-y-6">
        {/* Header */}
        <div className="pb-4 border-b border-slate-700/50">
          <h3 className="text-xl font-bold text-white">SYSTEM SUMMARY</h3>
          <p className="text-xs text-slate-400 mt-1">Overview metrics</p>
        </div>

        {/* Stats Grid */}
        <div className="space-y-3">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.08 }}
              className="flex items-center justify-between p-3 rounded-lg bg-slate-800/20 hover:bg-slate-800/40 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{stat.icon}</span>
                <span className="text-sm text-slate-300">{stat.label}</span>
              </div>
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  delay: index * 0.08 + 0.1,
                  type: "spring",
                  stiffness: 200,
                }}
                className="text-lg font-bold text-cyan-400"
              >
                {stat.value}
              </motion.span>
            </motion.div>
          ))}
        </div>
      </div>
    </GlassCard>
  );
};

export default SystemSummary;
