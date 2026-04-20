import React from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Shield, User, MapPin, Send, Phone } from 'lucide-react';
import { Staff, StaffRole } from '@/lib/types';
import { cn } from '@/lib/utils';

interface StaffControlPanelProps {
  staff: Staff[];
  onDispatch: (staffId: string) => void;
  className?: string;
}

const roleIcons: Record<StaffRole, React.ReactNode> = {
  steward: <User className="w-4 h-4" />,
  medic: <Shield className="w-4 h-4 text-red-400" />,
  security: <Shield className="w-4 h-4 text-blue-400" />,
  supervisor: <Shield className="w-4 h-4 text-purple-400" />,
};

export const StaffControlPanel: React.FC<StaffControlPanelProps> = ({ 
  staff, 
  onDispatch,
  className 
}) => {
  return (
    <Card className={cn("bg-slate-900 border-slate-800 flex flex-col overflow-hidden", className)}>
      <div className="p-4 border-b border-slate-800 flex justify-between items-center bg-slate-900/50">
        <div className="flex items-center gap-2">
           <Shield className="w-5 h-5 text-indigo-500" />
           <h2 className="text-sm font-bold text-white uppercase tracking-wider">Staff Roster</h2>
        </div>
        <div className="flex gap-2">
           <Badge variant="outline" className="text-[10px] text-green-500 border-green-500/30">
             {staff.filter(s => s.status === 'available').length} READY
           </Badge>
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="divide-y divide-slate-800">
           {staff.map((member) => (
             <div key={member.id} className="p-4 bg-slate-900 hover:bg-slate-800/30 transition-colors">
                <div className="flex justify-between items-start mb-2">
                   <div className="flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 border border-slate-700">
                         {roleIcons[member.role]}
                      </div>
                      <div>
                         <h4 className="text-sm font-bold text-white">{member.name}</h4>
                         <p className="text-[10px] text-slate-500 uppercase tracking-tighter">{member.role}</p>
                      </div>
                   </div>
                   <Badge className={cn(
                     "text-[8px] h-4",
                     member.status === 'available' ? 'bg-green-500 hover:bg-green-600' : 'bg-blue-500'
                   )}>
                     {member.status.toUpperCase()}
                   </Badge>
                </div>

                <div className="flex flex-col gap-1 mb-3 mt-1">
                   <div className="flex items-center gap-2 text-[10px] text-slate-400">
                      <MapPin className="w-3 h-3 text-slate-500" />
                      {member.assignedZone ? (
                        <span>Currently at <span className="text-indigo-400 font-bold">{member.assignedZone.split('-')[1].toUpperCase()}</span></span>
                      ) : (
                        <span>Unassigned / Neutral Zone</span>
                      )}
                   </div>
                   <div className="flex items-center gap-2 text-[10px] text-slate-400">
                      <Phone className="w-3 h-3 text-slate-500" />
                      {member.phone}
                   </div>
                </div>

                {member.status === 'available' ? (
                  <Button 
                    className="w-full h-8 text-[10px] bg-slate-800 hover:bg-indigo-600 border border-slate-700 hover:border-indigo-500 grayscale hover:grayscale-0 transition-all uppercase font-bold"
                    onClick={() => onDispatch(member.id)}
                  >
                    <Send className="w-3 h-3 mr-2" /> Dispatch Agent
                  </Button>
                ) : (
                  <div className="w-full h-8 border border-slate-800 rounded bg-slate-950/50 flex items-center justify-center text-[9px] text-slate-600 font-bold uppercase tracking-widest italic">
                    On Duty - {member.assignedZone?.split('-')[1]}
                  </div>
                )}
             </div>
           ))}
        </div>
      </ScrollArea>
    </Card>
  );
};
