'use client';

import React, { useState } from 'react';
import { useVenueStore } from '@/lib/useVenueStore';
import { RouteSuggestionCard } from '@/components/RouteSuggestionCard';
import { computeRouteSuggestion } from '@/lib/routeEngine';
import { RouteSuggestion, Zone } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Navigation, MapPin, LayoutGrid, Utensils, Shield, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function AttendeeNavPage() {
  const { zones } = useVenueStore();
  const [from, setFrom] = useState<string>('');
  const [to, setTo] = useState<string>('');
  const [route, setRoute] = useState<RouteSuggestion | null>(null);
  const pathname = usePathname();

  const handleCalculate = () => {
    if (!from || !to) return;
    const suggestion = computeRouteSuggestion(from, to, zones, ['high', 'critical']);
    setRoute(suggestion);
  };

  return (
    <div className="min-h-screen bg-slate-950 pb-24 text-white">
      <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 p-4">
        <div className="max-w-xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-1.5 rounded-lg">
               <Shield className="w-5 h-5 text-white" />
            </div>
            <h1 className="font-black tracking-tight text-white uppercase text-sm">Smart Nav</h1>
          </div>
          <Badge variant="outline" className="border-indigo-500/30 text-indigo-500 text-[10px]">
             GPS MAPPED
          </Badge>
        </div>
      </header>

      <main className="max-w-xl mx-auto p-4 space-y-6">
        {!route ? (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
             <div className="space-y-1">
                <h2 className="text-2xl font-black text-white">Plan Your Route</h2>
                <p className="text-xs text-slate-500 font-medium uppercase tracking-widest">Avoiding all high-congestion corridors</p>
             </div>

             <div className="p-6 bg-slate-900 border border-slate-800 rounded-3xl space-y-4">
                <div className="space-y-2">
                   <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Current Location</label>
                   <Select onValueChange={setFrom}>
                      <SelectTrigger className="bg-slate-950 border-slate-800 h-14 rounded-2xl focus:ring-indigo-500 text-white">
                         <SelectValue placeholder="Select starting zone..." />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-900 border-slate-800 text-white">
                         {zones.map(z => <SelectItem key={z.id} value={z.id}>{z.name}</SelectItem>)}
                      </SelectContent>
                   </Select>
                </div>

                <div className="flex justify-center -my-2 relative z-10">
                   <div className="bg-slate-800 p-2 rounded-full border-4 border-slate-950">
                      <ArrowRight className="w-4 h-4 text-indigo-500 rotate-90" />
                   </div>
                </div>

                <div className="space-y-2">
                   <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Destination</label>
                   <Select onValueChange={setTo}>
                      <SelectTrigger className="bg-slate-950 border-slate-800 h-14 rounded-2xl focus:ring-indigo-500 text-white">
                         <SelectValue placeholder="Where are you heading?" />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-900 border-slate-800 text-white">
                         {zones.map(z => <SelectItem key={z.id} value={z.id}>{z.name}</SelectItem>)}
                      </SelectContent>
                   </Select>
                </div>

                <button 
                  onClick={handleCalculate}
                  disabled={!from || !to || from === to}
                  className="w-full h-14 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:bg-slate-800 rounded-2xl font-bold text-sm uppercase tracking-widest transition-all mt-4"
                >
                  Find Optimal Path
                </button>
             </div>

             <div className="flex items-center gap-4 p-4 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl">
                <div className="w-10 h-10 rounded-full bg-indigo-600/20 flex items-center justify-center text-indigo-400">
                   <Navigation className="w-5 h-5" />
                </div>
                <div className="flex-1">
                   <p className="text-xs font-bold text-white mb-0.5">Crowd-Aware Algorithms</p>
                   <p className="text-[10px] text-indigo-300 opacity-70 leading-relaxed uppercase">Our engine dynamically adjusts routes based on live gate scan rates.</p>
                </div>
             </div>
          </div>
        ) : (
          <div className="animate-in fade-in zoom-in-95 duration-300">
             <div className="flex justify-between items-center mb-4">
                <button 
                  onClick={() => setRoute(null)}
                  className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-1 hover:text-white"
                >
                   Clear Path
                </button>
                <Badge className="bg-green-500/10 text-green-500 border-green-500/20">PATH OPTIMIZED</Badge>
             </div>
             <RouteSuggestionCard route={route} onDismiss={() => setRoute(null)} />
          </div>
        )}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-slate-900/90 backdrop-blur-lg border-t border-slate-800 p-3 z-50">
        <div className="max-w-xl mx-auto flex justify-around items-center">
           <NavItem icon={<LayoutGrid size={20} />} label="Live" active={pathname === '/attendee/live'} href="/attendee/live" />
           <NavItem icon={<Utensils size={20} />} label="Food" active={pathname === '/attendee/food'} href="/attendee/food" />
           <NavItem icon={<Navigation size={20} />} label="Nav" active={pathname === '/attendee/nav'} href="/attendee/nav" />
        </div>
      </nav>
    </div>
  );
}

function NavItem({ icon, label, active, href }: { icon: React.ReactNode, label: string, active: boolean, href: string }) {
  return (
    <Link href={href} className={cn(
      "flex flex-col items-center gap-1 px-4 py-1 rounded-xl transition-all",
      active ? "text-indigo-500" : "text-slate-500 hover:text-slate-300"
    )}>
      {icon}
      <span className="text-[10px] font-bold uppercase tracking-wider">{label}</span>
      {active && <div className="w-1 h-1 bg-indigo-500 rounded-full mt-0.5" />}
    </Link>
  );
}

import { cn } from '@/lib/utils';
