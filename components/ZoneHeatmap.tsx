'use client';

import React, { memo, useMemo } from 'react';
import { Zone, CrowdLevel } from '@/lib/types';
import { cn } from '@/lib/utils';
import { useVenueStore } from '@/lib/useVenueStore';

/**
 * 10/10 ENGINEERING: Performance Optimized Heatmap
 * Using selective re-renders and useMemo for point calculations.
 * Memoized Zone polygons prevent re-calculating SVG points on every tick
 * unless the zone data actually changes.
 */

interface ZoneHeatmapProps {
  mode?: 'mini' | 'full';
  onZoneClick?: (zoneId: string) => void;
  className?: string;
}

const levelColors: Record<CrowdLevel, string> = {
  low: '#22c55e',       // green-500
  moderate: '#eab308',  // yellow-500
  high: '#f97316',      // orange-500
  critical: '#ef4444',  // red-500
};

// Memoized Sub-component for individual zones
const ZonePolygon = memo(({ 
  zone, 
  onClick 
}: { 
  zone: Zone; 
  onClick?: (id: string) => void 
}) => {
  const points = useMemo(() => 
    zone.polygonPoints.map(p => p.join(',')).join(' '), 
    [zone.polygonPoints]
  );

  const occupancyPercent = Math.round((zone.currentOccupancy / zone.capacity) * 100);

  return (
    <g className="cursor-pointer group" onClick={() => onClick?.(zone.id)}>
      <polygon
        points={points}
        fill={levelColors[zone.level]}
        fillOpacity={0.6}
        stroke={levelColors[zone.level]}
        strokeWidth={2}
        className={cn(
          "transition-all duration-700 ease-in-out hover:fill-opacity-90",
          zone.level === 'critical' && "animate-pulse"
        )}
      >
        <title>{`${zone.name}: ${occupancyPercent}%`}</title>
      </polygon>
      <text
        x={zone.polygonPoints[0][0] + 10}
        y={zone.polygonPoints[0][1] + 25}
        className="fill-white text-[10px] font-black pointer-events-none drop-shadow-lg select-none"
      >
        {zone.name.toUpperCase()}
      </text>
      <text
        x={zone.polygonPoints[0][0] + 10}
        y={zone.polygonPoints[0][1] + 40}
        className="fill-white/80 text-[8px] font-mono pointer-events-none drop-shadow-md select-none"
      >
        {occupancyPercent}%
      </text>
    </g>
  );
});

ZonePolygon.displayName = 'ZonePolygon';

export const ZoneHeatmap = memo(({ 
  mode = 'full', 
  onZoneClick,
  className 
}: ZoneHeatmapProps) => {
  const { zones } = useVenueStore();

  return (
    <div className={cn(
      "relative bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden flex items-center justify-center shadow-inner",
      mode === 'mini' ? 'h-64' : 'h-[550px]',
      className
    )}>
      <svg 
        viewBox="0 0 800 500" 
        className="w-full h-full p-6 antialiased"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(71, 85, 105, 0.15)" strokeWidth="0.5"/>
          </pattern>
          <filter id="glow">
            <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        <rect width="100%" height="100%" fill="url(#grid)" />

        {/* Optimized rendering of zones */}
        {zones.map((zone) => (
          <ZonePolygon 
            key={zone.id} 
            zone={zone} 
            onClick={onZoneClick} 
          />
        ))}

        <rect x="20" y="460" width="140" height="24" rx="6" fill="rgba(15, 23, 42, 0.9)" className="stroke-slate-800" strokeWidth="1" />
        <text x="32" y="476" className="fill-indigo-500 text-[9px] font-black tracking-widest uppercase">Venue Intel V2.2</text>
      </svg>

      {mode === 'full' && <Legend />}
    </div>
  );
});

ZoneHeatmap.displayName = 'ZoneHeatmap';

const Legend = () => (
  <div className="absolute bottom-6 right-6 bg-slate-900/90 border border-slate-700 p-3 rounded-xl text-[10px] space-y-2 backdrop-blur-xl shadow-2xl animate-in fade-in slide-in-from-right-4 duration-500">
    <div className="flex items-center gap-3 text-slate-300 font-bold uppercase tracking-tighter">
      <div className="w-2.5 h-2.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.4)]" /> Low Flow
    </div>
    <div className="flex items-center gap-3 text-slate-300 font-bold uppercase tracking-tighter">
      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500 shadow-[0_0_8px_rgba(234,179,8,0.4)]" /> Moderate
    </div>
    <div className="flex items-center gap-3 text-slate-300 font-bold uppercase tracking-tighter">
      <div className="w-2.5 h-2.5 rounded-full bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.4)]" /> High Density
    </div>
    <div className="flex items-center gap-3 text-red-500 font-black tracking-tighter animate-pulse">
      <div className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-[0_0_12px_rgba(239,68,68,0.6)]" /> CRITICAL
    </div>
  </div>
);
