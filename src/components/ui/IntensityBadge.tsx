'use client';

interface IntensityBadgeProps {
    intensity: string;
    className?: string;
}

const INTENSITY_CONFIG: Record<string, { label: string; color: string; bg: string }> = {
    HIGH: { label: 'High', color: '#ef4444', bg: 'rgba(239, 68, 68, 0.1)' },
    MEDIUM: { label: 'Medium', color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.1)' },
    LOW: { label: 'Low', color: '#22c55e', bg: 'rgba(34, 197, 94, 0.1)' },
};

export default function IntensityBadge({ intensity, className = '' }: IntensityBadgeProps) {
    const config = INTENSITY_CONFIG[intensity] || INTENSITY_CONFIG.MEDIUM;

    return (
        <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${className}`}
            style={{ color: config.color, backgroundColor: config.bg }}
        >
            <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: config.color, boxShadow: `0 0 6px ${config.color}60` }}
            />
            {config.label} Intensity
        </span>
    );
}
