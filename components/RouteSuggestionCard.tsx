import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Clock, MapPin, Navigation, ArrowRight, ShieldAlert, ChevronRight } from 'lucide-react';
import { RouteSuggestion, CrowdLevel } from '@/lib/types';
import { cn } from '@/lib/utils';

interface RouteSuggestionCardProps {
  route: RouteSuggestion;
  onAccept?: () => void;
  onDismiss?: () => void;
  className?: string;
}

const levelBadgeColors: Record<CrowdLevel, string> = {
  low: 'bg-green-500/10 text-green-500 border-green-500/20',
  moderate: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
  high: 'bg-orange-500/10 text-orange-500 border-orange-500/20',
  critical: 'bg-red-500/10 text-red-500 border-red-500/20',
};

export const RouteSuggestionCard: React.FC<RouteSuggestionCardProps> = ({ 
  route, 
  onAccept,
  onDismiss,
  className 
}) => {
  return (
    <Card className={cn("bg-slate-900 border-slate-800 overflow-hidden", className)}>
      <div className="bg-indigo-600/10 border-b border-indigo-500/20 p-4">
         <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
               <Navigation className="w-5 h-5 text-indigo-500" />
               <h3 className="font-bold text-white uppercase tracking-tight">Smart Routing Path</h3>
            </div>
            <div className="flex items-center gap-1 py-1 px-3 bg-indigo-500/20 rounded-full border border-indigo-500/30">
               <Clock className="w-3 h-3 text-indigo-400" />
               <span className="text-xs font-mono font-bold text-indigo-400">{route.estimatedMinutes}m ETA</span>
            </div>
         </div>
         <p className="mt-2 text-[10px] text-indigo-300/70 font-medium uppercase tracking-widest">
            {route.from.split('-')[1]} <ArrowRight className="inline w-3 h-3 mx-1" /> {route.to.split('-')[1]}
         </p>
      </div>

      <CardContent className="p-0">
         <div className="relative p-6">
            {/* Vertical Line Connector */}
            <div className="absolute left-[33px] top-[40px] bottom-[40px] w-0.5 bg-slate-800" />

            <div className="space-y-6">
               {route.steps.map((step, idx) => (
                 <div key={idx} className="relative flex gap-4 items-start z-10">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-slate-950 border-2 border-slate-800 flex items-center justify-center font-bold text-xs text-slate-400">
                       {step.order}
                    </div>
                    <div className="flex-1 pt-1">
                       <div className="flex justify-between items-start">
                          <p className="text-sm text-white font-medium">{step.instruction}</p>
                          <Badge variant="outline" className={cn("text-[9px] h-4 leading-none uppercase", levelBadgeColors[step.crowdLevel])}>
                             {step.crowdLevel}
                          </Badge>
                       </div>
                       <div className="flex items-center gap-1 mt-1 text-[10px] text-slate-500 uppercase font-mono">
                          <MapPin className="w-2.5 h-2.5" />
                          {step.zone.split('-')[1]}
                       </div>
                    </div>
                 </div>
               ))}
            </div>
         </div>

         {route.avoidedZones.length > 0 && (
            <div className="mx-4 mb-4 p-3 bg-red-950/20 border border-red-900/30 rounded-lg flex items-start gap-3">
               <ShieldAlert className="w-4 h-4 text-red-500 mt-0.5" />
               <div className="flex-1">
                  <p className="text-[10px] font-bold text-red-500 uppercase tracking-wider mb-1">Route Safety Warnings</p>
                  <p className="text-[10px] text-red-400/70 leading-relaxed uppercase">
                      We&apos;ve bypassed {route.avoidedZones.length} high-congestion zones including 
                     <span className="text-red-400 ml-1 italic font-bold">
                        {route.avoidedZones.map(id => id.split('-')[1]).join(', ')}
                     </span>
                  </p>
               </div>
            </div>
         )}
         
         <div className="flex border-t border-slate-800">
            <Button 
               variant="ghost" 
               className="flex-1 text-slate-500 hover:text-white hover:bg-slate-800 text-[10px] py-6 rounded-none uppercase tracking-widest font-bold"
               onClick={onDismiss}
            >
               Recalculate
            </Button>
            <Button 
               className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] py-6 rounded-none uppercase tracking-widest font-bold"
               onClick={onAccept}
            >
               Follow Nav <ChevronRight className="w-3 h-3 ml-2" />
            </Button>
         </div>
      </CardContent>
    </Card>
  );
};
