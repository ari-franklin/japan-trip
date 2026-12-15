interface HeroBannerProps {
  prepDone: number;
  prepTotal: number;
  totalDays: number;
  crewCount: number;
}

export function HeroBanner({
  prepDone,
  prepTotal,
  totalDays,
  crewCount,
}: HeroBannerProps) {
  return (
    <section className="relative rounded-2xl overflow-hidden shadow-sm border border-slate-200 bg-slate-900">
      <img
        src={`${import.meta.env.BASE_URL}images/hero-japan.jpg`}
        alt="Tokyo and Mt. Fuji winter skyline"
        className="w-full h-52 sm:h-64 object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/45 to-transparent" />
      <div className="absolute inset-0 p-5 sm:p-8 flex flex-col justify-end">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-white/15 backdrop-blur text-white text-xs font-medium mb-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              Shared Group Guide • {crewCount} Travelers
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Tokyo &amp; Niseko United 2027
            </h2>
            <p className="text-sm text-slate-200 mt-1">
              Sun, Jan 24 – Mon, Feb 1, 2027 • Hatsudai (Tokyo) &amp; Hirafu (Hokkaido)
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="bg-white/15 backdrop-blur rounded-xl px-3.5 py-2 text-white text-center">
              <div className="text-xs text-slate-200">Trip Length</div>
              <div className="text-base font-bold">{totalDays} Days</div>
            </div>
            <div className="bg-white/15 backdrop-blur rounded-xl px-3.5 py-2 text-white text-center">
              <div className="text-xs text-slate-200">Prep Done</div>
              <div className="text-base font-bold">
                {prepDone}/{prepTotal}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
