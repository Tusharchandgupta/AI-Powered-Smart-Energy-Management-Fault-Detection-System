import React from "react";
import { motion } from "framer-motion";
import { ref, set } from "firebase/database";
import { db, DATABASE_PATHS } from "../firebase/firebase";
import {
  GlassCard,
  StatusBadge,
  MetricDisplay,
  WaveformAnimation,
  LiveIndicator,
} from "./shared/UIComponents";

export const PhaseCard = ({ phase = {}, isInactive = false }) => {
  const [pending, setPending] = React.useState(false);
  const isOffline = phase.status === "OFFLINE";
  const relayEnabled = phase.relay === true;
  const setRelay = async () => {
    if (!db || isOffline) {
      return;
    }

    setPending(true);
    try {
      const path = phase.name === "PHASE X" ? DATABASE_PATHS.relayX : DATABASE_PATHS.relayY;
      await set(ref(db, path), !relayEnabled);
    }
    finally { setPending(false); }
  };

  if (isInactive) {
    return (
      <GlassCard className="opacity-50" glow={false}>
        <div className="flex flex-col items-center justify-center h-full min-h-[350px]">
          <div className="text-5xl text-slate-600 mb-4">─</div>
          <h3 className="text-lg font-bold text-slate-500 mb-2">{phase.name}</h3>
          <p className="text-sm text-slate-600">Inactive</p>
          <div className="mt-6">
            <StatusBadge status="INACTIVE" />
          </div>
        </div>
      </GlassCard>
    );
  }

  return (
    <GlassCard>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-700/50">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center">
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 0.6, repeat: Infinity }}
                className="text-xl"
              >
                ⚙️
              </motion.div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">{phase.name}</h3>
              <p className="text-xs text-slate-400 mt-1">Power Distribution</p>
            </div>
          </div>
          <StatusBadge status={phase.status || "INACTIVE"} />
        </div>

        {/* Waveform */}
        <div className="flex justify-center py-4 bg-slate-800/20 rounded-lg">
          <WaveformAnimation color={phase.waveformColor} height={50} />
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-2 gap-4">
          <MetricDisplay
            label="Voltage"
            value={phase.voltage}
            unit="V"
            color="cyan"
          />
          <MetricDisplay
            label="Current"
            value={phase.current}
            unit="A"
            color="cyan"
          />
          <MetricDisplay
            label="Total Load"
            value={phase.load}
            unit="W"
            color="green"
          />
          <MetricDisplay
            label="Total Power"
            value={phase.power}
            unit="W"
            color="purple"
          />
        </div>

        {/* Relay Control */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-700/50">
          <div className="flex items-center gap-2">
            {isOffline
              ? <span className="text-xs font-bold text-red-400">RELAY: NO SIGNAL</span>
              : <LiveIndicator label={`RELAY: ${relayEnabled ? "ON" : "OFF"}`} />}
          </div>
          <div className="flex gap-2">
              <motion.button
                whileTap={{ scale: 0.95 }}
                disabled={pending || isOffline}
                onClick={setRelay}
                className={`rounded-md border px-3 py-1 text-xs font-bold ${relayEnabled ? "border-red-500 text-red-400" : "border-green-500 text-green-400"} disabled:cursor-default`}
              >
                Turn {relayEnabled ? "OFF" : "ON"}
              </motion.button>
          </div>
        </div>
      </div>
    </GlassCard>
  );
};

export default PhaseCard;
