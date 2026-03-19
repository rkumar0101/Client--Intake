import { cn } from "@/lib/utils";

type SectionCardProps = {
  title: string;
  description: string;
  badge?: string;
  children: React.ReactNode;
  className?: string;
};

export default function SectionCard({
  title,
  description,
  badge,
  children,
  className,
}: SectionCardProps) {
  return (
    <section
      className={cn(
        "rounded-[26px] border border-white/10 bg-white/[0.04] p-5 shadow-xl backdrop-blur",
        className
      )}
    >
      <div className="flex flex-col gap-4 border-b border-white/10 pb-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-white">{title}</h2>
          <p className="mt-1 text-sm text-zinc-400">{description}</p>
        </div>

        {badge ? (
          <div className="rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-200">
            {badge}
          </div>
        ) : null}
      </div>

      <div className="mt-5">{children}</div>
    </section>
  );
}