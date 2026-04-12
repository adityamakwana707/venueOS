import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { TrendingUp, TrendingDown, Minus, AlertTriangle } from 'lucide-react';
import { Zone, CrowdLevel, Trend } from '@/lib/types';
import { cn } from '@/lib/utils';

interface CrowdStatusCardProps {
  zone: Zone;
  className?: string;
}

const levelColors: Record<CrowdLevel, string> = {
  low: 'border-green-500 text-green-500 bg-green-500/10',
  moderate: 'border-yellow-500 text-yellow-500 bg-yellow-500/10',
  high: 'border-orange-500 text-orange-500 bg-orange-500/10',
  critical: 'border-red-500 text-red-500 bg-red-500/10 animate-pulse',
};

const badgeColors: Record<CrowdLevel, string> = {
  low: 'bg-green-500 hover:bg-green-600',
  moderate: 'bg-yellow-500 hover:bg-yellow-600 text-black',
  high: 'bg-orange-500 hover:bg-orange-600',
  critical: 'bg-red-500 hover:bg-red-600',
};

const TrendIcon = ({ trend }: { trend: Trend }) => {
  switch (trend) {
    case 'rising': return <TrendingUp className="w-4 h-4 text-red-500" />;
    case 'falling': return <TrendingDown className="w-4 h-4 text-green-500" />;
    case 'stable': return <Minus className="w-4 h-4 text-slate-400" />;
  }
};

export const CrowdStatusCard: React.FC<CrowdStatusCardProps> = ({ zone, className }) => {
  const occupancyPercent = (zone.currentOccupancy / zone.capacity) * 100;

  return (
    <Card className={cn("overflow-hidden border-l-4 bg-slate-900", levelColors[zone.level], className)}>
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-lg font-bold text-white">{zone.name}</h3>
            <span className="text-xs text-slate-400 uppercase tracking-wider">{zone.type}</span>
          </div>
          <Badge className={badgeColors[zone.level]}>
            {zone.level.toUpperCase()}
          </Badge>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between items-end">
            <span className="text-2xl font-mono font-bold text-white">
              {zone.currentOccupancy.toLocaleString()}
              <span className="text-sm font-normal text-slate-500 ml-1">/ {zone.capacity.toLocaleString()}</span>
            </span>
            <div className="flex flex-col items-end">
               <div className="flex items-center gap-1 font-mono text-sm">
                <TrendIcon trend={zone.trend} />
                <span className={cn(
                  zone.trend === 'rising' ? 'text-red-400' : 
                  zone.trend === 'falling' ? 'text-green-400' : 'text-slate-400'
                )}>
                  {zone.fillRate > 0 ? '+' : ''}{zone.fillRate}p/s
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-1">
            <Progress value={occupancyPercent} className="h-2 bg-slate-800" indicatorClassName={
               zone.level === 'critical' ? 'bg-red-500' : 
               zone.level === 'high' ? 'bg-orange-500' : 
               zone.level === 'moderate' ? 'bg-yellow-500' : 'bg-green-500'
            } />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
              <span>0%</span>
              <span>{Math.round(occupancyPercent)}%</span>
              <span>100%</span>
            </div>
          </div>
          
          {zone.level === 'critical' && (
            <div className="flex items-center gap-2 mt-2 py-1 px-2 bg-red-500/20 border border-red-500/50 rounded text-red-500 text-xs font-bold uppercase">
              <AlertTriangle className="w-3 h-3" />
              Critical Congestion - Redirect Recommended
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
