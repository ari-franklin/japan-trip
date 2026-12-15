import { useState, FormEvent } from 'react';
import { Plus } from 'lucide-react';
import { LinkStatus, SavedLink } from '../types/trip';
import { Modal } from './Modal';
import { StatusBadge } from './StatusBadge';

interface TrackersTabProps {
  links: SavedLink[];
  filter: string;
  search: string;
  onSetFilter: (cat: string) => void;
  onSetSearch: (val: string) => void;
  onSaveLink: (link: SavedLink, isNew: boolean) => void;
  onDeleteLink: (id: string) => void;
}

const FILTER_CATEGORIES = [
  'All',
  'Core Docs',
  'Lodging',
  'Food & Drink',
  'Sauna & Onsen',
  'Activities',
  'Idea',
];

const LINK_CATEGORIES = [
  'Food & Drink',
  'Sauna & Onsen',
  'Activities',
  'Lodging',
  'Core Docs',
];

const LINK_STATUSES: LinkStatus[] = [
  'Idea',
  'Planned',
  'Booked',
  'Reference',
  'Active',
  'Done',
];

export function TrackersTab({
  links,
  filter,
  search,
  onSetFilter,
  onSetSearch,
  onSaveLink,
  onDeleteLink,
}: TrackersTabProps) {
  const [editingLink, setEditingLink] = useState<SavedLink | null>(null);
  const [isNewLink, setIsNewLink] = useState(false);

  const q = search.toLowerCase();
  const filtered = links.filter((l) => {
    const matchCat =
      filter === 'All' || l.category === filter || l.status === filter;
    const matchQ =
      !q ||
      l.title.toLowerCase().includes(q) ||
      l.notes.toLowerCase().includes(q) ||
      l.category.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  const openAdd = () => {
    setIsNewLink(true);
    setEditingLink({
      id: `lnk-${Date.now()}`,
      title: '',
      category: 'Food & Drink',
      status: 'Idea',
      url: '',
      notes: '',
    });
  };

  const openEdit = (link: SavedLink) => {
    setIsNewLink(false);
    setEditingLink({ ...link });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!editingLink || !editingLink.title.trim()) return;
    onSaveLink(
      {
        ...editingLink,
        title: editingLink.title.trim(),
        url: editingLink.url.trim(),
        notes: editingLink.notes.trim(),
      },
      isNewLink
    );
    setEditingLink(null);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-slate-900">
            Saved Links, Reservations &amp; Spots
          </h3>
          <p className="text-xs text-slate-500">
            Track status, notes, and direct links for the group trip. Edits save locally in your browser.
          </p>
        </div>
        <button
          onClick={openAdd}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" /> Add Link / Spot
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <input
          type="text"
          value={search}
          onChange={(e) => onSetSearch(e.target.value)}
          placeholder="Search spots, notes, categories..."
          className="flex-1 min-w-[200px] text-xs border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-rose-500"
        />
        <div className="flex flex-wrap gap-1.5">
          {FILTER_CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => onSetFilter(c)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                filter === c
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {filtered.map((l) => (
          <div
            key={l.id}
            className="border border-slate-200 rounded-xl p-4 flex flex-col justify-between gap-3"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <span className="text-[11px] font-bold uppercase text-slate-500">
                  {l.category}
                </span>
                <StatusBadge status={l.status} />
              </div>
              <h4 className="text-sm font-bold text-slate-900 mt-1">{l.title}</h4>
              {l.notes && <p className="text-xs text-slate-600 mt-1">{l.notes}</p>}
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              {l.url ? (
                <a
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-sky-600 hover:underline"
                >
                  Open Link ↗
                </a>
              ) : (
                <span className="text-xs text-slate-400">No URL</span>
              )}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => openEdit(l)}
                  className="text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDeleteLink(l.id)}
                  className="text-xs font-medium text-rose-600 hover:text-rose-800 cursor-pointer"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-sm text-slate-500 text-center py-6">
          No matching items found.
        </p>
      )}

      {/* Add / Edit Link Modal */}
      <Modal
        open={editingLink !== null}
        onClose={() => setEditingLink(null)}
        title={isNewLink ? 'Add Link or Spot' : 'Edit Link / Spot'}
      >
        {editingLink && (
          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Title
              </label>
              <input
                type="text"
                required
                value={editingLink.title}
                onChange={(e) =>
                  setEditingLink({ ...editingLink, title: e.target.value })
                }
                className="w-full text-sm border border-slate-300 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-rose-500"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Category
                </label>
                <select
                  value={editingLink.category}
                  onChange={(e) =>
                    setEditingLink({ ...editingLink, category: e.target.value })
                  }
                  className="w-full text-sm border border-slate-300 rounded-xl px-3 py-2"
                >
                  {LINK_CATEGORIES.map((c) => (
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
                  value={editingLink.status}
                  onChange={(e) =>
                    setEditingLink({
                      ...editingLink,
                      status: e.target.value as LinkStatus,
                    })
                  }
                  className="w-full text-sm border border-slate-300 rounded-xl px-3 py-2"
                >
                  {LINK_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                URL
              </label>
              <input
                type="url"
                value={editingLink.url}
                onChange={(e) =>
                  setEditingLink({ ...editingLink, url: e.target.value })
                }
                placeholder="https://..."
                className="w-full text-sm border border-slate-300 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-rose-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Notes
              </label>
              <textarea
                rows={2}
                value={editingLink.notes}
                onChange={(e) =>
                  setEditingLink({ ...editingLink, notes: e.target.value })
                }
                className="w-full text-sm border border-slate-300 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-rose-500"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditingLink(null)}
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
