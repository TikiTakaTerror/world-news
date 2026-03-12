'use client';

import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import { MapConflict } from '@/types';

interface ConflictMapProps {
    conflicts: MapConflict[];
    onConflictClick: (conflict: MapConflict) => void;
    selectedConflictId?: string | null;
}

const INTENSITY_COLORS: Record<string, string> = {
    HIGH: '#ef4444',
    MEDIUM: '#f59e0b',
    LOW: '#22c55e',
};

const INTENSITY_RADIUS: Record<string, number> = {
    HIGH: 18,
    MEDIUM: 14,
    LOW: 10,
};

export default function ConflictMap({ conflicts, onConflictClick, selectedConflictId }: ConflictMapProps) {
    const mapRef = useRef<HTMLDivElement>(null);
    const mapInstance = useRef<L.Map | null>(null);
    const markersRef = useRef<L.CircleMarker[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        if (!mapRef.current || mapInstance.current) return;

        const map = L.map(mapRef.current, {
            center: [20, 15],
            zoom: 3,
            minZoom: 2,
            maxZoom: 8,
            zoomControl: true,
            attributionControl: true,
            maxBounds: [[-85, -200], [85, 200]],
            maxBoundsViscosity: 1.0,
        });

        // Use dark tiles
        const mapboxToken = process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN;
        if (mapboxToken) {
            L.tileLayer(
                `https://api.mapbox.com/styles/v1/mapbox/dark-v11/tiles/{z}/{x}/{y}?access_token=${mapboxToken}`,
                {
                    attribution: '&copy; <a href="https://www.mapbox.com/">Mapbox</a>',
                    tileSize: 512,
                    zoomOffset: -1,
                }
            ).addTo(map);
        } else {
            L.tileLayer(
                'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
                {
                    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>',
                    subdomains: 'abcd',
                    maxZoom: 19,
                }
            ).addTo(map);
        }

        mapInstance.current = map;
        setIsLoaded(true);

        return () => {
            map.remove();
            mapInstance.current = null;
        };
    }, []);

    // Add/update markers when conflicts change
    useEffect(() => {
        if (!mapInstance.current || !isLoaded) return;
        const map = mapInstance.current;

        // Clear existing markers
        markersRef.current.forEach((m) => m.remove());
        markersRef.current = [];

        conflicts.forEach((conflict) => {
            if (!conflict.latitude || !conflict.longitude) return;

            const color = INTENSITY_COLORS[conflict.intensity] || INTENSITY_COLORS.MEDIUM;
            const radius = INTENSITY_RADIUS[conflict.intensity] || 14;
            const isSelected = selectedConflictId === conflict.id;

            // Outer pulse ring
            const pulseMarker = L.circleMarker([conflict.latitude, conflict.longitude], {
                radius: radius + 6,
                fillColor: color,
                fillOpacity: 0.15,
                color: color,
                weight: 1,
                opacity: 0.3,
                className: 'conflict-marker-pulse',
            }).addTo(map);

            // Main marker
            const marker = L.circleMarker([conflict.latitude, conflict.longitude], {
                radius: isSelected ? radius + 3 : radius,
                fillColor: color,
                fillOpacity: isSelected ? 0.9 : 0.6,
                color: isSelected ? '#ffffff' : color,
                weight: isSelected ? 3 : 2,
                opacity: 1,
                className: 'conflict-marker',
            }).addTo(map);

            // Tooltip
            marker.bindTooltip(
                `<div style="font-family: Inter, sans-serif; padding: 4px 0;">
          <div style="font-weight: 600; font-size: 13px; margin-bottom: 2px;">${conflict.name}</div>
          <div style="display: flex; align-items: center; gap: 6px; font-size: 11px; color: #94a3b8;">
            <span style="display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: ${color};"></span>
            ${conflict.intensity} Intensity
          </div>
        </div>`,
                {
                    direction: 'top',
                    offset: [0, -radius - 4],
                    className: '',
                }
            );

            marker.on('click', () => onConflictClick(conflict));

            markersRef.current.push(marker, pulseMarker);
        });
    }, [conflicts, isLoaded, selectedConflictId, onConflictClick]);

    return (
        <div ref={mapRef} className="absolute inset-0 z-0" />
    );
}
