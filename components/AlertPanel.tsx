import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { AlertCircle, Clock, CheckCircle2, UserPlus, MapPin } from 'lucide-react';
import { Alert, AlertSeverity } from '@/lib/types';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns'; // Need to install date-fns

interface AlertPanelProps {
  alerts: Alert[];
  onAcknowledge: (alertId: string) => void;
  onAssign?: (alertId: string) => void;
  className?: string;
}

const severityColors: Record<AlertSeverity, string> = {
  low: 'bg-blue-500/20 text-blue-500 border-blue-500/50',
  medium: 'bg-yellow-500/20 text-yellow-500 border-yellow-500/50',
  high: 'bg-orange-500/20 text-orange-500 border-orange-500/50',
  critical: 'bg-red-500/20 text-red-500 border-red-500/50 animate-pulse',
};

export const AlertPanel: React.FC<AlertPanelProps> = ({ 
  alerts, 
  onAcknowledge, 
  onAssign,
  className 
}) => {
  const sortedAlerts = [...alerts].sort((a, b) => {
    const severityMap = { critical: 4, high: 3, medium: 2, low: 1 };
    if (a.status === 'open' && b.status !== 'open') return -1;
    if (a.status !== 'open' && b.status === 'open') return 1;
    return severityMap[b.severity] - severityMap[a.severity];
  });

  return (
    <Card className={cn("bg-slate-900 border-slate-800 flex flex-col overflow-hidden", className)}>
      <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
        <div className="flex items-center gap-2">
           <AlertCircle className="w-5 h-5 text-red-500" />
           <h2 className="text-sm font-bold text-white uppercase tracking-wider">Live Incident Feed</h2>
        </div>
        <Badge variant="outline" className="text-slate-400 border-slate-700">
          {alerts.filter(a => a.status === 'open').length} ACTIVE
        </Badge>
      </div>

      <ScrollArea className="flex-1">
        <div className="divide-y divide-slate-800">
          {sortedAlerts.length === 0 ? (
            <div className="p-8 text-center text-slate-500 text-sm italic">
              No active alerts reported.
            </div>
          ) : (
            sortedAlerts.map((alert) => (
              <div key={alert.id} className={cn(
                "p-4 transition-colors hover:bg-slate-800/50",
                alert.status === 'open' ? 'bg-slate-900' : 'bg-slate-950/50 opacity-60'
              )}>
                <div className="flex justify-between items-start mb-2">
                  <Badge className={severityColors[alert.severity]}>
                    {alert.severity.toUpperCase()}
                  </Badge>
                  <div className="flex items-center gap-1 text-[10px] text-slate-500 font-mono">
                    <Clock className="w-3 h-3" />
                    {new Date(alert.triggeredAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                  </div>
                </div>

                <p className="text-sm text-slate-200 font-medium mb-3 leading-tight">
                  {alert.message}
                </p>

                <div className="flex items-center gap-2 mb-3">
                   <div className="flex items-center gap-1 py-0.5 px-2 bg-slate-800 rounded text-[10px] text-slate-400">
                      <MapPin className="w-3 h-3" />
                      {alert.zoneId.split('-')[1].toUpperCase()}
                   </div>
                   <div className="text-[10px] text-slate-500 uppercase tracking-tighter">
                      TYPE: {alert.type}
                   </div>
                </div>

                {alert.status === 'open' && (
                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-xs h-8"
                      onClick={() => onAcknowledge(alert.id)}
                    >
                      <CheckCircle2 className="w-3 h-3 mr-1" /> Acknowledge
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="flex-1 border-slate-700 text-slate-300 hover:bg-slate-800 text-xs h-8"
                      onClick={() => onAssign?.(alert.id)}
                    >
                      <UserPlus className="w-3 h-3 mr-1" /> Dispatch
                    </Button>
                  </div>
                )}
                
                {alert.status === 'acknowledged' && (
                   <div className="flex items-center gap-2 py-1 px-2 bg-green-500/10 border border-green-500/20 rounded">
                      <CheckCircle2 className="w-3 h-3 text-green-500" />
                      <span className="text-[10px] text-green-500 font-bold uppercase">Being Handled</span>
                   </div>
                )}
              </div>
            ))
          )}
        </div>
      </ScrollArea>
    </Card>
  );
};
