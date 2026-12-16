import { Users, CalendarCheck2 } from 'lucide-react';
import type { DayPlan, GroupBookingSummary } from '../types/trip';
import { StatusBadge } from './StatusBadge';

interface OverviewTabProps {
  days: DayPlan[];
  crew: string[];
  groupBookings: GroupBookingSummary[];
  onGoToItinerary: (dayNum?: number) => void;
}

const LEGS = [
  {
    label: 'Leg 1 • Jan 24–28',
    title: 'Tokyo',
    base: 'Hatsudai',
    color: 'text-rose-600',
    image: 'tokyo-shinjuku.jpg',
    imageAlt: 'Shinjuku alley at night',
    lodging: 'https://www.airbnb.com/rooms/1490137280755977220',
    firstDay: 1,
    lastDay: 4,
  },
  {
    label: 'Leg 2 • Jan 28–Feb 1',
    title: 'Niseko United',
    base: 'Hirafu',
    color: 'text-sky-700',
    image: 'niseko-powder.jpg',
    imageAlt: 'Powder skiing in Niseko with Mt. Yotei in the background',
    lodging: 'https://www.airbnb.com/rooms/835009633564805788',
    firstDay: 5,
    lastDay: 9,
  },
];

export function OverviewTab({ days, crew, groupBookings, onGoToItinerary }: OverviewTabProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <section aria-label="Trip highlights" className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:col-span-2 items-start">
        {LEGS.map((leg) => (
          <article key={leg.title} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
            <img
              src={`${import.meta.env.BASE_URL}images/${leg.image}`}
              alt={leg.imageAlt}
              className="w-full h-36 object-cover"
            />
            <div className="p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className={`text-xs font-bold uppercase tracking-wider ${leg.color}`}>
                  {leg.label}
                </p>
                <a
                  href={leg.lodging}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${leg.base} Airbnb`}
                  className="text-sm font-semibold text-sky-700 hover:underline"
                >
                  Airbnb
                </a>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mt-1">{leg.title}</h3>
              <p className="text-sm text-slate-600">Based in {leg.base}</p>
              <ul className="mt-3 divide-y divide-slate-100 border-t border-slate-100">
                {days.filter(({ dayNum }) => dayNum >= leg.firstDay && dayNum <= leg.lastDay).map((day) => (
                  <li key={day.dayNum}>
                    <button
                      type="button"
                      onClick={() => onGoToItinerary(day.dayNum)}
                      className="block w-full rounded-md py-2.5 text-left cursor-pointer hover:bg-slate-50 hover:text-sky-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
                    >
                      <span className="block text-xs font-medium text-slate-600">{day.date}</span>
                      <span className="block text-sm font-semibold">{day.title}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </section>

      <div className="space-y-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <CalendarCheck2 className="w-4 h-4 text-rose-600" />
              <h3 className="text-sm font-bold text-slate-900">
                Shared Group Bookings
              </h3>
            </div>
          </div>

          <div className="space-y-2.5">
            {groupBookings.map((gb) => (
              <div
                key={gb.id}
                className="border border-slate-100 bg-slate-50/70 rounded-xl p-3 flex items-start justify-between gap-2"
              >
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-900">{gb.label}</div>
                  <div className="text-[11px] text-slate-600 mt-0.5">{gb.detail}</div>
                </div>
                <StatusBadge status={gb.status} />
              </div>
            ))}
          </div>

          <button
            onClick={() => onGoToItinerary()}
            className="w-full py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition cursor-pointer"
          >
            View Day-by-Day Schedule
          </button>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-3">
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-slate-700" />
            <h3 className="text-sm font-bold text-slate-900">
              The Crew ({crew.length})
            </h3>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {crew.map((name) => (
              <span
                key={name}
                className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-[11px] font-medium"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
