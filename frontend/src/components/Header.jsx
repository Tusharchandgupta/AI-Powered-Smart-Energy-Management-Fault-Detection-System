import React from "react";
import { motion } from "framer-motion";

export const Header = ({
  system = {},
  controls = {},
  socket = {},
  isOffline = true,
  lastHeartbeatWallTime = 0,
}) => {
  const [currentTime, setCurrentTime] = React.useState(new Date());

  React.useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);
  const isOnline = !isOffline;
  const lastSeen = lastHeartbeatWallTime > 0
    ? Math.max(0, Math.floor((currentTime.getTime() - lastHeartbeatWallTime) / 1000))
    : null;

  const formattedDate = currentTime.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const formattedTime = currentTime.toLocaleTimeString("en-US");

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="relative overflow-hidden border-b border-slate-700/50 bg-gradient-to-r from-slate-900 to-slate-900/80 backdrop-blur-md shadow-lg shadow-cyan-500/5"
    >
      {/* Background glow effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-transparent to-purple-500/5 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-[1600px] px-4 py-4 lg:px-5">
        <div className="flex items-center justify-between">
          {/* Left side - Title */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex-1"
          >
            <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent lg:text-2xl">
              AI-Powered Smart Energy Management & Fault Detection System
            </h1>
            <p className="mt-1 flex items-center gap-3 text-xs text-slate-400">
              <span>Real-Time Monitoring • Predictive Analytics • Intelligent Load Balancing</span>
              <span className="text-cyan-400 font-semibold">• Renewable Insights</span>
            </p>
          </motion.div>

          {/* Right side - Status Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center gap-4 text-right lg:gap-6"
          >
            {/* Date & Time */}
            <div className="space-y-1">
              <div className="text-cyan-400 text-sm font-semibold">
                {formattedDate}
              </div>
              <div className="font-mono text-base font-bold text-slate-300">
                {formattedTime}
              </div>
            </div>

            {/* System Status */}
            <div className="flex flex-col items-end gap-2">
              <div className={`flex items-center gap-2 text-xs font-bold ${isOnline ? "text-green-400" : "text-red-400"}`}>
                <span className={`h-2 w-2 rounded-full ${isOnline ? "animate-pulse bg-green-500" : "bg-red-500"}`} />
                ESP32 {isOnline ? "ONLINE" : "OFFLINE"}
              </div>
              <div className="text-xs text-slate-400">
                Last seen: {lastSeen === null ? "unknown" : `${lastSeen}s ago`}
              </div>
              <div className="text-[10px] font-semibold text-slate-400">
                IP: {system.ip || "unknown"}
              </div>
              <div className={`text-[10px] font-semibold ${controls.autoBalance ? "text-emerald-400" : "text-amber-400"}`}>
                AUTO BALANCE: {controls.autoBalance ? "ON" : "OFF"}
              </div>
              <div className="text-[10px] font-semibold text-cyan-400">
                ACTIVE LOAD: {socket.connectedTo || "UNKNOWN"}
              </div>
            </div>

            {/* WiFi Indicator */}
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="flex flex-col items-center gap-2"
            >
              <div className="text-2xl">📶</div>
              <div className="text-xs text-slate-400">{system.wifiRssi ?? "--"} dBm</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
