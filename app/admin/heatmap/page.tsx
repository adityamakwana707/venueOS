'use client';

import React, { useState } from 'react';
import { useVenueStore } from '@/lib/useVenueStore';
import { ZoneHeatmap } from '@/components/ZoneHeatmap';
import { Badge } from '@/components/ui/badge';
import { Shield, ChevronLeft, MapPin, Users, Activity, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export default function AdminHeatmapPage() {
  const { zones, scenario, setScenario } = useVenueStore();
  const [selectedZoneId, setSelectedZoneId] = useState<string | null>(null);

  const selectedZone = zones.find(z => z.id === selectedZoneId);

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
       {/* Header */}
       <header className="h-16 border-b border-slate-800 bg-slate-900/50 flex items-center justify-between px-6 sticky top-0 z-50 backdrop-blur-md">
         <div className="flex items-center gap-4">
            <Link href="/admin/dashboard" className="p-2 hover:bg-slate-800 rounded-lg transition-colors text-slate-400 hover:text-white">
               <ChevronLeft className="w-5 h-5" />
            </Link>
            <div className="flex items-center gap-2">
               <div className="bg-indigo-600 p-1.5 rounded-lg">
                  <Shield className="w-5 h-5 text-white" />
               </div>
               <span className="text-sm font-black tracking-tighter text-white uppercase">Heatmap Analysis</span>
            </div>
         </div>

         <div className="flex items-center gap-4">
           {/* Scenario Selector */}
           <div className="flex items-center gap-1 bg-slate-950 border border-slate-800 p-1 rounded-lg">
              {(['normal', 'halftime', 'exit-rush'] as const).map(s => (
                <button
                  key={s}
                  onClick={() => setScenario(s)}
                  className={cn(
                    "px-3 py-1 text-[9px] font-bold uppercase rounded-md transition-all",
                    scenario === s ? "bg-indigo-600 text-white" : "text-slate-500 hover:text-slate-300"
                  )}
                >
                  {s.replace('-', ' ')}
                </button>
              ))}
           </div>
         </div>
       </header>

       <div className="flex-1 flex overflow-hidden">
          {/* Main Map Area */}
          <main className="flex-1 p-6 flex flex-col overflow-hidden">
             <div className="mb-6 flex justify-between items-center">
                <div>
                   <h1 className="text-3xl font-black text-white">Spatial Intelligence</h1>
                   <p className="text-xs text-slate-500 font-medium uppercase tracking-[0.2em] mt-1">Live Venue Density - Updates Every 5s</p>
                </div>
                <div className="flex gap-4">
                   <div className="flex flex-col items-end">
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Global Status</span>
                      <Badge className="bg-green-500 text-white border-0 font-mono text-[10px]">OPERATIONAL</Badge>
                   </div>
                </div>
             </div>
             
             <ZoneHeatmap 
               onZoneClick={setSelectedZoneId} 
               className="flex-1 border-0 shadow-none bg-slate-900/20" 
             />
          </main>

          {/* Details Sidebar */}
          <aside className={cn(
            "w-[400px] border-l border-slate-800 bg-slate-900/30 backdrop-blur-3xl transition-all duration-300 flex flex-col",
            !selectedZoneId && "translate-x-full opacity-0 pointer-events-none w-0"
          )}>
             {selectedZone && (
                <div className="p-8 flex flex-col h-full">
                   <div className="flex justify-between items-start mb-8">
                     <div>
                        <Badge variant="outline" className="text-[10px] border-slate-700 text-slate-500 mb-2 uppercase tracking-widest leading-none h-5">
                          {selectedZone.type} Unit
                        </Badge>
                        <h2 className="text-4xl font-black text-white leading-none">{selectedZone.name}</h2>
                     </div>
                     <button onClick={() => setSelectedZoneId(null)} className="p-2 hover:bg-slate-800 rounded-full transition-colors text-slate-500">
                        <ChevronLeft className="w-6 h-6 rotate-180" />
                     </button>
                   </div>

                   <div className="grid grid-cols-2 gap-4 mb-8">
                      <DetailStat label="Occupancy" value={selectedZone.currentOccupancy.toLocaleString()} />
                      <DetailStat label="Capacity" value={selectedZone.capacity.toLocaleString()} />
                      <DetailStat label="Level" value={selectedZone.level.toUpperCase()} color={
                        selectedZone.level === 'critical' ? 'text-red-500' : 
                        selectedZone.level === 'high' ? 'text-orange-500' : 
                        selectedZone.level === 'moderate' ? 'text-yellow-500' : 'text-green-500'
                      } />
                      <DetailStat label="Fill Rate" value={`${selectedZone.fillRate}p/s`} />
                   </div>

                   <div className="space-y-6">
                      <div className="p-4 bg-slate-950 border border-slate-800 rounded-2xl">
                         <div className="flex justify-between items-center mb-4">
                            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Density Analysis</span>
                            <span className="text-xs font-mono text-white">{Math.round((selectedZone.currentOccupancy / selectedZone.capacity) * 100)}%</span>
                         </div>
                         <div className="h-4 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                            <div 
                              className={cn(
                                "h-full transition-all duration-1000",
                                selectedZone.level === 'critical' ? 'bg-red-500' : 
                                selectedZone.level === 'high' ? 'bg-orange-500' : 
                                selectedZone.level === 'moderate' ? 'bg-yellow-500' : 'bg-green-500'
                              )}
                              style={{ width: `${(selectedZone.currentOccupancy / selectedZone.capacity) * 100}%` }}
                            />
                         </div>
                      </div>

                      <div className="space-y-4">
                         <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] ml-1">Historical Trend</h4>
                         <div className="h-32 bg-slate-950/50 border border-slate-800 rounded-2xl flex items-center justify-center relative overflow-hidden">
                            <Activity className="absolute inset-0 w-full h-full text-indigo-500/5 opacity-50" />
                            <TrendingUp className="w-8 h-8 text-indigo-500/20" />
                            <span className="text-[10px] text-slate-600 font-mono italic">Trend visualization offline</span>
                         </div>
                      </div>

                      <div className="flex-1" />
                      
                      <button className="w-full h-14 bg-red-600 hover:bg-red-700 text-white rounded-2xl font-bold text-sm uppercase tracking-widest transition-all">
                        Initiate Crowd Steering
                      </button>
                   </div>
                </div>
             )}
          </aside>
       </div>
    </div>
  );
}

function DetailStat({ label, value, color = "text-white" }: { label: string, value: string, color?: string }) {
  return (
    <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl">
       <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1">{label}</span>
       <span className={cn("text-xl font-black", color)}>{value}</span>
    </div>
  );
}
