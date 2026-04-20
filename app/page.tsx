import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Navigation, ShieldCheck, Zap, ArrowRight, Shield } from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center p-6 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px]" />

      <div className="z-10 w-full max-w-4xl text-center space-y-12">
        <div className="space-y-4">
           <div className="flex items-center justify-center gap-2 mb-8">
              <div className="bg-indigo-600 p-2 rounded-xl">
                 <Shield className="w-8 h-8 text-white" />
              </div>
              <span className="text-3xl font-black tracking-tighter text-white">VENUEOS</span>
           </div>
           
           <h1 className="text-5xl md:text-7xl font-black tracking-tight text-white leading-[1.1]">
              The Real-Time Crowd <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-blue-400">
                 Operating System
              </span>
           </h1>
           
           <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto font-medium">
              Predict congestion, route attendees, and manage stadium operations with millisecond precision. 
              The future of fan experience for 80,000+ seat venues.
           </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
           <Link href="/attendee/live" className="group">
              <div className="h-full p-8 bg-slate-900/50 border border-slate-800 rounded-3xl hover:border-indigo-500/50 hover:bg-slate-900 transition-all text-left relative overflow-hidden">
                 <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Navigation className="w-20 h-20 text-indigo-500" />
                 </div>
                 <div className="relative z-10">
                    <div className="w-12 h-12 bg-indigo-600/20 rounded-2xl flex items-center justify-center text-indigo-500 mb-6 font-bold">
                       01
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">I am an Attendee</h3>
                    <p className="text-slate-500 text-sm mb-6">See live zone status, find low-queue food, and get smart navigation to your seat.</p>
                    <div className="flex items-center text-indigo-400 font-bold text-sm tracking-wider uppercase group-hover:translate-x-1 transition-transform">
                       Enter Venue <ArrowRight className="w-4 h-4 ml-2" />
                    </div>
                 </div>
              </div>
           </Link>

           <Link href="/admin/dashboard" className="group">
              <div className="h-full p-8 bg-slate-900/50 border border-slate-800 rounded-3xl hover:border-blue-500/50 hover:bg-slate-900 transition-all text-left relative overflow-hidden">
                 <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <ShieldCheck className="w-20 h-20 text-blue-500" />
                 </div>
                 <div className="relative z-10">
                    <div className="w-12 h-12 bg-blue-600/20 rounded-2xl flex items-center justify-center text-blue-500 mb-6 font-bold">
                       02
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">Control Room</h3>
                    <p className="text-slate-500 text-sm mb-6">Monitor heatmaps, triage incidents, and dispatch staff to bottlenecks in real-time.</p>
                    <div className="flex items-center text-blue-400 font-bold text-sm tracking-wider uppercase group-hover:translate-x-1 transition-transform">
                       Operator Login <ArrowRight className="w-4 h-4 ml-2" />
                    </div>
                 </div>
              </div>
           </Link>
        </div>

        <div className="pt-12 flex flex-col items-center gap-6">
           <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em]">Infrastructure Powered By</p>
           <div className="flex flex-wrap justify-center gap-x-12 gap-y-6 opacity-40 grayscale">
              <div className="flex items-center gap-2">
                 <Zap className="w-5 h-5" /> <span className="font-bold tracking-tighter">Google Cloud</span>
              </div>
              <div className="flex items-center gap-2">
                 <ShieldCheck className="w-5 h-5" /> <span className="font-bold tracking-tighter">Firebase RTDB</span>
              </div>
              <div className="flex items-center gap-2">
                 <Navigation className="w-5 h-5" /> <span className="font-bold tracking-tighter">Maps Platform</span>
              </div>
           </div>
        </div>
      </div>
      
      <footer className="absolute bottom-8 text-[10px] text-slate-600 font-mono">
         VENUEOS — V1.0.0 — PROMPTWARS 2025
      </footer>
    </div>
  );
}
