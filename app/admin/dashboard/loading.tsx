import { Skeleton } from "@/components/ui/skeleton"

export default function AdminLoading() {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      {/* Header Skeleton */}
      <div className="h-16 border-b border-slate-800 bg-slate-900/50 flex items-center justify-between px-6">
        <div className="flex items-center gap-6">
          <Skeleton className="h-8 w-32 bg-slate-800" />
          <div className="flex gap-4">
            <Skeleton className="h-4 w-16 bg-slate-800" />
            <Skeleton className="h-4 w-16 bg-slate-800" />
          </div>
        </div>
        <Skeleton className="h-8 w-24 bg-slate-800 rounded-full" />
      </div>

      {/* KPI Stats Skeleton */}
      <div className="grid grid-cols-2 md:grid-cols-4 border-b border-slate-800">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="p-4 border-r border-slate-800 last:border-r-0 space-y-2">
            <Skeleton className="h-3 w-20 bg-slate-800" />
            <Skeleton className="h-8 w-24 bg-slate-800" />
          </div>
        ))}
      </div>

      {/* Main Content Skeleton */}
      <div className="flex-1 flex overflow-hidden p-6 gap-6">
        <aside className="w-80 border border-slate-800 rounded-2xl bg-slate-900/20 hidden lg:block p-4 space-y-4">
          <Skeleton className="h-6 w-1/2 bg-slate-800 mb-4" />
          {[...Array(5)].map((_, i) => (
            <Skeleton key={i} className="h-24 w-full bg-slate-800/50 rounded-xl" />
          ))}
        </aside>
        
        <main className="flex-1 border border-slate-800 rounded-2xl bg-slate-900/20 p-4 flex flex-col items-center justify-center">
          <Skeleton className="h-full w-full bg-slate-800/30 rounded-xl" />
        </main>

        <aside className="w-80 border border-slate-800 rounded-2xl bg-slate-900/20 hidden xl:block p-4 space-y-4">
          <Skeleton className="h-6 w-1/2 bg-slate-800 mb-4" />
          {[...Array(8)].map((_, i) => (
            <Skeleton key={i} className="h-12 w-full bg-slate-800/50 rounded-xl" />
          ))}
        </aside>
      </div>
    </div>
  )
}
