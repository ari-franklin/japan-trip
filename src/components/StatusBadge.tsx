interface StatusBadgeProps {
  status: string;
}

const STATUS_STYLES: Record<string, string> = {
  Confirmed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Booked: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Done: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Active: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Changed: 'bg-amber-50 text-amber-800 border-amber-200',
  'Needs Action': 'bg-rose-50 text-rose-700 border-rose-200',
  Todo: 'bg-slate-100 text-slate-700 border-slate-200',
  Planned: 'bg-sky-50 text-sky-700 border-sky-200',
  Idea: 'bg-purple-50 text-purple-700 border-purple-200',
  Reference: 'bg-slate-100 text-slate-600 border-slate-200',
  Skipped: 'bg-slate-100 text-slate-400 border-slate-200 line-through',
};

export function StatusBadge({ status }: StatusBadgeProps) {
  const cls = STATUS_STYLES[status] ?? 'bg-slate-100 text-slate-700 border-slate-200';
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-semibold border ${cls}`}
    >
      {status}
    </span>
  );
}
