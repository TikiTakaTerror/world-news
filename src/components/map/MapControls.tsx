'use client';

import { useState, useMemo } from 'react';
import { MapConflict } from '@/types';

interface MapControlsProps {
    conflicts: MapConflict[];
    onConflictSelect: (conflict: MapConflict) => void;
    onFiltersChange: (filters: FilterState) => void;
}

export interface FilterState {
    search: string;
    intensity: string[];
    region: string[];
    status: string[];
}

const REGIONS = ['Middle East', 'Africa', 'Europe', 'Asia', 'Americas'];
const INTENSITIES = ['HIGH', 'MEDIUM', 'LOW'];
const STATUSES = ['ACTIVE', 'FROZEN', 'POST_CONFLICT', 'HISTORICAL'];

export default function MapControls({ conflicts, onConflictSelect, onFiltersChange }: MapControlsProps) {
    const [search, setSearch] = useState('');
    const [showFilters, setShowFilters] = useState(false);
    const [filters, setFilters] = useState<FilterState>({
        search: '',
        intensity: [],
        region: [],
        status: [],
    });

    const searchResults = useMemo(() => {
        if (!search.trim()) return [];
        const q = search.toLowerCase();
        return conflicts.filter(
            (c) =>
                c.name.toLowerCase().includes(q) ||
                c.countryCodes.some((cc) => cc.toLowerCase().includes(q))
        ).slice(0, 5);
    }, [search, conflicts]);

    const handleSearchSelect = (conflict: MapConflict) => {
        onConflictSelect(conflict);
        setSearch('');
    };

    const toggleFilter = (category: keyof FilterState, value: string) => {
        const current = filters[category] as string[];
        const updated = current.includes(value)
            ? current.filter((v) => v !== value)
            : [...current, value];
        const newFilters = { ...filters, [category]: updated };
        setFilters(newFilters);
        onFiltersChange(newFilters);
    };

    return (
        <div className="pointer-events-auto space-y-2 w-80">
            {/* Search Bar */}
            <div className="glass rounded-xl overflow-hidden">
                <div className="flex items-center px-3 py-2.5 gap-2">
                    <svg className="w-4 h-4 text-text-muted flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <input
                        type="text"
                        placeholder="Search conflicts or countries..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="bg-transparent border-none outline-none text-sm text-text-primary placeholder:text-text-muted w-full"
                    />
                    <button
                        onClick={() => setShowFilters(!showFilters)}
                        className={`p-1 rounded-md transition-colors ${showFilters ? 'bg-border-accent/20 text-text-accent' : 'text-text-muted hover:text-text-secondary'}`}
                        aria-label="Toggle filters"
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                        </svg>
                    </button>
                </div>

                {/* Search Results Dropdown */}
                {searchResults.length > 0 && (
                    <div className="border-t border-border-primary">
                        {searchResults.map((c) => (
                            <button
                                key={c.id}
                                onClick={() => handleSearchSelect(c)}
                                className="w-full px-3 py-2 flex items-center gap-2 hover:bg-bg-hover transition-colors text-left"
                            >
                                <span
                                    className="w-2 h-2 rounded-full flex-shrink-0"
                                    style={{ backgroundColor: c.intensity === 'HIGH' ? '#ef4444' : c.intensity === 'MEDIUM' ? '#f59e0b' : '#22c55e' }}
                                />
                                <span className="text-sm text-text-primary truncate">{c.name}</span>
                            </button>
                        ))}
                    </div>
                )}
            </div>

            {/* Filters Panel */}
            {showFilters && (
                <div className="glass rounded-xl p-3 animate-fade-in">
                    {/* Intensity */}
                    <div className="mb-3">
                        <div className="text-[10px] font-semibold text-text-muted uppercase tracking-wider mb-1.5">Intensity</div>
                        <div className="flex flex-wrap gap-1.5">
                            {INTENSITIES.map((i) => (
                                <button
                                    key={i}
                                    onClick={() => toggleFilter('intensity', i)}
                                    className={`px-2.5 py-1 rounded-full text-xs font-medium transition-all ${(filters.intensity as string[]).includes(i)
                                            ? 'bg-border-accent/20 text-text-accent border border-border-accent'
                                            : 'bg-bg-tertiary text-text-secondary border border-transparent hover:border-border-secondary'
                                        }`}
                                >
                                    {i.charAt(0) + i.slice(1).toLowerCase()}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Status */}
                    <div className="mb-3">
                        <div className="text-[10px] font-semibold text-text-muted uppercase tracking-wider mb-1.5">Status</div>
                        <div className="flex flex-wrap gap-1.5">
                            {STATUSES.map((s) => (
                                <button
                                    key={s}
                                    onClick={() => toggleFilter('status', s)}
                                    className={`px-2.5 py-1 rounded-full text-xs font-medium transition-all ${(filters.status as string[]).includes(s)
                                            ? 'bg-border-accent/20 text-text-accent border border-border-accent'
                                            : 'bg-bg-tertiary text-text-secondary border border-transparent hover:border-border-secondary'
                                        }`}
                                >
                                    {s.replace('_', ' ').charAt(0) + s.replace('_', ' ').slice(1).toLowerCase()}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Region */}
                    <div>
                        <div className="text-[10px] font-semibold text-text-muted uppercase tracking-wider mb-1.5">Region</div>
                        <div className="flex flex-wrap gap-1.5">
                            {REGIONS.map((r) => (
                                <button
                                    key={r}
                                    onClick={() => toggleFilter('region', r)}
                                    className={`px-2.5 py-1 rounded-full text-xs font-medium transition-all ${(filters.region as string[]).includes(r)
                                            ? 'bg-border-accent/20 text-text-accent border border-border-accent'
                                            : 'bg-bg-tertiary text-text-secondary border border-transparent hover:border-border-secondary'
                                        }`}
                                >
                                    {r}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
