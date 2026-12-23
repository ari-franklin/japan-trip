import { useState, useEffect, useCallback } from 'react';
import { TripState } from '../types/trip';
import { DEFAULT_TRIP_STATE } from '../data/defaultTrip';

const STORAGE_KEY = 'japan_2027_group_guide_v2';

function loadInitialState(): TripState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_TRIP_STATE);
    const parsed = JSON.parse(raw) as Partial<TripState>;
    return {
      ...structuredClone(DEFAULT_TRIP_STATE),
      ...parsed,
    };
  } catch {
    return structuredClone(DEFAULT_TRIP_STATE);
  }
}

export function useTripStore() {
  const [state, setState] = useState<TripState>(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }, [state]);

  const resetState = useCallback(() => {
    const fresh = structuredClone(DEFAULT_TRIP_STATE);
    setState(fresh);
  }, []);

  const exportJson = useCallback(() => {
    const dataStr = JSON.stringify(state, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'japan_2027_group_guide.json';
    a.click();
    URL.revokeObjectURL(url);
  }, [state]);

  const importJson = useCallback((jsonText: string): boolean => {
    try {
      const parsed = JSON.parse(jsonText) as Partial<TripState>;
      if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.days)) {
        return false;
      }
      setState({
        ...structuredClone(DEFAULT_TRIP_STATE),
        ...parsed,
      });
      return true;
    } catch {
      return false;
    }
  }, []);

  return {
    state,
    setState,
    resetState,
    exportJson,
    importJson,
  };
}
