import { useState, FormEvent } from 'react';
import { Check, Plus, Trash2, Users, CalendarCheck2 } from 'lucide-react';
import { GroupBookingSummary, PrepItem, PrepStatus } from '../types/trip';
import { Modal } from './Modal';
import { StatusBadge } from './StatusBadge';

interface OverviewTabProps {
  prepItems: PrepItem[];
  crew: string[];
  groupBookings: GroupBookingSummary[];
  onTogglePrep: (id: string) => void;
  onSavePrep: (item: PrepItem, isNew: boolean) => void;
  onDeletePrep: (id: string) => void;
  onGoToItinerary: () => void;
}

const PREP_CATEGORIES = [
  'Documents',
  'Apps & Transit',
  'Money',
  'Packing',
  'Bookings',
  'Other',
];

export function OverviewTab({
  prepItems,
  crew,
  groupBookings,
  onTogglePrep,
  onSavePrep,
  onDeletePrep,
  onGoToItinerary,
}: OverviewTabProps) {
  const [editingPrep, setEditingPrep] = useState<PrepItem | null>(null);
  const [isNewPrep, setIsNewPrep] = useState(false);

  const doneCount = prepItems.filter((p) => p.status === 'Done').length;
  const pct = prepItems.length ? Math.round((doneCount / prepItems.length) * 100) : 0;

  const openAddPrep = () => {
    setIsNewPrep(true);
    setEditingPrep({
      id: `prep-${Date.now()}`,
      title: '',
      category: 'Packing',
      status: 'Todo',
      notes: '',
      url: '',
    });
  };

  const openEditPrep = (item: PrepItem) => {
    setIsNewPrep(false);
    setEditingPrep({ ...item });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!editingPrep || !editingPrep.title.trim()) return;
    onSavePrep(
      {
        ...editingPrep,
        title: editingPrep.title.trim(),
        notes: editingPrep.notes.trim(),
        url: editingPrep.url.trim(),
      },
      isNewPrep
    );
    setEditingPrep(null);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left 2 Columns */}
      <div className="lg:col-span-2 space-y-6">
        {/* Destination Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
            <img
              src={`${import.meta.env.BASE_URL}images/tokyo-shinjuku.jpg`}
              alt="Shinjuku Tokyo alleyway at night"
              className="w-full h-36 object-cover"
            />
            <div className="p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-rose-600">
                  Leg 1 • Jan 24–28
                </span>
                <a
                  href="https://www.airbnb.com/rooms/1490137280755977220"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-sky-600 hover:underline"
                >
                  Airbnb ↗
                </a>
              </div>
              <h3 className="font-bold text-slate-900 mt-1">Tokyo (Hatsudai Base)</h3>
              <p className="text-xs text-slate-600 mt-1">
                Yoyogi workout, Sauna Dojo, Go-Karts, Whisky Tasting, Palace 10K, Eagle Jazz Kissa, Aoyama Sushi Umi.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
            <img
              src={`${import.meta.env.BASE_URL}images/niseko-powder.jpg`}
              alt="Niseko powder skiing with Mt. Yotei"
              className="w-full h-36 object-cover"
            />
            <div className="p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-sky-600">
                  Leg 2 • Jan 28–Feb 1
                </span>
                <a
                  href="https://www.airbnb.com/rooms/835009633564805788"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-sky-600 hover:underline"
                >
                  Airbnb ↗
                </a>
              </div>
              <h3 className="font-bold text-slate-900 mt-1">Niseko United (Hirafu)</h3>
              <p className="text-xs text-slate-600 mt-1">
                Grand Hirafu &amp; Hanazono Japow, Kutchan grocery run, Nissan Serena van, Hirafutei Onsen, Mt. Yotei backcountry.
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Group Prep Checklist */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Group Pre-Trip Checklist
              </h3>
              <p className="text-xs text-slate-500">
                Check off items or customize notes — your changes save locally in your browser.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <div className="w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="text-xs font-bold text-slate-700">{pct}%</span>
              </div>
              <button
                onClick={openAddPrep}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {prepItems.map((item) => {
              const isDone = item.status === 'Done';
              return (
                <div
                  key={item.id}
                  className="py-3 flex items-start justify-between gap-3"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <button
                      onClick={() => onTogglePrep(item.id)}
                      aria-label={`Mark ${item.title} as ${isDone ? 'Todo' : 'Done'}`}
                      className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition cursor-pointer ${
                        isDone
                          ? 'bg-emerald-500 border-emerald-500 text-white'
                          : 'border-slate-300 hover:border-slate-400 bg-white'
                      }`}
                    >
                      {isDone && <Check className="w-3.5 h-3.5" />}
                    </button>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`text-sm font-semibold ${
                            isDone ? 'line-through text-slate-400' : 'text-slate-900'
                          }`}
                        >
                          {item.title}
                        </span>
                        <span className="text-[11px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 font-medium">
                          {item.category}
                        </span>
                      </div>
                      {item.notes && (
                        <p className="text-xs text-slate-600 mt-1">{item.notes}</p>
                      )}
                      {item.url && (
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block text-xs text-sky-600 hover:underline mt-1"
                        >
                          Open link ↗
                        </a>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => openEditPrep(item)}
                      className="text-xs font-medium text-slate-500 hover:text-slate-900 px-2 py-1 rounded-lg hover:bg-slate-100 cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => onDeletePrep(item.id)}
                      aria-label={`Delete ${item.title}`}
                      className="text-slate-400 hover:text-rose-600 p-1 rounded-lg hover:bg-rose-50 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
            {prepItems.length === 0 && (
              <p className="text-xs text-slate-500 py-4 text-center">
                No prep items yet. Click &ldquo;Add&rdquo; to create one.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Right Column: Shared Group Bookings & Crew */}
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
            onClick={onGoToItinerary}
            className="w-full py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition cursor-pointer"
          >
            View Day-by-Day Schedule →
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

      {/* Add / Edit Prep Modal */}
      <Modal
        open={editingPrep !== null}
        onClose={() => setEditingPrep(null)}
        title={isNewPrep ? 'Add Prep Item' : 'Edit Prep Item'}
      >
        {editingPrep && (
          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Title
              </label>
              <input
                type="text"
                required
                value={editingPrep.title}
                onChange={(e) =>
                  setEditingPrep({ ...editingPrep, title: e.target.value })
                }
                placeholder="e.g., Pack snow goggles"
                className="w-full text-sm border border-slate-300 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-rose-500"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Category
                </label>
                <select
                  value={editingPrep.category}
                  onChange={(e) =>
                    setEditingPrep({ ...editingPrep, category: e.target.value })
                  }
                  className="w-full text-sm border border-slate-300 rounded-xl px-3 py-2"
                >
                  {PREP_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Status
                </label>
                <select
                  value={editingPrep.status}
                  onChange={(e) =>
                    setEditingPrep({
                      ...editingPrep,
                      status: e.target.value as PrepStatus,
                    })
                  }
                  className="w-full text-sm border border-slate-300 rounded-xl px-3 py-2"
                >
                  <option value="Todo">Todo</option>
                  <option value="Done">Done</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Notes
              </label>
              <textarea
                rows={3}
                value={editingPrep.notes}
                onChange={(e) =>
                  setEditingPrep({ ...editingPrep, notes: e.target.value })
                }
                className="w-full text-sm border border-slate-300 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-rose-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Link URL (optional)
              </label>
              <input
                type="url"
                value={editingPrep.url}
                onChange={(e) =>
                  setEditingPrep({ ...editingPrep, url: e.target.value })
                }
                placeholder="https://..."
                className="w-full text-sm border border-slate-300 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-rose-500"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingPrep(null)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold cursor-pointer"
              >
                Save
              </button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}
