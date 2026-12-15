import { useState, FormEvent } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { BlockStatus, DayPlan, ItineraryBlock } from '../types/trip';
import { Modal } from './Modal';

interface ItineraryTabProps {
  days: DayPlan[];
  selectedDay: number;
  onSelectDay: (dayNum: number) => void;
  onUpdateBlockStatus: (dayNum: number, blockId: string, status: BlockStatus) => void;
  onUpdateBlockNote: (dayNum: number, blockId: string, note: string) => void;
  onSaveBlock: (dayNum: number, block: ItineraryBlock, isNew: boolean) => void;
  onDeleteBlock: (dayNum: number, blockId: string) => void;
}

const BLOCK_STATUSES: BlockStatus[] = ['Planned', 'Booked', 'Done', 'Skipped'];

export function ItineraryTab({
  days,
  selectedDay,
  onSelectDay,
  onUpdateBlockStatus,
  onUpdateBlockNote,
  onSaveBlock,
  onDeleteBlock,
}: ItineraryTabProps) {
  const currentDay = days.find((d) => d.dayNum === selectedDay) ?? days[0];

  const [editingBlock, setEditingBlock] = useState<ItineraryBlock | null>(null);
  const [isNewBlock, setIsNewBlock] = useState(false);

  const openAddBlock = () => {
    setIsNewBlock(true);
    setEditingBlock({
      id: `blk-${Date.now()}`,
      time: '',
      title: '',
      details: '',
      status: 'Planned',
      note: '',
    });
  };

  const openEditBlock = (block: ItineraryBlock) => {
    setIsNewBlock(false);
    setEditingBlock({ ...block });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!editingBlock || !editingBlock.title.trim() || !currentDay) return;
    onSaveBlock(
      currentDay.dayNum,
      {
        ...editingBlock,
        time: editingBlock.time.trim() || 'TBD',
        title: editingBlock.title.trim(),
        details: editingBlock.details.trim(),
      },
      isNewBlock
    );
    setEditingBlock(null);
  };

  if (!currentDay) return null;

  return (
    <div className="space-y-5">
      {/* Day Selector Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-bold text-slate-900">
            Day-by-Day Group Itinerary
          </h3>
          <span className="text-xs text-slate-500">
            Sun, Jan 24 – Mon, Feb 1, 2027
          </span>
        </div>
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {days.map((d) => {
            const active = d.dayNum === currentDay.dayNum;
            return (
              <button
                key={d.dayNum}
                onClick={() => onSelectDay(d.dayNum)}
                className={`shrink-0 px-3 py-2 rounded-xl border text-left transition cursor-pointer ${
                  active
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <div
                  className={`text-[10px] font-bold uppercase ${
                    active ? 'text-rose-300' : 'text-slate-500'
                  }`}
                >
                  Day {d.dayNum}
                </div>
                <div className="text-xs font-semibold">{d.date}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Day Detail */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-5">
        <div className="border-b border-slate-100 pb-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="px-2.5 py-1 rounded-md bg-rose-50 text-rose-700 text-xs font-bold">
              Day {currentDay.dayNum} • {currentDay.date}
            </span>
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold text-slate-500">
                {currentDay.location}
              </span>
              <button
                onClick={openAddBlock}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add Activity
              </button>
            </div>
          </div>
          <h2 className="text-xl font-extrabold text-slate-900 mt-2">
            {currentDay.title}
          </h2>
          <p className="text-sm text-slate-600 mt-1">{currentDay.summary}</p>
        </div>

        <div className="space-y-4">
          {currentDay.blocks.map((b) => (
            <div
              key={b.id}
              className="border border-slate-200 rounded-xl p-4 space-y-2"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-800 text-xs font-bold">
                    {b.time}
                  </span>
                  <h4 className="text-sm font-bold text-slate-900">{b.title}</h4>
                </div>
                <div className="flex items-center gap-1.5">
                  <select
                    value={b.status}
                    onChange={(e) =>
                      onUpdateBlockStatus(
                        currentDay.dayNum,
                        b.id,
                        e.target.value as BlockStatus
                      )
                    }
                    className="text-xs font-semibold border border-slate-200 rounded-lg px-2 py-1 bg-white cursor-pointer"
                  >
                    {BLOCK_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  <button
                    onClick={() => openEditBlock(b)}
                    aria-label={`Edit ${b.title}`}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-slate-800 hover:bg-slate-100 cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => onDeleteBlock(currentDay.dayNum, b.id)}
                    aria-label={`Delete ${b.title}`}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              {b.details && (
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {b.details}
                </p>
              )}
              <div className="pt-1">
                <input
                  type="text"
                  value={b.note}
                  onChange={(e) =>
                    onUpdateBlockNote(currentDay.dayNum, b.id, e.target.value)
                  }
                  placeholder="Add personal note, confirmation #, or reminder..."
                  className="w-full text-xs bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-rose-500"
                />
              </div>
            </div>
          ))}
          {currentDay.blocks.length === 0 && (
            <p className="text-sm text-slate-500 text-center py-6">
              No activities for this day yet. Click &ldquo;Add Activity&rdquo; to add one.
            </p>
          )}
        </div>
      </div>

      {/* Add / Edit Activity Modal */}
      <Modal
        open={editingBlock !== null}
        onClose={() => setEditingBlock(null)}
        title={isNewBlock ? `Add Activity (Day ${currentDay.dayNum})` : 'Edit Activity'}
      >
        {editingBlock && (
          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Time
                </label>
                <input
                  type="text"
                  value={editingBlock.time}
                  onChange={(e) =>
                    setEditingBlock({ ...editingBlock, time: e.target.value })
                  }
                  placeholder="e.g., 6:30 PM"
                  className="w-full text-sm border border-slate-300 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-rose-500"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Status
                </label>
                <select
                  value={editingBlock.status}
                  onChange={(e) =>
                    setEditingBlock({
                      ...editingBlock,
                      status: e.target.value as BlockStatus,
                    })
                  }
                  className="w-full text-sm border border-slate-300 rounded-xl px-3 py-2"
                >
                  {BLOCK_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Title
              </label>
              <input
                type="text"
                required
                value={editingBlock.title}
                onChange={(e) =>
                  setEditingBlock({ ...editingBlock, title: e.target.value })
                }
                placeholder="e.g., Izakaya Dinner in Hirafu"
                className="w-full text-sm border border-slate-300 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-rose-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Details
              </label>
              <textarea
                rows={3}
                value={editingBlock.details}
                onChange={(e) =>
                  setEditingBlock({ ...editingBlock, details: e.target.value })
                }
                className="w-full text-sm border border-slate-300 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-rose-500"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingBlock(null)}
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
