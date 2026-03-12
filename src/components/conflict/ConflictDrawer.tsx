'use client';

import { useState } from 'react';
import { DEMO_CONFLICT_DETAILS } from '@/lib/demo-data';
import IntensityBadge from '../ui/IntensityBadge';
import TypeBadge from '../ui/TypeBadge';
import CertaintyBadge from '../ui/CertaintyBadge';

interface ConflictDrawerProps {
    conflictId: string;
    conflictName: string;
    intensity: string;
    onClose: () => void;
}

type TabId = 'overview' | 'news' | 'timeline' | 'country' | 'military' | 'sources';

const TABS: { id: TabId; label: string }[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'news', label: 'News' },
    { id: 'timeline', label: 'Timeline' },
    { id: 'country', label: 'Country Data' },
    { id: 'military', label: 'Military' },
    { id: 'sources', label: 'Sources' },
];

export default function ConflictDrawer({ conflictId, conflictName, intensity, onClose }: ConflictDrawerProps) {
    const [activeTab, setActiveTab] = useState<TabId>('overview');
    const [newsFilter, setNewsFilter] = useState<string>('all');

    const detail = DEMO_CONFLICT_DETAILS[conflictId];

    if (!detail) {
        return (
            <DrawerShell conflictName={conflictName} intensity={intensity} onClose={onClose}>
                <div className="p-6 text-center">
                    <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-bg-tertiary flex items-center justify-center">
                        <svg className="w-6 h-6 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                    <p className="text-sm text-text-secondary">Detailed data for this conflict is not yet available.</p>
                    <p className="text-xs text-text-muted mt-1">Data will be populated once ingestion adapters are configured.</p>
                </div>
            </DrawerShell>
        );
    }

    return (
        <DrawerShell conflictName={conflictName} intensity={intensity} onClose={onClose}>
            {/* Tabs */}
            <div className="border-b border-border-primary px-4 overflow-x-auto">
                <div className="flex gap-0 min-w-max">
                    {TABS.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`px-3 py-2.5 text-xs font-medium whitespace-nowrap border-b-2 transition-colors ${activeTab === tab.id
                                    ? 'text-text-accent border-border-accent'
                                    : 'text-text-muted border-transparent hover:text-text-secondary'
                                }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Tab Content */}
            <div className="flex-1 overflow-y-auto">
                {activeTab === 'overview' && <OverviewTab detail={detail} />}
                {activeTab === 'news' && <NewsTab detail={detail} filter={newsFilter} onFilterChange={setNewsFilter} />}
                {activeTab === 'timeline' && <TimelineTab detail={detail} />}
                {activeTab === 'country' && <CountryDataTab detail={detail} />}
                {activeTab === 'military' && <MilitaryTab detail={detail} />}
                {activeTab === 'sources' && <SourcesTab />}
            </div>
        </DrawerShell>
    );
}

// ─── Shell ──────────────────────────────────────────────────────────

function DrawerShell({
    conflictName,
    intensity,
    onClose,
    children,
}: {
    conflictName: string;
    intensity: string;
    onClose: () => void;
    children: React.ReactNode;
}) {
    return (
        <div className="fixed top-0 right-0 h-full w-full sm:w-[480px] lg:w-[520px] bg-bg-secondary border-l border-border-primary z-50 flex flex-col animate-slide-in shadow-2xl">
            {/* Header */}
            <div className="flex items-start justify-between p-4 border-b border-border-primary">
                <div className="min-w-0 mr-3">
                    <h2 className="text-lg font-bold text-text-primary leading-tight">{conflictName}</h2>
                    <div className="mt-2">
                        <IntensityBadge intensity={intensity} />
                    </div>
                </div>
                <button
                    onClick={onClose}
                    className="p-1.5 rounded-lg hover:bg-bg-hover transition-colors text-text-muted hover:text-text-primary flex-shrink-0"
                    aria-label="Close panel"
                >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
            {children}
        </div>
    );
}

// ─── Overview Tab ───────────────────────────────────────────────────

function OverviewTab({ detail }: { detail: (typeof DEMO_CONFLICT_DETAILS)[string] }) {
    return (
        <div className="p-4 space-y-4 animate-fade-in">
            <div>
                <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">Summary</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{detail.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
                <InfoCard label="Type" value={detail.type.replace('_', ' ')} />
                <InfoCard label="Started" value={detail.startDate} />
            </div>

            <div>
                <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">Involved Countries</h3>
                <div className="space-y-1.5">
                    {detail.countries.map((c) => (
                        <div key={c.iso2} className="flex items-center justify-between bg-bg-tertiary rounded-lg px-3 py-2">
                            <div className="flex items-center gap-2">
                                <span className="text-sm">{getFlagEmoji(c.iso2)}</span>
                                <span className="text-sm text-text-primary">{c.name}</span>
                            </div>
                            <span className="text-[10px] text-text-muted capitalize bg-bg-card px-2 py-0.5 rounded-full">{c.role}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Quick stats */}
            <div className="grid grid-cols-3 gap-2">
                <StatBox label="Events" value={detail.events.length.toString()} />
                <StatBox label="Articles" value={detail.articles.length.toString()} />
                <StatBox label="Countries" value={detail.countries.length.toString()} />
            </div>

            <div className="mt-4 p-3 bg-bg-tertiary/50 rounded-lg border border-border-primary">
                <p className="text-[10px] text-text-muted leading-relaxed">
                    ⚠️ Information presented here is compiled from multiple sources and may contain estimates or disputed data.
                    Each data point shows its source and certainty level. This platform does not claim absolute truth.
                </p>
            </div>
        </div>
    );
}

// ─── News Tab ───────────────────────────────────────────────────────

function NewsTab({ detail, filter, onFilterChange }: { detail: (typeof DEMO_CONFLICT_DETAILS)[string]; filter: string; onFilterChange: (f: string) => void }) {
    const types = ['all', ...new Set(detail.articles.map((a) => a.type))];
    const filtered = filter === 'all' ? detail.articles : detail.articles.filter((a) => a.type === filter);

    if (detail.articles.length === 0) {
        return (
            <div className="p-6 text-center animate-fade-in">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-bg-tertiary flex items-center justify-center">
                    <svg className="w-6 h-6 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                    </svg>
                </div>
                <p className="text-sm text-text-secondary">No news articles ingested yet for this conflict.</p>
                <p className="text-xs text-text-muted mt-1">Articles will appear once news ingestion is configured.</p>
            </div>
        );
    }

    return (
        <div className="animate-fade-in">
            {/* Type filter */}
            <div className="px-4 pt-3 pb-2 flex gap-1.5 overflow-x-auto">
                {types.map((t) => (
                    <button
                        key={t}
                        onClick={() => onFilterChange(t)}
                        className={`px-2.5 py-1 rounded-full text-[10px] font-medium whitespace-nowrap transition-all ${filter === t
                                ? 'bg-border-accent/20 text-text-accent border border-border-accent'
                                : 'bg-bg-tertiary text-text-secondary border border-transparent hover:border-border-secondary'
                            }`}
                    >
                        {t === 'all' ? 'All' : t.charAt(0) + t.slice(1).toLowerCase().replace('_', ' ')}
                    </button>
                ))}
            </div>

            {/* Articles */}
            <div className="divide-y divide-border-primary/50">
                {filtered.map((article, idx) => (
                    <a
                        key={idx}
                        href={article.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block px-4 py-3 hover:bg-bg-hover transition-colors"
                    >
                        <div className="flex items-start justify-between gap-2 mb-1">
                            <h4 className="text-sm font-medium text-text-primary leading-snug line-clamp-2">{article.title}</h4>
                            <svg className="w-3.5 h-3.5 text-text-muted flex-shrink-0 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                        </div>
                        <p className="text-xs text-text-muted line-clamp-2 mb-2">{article.summary}</p>
                        <div className="flex items-center gap-2 flex-wrap">
                            <TypeBadge type={article.type} />
                            <span className="text-[10px] text-text-muted">{article.source}</span>
                            <span className="text-[10px] text-text-muted">·</span>
                            <span className="text-[10px] text-text-muted">{article.date}</span>
                        </div>
                    </a>
                ))}
            </div>
        </div>
    );
}

// ─── Timeline Tab ───────────────────────────────────────────────────

function TimelineTab({ detail }: { detail: (typeof DEMO_CONFLICT_DETAILS)[string] }) {
    const events = [...detail.events].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    if (events.length === 0) {
        return (
            <div className="p-6 text-center animate-fade-in">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-bg-tertiary flex items-center justify-center">
                    <svg className="w-6 h-6 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>
                <p className="text-sm text-text-secondary">No timeline events available yet.</p>
            </div>
        );
    }

    return (
        <div className="p-4 animate-fade-in">
            <div className="relative pl-6 border-l-2 border-border-primary space-y-4">
                {events.map((event, idx) => (
                    <div key={idx} className="relative">
                        <span className="absolute -left-[25px] w-3 h-3 rounded-full bg-bg-secondary border-2 border-border-accent" />
                        <div className="bg-bg-tertiary rounded-lg p-3">
                            <div className="flex items-center gap-2 mb-1">
                                <span className="text-[10px] font-mono text-text-accent">{event.date}</span>
                                <CertaintyBadge certainty={event.certainty} />
                            </div>
                            <h4 className="text-sm font-medium text-text-primary">{event.title}</h4>
                            {event.location && (
                                <p className="text-xs text-text-muted mt-1 flex items-center gap-1">
                                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    {event.location}
                                </p>
                            )}
                            <p className="text-[10px] text-text-muted mt-1">Source: {event.source}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

// ─── Country Data Tab ───────────────────────────────────────────────

function CountryDataTab({ detail }: { detail: (typeof DEMO_CONFLICT_DETAILS)[string] }) {
    if (detail.countryMetrics.length === 0) {
        return (
            <div className="p-6 text-center animate-fade-in">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-bg-tertiary flex items-center justify-center">
                    <svg className="w-6 h-6 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                </div>
                <p className="text-sm text-text-secondary">No country metrics available yet.</p>
                <p className="text-xs text-text-muted mt-1">Data will be populated once World Bank adapter is configured.</p>
            </div>
        );
    }

    return (
        <div className="p-4 space-y-4 animate-fade-in">
            {detail.countryMetrics.map((cm, idx) => (
                <div key={idx}>
                    <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">
                        {cm.country}
                    </h3>
                    <div className="space-y-1">
                        {cm.metrics.map((m, midx) => (
                            <div key={midx} className="flex items-center justify-between bg-bg-tertiary rounded-lg px-3 py-2.5">
                                <div>
                                    <div className="text-xs text-text-secondary">{m.name}</div>
                                    <div className="text-sm font-semibold text-text-primary mt-0.5">{m.value}</div>
                                </div>
                                <div className="text-right">
                                    <CertaintyBadge certainty={m.certainty} />
                                    <div className="text-[10px] text-text-muted mt-1">{m.source} · {m.year}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}

// ─── Military Tab ───────────────────────────────────────────────────

function MilitaryTab({ detail }: { detail: (typeof DEMO_CONFLICT_DETAILS)[string] }) {
    if (detail.militaryMetrics.length === 0) {
        return (
            <div className="p-6 text-center animate-fade-in">
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-bg-tertiary flex items-center justify-center">
                    <svg className="w-6 h-6 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                </div>
                <p className="text-sm text-text-secondary">No military data available yet.</p>
                <p className="text-xs text-text-muted mt-1">Data will be populated once SIPRI adapter is configured.</p>
            </div>
        );
    }

    return (
        <div className="p-4 space-y-4 animate-fade-in">
            {detail.militaryMetrics.map((mm, idx) => (
                <div key={idx}>
                    <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">
                        {mm.country}
                    </h3>
                    <div className="space-y-2">
                        {mm.metrics.map((m, midx) => (
                            <div key={midx} className="bg-bg-tertiary rounded-lg px-3 py-2.5">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <div className="text-xs text-text-secondary">{m.name}</div>
                                        <div className="text-sm font-semibold text-text-primary mt-0.5">{m.value}</div>
                                    </div>
                                    <div className="text-right">
                                        <CertaintyBadge certainty={m.certainty} />
                                        <div className="text-[10px] text-text-muted mt-1">{m.source} · {m.year}</div>
                                    </div>
                                </div>
                                {m.note && (
                                    <div className="mt-2 pt-2 border-t border-border-primary">
                                        <p className="text-[10px] text-text-muted italic">📝 {m.note}</p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}

// ─── Sources Tab ────────────────────────────────────────────────────

function SourcesTab() {
    return (
        <div className="p-4 space-y-4 animate-fade-in">
            <div>
                <h3 className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-2">Data Sources</h3>
                <div className="space-y-2">
                    {[
                        { name: 'ACLED', desc: 'Armed Conflict Location & Event Data', type: 'Conflict events' },
                        { name: 'UCDP', desc: 'Uppsala Conflict Data Program', type: 'Conflict classification' },
                        { name: 'World Bank', desc: 'World Development Indicators', type: 'Country metrics' },
                        { name: 'SIPRI', desc: 'Stockholm International Peace Research Institute', type: 'Military expenditure' },
                        { name: 'IISS', desc: 'International Institute for Strategic Studies', type: 'Military data' },
                        { name: 'FAS', desc: 'Federation of American Scientists', type: 'Nuclear estimates' },
                        { name: 'UNHCR', desc: 'UN Refugee Agency', type: 'Displacement data' },
                    ].map((src, idx) => (
                        <div key={idx} className="bg-bg-tertiary rounded-lg px-3 py-2.5">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium text-text-primary">{src.name}</span>
                                <span className="text-[10px] text-text-accent bg-border-accent/10 px-2 py-0.5 rounded-full">{src.type}</span>
                            </div>
                            <p className="text-xs text-text-muted mt-0.5">{src.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="p-3 bg-bg-tertiary/50 rounded-lg border border-border-primary">
                <h4 className="text-xs font-semibold text-text-secondary mb-1">⚠️ Important Notice</h4>
                <p className="text-[10px] text-text-muted leading-relaxed">
                    This platform aggregates information from multiple sources and presents it transparently.
                    We do not claim absolute truth or verified accuracy. Each data point shows its source,
                    date, and certainty level. Where sources conflict, multiple perspectives are shown.
                </p>
            </div>

            <a
                href="/methodology"
                className="block text-center text-xs text-text-accent hover:text-blue-400 transition-colors py-2"
            >
                View Full Methodology Page →
            </a>
        </div>
    );
}

// ─── Helpers ────────────────────────────────────────────────────────

function InfoCard({ label, value }: { label: string; value: string }) {
    return (
        <div className="bg-bg-tertiary rounded-lg p-3">
            <div className="text-[10px] text-text-muted uppercase tracking-wider">{label}</div>
            <div className="text-sm font-semibold text-text-primary mt-0.5 capitalize">{value}</div>
        </div>
    );
}

function StatBox({ label, value }: { label: string; value: string }) {
    return (
        <div className="bg-bg-tertiary rounded-lg p-2.5 text-center">
            <div className="text-lg font-bold text-text-accent">{value}</div>
            <div className="text-[10px] text-text-muted">{label}</div>
        </div>
    );
}

function getFlagEmoji(countryCode: string): string {
    const codePoints = countryCode.toUpperCase().split('').map((c) => 127397 + c.charCodeAt(0));
    return String.fromCodePoint(...codePoints);
}
