import React from "react";
import { motion } from "framer-motion";
import { GlassCard } from "./shared/UIComponents";

export const AlertCard = ({ alerts = [] }) => {
  const getAlertIcon = (type) => {
    switch (type) {
      case "info":
        return "ℹ️";
      case "success":
        return "✅";
      case "warning":
        return "⚠️";
      case "error":
        return "❌";
      default:
        return "📌";
    }
  };

  const getAlertColor = (type) => {
    switch (type) {
      case "success":
        return "text-green-400 bg-green-500/10";
      case "warning":
        return "text-yellow-400 bg-yellow-500/10";
      case "error":
        return "text-red-400 bg-red-500/10";
      default:
        return "text-blue-400 bg-blue-500/10";
    }
  };

  return (
    <GlassCard>
      <div className="space-y-4">
        {/* Header */}
        <div className="pb-4 border-b border-slate-700/50">
          <h3 className="text-xl font-bold text-white">RECENT ALERTS</h3>
          <p className="text-xs text-slate-400 mt-1">System notifications</p>
        </div>

        {/* Alerts List */}
        <div className="space-y-3 max-h-64 overflow-y-auto pr-2">
          {alerts.length === 0 ? (
            <div className="text-center py-8">
              <div className="text-3xl mb-2">✨</div>
              <p className="text-sm text-slate-400">No recent alerts</p>
              <p className="text-xs text-slate-500 mt-1">All systems operating normally</p>
            </div>
          ) : (
            alerts.map((alert, index) => (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`p-3 rounded-lg border ${getAlertColor(alert.type)} border-current/20`}
              >
                <div className="flex items-start gap-3">
                  <div className="text-xl mt-0.5">{getAlertIcon(alert.type)}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-slate-100">
                      {alert.message}
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                      {alert.timestamp}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>

        {/* View All Link */}
        {alerts.length > 0 && (
          <motion.button
            whileHover={{ scale: 1.02 }}
            className="w-full pt-4 border-t border-slate-700/50 text-xs text-cyan-400 font-semibold hover:text-cyan-300 transition-colors"
          >
            View All Alerts
          </motion.button>
        )}
      </div>
    </GlassCard>
  );
};

export default AlertCard;
