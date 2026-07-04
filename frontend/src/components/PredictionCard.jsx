import { Area, AreaChart, ResponsiveContainer } from 'recharts';

function PredictionCard({ data }) {
  return (
    <div className="rounded-[28px] bg-glass p-5 shadow-glass transition hover:-translate-y-0.5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">{data.title}</p>
          <h2 className="mt-3 text-2xl font-semibold text-white">Forecast</h2>
        </div>
        <span className="rounded-full bg-slate-900/70 px-4 py-2 text-sm text-slate-300">{data.meta}</span>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-3xl bg-slate-950/80 p-4 text-sm text-slate-300">
          <p className="text-slate-500">{data.labelA}</p>
          <p className="mt-2 text-xl font-semibold text-white">{data.valueA}</p>
        </div>
        <div className="rounded-3xl bg-slate-950/80 p-4 text-sm text-slate-300">
          <p className="text-slate-500">{data.labelB}</p>
          <p className="mt-2 text-xl font-semibold text-white">{data.valueB}</p>
        </div>
      </div>
      <div className="mt-5 h-36">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data.graphData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id={`${data.title}-gradient`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={data.accent} stopOpacity={0.7} />
                <stop offset="100%" stopColor={data.accent} stopOpacity={0.12} />
              </linearGradient>
            </defs>
            <Area type="monotone" dataKey="value" stroke={data.accent} fill={`url(#${data.title}-gradient)`} strokeWidth={3} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default PredictionCard;
