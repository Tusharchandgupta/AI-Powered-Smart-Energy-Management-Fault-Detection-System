import React from "react";
import { motion } from "framer-motion";
import { ref, set } from "firebase/database";
import { db, DATABASE_PATHS } from "../firebase/firebase";
import { GlassCard, ToggleSwitch } from "./shared/UIComponents";

const ControlRow = ({ title, description, enabled, onChange, disabled, tone = "cyan" }) => {
  const tones = { cyan: "from-cyan-500/10 border-cyan-500/20", blue: "from-blue-500/10 border-blue-500/20", purple: "from-purple-500/10 border-purple-500/20", red: "from-red-500/10 border-red-500/20" };
  return <div className={`flex items-center justify-between rounded-lg border bg-gradient-to-r ${tones[tone]} to-transparent px-3 py-2`}>
    <div className="min-w-0 pr-3"><div className="font-semibold text-slate-100">{title}</div><div className="mt-0.5 text-[10px] text-slate-500">{description}</div></div>
    <ToggleSwitch enabled={enabled} onChange={onChange} disabled={disabled} size="sm" />
  </div>;
};

export const LoadBalancingEngine = ({ controls = {}, socket = {}, phaseX = {}, phaseY = {}, isOffline = true }) => {
  const [pending, setPending] = React.useState(false);
  const [error, setError] = React.useState("");
  const autoBalance = controls.autoBalance === true;
  const write = async (path, value) => {
    if (!db || isOffline) {
      setError("Firebase is not configured. Showing fallback data only.");
      return;
    }

    setPending(true); setError("");
    try { await set(ref(db, path), value); }
    catch { setError("Firebase command failed. No state was changed."); }
    finally { setPending(false); }
  };
  const selectPhase = async (phase) => {
    if (isOffline) return;
    setPending(true); setError("");
    try {
      await set(ref(db, DATABASE_PATHS.autoBalance), false);
      await set(ref(db, phase === "PHASE_X" ? DATABASE_PATHS.relayLoadX : DATABASE_PATHS.relayLoadY), true);
      await set(ref(db, phase === "PHASE_X" ? DATABASE_PATHS.relayLoadY : DATABASE_PATHS.relayLoadX), false);
    } catch { setError("Firebase command failed. No state was changed."); }
    finally { setPending(false); }
  };
  const px = Number(phaseX.power ?? phaseX.load) || 0;
  const py = Number(phaseY.power ?? phaseY.load) || 0;
  const total = px + py || 1;
  const socketLabel = socket.connectedTo === "PHASE_X" ? "Socket: Phase X" : socket.connectedTo === "PHASE_Y" ? "Socket: Phase Y" : "Socket: Disconnected";

  return <GlassCard className="lg:col-span-2"><div className="space-y-3">
    <div className="flex items-center justify-between border-b border-slate-700/50 pb-3">
      <div><p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-cyan-400">Relay &amp; Load Management</p><h3 className="mt-1 text-xl font-bold text-white">ADVANCED CONTROL CENTER</h3></div>
      <div className={`rounded-full border px-2 py-1 text-[10px] font-semibold ${error || isOffline ? "border-red-500/30 bg-red-500/10 text-red-400" : "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"}`}>{isOffline ? "ESP32 OFFLINE" : pending ? "SENDING..." : error ? "CONNECTION ERROR" : "FIREBASE CONNECTED"}</div>
    </div>
    <div className="grid gap-2 md:grid-cols-2">
      <ControlRow title="Auto Balance" description="Automatically selects the load phase" enabled={autoBalance} onChange={(enabled) => write(DATABASE_PATHS.autoBalance, enabled)} disabled={pending || isOffline} />
      <ControlRow title="Shift Load to Phase X" description={`Socket current: ${socket.current ?? "--"}${socket.current == null ? "" : " A"}`} enabled={controls.relayLoadX === true} onChange={() => selectPhase("PHASE_X")} disabled={pending || isOffline} tone="blue" />
      <ControlRow title="Shift Load to Phase Y" description={`Socket power: ${socket.power ?? "--"}${socket.power == null ? "" : " W"}`} enabled={controls.relayLoadY === true} onChange={() => selectPhase("PHASE_Y")} disabled={pending || isOffline} tone="purple" />
    </div>
    <div className="grid grid-cols-3 gap-2 border-t border-slate-700/50 pt-3">
      <div className="rounded-lg bg-slate-950/40 px-3 py-2"><div className="text-[10px] uppercase text-slate-500">Socket feed</div><div className="mt-1 font-bold text-cyan-400">{socketLabel}</div></div>
      <div className="rounded-lg bg-slate-950/40 px-3 py-2"><div className="text-[10px] uppercase text-slate-500">Control mode</div><div className="mt-1 font-bold text-emerald-400">{autoBalance ? "AUTO" : "MANUAL"}</div></div>
      <div className="rounded-lg bg-slate-950/40 px-3 py-2"><div className="text-[10px] uppercase text-slate-500">Socket power</div><div className="mt-1 font-bold text-purple-400">{socket.power == null ? "--" : `${socket.power} W`}</div></div>
    </div>
    <div className="flex h-2 overflow-hidden rounded-full bg-slate-800" title={`Phase X ${px}W / Phase Y ${py}W`}>
      <div className="bg-cyan-400 transition-all" style={{ width: `${px / total * 100}%` }} />
      <div className="bg-purple-500 transition-all" style={{ width: `${py / total * 100}%` }} />
    </div>
    <motion.div animate={{ opacity: [0.65, 1, 0.65] }} transition={{ duration: 2, repeat: Infinity }} className={`text-[10px] ${error || isOffline ? "text-red-400" : "text-slate-500"}`}>{isOffline ? "Socket Disconnected" : error || `Socket current: ${socket.current ?? "--"} A · Active phase: ${socket.connectedTo || "UNKNOWN"}`}</motion.div>
  </div></GlassCard>;
};
