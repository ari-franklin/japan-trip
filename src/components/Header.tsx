import { useRef } from 'react';
import { Download, RotateCcw, Upload } from 'lucide-react';
import { TabId } from '../types/trip';

interface HeaderProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  onExport: () => void;
  onImport: (json: string) => void;
  onReset: () => void;
}

const TABS: { id: TabId; label: string; shortLabel: string }[] = [
  { id: 'overview', label: 'Overview & Prep', shortLabel: 'Overview' },
  { id: 'itinerary', label: 'Day-by-Day', shortLabel: 'Day-by-Day' },
  { id: 'trackers', label: 'Trackers & Links', shortLabel: 'Trackers & Links' },
];

export function Header({
  activeTab,
  onSelectTab,
  onExport,
  onImport,
  onReset,
}: HeaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-rose-600 text-white flex items-center justify-center font-bold text-sm shrink-0">
            JP
          </div>
          <div className="min-w-0">
            <h1 className="text-sm sm:text-base font-bold text-slate-900 truncate">
              Japan 2027 Group Guide
            </h1>
            <p className="text-xs text-slate-500 truncate">
              Jan 24–Feb 1, 2027 • Tokyo + Niseko • Edits save locally
            </p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onSelectTab(tab.id)}
                className={
                  active
                    ? 'px-3.5 py-1.5 rounded-lg text-sm font-semibold bg-white text-slate-900 shadow-xs transition cursor-pointer'
                    : 'px-3.5 py-1.5 rounded-lg text-sm font-medium text-slate-600 hover:text-slate-900 transition cursor-pointer'
                }
              >
                {tab.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              const reader = new FileReader();
              reader.onload = () => {
                if (typeof reader.result === 'string') {
                  onImport(reader.result);
                }
              };
              reader.readAsText(file);
              e.target.value = '';
            }}
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            title="Import JSON backup"
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" /> Import
          </button>
          <button
            onClick={onExport}
            title="Export JSON backup"
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" /> Export
          </button>
          <button
            onClick={onReset}
            title="Reset to default group guide"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <div className="md:hidden border-t border-slate-100 px-3 py-2 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
        {TABS.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onSelectTab(tab.id)}
              className={
                active
                  ? 'shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 text-white transition'
                  : 'shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 bg-slate-100 hover:text-slate-900 transition'
              }
            >
              {tab.shortLabel}
            </button>
          );
        })}
      </div>
    </header>
  );
}
