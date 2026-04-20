'use client';

import React from 'react';
import { useVenueStore } from '@/lib/useVenueStore';
import { StaffControlPanel } from '@/components/StaffControlPanel';
import { Badge } from '@/components/ui/badge';
import { Shield, ChevronLeft, Users, UserPlus, Search } from 'lucide-react';
import Link from 'next/link';

export default function AdminStaffPage() {
  const { staff, dispatchStaff } = useVenueStore();

  const activeStaff = staff.filter(s => s.status === 'assigned').length;
  const readyStaff = staff.filter(s => s.status === 'available').length;

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
       <header className="h-16 border-b border-slate-800 bg-slate-900/50 flex items-center justify-between px-6 sticky top-0 z-50 backdrop-blur-md">
         <div className="flex items-center gap-4">
            <Link href="/admin/dashboard" className="p-2 hover:bg-slate-800 rounded-lg transition-colors text-slate-400 hover:text-white">
               <ChevronLeft className="w-5 h-5" />
            </Link>
            <div className="flex items-center gap-2">
               <div className="bg-blue-600 p-1.5 rounded-lg">
                  <Shield className="w-5 h-5 text-white" />
               </div>
               <span className="text-sm font-black tracking-tighter text-white uppercase">Personnel & Operations</span>
            </div>
         </div>

         <div className="flex items-center gap-2">
            <Badge className="bg-green-500/20 text-green-500 border-green-500/30 text-[10px]">
               {readyStaff} READY
            </Badge>
            <Badge variant="outline" className="border-slate-700 text-slate-400 text-[10px]">
               {activeStaff} ON DUTY
            </Badge>
         </div>
       </header>

       <main className="flex-1 p-8 max-w-5xl mx-auto w-full">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
             <div>
                <h1 className="text-4xl font-black text-white">Responder Fleet</h1>
                <p className="text-xs text-slate-500 font-medium uppercase tracking-[0.2em] mt-2">Manage stewards, medics, and security units</p>
             </div>
             
             <button className="h-12 px-6 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-xs uppercase tracking-widest flex items-center gap-2 shadow-lg shadow-blue-600/20 transition-all">
                <UserPlus className="w-4 h-4" /> Add Responder
             </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-1 gap-8">
             <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <StatusCard label="Total Staff" value={staff.length.toString()} icon={<Users className="w-4 h-4" />} />
                <StatusCard label="Active Deployment" value={activeStaff.toString()} icon={<Shield className="w-4 h-4" />} />
                <StatusCard label="Response Capacity" value="98%" icon={<Shield className="w-4 h-4" />} />
             </div>

             <StaffControlPanel 
               staff={staff} 
               onDispatch={(id) => dispatchStaff(id, 'zone-a1')} // Demo dispatch
               className="bg-transparent border-0 shadow-none min-h-[600px]"
             />
          </div>
       </main>
    </div>
  );
}

function StatusCard({ label, value, icon }: { label: string, value: string, icon: React.ReactNode }) {
  return (
    <div className="p-6 bg-slate-900 border border-slate-800 rounded-3xl">
       <div className="flex items-center gap-2 text-slate-500 mb-2">
          {icon}
          <span className="text-[10px] font-bold uppercase tracking-widest">{label}</span>
       </div>
       <span className="text-3xl font-black text-white">{value}</span>
    </div>
  );
}
