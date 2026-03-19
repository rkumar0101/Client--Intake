type ProgressCardProps = {
  percent: number;
  left: number;
  answeredRequired: number;
  totalRequired: number;
};

export default function ProgressCard({
  percent,
  left,
  answeredRequired,
  totalRequired,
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
            Required done
          </p>
          <p className="mt-1 text-xl font-semibold text-white">
            {answeredRequired}/{totalRequired}
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
          <p className="text-xs uppercase tracking-wide text-zinc-500">
            Status
          </p>
          <p className="mt-1 text-xl font-semibold text-white">
            {percent === 100 ? "Ready" : percent >= 70 ? "Almost done" : "In progress"}
          </p>
        </div>
      </div>
    </div>
  );
}