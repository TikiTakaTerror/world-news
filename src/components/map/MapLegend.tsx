'use client';

interface MapLegendProps {
    lastRefresh?: string;
}

export default function MapLegend({ lastRefresh }: MapLegendProps) {
    const items = [
        { label: 'High Intensity', color: '#ef4444' },
        { label: 'Medium Intensity', color: '#f59e0b' },
        { label: 'Low Intensity', color: '#22c55e' },
    ];

    return (
        <div className="glass rounded-xl px-4 py-3 pointer-events-auto">
            <div className="text-xs font-semibold text-text-secondary uppercase tracking-wider mb-2">
                Conflict Intensity
            </div>
            <div className="space-y-1.5">
                {items.map((item) => (
                    <div key={item.label} className="flex items-center gap-2">
                        <span
                            className="w-3 h-3 rounded-full flex-shrink-0"
                            style={{ backgroundColor: item.color, boxShadow: `0 0 8px ${item.color}40` }}
                        />
                        <span className="text-xs text-text-secondary">{item.label}</span>
                    </div>
                ))}
            </div>
            {lastRefresh && (
                <div className="mt-2 pt-2 border-t border-border-primary">
                    <span className="text-[10px] text-text-muted">
                        Last refresh: {lastRefresh}
                    </span>
                </div>
            )}
        </div>
    );
}
