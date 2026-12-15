import { useState, useCallback } from 'react';
import { useTripStore } from './hooks/useTripStore';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { OverviewTab } from './components/OverviewTab';
import { ItineraryTab } from './components/ItineraryTab';
import { TrackersTab } from './components/TrackersTab';
import { BlockStatus, ItineraryBlock, PrepItem, SavedLink } from './types/trip';

interface Toast {
  id: number;
  message: string;
  type: 'success' | 'error';
}

export function App() {
  const { state, setState, resetState, exportJson, importJson } = useTripStore();
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = useCallback(
    (message: string, type: 'success' | 'error' = 'success') => {
      const id = Date.now() + Math.random();
      setToasts((prev) => [...prev, { id, message, type }]);
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 2500);
    },
    []
  );

  const prepDone = state.prepItems.filter((p) => p.status === 'Done').length;

  const handleTogglePrep = (id: string) => {
    setState((prev) => ({
      ...prev,
      prepItems: prev.prepItems.map((p) =>
        p.id === id ? { ...p, status: p.status === 'Done' ? 'Todo' : 'Done' } : p
      ),
    }));
    showToast('Checklist updated');
  };

  const handleSavePrep = (item: PrepItem, isNew: boolean) => {
    setState((prev) => ({
      ...prev,
      prepItems: isNew
        ? [...prev.prepItems, item]
        : prev.prepItems.map((p) => (p.id === item.id ? item : p)),
    }));
    showToast(isNew ? 'Prep item added' : 'Prep item updated');
  };

  const handleDeletePrep = (id: string) => {
    setState((prev) => ({
      ...prev,
      prepItems: prev.prepItems.filter((p) => p.id !== id),
    }));
    showToast('Prep item removed');
  };

  const handleUpdateBlockStatus = (
    dayNum: number,
    blockId: string,
    status: BlockStatus
  ) => {
    setState((prev) => ({
      ...prev,
      days: prev.days.map((d) =>
        d.dayNum === dayNum
          ? {
              ...d,
              blocks: d.blocks.map((b) =>
                b.id === blockId ? { ...b, status } : b
              ),
            }
          : d
      ),
    }));
    showToast(`Status updated to ${status}`);
  };

  const handleUpdateBlockNote = (
    dayNum: number,
    blockId: string,
    note: string
  ) => {
    setState((prev) => ({
      ...prev,
      days: prev.days.map((d) =>
        d.dayNum === dayNum
          ? {
              ...d,
              blocks: d.blocks.map((b) =>
                b.id === blockId ? { ...b, note } : b
              ),
            }
          : d
      ),
    }));
  };

  const handleSaveBlock = (
    dayNum: number,
    block: ItineraryBlock,
    isNew: boolean
  ) => {
    setState((prev) => ({
      ...prev,
      days: prev.days.map((d) =>
        d.dayNum === dayNum
          ? {
              ...d,
              blocks: isNew
                ? [...d.blocks, block]
                : d.blocks.map((b) => (b.id === block.id ? block : b)),
            }
          : d
      ),
    }));
    showToast(isNew ? 'Activity added' : 'Activity updated');
  };

  const handleDeleteBlock = (dayNum: number, blockId: string) => {
    setState((prev) => ({
      ...prev,
      days: prev.days.map((d) =>
        d.dayNum === dayNum
          ? { ...d, blocks: d.blocks.filter((b) => b.id !== blockId) }
          : d
      ),
    }));
    showToast('Activity removed');
  };

  const handleSaveLink = (link: SavedLink, isNew: boolean) => {
    setState((prev) => ({
      ...prev,
      links: isNew
        ? [link, ...prev.links]
        : prev.links.map((l) => (l.id === link.id ? link : l)),
    }));
    showToast(isNew ? 'Link added' : 'Link updated');
  };

  const handleDeleteLink = (id: string) => {
    setState((prev) => ({
      ...prev,
      links: prev.links.filter((l) => l.id !== id),
    }));
    showToast('Item removed');
  };

  const handleImport = (jsonText: string) => {
    const ok = importJson(jsonText);
    if (ok) showToast('Imported trip backup');
    else showToast('Invalid JSON backup file', 'error');
  };

  const handleReset = () => {
    resetState();
    showToast('Reset to default group guide');
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        activeTab={state.activeTab}
        onSelectTab={(tab) => setState((prev) => ({ ...prev, activeTab: tab }))}
        onExport={() => {
          exportJson();
          showToast('Exported trip JSON');
        }}
        onImport={handleImport}
        onReset={handleReset}
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 space-y-6">
        <HeroBanner
          prepDone={prepDone}
          prepTotal={state.prepItems.length}
          totalDays={state.days.length}
          crewCount={state.crew.length}
        />

        {state.activeTab === 'overview' && (
          <OverviewTab
            prepItems={state.prepItems}
            crew={state.crew}
            groupBookings={state.groupBookings}
            onTogglePrep={handleTogglePrep}
            onSavePrep={handleSavePrep}
            onDeletePrep={handleDeletePrep}
            onGoToItinerary={() =>
              setState((prev) => ({ ...prev, activeTab: 'itinerary' }))
            }
          />
        )}

        {state.activeTab === 'itinerary' && (
          <ItineraryTab
            days={state.days}
            selectedDay={state.selectedDay}
            onSelectDay={(dayNum) =>
              setState((prev) => ({ ...prev, selectedDay: dayNum }))
            }
            onUpdateBlockStatus={handleUpdateBlockStatus}
            onUpdateBlockNote={handleUpdateBlockNote}
            onSaveBlock={handleSaveBlock}
            onDeleteBlock={handleDeleteBlock}
          />
        )}

        {state.activeTab === 'trackers' && (
          <TrackersTab
            links={state.links}
            filter={state.trackerFilter}
            search={state.trackerSearch}
            onSetFilter={(cat) =>
              setState((prev) => ({ ...prev, trackerFilter: cat }))
            }
            onSetSearch={(val) =>
              setState((prev) => ({ ...prev, trackerSearch: val }))
            }
            onSaveLink={handleSaveLink}
            onDeleteLink={handleDeleteLink}
          />
        )}
      </main>

      {/* Toast Container */}
      <div className="fixed bottom-4 right-4 z-50 space-y-2 pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`${
              t.type === 'error'
                ? 'bg-rose-600 text-white'
                : 'bg-slate-900 text-white'
            } px-4 py-2.5 rounded-xl shadow-lg text-xs font-medium flex items-center gap-2`}
          >
            {t.message}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
