'use client';

import { useState, useCallback, useMemo } from 'react';
import dynamic from 'next/dynamic';
import { DEMO_CONFLICTS, DEMO_LIVE_UPDATES } from '@/lib/demo-data';
import { MapConflict } from '@/types';
import MapLegend from '@/components/map/MapLegend';
import MapControls, { FilterState } from '@/components/map/MapControls';
import LiveUpdatesPanel from '@/components/home/LiveUpdatesPanel';
import ConflictDrawer from '@/components/conflict/ConflictDrawer';

// Dynamic import for Leaflet (no SSR)
const ConflictMap = dynamic(() => import('@/components/map/ConflictMap'), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 bg-bg-primary flex items-center justify-center">
      <div className="text-center">
        <div className="w-8 h-8 border-2 border-border-accent border-t-transparent rounded-full animate-spin mb-3 mx-auto" />
        <p className="text-sm text-text-secondary">Loading map...</p>
      </div>
    </div>
  ),
});

// ─── Region mapping for conflicts ─────────────────────────────────
const CONFLICT_REGIONS: Record<string, string> = {
  ukraine: 'Europe',
  palestine: 'Middle East',
  syria: 'Middle East',
  yemen: 'Middle East',
  sudan: 'Africa',
  ethiopia: 'Africa',
  somalia: 'Africa',
  myanmar: 'Asia',
  afghanistan: 'Asia',
  drc: 'Africa',
  nigeria: 'Africa',
  sahel: 'Africa',
  iraq: 'Middle East',
  colombia: 'Americas',
  mozambique: 'Africa',
};

export default function HomePage() {
  const [selectedConflict, setSelectedConflict] = useState<MapConflict | null>(null);
  const [liveExpanded, setLiveExpanded] = useState(true);
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    intensity: [],
    region: [],
    status: [],
  });

  const handleConflictClick = useCallback((conflict: MapConflict) => {
    setSelectedConflict(conflict);
  }, []);

  const handleConflictClose = useCallback(() => {
    setSelectedConflict(null);
  }, []);

  const handleLiveConflictClick = useCallback((conflictId: string) => {
    const conflict = DEMO_CONFLICTS.find((c) => c.id === conflictId);
    if (conflict) setSelectedConflict(conflict);
  }, []);

  const filteredConflicts = useMemo(() => {
    return DEMO_CONFLICTS.filter((c) => {
      if (filters.intensity.length > 0 && !filters.intensity.includes(c.intensity)) return false;
      if (filters.status.length > 0 && !filters.status.includes(c.status)) return false;
      if (filters.region.length > 0) {
        const region = CONFLICT_REGIONS[c.id] || '';
        if (!filters.region.includes(region)) return false;
      }
      return true;
    });
  }, [filters]);

  return (
    <main className="relative w-screen h-screen overflow-hidden">
      {/* Map Layer */}
      <ConflictMap
        conflicts={filteredConflicts}
        onConflictClick={handleConflictClick}
        selectedConflictId={selectedConflict?.id}
      />

      {/* Top Bar */}
      <div className="absolute top-0 left-0 right-0 z-10 pointer-events-none">
        <div className="flex items-start justify-between p-4">
          {/* Logo + Search */}
          <div className="space-y-3">
            <div className="glass rounded-xl px-4 py-2.5 pointer-events-auto flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-red-500 to-orange-600 flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h1 className="text-sm font-bold text-text-primary leading-none">Global Conflict Map</h1>
                <p className="text-[10px] text-text-muted mt-0.5">
                  {filteredConflicts.length} active conflicts tracked
                </p>
              </div>
            </div>
            <MapControls
              conflicts={DEMO_CONFLICTS}
              onConflictSelect={handleConflictClick}
              onFiltersChange={setFilters}
            />
          </div>

          {/* Nav Links */}
          <div className="glass rounded-xl pointer-events-auto">
            <a
              href="/methodology"
              className="flex items-center gap-2 px-4 py-2.5 text-xs text-text-secondary hover:text-text-primary transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Sources & Methodology
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Left — Legend */}
      <div className="absolute bottom-4 left-4 z-10 pointer-events-none">
        <MapLegend lastRefresh={new Date().toLocaleString()} />
      </div>

      {/* Bottom Right — Live Updates */}
      <div className="absolute bottom-4 right-4 z-10 pointer-events-none">
        {!selectedConflict && (
          <LiveUpdatesPanel
            updates={DEMO_LIVE_UPDATES}
            onConflictClick={handleLiveConflictClick}
            isExpanded={liveExpanded}
            onToggle={() => setLiveExpanded(!liveExpanded)}
          />
        )}
      </div>

      {/* Conflict Drawer */}
      {selectedConflict && (
        <>
          <div
            className="fixed inset-0 bg-bg-overlay z-40 sm:bg-transparent"
            onClick={handleConflictClose}
          />
          <ConflictDrawer
            conflictId={selectedConflict.id}
            conflictName={selectedConflict.name}
            intensity={selectedConflict.intensity}
            onClose={handleConflictClose}
          />
        </>
      )}

      {/* Demo Mode Badge */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10">
        <div className="glass rounded-full px-3 py-1 flex items-center gap-1.5 pointer-events-none">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
          <span className="text-[10px] text-text-muted font-medium">Demo Mode — Using Seed Data</span>
        </div>
      </div>
    </main>
  );
}
