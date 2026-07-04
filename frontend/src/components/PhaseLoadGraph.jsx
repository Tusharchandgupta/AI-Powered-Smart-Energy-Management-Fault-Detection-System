import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { motion } from "framer-motion";
import { GlassCard } from "./shared/UIComponents";

export const PhaseLoadGraph = ({ history = {}, isOffline = true }) => {
  const data = React.useMemo(() => {
    if (isOffline) return [];
    const x = history.phaseX || [];
    const yMap = new Map((history.phaseY || []).map((point) => [point.time, point.power]));
    return x.map((point) => ({
      timestamp: point.time,
      time: new Date(point.time).toLocaleTimeString(),
      phaseX: point.power,
      phaseY: yMap.get(point.time) || 0,
    })).sort((a, b) => a.timestamp - b.timestamp).slice(-20);
  }, [history, isOffline]);
  const totals = data.map((point) => point.phaseX + point.phaseY);
  const current = totals.at(-1) || 0;
  const peak = totals.length ? Math.max(...totals) : 0;
  const average = totals.length ? totals.reduce((sum, value) => sum + value, 0) / totals.length : 0;
  return (
    <GlassCard className="lg:col-span-2">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="space-y-4"
      >
        {/* Header */}
        <div className="pb-4 border-b border-slate-700/50">
          <h3 className="text-xl font-bold text-white">PHASE LOAD TREND</h3>
          <p className="text-xs text-slate-400 mt-1">Live readings · Last 20 points</p>
        </div>

        {/* Chart */}
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={data}
              margin={{ top: 5, right: 30, left: 0, bottom: 5 }}
            >
              <defs>
                <linearGradient id="colorPhaseX" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00d9ff" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#00d9ff" stopOpacity={0.1} />
                </linearGradient>
                <linearGradient id="colorPhaseY" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a020f0" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#a020f0" stopOpacity={0.1} />
                </linearGradient>
                <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0.1} />
                </linearGradient>
              </defs>

              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(51, 65, 85, 0.2)"
              />
              <XAxis
                dataKey="time"
                stroke="rgba(148, 163, 184, 0.4)"
                style={{ fontSize: "12px" }}
              />
              <YAxis
                stroke="rgba(148, 163, 184, 0.4)"
                style={{ fontSize: "12px" }}
              />

              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(15, 23, 42, 0.8)",
                  border: "1px solid rgba(100, 116, 139, 0.5)",
                  borderRadius: "8px",
                  boxShadow: "0 0 20px rgba(0, 217, 255, 0.2)",
                }}
                labelStyle={{ color: "#94a3b8" }}
                itemStyle={{ color: "#94a3b8" }}
              />

              <Legend
                wrapperStyle={{ paddingTop: "20px" }}
                itemStyle={{ color: "#94a3b8" }}
              />

              <Line
                type="monotone"
                dataKey="phaseX"
                stroke="#00d9ff"
                strokeWidth={3}
                dot={false}
                fillOpacity={1}
                name="Phase X Load"
                isAnimationActive={true}
                animationDuration={1000}
              />
              <Line
                type="monotone"
                dataKey="phaseY"
                stroke="#a020f0"
                strokeWidth={3}
                dot={false}
                fillOpacity={1}
                name="Phase Y Load"
                isAnimationActive={true}
                animationDuration={1000}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Info Footer */}
        <div className="pt-4 border-t border-slate-700/50 flex justify-between text-xs text-slate-400">
          <div>Peak Load: <span className="text-cyan-400">{isOffline ? "--" : `${peak.toFixed(1)}W`}</span></div>
          <div>Average: <span className="text-green-400">{isOffline ? "--" : `${average.toFixed(1)}W`}</span></div>
          <div>Current: <span className="text-purple-400">{isOffline ? "--" : `${current.toFixed(1)}W`}</span></div>
        </div>
      </motion.div>
    </GlassCard>
  );
};
