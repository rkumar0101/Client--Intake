type ProgressCardProps = {
  percent: number;
  left: number;
  answered: number;
  total: number;
};

export default function ProgressCard({
  percent,
  left,
  answered,
  total,
}: ProgressCardProps) {
  return (
    <div className="rounded-[26px] border border-white/10 bg-white/[0.04] p-5 shadow-xl backdrop-blur">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-zinc-400">Form completion</p>
          <h3 className="mt-1 text-3xl font-semibold text-white">{percent}%</h3>
        </div>

        <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 px-3 py-2 text-right">
          <p className="text-xs uppercase tracking-wide text-emerald-200">
            Info left
          </p>
          <p className="text-lg font-semibold text-white">{left}%</p>
        </div>
      </div>

      <div className="mt-5 h-3 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-blue-500 via-cyan-400 to-emerald-400 transition-all duration-300"
          style={{ width: `${percent}%` }}
        />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
          <p className="text-xs uppercase tracking-wide text-zinc-500">
            Fields filled
          </p>
          <p className="mt-1 text-xl font-semibold text-white">
            {answered}/{total}
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
          <p className="text-xs uppercase tracking-wide text-zinc-500">
            Status
          </p>
          <p className="mt-1 text-xl font-semibold text-white">
            {percent === 100
              ? "Ready"
              : percent >= 75
              ? "Almost done"
              : percent >= 40
              ? "Good progress"
              : "Just started"}
          </p>
        </div>
      </div>

      <p className="mt-4 text-xs leading-5 text-zinc-500">
        Nothing is mandatory. This score only shows how much information has been filled.
      </p>
    </div>
  );
}