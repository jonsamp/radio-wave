import { createContext, use, useCallback, useMemo, useState, type ReactNode } from 'react';

import { FEATURED_STATION_ID, getStation, STATIONS, type Station } from '@/data/stations';

type PlayerContextValue = {
  station: Station;
  isPlaying: boolean;
  play: (station: Station) => void;
  toggle: () => void;
  next: () => void;
  previous: () => void;
};

const PlayerContext = createContext<PlayerContextValue | null>(null);

function stationIndex(id: string): number {
  const index = STATIONS.findIndex((s) => s.id === id);
  return index === -1 ? 0 : index;
}

export function PlayerProvider({ children }: { children: ReactNode }) {
  const [station, setStation] = useState<Station>(
    () => getStation(FEATURED_STATION_ID) ?? STATIONS[0],
  );
  const [isPlaying, setIsPlaying] = useState(false);

  const play = useCallback((next: Station) => {
    setStation(next);
    setIsPlaying(true);
  }, []);

  const toggle = useCallback(() => setIsPlaying((prev) => !prev), []);

  const next = useCallback(() => {
    setStation((current) => STATIONS[(stationIndex(current.id) + 1) % STATIONS.length]);
    setIsPlaying(true);
  }, []);

  const previous = useCallback(() => {
    setStation(
      (current) => STATIONS[(stationIndex(current.id) - 1 + STATIONS.length) % STATIONS.length],
    );
    setIsPlaying(true);
  }, []);

  const value = useMemo(
    () => ({ station, isPlaying, play, toggle, next, previous }),
    [station, isPlaying, play, toggle, next, previous],
  );

  return <PlayerContext value={value}>{children}</PlayerContext>;
}

export function usePlayer(): PlayerContextValue {
  const context = use(PlayerContext);
  if (!context) {
    throw new Error('usePlayer must be used within a PlayerProvider');
  }
  return context;
}
