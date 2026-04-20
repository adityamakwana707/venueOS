'use client';

import React from 'react';
import { useVenueStore } from '@/lib/useVenueStore';
import { CrowdStatusCard } from '@/components/CrowdStatusCard';
import { Badge } from '@/components/ui/badge';
import { Clock, Navigation, Utensils, Shield, LayoutGrid } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function AttendeeLivePage() {
  const { zones } = useVenueStore();
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-slate-950 pb-24">
      {/* Top Header */}
      <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 p-4">
        <div className="max-w-xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-1.5 rounded-lg">
               <Shield className="w-5 h-5 text-white" />
            </div>
            <h1 className="font-black tracking-tight text-white uppercase text-sm">VenueOS Live</h1>
          </div>
          <div className="flex items-center gap-2">
            <Badge className="bg-green-500/20 text-green-500 border-green-500/20 text-[10px] animate-pulse">
               LIVE
            </Badge>
            <div className="flex items-center gap-1 text-[10px] text-slate-500 font-mono">
               <Clock className="w-3 h-3" />
               {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-xl mx-auto p-4 space-y-6">
        <div className="space-y-1">
           <h2 className="text-2xl font-black text-white">Zone Overview</h2>
           <p className="text-xs text-slate-500 font-medium uppercase tracking-widest">Global Venue Status Updates Every 5s</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
           {zones.map((zone) => (
             <CrowdStatusCard key={zone.id} zone={zone} />
           ))}
        </div>
      </main>

      {/* Bottom Navigation */}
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
