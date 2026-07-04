import React from "react";
import { GlassCard, CircularProgress, AnimatedCounter } from "./shared/UIComponents";

export const OverviewCard = () => {
  const overviewStats = [
    {
      title: "System Health",
      value: 89,
      type: "percentage",
      color: "cyan",
    },
    {
      title: "Total Load",
      value: 496,
      unit: "W",
      color: "cyan",
    },
    {
      title: "Active Phases",
      value: "2/3",
      color: "purple",
    },
    {
      title: "Energy Today",
      value: 1.23,
      unit: "kWh",
      color: "green",
    },
    {
      title: "Frequency",
      value: 50.02,
      unit: "Hz",
      color: "slate",
    },
  ];

  return (
    <div className="mb-4 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-5">
      {overviewStats.map((stat, index) => (
        <GlassCard key={index} delay={index * 0.1}>
          <div className="flex flex-col items-center justify-center text-center h-full">
            <div className="text-sm font-semibold text-slate-400 mb-4">
              {stat.title}
            </div>

            {stat.type === "percentage" ? (
              <div className="flex justify-center">
                <CircularProgress value={stat.value} size={100} thickness={6} />
              </div>
            ) : (
              <div>
                <div
                  className={`text-3xl font-bold mb-2 ${
                    stat.color === "cyan"
                      ? "text-cyan-400"
                      : stat.color === "green"
                      ? "text-green-400"
                      : stat.color === "purple"
                      ? "text-purple-400"
                      : "text-slate-300"
                  }`}
                >
                  <AnimatedCounter
                    value={typeof stat.value === "string" ? stat.value : stat.value}
                    suffix={` ${stat.unit || ""}`}
                  />
                </div>
                {stat.type !== "percentage" && (
                  <div className="text-xs text-slate-500">{stat.title}</div>
                )}
              </div>
            )}

            {stat.type === "percentage" && (
              <div className="mt-4 text-sm text-emerald-400 font-semibold">
                Excellent
              </div>
            )}
          </div>
        </GlassCard>
      ))}
    </div>
  );
};
