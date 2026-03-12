'use client';

import { LiveUpdate } from '@/types';
import { formatDistanceToNow } from 'date-fns';

interface LiveUpdatesPanelProps {
    updates: LiveUpdate[];
    onConflictClick: (conflictId: string) => void;
    isExpanded: boolean;
    onToggle: () => void;
}

export default function LiveUpdatesPanel({ updates, onConflictClick, isExpanded, onToggle }: LiveUpdatesPanelProps) {
    return (
        <div className="glass rounded-xl pointer-events-auto overflow-hidden w-80">
            {/* Header */}
            <button
                onClick={onToggle}
                className="w-full flex items-center justify-between px-4 py-3 hover:bg-bg-hover transition-colors"
            >
                <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                    </span>
                    <span className="text-xs font-semibold text-text-secondary uppercase tracking-wider">
                        Live Updates
                    </span>
                    <span className="text-[10px] text-text-muted bg-bg-tertiary px-1.5 py-0.5 rounded-full">
                        {updates.length}
                    </span>
                </div>
                <svg
                    className={`w-4 h-4 text-text-muted transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>

            {/* Content */}
            {isExpanded && (
                <div className="border-t border-border-primary max-h-[400px] overflow-y-auto">
                    {updates.map((update, idx) => (
                        <button
                            key={update.id}
                            onClick={() => update.conflictId && onConflictClick(update.conflictId)}
                            className={`w-full px-4 py-3 text-left hover:bg-bg-hover transition-colors ${idx < updates.length - 1 ? 'border-b border-border-primary/50' : ''
                                }`}
                        >
                            <div className="flex items-start gap-2">
                                <span className={`mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full ${update.type === 'event' ? 'bg-intensity-high' : 'bg-text-accent'
                                    }`} />
                                <div className="min-w-0">
                                    <p className="text-xs text-text-primary leading-snug line-clamp-2">
                                        {update.title}
                                    </p>
                                    <div className="flex items-center gap-2 mt-1">
                                        {update.source && (
                                            <span className="text-[10px] text-text-muted">{update.source}</span>
                                        )}
                                        <span className="text-[10px] text-text-muted">
                                            {formatDistanceToNow(new Date(update.timestamp), { addSuffix: true })}
                                        </span>
                                    </div>
                                    {update.conflictName && (
                                        <span className="inline-block mt-1 text-[10px] text-text-accent bg-border-accent/10 px-1.5 py-0.5 rounded">
                                            {update.conflictName}
                                        </span>
                                    )}
                                </div>
                            </div>
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
