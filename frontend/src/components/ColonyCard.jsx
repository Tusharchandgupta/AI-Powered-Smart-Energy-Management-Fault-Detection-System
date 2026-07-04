function ColonyCard({ data }) {
  return (
    <div className="rounded-[28px] bg-glass p-3.5 shadow-glass transition hover:-translate-y-0.5">
      <div className="flex items-center justify-between gap-2.5">
        <div>
          <h3 className="text-[11px] uppercase tracking-[0.35em] text-slate-400">{data.title}</h3>
          <p className="mt-1.5 text-xl font-semibold text-white">{data.power}</p>
        </div>
        <div className={`rounded-3xl px-3 py-1.5 text-[11px] font-semibold ${data.status === 'OK' ? 'bg-emerald-500/10 text-emerald-200' : 'bg-rose-500/10 text-rose-200'}`}>
          {data.status}
        </div>
      </div>
      <div className="mt-3.5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-3xl bg-slate-950/80 p-4 text-sm text-slate-300">
          <div className="text-slate-500">Voltage</div>
          <div className="mt-2 text-lg font-semibold text-white">{data.voltage}</div>
        </div>
        <div className="rounded-3xl bg-slate-950/80 p-4 text-sm text-slate-300">
          <div className="text-slate-500">Current</div>
          <div className="mt-2 text-lg font-semibold text-white">{data.current}</div>
        </div>
      </div>
    </div>
  );
}

export default ColonyCard;
