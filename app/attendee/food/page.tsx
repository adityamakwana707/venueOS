'use client';

import React, { useState } from 'react';
import { useVenueStore } from '@/lib/useVenueStore';
import { QueueStatusCard } from '@/components/QueueStatusCard';
import { Input } from '@/components/ui/input'; // Need to add input component
import { Badge } from '@/components/ui/badge';
import { Utensils, Search, Filter, Clock, LayoutGrid, Navigation, Shield } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function AttendeeFoodPage() {
  const { vendors } = useVenueStore();
  const [search, setSearch] = useState('');
  const pathname = usePathname();

  const filteredVendors = vendors.filter(v => 
    v.name.toLowerCase().includes(search.toLowerCase()) || 
    v.cuisine.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-950 pb-24 text-white">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 p-4">
        <div className="max-w-xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-1.5 rounded-lg">
               <Shield className="w-5 h-5 text-white" />
            </div>
            <h1 className="font-black tracking-tight text-white uppercase text-sm">Refreshments</h1>
          </div>
          <Badge variant="outline" className="border-slate-700 text-slate-400 text-[10px]">
             {vendors.length} VENDORS
          </Badge>
        </div>
      </header>

      <main className="max-w-xl mx-auto p-4 space-y-6">
        <div className="space-y-4">
           {/* Search Box */}
           <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-indigo-500 transition-colors" />
              <input 
                type="text" 
                placeholder="Search food, cuisines or zones..." 
                className="w-full bg-slate-900 border border-slate-800 rounded-2xl py-3 pl-10 pr-4 text-sm focus:outline-none focus:border-indigo-500 transition-all font-medium placeholder:text-slate-600"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
           </div>

           {/* Quick Filters */}
           <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
              <Badge className="bg-indigo-600 text-white border-0 py-1.5 px-4 rounded-xl cursor-pointer">ALL</Badge>
              <Badge variant="outline" className="border-slate-800 text-slate-400 hover:text-white py-1.5 px-4 rounded-xl cursor-pointer bg-slate-900/50">INDIAN</Badge>
              <Badge variant="outline" className="border-slate-800 text-slate-400 hover:text-white py-1.5 px-4 rounded-xl cursor-pointer bg-slate-900/50">FAST FOOD</Badge>
              <Badge variant="outline" className="border-slate-800 text-slate-400 hover:text-white py-1.5 px-4 rounded-xl cursor-pointer bg-slate-900/50">DRINKS</Badge>
           </div>
        </div>

        <div className="space-y-4">
           {filteredVendors.length > 0 ? (
             filteredVendors.map((vendor) => (
                <QueueStatusCard key={vendor.id} vendor={vendor} />
             ))
           ) : (
             <div className="py-20 text-center space-y-4">
                <div className="w-16 h-16 bg-slate-900 rounded-full flex items-center justify-center mx-auto border border-slate-800">
                   <Utensils className="w-6 h-6 text-slate-700" />
                </div>
                <p className="text-slate-500 text-sm italic">No vendors matching your search.</p>
             </div>
           )}
        </div>
      </main>

      {/* Bottom Nav */}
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
