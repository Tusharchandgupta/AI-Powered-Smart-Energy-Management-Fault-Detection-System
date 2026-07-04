import { FiHome, FiZap, FiServer, FiShield, FiSun, FiCpu, FiAlertTriangle, FiMessageCircle, FiPieChart, FiSettings } from 'react-icons/fi';

const navItems = [
  { label: 'Overview', icon: FiHome, active: true },
  { label: '3-Phase Monitor', icon: FiZap },
  { label: 'Colonies', icon: FiServer },
  { label: 'Energy Flow', icon: FiShield },
  { label: 'Solar & Battery', icon: FiSun },
  { label: 'AI Predictions', icon: FiCpu },
  { label: 'Faults & Alerts', icon: FiAlertTriangle },
  { label: 'AI Assistant', icon: FiMessageCircle },
  { label: 'Reports', icon: FiPieChart },
  { label: 'Settings', icon: FiSettings },
];

function Sidebar() {
  return (
    <aside className="sticky top-5 hidden h-[calc(100vh-40px)] w-full max-w-[250px] flex-col gap-4 rounded-[28px] bg-glass p-5 shadow-glass lg:flex">
      <div className="space-y-3">
        <div className="rounded-3xl bg-slate-950/85 p-4 text-slate-300 shadow-lg shadow-cyan-500/10">
          <p className="text-xs uppercase tracking-[0.35em] text-cyan-300/80">Smart Grid</p>
          <h1 className="mt-2 text-xl font-semibold text-white">Control Center</h1>
          <p className="mt-1 text-xs leading-5 text-slate-400">AI-powered monitoring and fault detection.</p>
        </div>
      </div>
      <nav className="space-y-1.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              className={`flex w-full items-center gap-3 rounded-3xl px-4 py-3 text-left text-sm font-medium transition ${
                item.active
                  ? 'bg-cyan-500/10 text-cyan-200 shadow-[0_0_20px_rgba(56,189,248,0.18)]'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white'
              }`}>
              <Icon className="h-4 w-4" />
              {item.label}
            </button>
          );
        })}
      </nav>
      <div className="mt-auto rounded-3xl bg-slate-950/80 p-4 text-xs text-slate-300">
        <p className="uppercase tracking-[0.35em] text-cyan-300/80">System</p>
        <p className="mt-3 text-2xl font-semibold text-white">Stable</p>
        <p className="mt-2 leading-5 text-slate-400">Grid frequency is steady; energy flow is optimized.</p>
      </div>
    </aside>
  );
}

export default Sidebar;
