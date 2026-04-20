'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { AlertCircle, RefreshCw, Home } from 'lucide-react';
import Link from 'next/link';

export default function AdminError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an observability service in a real app
    console.error('CRITICAL_DASHBOARD_FAILURE:', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 text-center">
      <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center mb-6 border border-red-500/20">
        <AlertCircle className="w-10 h-10 text-red-500" />
      </div>
      
      <h1 className="text-3xl font-black text-white mb-2 uppercase tracking-tight">Telemetry Interrupted</h1>
      <p className="text-slate-500 max-w-md mb-8 text-sm leading-relaxed uppercase tracking-widest font-bold">
        A critical error occurred in the visualization engine. Data stream integrity remains intact, but the local view has crashed.
      </p>

      <div className="flex gap-4">
        <Button 
          onClick={() => reset()} 
          className="bg-indigo-600 hover:bg-indigo-700 h-12 px-6 font-bold uppercase tracking-widest text-xs"
        >
          <RefreshCw className="mr-2 h-4 w-4" /> Reset Viewport
        </Button>
        <Link href="/">
          <Button variant="outline" className="border-slate-800 h-12 px-6 font-bold uppercase tracking-widest text-xs text-slate-400">
            <Home className="mr-2 h-4 w-4" /> Return to Base
          </Button>
        </Link>
      </div>

      <div className="mt-12 pt-8 border-t border-slate-900 w-full max-w-sm">
        <p className="text-[10px] text-slate-700 font-mono tracking-tighter italic">
          ERR_STATION_HALT: {error.digest || 'SIG_FAILURE_INTERNAL'}
        </p>
      </div>
    </div>
  );
}
