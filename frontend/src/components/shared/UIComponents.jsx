import React from "react";
import { motion } from "framer-motion";

// Reusable Glass Morphism Card component
export const GlassCard = ({
  children,
  className = "",
  glow = true,
  delay = 0,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      className={`
        backdrop-blur-md bg-gradient-to-br from-slate-900/50 to-slate-900/30
        border border-slate-700/50 rounded-xl p-4
        transition-all duration-300 hover:border-slate-600/70
        ${glow ? "shadow-xl shadow-cyan-500/10" : ""}
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
};

// Status Badge component
export const StatusBadge = ({ status, size = "md" }) => {
  const statusConfig = {
    ACTIVE: { bg: "bg-green-500/20", text: "text-green-400", dot: "bg-green-500" },
    INACTIVE: {
      bg: "bg-slate-500/20",
      text: "text-slate-400",
      dot: "bg-slate-500",
    },
    CRITICAL: { bg: "bg-red-500/20", text: "text-red-400", dot: "bg-red-500" },
    OFFLINE: { bg: "bg-red-500/20", text: "text-red-400", dot: "bg-red-500" },
    WARNING: {
      bg: "bg-yellow-500/20",
      text: "text-yellow-400",
      dot: "bg-yellow-500",
    },
    GOOD: { bg: "bg-green-500/20", text: "text-green-400", dot: "bg-green-500" },
    EXCELLENT: {
      bg: "bg-emerald-500/20",
      text: "text-emerald-400",
      dot: "bg-emerald-500",
    },
  };

  const config = statusConfig[status] || statusConfig.INACTIVE;
  const sizeClass = size === "sm" ? "text-xs px-2 py-1" : "text-sm px-3 py-1.5";

  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      className={`
        inline-flex items-center gap-2
        ${config.bg} ${config.text}
        rounded-full ${sizeClass}
        font-medium
      `}
    >
      <div className={`w-2 h-2 rounded-full ${config.dot} animate-pulse`} />
      {status}
    </motion.div>
  );
};

// Animated Counter component
export const AnimatedCounter = ({ value, suffix = "", prefix = "", duration = 1 }) => {
  const [displayValue, setDisplayValue] = React.useState(0);
  const numericValue = Number(value);
  const isNumeric = Number.isFinite(numericValue);

  React.useEffect(() => {
    if (!isNumeric) {
      setDisplayValue(value ?? "—");
      return;
    }
    let start = 0;
    const increment = numericValue / (duration * 60);
    const timer = setInterval(() => {
      start += increment;
      if (start >= numericValue) {
        setDisplayValue(numericValue);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(start));
      }
    }, 1000 / 60);

    return () => clearInterval(timer);
  }, [value, duration, isNumeric, numericValue]);

  return (
    <span>
      {prefix}
      {typeof displayValue === "number"
        ? displayValue.toFixed(numericValue % 1 !== 0 ? 1 : 0)
        : displayValue}
      {suffix}
    </span>
  );
};

// Circular Progress component
export const CircularProgress = ({ value, size = 120, thickness = 8 }) => {
  const radius = size / 2 - thickness / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (value / 100) * circumference;

  const getColor = () => {
    if (value >= 80) return "#10b981";
    if (value >= 60) return "#3b82f6";
    if (value >= 40) return "#f59e0b";
    return "#ef4444";
  };

  return (
    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex flex-col items-center">
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(51, 65, 85, 0.3)"
          strokeWidth={thickness}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={getColor()}
          strokeWidth={thickness}
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          strokeLinecap="round"
        />
      </svg>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="absolute text-center"
      >
        <div className="text-2xl font-bold text-cyan-400">{value}%</div>
      </motion.div>
    </motion.div>
  );
};

// Metric Display component
export const MetricDisplay = ({ label, value, unit = "", icon: Icon = null, color = "cyan" }) => {
  const colorClasses = {
    cyan: "text-cyan-400",
    green: "text-green-400",
    red: "text-red-400",
    purple: "text-purple-400",
    yellow: "text-yellow-400",
    slate: "text-slate-300",
  };

  const isMissing = value === null || value === undefined;
  const displayValue = isMissing ? "--" : value;
  const displayUnit = isMissing || value === "NA" ? "" : unit;

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2 text-slate-400 text-sm">
        {Icon && <Icon className="w-4 h-4" />}
        <span>{label}</span>
      </div>
      <div className={`text-2xl font-bold ${colorClasses[color]}`}>
        <AnimatedCounter value={displayValue} suffix={displayUnit ? ` ${displayUnit}` : ""} />
      </div>
    </div>
  );
};

// Live Indicator component
export const LiveIndicator = ({ label = "LIVE" }) => {
  return (
    <motion.div
      animate={{ opacity: [1, 0.5, 1] }}
      transition={{ duration: 1, repeat: Infinity }}
      className="flex items-center gap-2 text-green-400 text-xs font-bold"
    >
      <div className="w-2 h-2 bg-green-500 rounded-full" />
      {label}
    </motion.div>
  );
};

// Toggle Switch component
export const ToggleSwitch = ({ enabled = false, onChange, size = "md", disabled = false }) => {
  const sizeClasses = size === "sm" ? "h-5 w-9" : "h-6 w-11";
  const toggleClasses = size === "sm" ? "h-4 w-4" : "h-5 w-5";

  return (
    <motion.button
      onClick={() => onChange(!enabled)}
      disabled={disabled}
      className={`
        relative inline-flex items-center rounded-full transition-colors
        ${sizeClasses}
        ${enabled ? "bg-green-500/30 border border-green-500" : "bg-slate-700/30 border border-slate-600"}
        ${disabled ? "cursor-wait opacity-50" : ""}
      `}
    >
      <motion.div
        layout
        className={`
          ${toggleClasses}
          rounded-full
          ${enabled ? "bg-green-400" : "bg-slate-400"}
        `}
        style={{
          marginLeft: enabled ? "auto" : 0,
          marginRight: enabled ? 0 : "auto",
        }}
      />
    </motion.button>
  );
};

// Animated Flow Line component (for load balancing visual)
export const AnimatedFlowLine = ({ active = true, direction = "right" }) => {
  return (
    <svg className="w-full h-12" viewBox="0 0 200 50" preserveAspectRatio="none">
      <defs>
        <linearGradient id="flowGradient" x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#06b6d4" stopOpacity="0" />
          <stop offset="50%" stopColor="#06b6d4" stopOpacity="1" />
          <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
        </linearGradient>
      </defs>
      {active && (
        <motion.path
          d="M 10,25 Q 50,25 100,25 T 190,25"
          stroke="url(#flowGradient)"
          strokeWidth="3"
          fill="none"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2, repeat: Infinity }}
        />
      )}
      <path
        d="M 10,25 Q 50,25 100,25 T 190,25"
        stroke="rgba(6, 182, 212, 0.1)"
        strokeWidth="3"
        fill="none"
        strokeDasharray="5,5"
      />
    </svg>
  );
};

// Waveform Animation component
export const WaveformAnimation = ({ color = "#00D9FF", height = 60 }) => {
  const waves = Array.from({ length: 4 }, (_, i) => i);

  return (
    <div className="flex items-center justify-center gap-1" style={{ height }}>
      {waves.map((i) => (
        <motion.div
          key={i}
          className="rounded-full"
          style={{
            width: "3px",
            height: "100%",
            backgroundColor: color,
            opacity: 0.6,
          }}
          animate={{ scaleY: [0.3, 1, 0.3] }}
          transition={{
            duration: 0.8,
            repeat: Infinity,
            delay: i * 0.1,
          }}
        />
      ))}
    </div>
  );
};
