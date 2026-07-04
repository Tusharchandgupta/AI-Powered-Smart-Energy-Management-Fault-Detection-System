import React from "react";
import { useFirebaseData } from "../hooks/useFirebaseData";
import { Header } from "../components/Header";
import { TransformerCard } from "../components/TransformerCard";
import { PhaseCard } from "../components/PhaseCard";
import { LoadBalancingEngine } from "../components/LoadBalancer";
import { SolarCard } from "../components/SolarCard";
import { WeatherCard } from "../components/WeatherCard";
import { BatteryCard } from "../components/BatteryCard";
import { PhaseLoadGraph } from "../components/PhaseLoadGraph";
import { AIChat } from "../components/AIChat";
import { AlertCard } from "../components/AlertCard";
import { FaultDetectionCard } from "../components/FaultCard";
import { SystemSummary } from "../components/SystemSummary";

export const Dashboard = () => {
  const {
    monitoring,
    lastMonitoring,
    controls,
    weather,
    history,
    system,
    isOffline,
    lastHeartbeatWallTime,
  } = useFirebaseData();
  const phases = monitoring.phases || {};
  const phaseCards = [
    { name: "PHASE X", waveformColor: "#00d9ff", ...phases.phaseX },
    { name: "PHASE Y", waveformColor: "#a020f0", ...phases.phaseY },
  ];

  return (
    <div className="dashboard-compact min-h-screen bg-slate-950 text-sm text-slate-100">
      {/* Background gradient effects */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      {/* Main Content */}
      <div className="relative z-10">
        {/* Header */}
        <Header
          system={system}
          controls={controls}
          socket={phases.socket}
          isOffline={isOffline}
          lastHeartbeatWallTime={lastHeartbeatWallTime}
        />

        {/* Main Grid */}
        <div className="mx-auto max-w-[1600px] space-y-4 px-3 py-4 md:px-4 lg:px-5">
          {/* Transformer + the two connected phases */}
          <section className="grid grid-cols-1 gap-4 lg:grid-cols-4">
            <TransformerCard data={monitoring.transformer || {}} />
            {phaseCards.map((phase) => (
              <PhaseCard key={phase.name} phase={phase} />
            ))}
          </section>

          {/* Advanced controls + Solar + Weather */}
          <section className="grid grid-cols-1 gap-4 lg:grid-cols-4">
            <LoadBalancingEngine controls={controls} socket={phases.socket || {}} phaseX={phases.phaseX} phaseY={phases.phaseY} isOffline={isOffline} />
            <SolarCard data={monitoring.solar || {}} weather={weather} />
            <WeatherCard data={weather} />
          </section>

          {/* Section 4: Battery + Graph + AI Chat */}
          <section className="grid grid-cols-1 gap-4 lg:grid-cols-4">
            <BatteryCard data={monitoring.battery || {}} />
            <PhaseLoadGraph
              phaseXPower={phases.phaseX?.power}
              phaseYPower={phases.phaseY?.power}
              history={history}
              isOffline={isOffline}
            />
            <AIChat
              energyData={{ monitoring: lastMonitoring, system, weather, isOffline }}
              isOffline={isOffline}
            />
          </section>

          {/* Section 5: Bottom Panels - Alerts + Summary + Faults */}
          <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <AlertCard alerts={[]} />
            <SystemSummary
              summary={{
                totalLoad: isOffline ? "--" : `${(Number(phases.phaseX?.load) || 0) + (Number(phases.phaseY?.load) || 0)} W`,
                totalEnergy: isOffline ? "--" : `${Number(monitoring.transformer?.energy) || 0} kWh`,
                activePhases: isOffline ? "--" : `${phaseCards.filter((phase) => phase.relay).length} / ${phaseCards.length}`,
                efficiency: isOffline ? "--" : `${Math.round((Number(monitoring.transformer?.pf) || 0.96) * 100)}%`,
                systemHealth: isOffline ? "Offline" : "Excellent",
              }}
            />
            <FaultDetectionCard faults={{}} />
          </section>

          {/* Footer */}
          <footer className="border-t border-slate-700/50 pt-4 text-center text-[11px] text-slate-500">
            <p>Energy Management System v2.0 • Real-time data synchronization enabled</p>
            <p className="mt-2">All data is synchronized in real-time</p>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
