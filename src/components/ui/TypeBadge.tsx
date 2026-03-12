'use client';

interface TypeBadgeProps {
    type: string;
    className?: string;
}

const TYPE_CONFIG: Record<string, { label: string; color: string; bg: string }> = {
    REPORTING: { label: 'Reporting', color: '#3b82f6', bg: 'rgba(59, 130, 246, 0.1)' },
    ANALYSIS: { label: 'Analysis', color: '#8b5cf6', bg: 'rgba(139, 92, 246, 0.1)' },
    OPINION: { label: 'Opinion', color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.1)' },
    OFFICIAL_STATEMENT: { label: 'Official Statement', color: '#10b981', bg: 'rgba(16, 185, 129, 0.1)' },
    RESEARCH_DATASET: { label: 'Research Dataset', color: '#06b6d4', bg: 'rgba(6, 182, 212, 0.1)' },
};

export default function TypeBadge({ type, className = '' }: TypeBadgeProps) {
    const config = TYPE_CONFIG[type] || TYPE_CONFIG.REPORTING;

    return (
        <span
            className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider ${className}`}
            style={{ color: config.color, backgroundColor: config.bg }}
        >
            {config.label}
        </span>
    );
}
