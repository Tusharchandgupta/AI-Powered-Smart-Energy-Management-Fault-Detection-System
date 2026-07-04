import React from "react";
import { motion } from "framer-motion";
import { GlassCard, MetricDisplay } from "./shared/UIComponents";

const weatherIcons = {
  cloud: "☁️",
  sun: "☀️",
  rain: "🌧️",
  wind: "💨",
  clear: "🌅",
};

export const WeatherCard = ({ data = {} }) => {
  const condition = String(data.condition || "Clear");

  const getWeatherIcon = (condition) => {
    if (condition.toLowerCase().includes("cloud")) return weatherIcons.cloud;
    if (condition.toLowerCase().includes("rain")) return weatherIcons.rain;
    if (condition.toLowerCase().includes("clear")) return weatherIcons.clear;
    return weatherIcons.sun;
  };

  return (
    <GlassCard>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-700/50">
          <div className="flex items-center gap-3">
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="text-3xl"
            >
              {getWeatherIcon(condition)}
            </motion.div>
            <div>
              <h3 className="text-xl font-bold text-white">WEATHER INTELLIGENCE</h3>
              <p className="text-xs text-slate-400 mt-1">Local conditions</p>
            </div>
          </div>
        </div>

        {/* Condition & Temperature */}
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-slate-400 mb-2">Condition</div>
            <div className="text-2xl font-bold text-cyan-400">
              {condition}
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-slate-400 mb-2">Temperature</div>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.6 }}
              className="text-4xl font-bold text-yellow-400"
            >
              {data.temperature ?? 0}°C
            </motion.div>
          </div>
        </div>

        {/* Weather Metrics Grid */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-700/50">
          <MetricDisplay
            label="Humidity"
            value={data.humidity ?? 0}
            unit="%"
            color="cyan"
          />
          <MetricDisplay
            label="Wind Speed"
            value={data.windSpeed ?? 0}
            unit="km/h"
            color="cyan"
          />
          <MetricDisplay
            label="Rain Probability"
            value={data.rainProbability ?? 0}
            unit="%"
            color="blue"
          />
        </div>

        {/* Sunrise & Sunset */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-700/50">
          <div className="bg-slate-800/30 p-3 rounded-lg">
            <div className="text-xs text-slate-400 mb-2 flex items-center gap-1">
              <span>🌅</span> Sunrise
            </div>
            <div className="text-sm font-bold text-orange-400">
              {data.sunrise || "--:--"}
            </div>
          </div>
          <div className="bg-slate-800/30 p-3 rounded-lg">
            <div className="text-xs text-slate-400 mb-2 flex items-center gap-1">
              <span>🌇</span> Sunset
            </div>
            <div className="text-sm font-bold text-pink-400">
              {data.sunset || "--:--"}
            </div>
          </div>
        </div>
      </div>
    </GlassCard>
  );
};

export default WeatherCard;
