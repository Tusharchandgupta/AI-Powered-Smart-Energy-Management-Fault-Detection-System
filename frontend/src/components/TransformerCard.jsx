import React from "react";
import { motion } from "framer-motion";
import { GlassCard, MetricDisplay } from "./shared/UIComponents";

export const TransformerCard = ({ data }) => {
  const value = (field) => data.status ? data[field] : null;
  return (
    <GlassCard className="lg:col-span-2">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-700/50">
          <div>
            <div className="flex items-center gap-3">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="text-3xl"
              >
                ⚡
              </motion.div>
              <div>
                <h3 className="text-xl font-bold text-white">
                  TRANSFORMER MONITORING
                </h3>
                <p className="text-xs text-slate-400 mt-1">PZEM-004T</p>
              </div>
            </div>
          </div>
          <div className={`rounded-full px-3 py-1 text-xs font-bold ${data.status ? "bg-green-500/20 text-green-400" : "bg-red-500/20 text-red-400"}`}>
            {data.status ? "ONLINE" : "OFFLINE"}
          </div>
        </div>

        {/* Status */}
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-slate-400">Status</div>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="flex items-center gap-2 mt-2"
            >
              <div className={`w-3 h-3 rounded-full ${data.status ? "animate-pulse bg-green-500" : "bg-red-500"}`} />
              <span className={`text-lg font-bold ${data.status ? "text-green-400" : "text-red-400"}`}>{data.status ? "ONLINE" : "OFFLINE"}</span>
            </motion.div>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
          <MetricDisplay
            label="Input Voltage"
            value={value("voltage")}
            unit="V"
            color="cyan"
          />
          <MetricDisplay
            label="Line Current"
            value={value("current")}
            unit="A"
            color="cyan"
          />
          <MetricDisplay
            label="Active Power"
            value={value("power")}
            unit="W"
            color="green"
          />
          <MetricDisplay
            label="Frequency"
            value={value("frequency")}
            unit="Hz"
            color="purple"
          />
          <MetricDisplay
            label="Power Factor"
            value={value("pf")}
            unit=""
            color="yellow"
          />
          <MetricDisplay
            label="Energy Today"
            value={value("energy")}
            unit="kWh"
            color="green"
          />
        </div>
      </div>
    </GlassCard>
  );
};
