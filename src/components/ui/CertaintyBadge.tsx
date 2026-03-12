'use client';

interface CertaintyBadgeProps {
    certainty: string;
    className?: string;
}

const CERTAINTY_CONFIG: Record<string, { label: string; color: string; bg: string }> = {
    OFFICIAL: { label: 'Official', color: '#22c55e', bg: 'rgba(34, 197, 94, 0.1)' },
    RESEARCH_ESTIMATE: { label: 'Research Estimate', color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.1)' },
    DISPUTED: { label: 'Disputed', color: '#ef4444', bg: 'rgba(239, 68, 68, 0.1)' },
    UNKNOWN: { label: 'Unknown', color: '#6b7280', bg: 'rgba(107, 114, 128, 0.1)' },
};

export default function CertaintyBadge({ certainty, className = '' }: CertaintyBadgeProps) {
    const config = CERTAINTY_CONFIG[certainty] || CERTAINTY_CONFIG.UNKNOWN;

    return (
        <span
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium ${className}`}
            style={{ color: config.color, backgroundColor: config.bg }}
        >
            <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: config.color }}
            />
            {config.label}
        </span>
    );
}
