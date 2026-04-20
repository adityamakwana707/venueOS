'use client';

import React from 'react';
import { useVenueStore } from '@/lib/useVenueStore';
import { ZoneHeatmap } from '@/components/ZoneHeatmap';
import { AlertPanel } from '@/components/AlertPanel';
import { StaffControlPanel } from '@/components/StaffControlPanel';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  AlertTriangle, 
  Map as MapIcon, 
  Shield, 
  Zap, 
  Activity,
  ChevronRight
} from 'lucide-react';
import Link from 'next/link';

export default function AdminDashboard() {
  const { zones, alerts, staff, acknowledgeAlert, dispatchStaff, scenario, setScenario } = useVenueStore();

  const criticalZones = zones.filter(z => z.level === 'critical').length;
  const activeAlerts = alerts.filter(a => a.status === 'open').length;
  const readyStaff = staff.filter(s => s.status === 'available').length;
  const totalCrowd = zones.reduce((acc, z) => acc + z.currentOccupancy, 0);

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      {/* Admin Header */}
      <header className="h-16 border-b border-slate-800 bg-slate-900/50 flex items-center justify-between px-6 sticky top-0 z-50 backdrop-blur-md">
        <div className="flex items-center gap-6">
           <div className="flex items-center gap-2">
              <div className="bg-indigo-600 p-1.5 rounded-lg">
                 <Shield className="w-5 h-5 text-white" />
              </div>
              <span className="text-sm font-black tracking-tighter text-white">CONTROL ROOM</span>
           </div>
           
           <nav className="hidden md:flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest">
              <Link href="/admin/dashboard" className="text-indigo-400">Overview</Link>
              <Link href="/admin/heatmap" className="text-slate-500 hover:text-white transition-colors">Heatmap</Link>
              <Link href="/admin/alerts" className="text-slate-500 hover:text-white transition-colors">Incidents</Link>
              <Link href="/admin/staff" className="text-slate-500 hover:text-white transition-colors">Operations</Link>
           </nav>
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

           <Badge variant="outline" className="border-green-500/30 text-green-500 animate-pulse font-mono h-6">
             SYSTEM ONLINE
           </Badge>
        </div>
      </header>

      {/* Stats Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 border-b border-slate-800">
         <StatTile icon={<Activity />} color="text-indigo-500" label="Live Attendance" value={totalCrowd.toLocaleString()} sub={`${Math.round((totalCrowd / 16000) * 100)}% Capacity`} />
         <StatTile icon={<AlertTriangle />} color="text-red-500" label="Critical Zones" value={criticalZones.toString()} sub="Action Required" />
         <StatTile icon={<Zap />} color="text-orange-500" label="Active Incidents" value={activeAlerts.toString()} sub="Real-time Feed" />
         <StatTile icon={<Users />} color="text-green-500" label="Ready Agents" value={readyStaff.toString()} sub="Awaiting Dispatch" />
      </div>

      {/* Main Dashboard Layout */}
      <main className="flex-1 flex overflow-hidden">
        {/* Left Panel: Alerts */}
        <aside className="w-80 border-r border-slate-800 hidden lg:flex flex-col">
           <AlertPanel 
             alerts={alerts} 
             onAcknowledge={acknowledgeAlert}
             className="flex-1 rounded-none border-0"
           />
        </aside>

        {/* Center Panel: Heatmap */}
        <section className="flex-1 p-6 overflow-y-auto bg-slate-950">
           <div className="flex justify-between items-end mb-6">
              <div>
                <h2 className="text-2xl font-black text-white">Spatial Intelligence</h2>
                <p className="text-xs text-slate-500 font-medium uppercase tracking-widest">Global Density Map & Bottleneck Analysis</p>
              </div>
              <Link href="/admin/heatmap" className="group flex items-center gap-2 text-[10px] font-bold text-indigo-500 uppercase tracking-widest hover:text-indigo-400">
                 Full Screen Map <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
           </div>
           
           <ZoneHeatmap mode="full" className="mb-0 border border-slate-800/50 shadow-2xl" />
        </section>

        {/* Right Panel: Staff */}
        <aside className="w-80 border-l border-slate-800 hidden xl:flex flex-col">
           <StaffControlPanel 
             staff={staff} 
             onDispatch={(id) => dispatchStaff(id, 'zone-c1')} // Demo dispatch
             className="flex-1 rounded-none border-0"
           />
        </aside>
      </main>
    </div>
  );
}

function StatTile({ icon, color, label, value, sub }: { icon: React.ReactNode, color: string, label: string, value: string, subText?: string, sub?: string }) {
  return (
    <div className="p-4 border-r border-slate-800 last:border-r-0 bg-slate-900/20">
       <div className="flex items-center gap-2 mb-2">
          <div className={color}>{icon}</div>
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{label}</span>
       </div>
       <div className="flex items-baseline gap-2">
          <span className="text-2xl font-black text-white">{value}</span>
          <span className="text-[10px] text-slate-500 font-mono font-bold uppercase">{sub}</span>
       </div>
    </div>
  );
}

import { cn } from '@/lib/utils';
