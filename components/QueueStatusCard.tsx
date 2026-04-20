import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Utensils, Clock, Users, ChevronRight } from 'lucide-react';
import { Vendor } from '@/lib/types';
import { cn } from '@/lib/utils';

interface QueueStatusCardProps {
  vendor: Vendor;
  className?: string;
}

const getEtaColor = (eta: number) => {
  if (eta < 5) return 'text-green-500 bg-green-500/10 border-green-500/20';
  if (eta <= 10) return 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20';
  return 'text-red-500 bg-red-500/10 border-red-500/20';
};

const getProgressBarColor = (queue: number) => {
  if (queue < 10) return 'bg-green-500';
  if (queue <= 20) return 'bg-yellow-500';
  return 'bg-red-500';
};

export const QueueStatusCard: React.FC<QueueStatusCardProps> = ({ vendor, className }) => {
  const queuePercent = (vendor.queueLength / 30) * 100; // Assuming 30 is max queue for visual

  return (
    <Card className={cn("bg-slate-900 border-slate-800 hover:border-slate-700 transition-all cursor-pointer group", className)}>
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-4">
          <div className="flex gap-3">
             <div className="w-10 h-10 rounded-lg bg-indigo-600/20 flex items-center justify-center text-indigo-500 border border-indigo-500/20">
                <Utensils className="w-5 h-5" />
             </div>
             <div>
                <h3 className="font-bold text-white group-hover:text-indigo-400 transition-colors uppercase tracking-tight">{vendor.name}</h3>
                <div className="flex gap-1 mt-1">
                   <Badge variant="outline" className="text-[9px] h-4 py-0 border-slate-700 text-slate-400">
                      {vendor.zone.split('-')[1].toUpperCase()}
                   </Badge>
                   <Badge variant="outline" className="text-[9px] h-4 py-0 border-slate-700 text-slate-400 capitalize">
                      {vendor.cuisine}
                   </Badge>
                </div>
             </div>
          </div>
          <div className={cn("flex flex-col items-end py-1 px-3 border rounded-lg", getEtaColor(vendor.etaMinutes))}>
             <span className="text-xl font-mono font-bold">{vendor.etaMinutes}m</span>
             <span className="text-[8px] font-bold uppercase">Wait Time</span>
          </div>
        </div>

        <div className="space-y-2">
           <div className="flex justify-between items-end text-[10px]">
              <div className="flex items-center gap-1 text-slate-400">
                 <Users className="w-3 h-3" />
                 <span>{vendor.queueLength} people in queue</span>
              </div>
              {!vendor.isOpen && <span className="text-red-500 font-bold uppercase">Closed</span>}
           </div>
           <Progress 
              value={queuePercent} 
              className="h-1.5 bg-slate-800" 
              indicatorClassName={getProgressBarColor(vendor.queueLength)} 
           />
        </div>

        <div className="mt-4 pt-4 border-t border-slate-800/50 flex flex-wrap gap-1">
            {vendor.menuHighlights.map((item, i) => (
               <span key={i} className="text-[10px] bg-slate-950 text-slate-400 px-2 py-0.5 rounded border border-slate-800">
                  {item}
               </span>
            ))}
        </div>
        
        <div className="mt-3 flex justify-end">
           <div className="flex items-center text-[10px] text-indigo-500 font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
              View Menu <ChevronRight className="w-3 h-3 ml-1" />
           </div>
        </div>
      </CardContent>
    </Card>
  );
};
