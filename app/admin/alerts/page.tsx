'use client';

import React, { useState } from 'react';
import { useVenueStore } from '@/lib/useVenueStore';
import { AlertPanel } from '@/components/AlertPanel';
import { Badge } from '@/components/ui/badge';
import { Shield, ChevronLeft, Filter, Search, Download, Trash2 } from 'lucide-react';
import Link from 'next/link';

export default function AdminAlertsPage() {
  const { alerts, acknowledgeAlert } = useVenueStore();
  const [filter, setFilter] = useState<'all' | 'open' | 'acknowledged' | 'resolved'>('all');

  const filteredAlerts = alerts.filter(a => filter === 'all' || a.status === filter);

  const openCount = alerts.filter(a => a.status === 'open').length;
  const criticalCount = alerts.filter(a => a.severity === 'critical' && a.status === 'open').length;

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
       <header className="h-16 border-b border-slate-800 bg-slate-900/50 flex items-center justify-between px-6 sticky top-0 z-50 backdrop-blur-md">
         <div className="flex items-center gap-4">
            <Link href="/admin/dashboard" className="p-2 hover:bg-slate-800 rounded-lg transition-colors text-slate-400 hover:text-white">
               <ChevronLeft className="w-5 h-5" />
            </Link>
            <div className="flex items-center gap-2">
               <div className="bg-orange-600 p-1.5 rounded-lg">
                  <Shield className="w-5 h-5 text-white" />
               </div>
               <span className="text-sm font-black tracking-tighter text-white uppercase">Incident Management</span>
            </div>
         </div>

         <div className="flex items-center gap-2">
            <Badge className="bg-red-500/20 text-red-500 border-red-500/30 text-[10px]">
               {criticalCount} CRITICAL
            </Badge>
            <Badge variant="outline" className="border-slate-700 text-slate-400 text-[10px]">
               {openCount} OPEN
            </Badge>
         </div>
       </header>

       <main className="flex-1 p-8 max-w-5xl mx-auto w-full">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
             <div>
                <h1 className="text-4xl font-black text-white">Live Alert Queue</h1>
                <p className="text-xs text-slate-500 font-medium uppercase tracking-[0.2em] mt-2">Real-time triage and responder dispatch</p>
             </div>
             
             <div className="flex gap-2 bg-slate-900 p-1 rounded-xl border border-slate-800">
                {(['all', 'open', 'acknowledged'] as const).map(f => (
                   <button
                     key={f}
                     onClick={() => setFilter(f)}
                     className={cn(
                       "px-4 py-2 text-[10px] font-bold uppercase rounded-lg transition-all",
                       filter === f ? "bg-slate-800 text-white shadow-lg" : "text-slate-500 hover:text-slate-300"
                     )}
                   >
                     {f}
                   </button>
                ))}
             </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
             <AlertPanel 
               alerts={filteredAlerts} 
               onAcknowledge={acknowledgeAlert}
               className="bg-transparent border-0 shadow-none min-h-[600px]"
             />
          </div>
       </main>
    </div>
  );
}

import { cn } from '@/lib/utils';
