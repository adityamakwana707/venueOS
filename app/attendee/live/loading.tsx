import { Skeleton } from "@/components/ui/skeleton"

export default function AttendeeLoading() {
  return (
    <div className="min-h-screen bg-slate-950 pb-24">
      <div className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 p-4">
        <div className="max-w-xl mx-auto flex justify-between items-center">
          <Skeleton className="h-6 w-32 bg-slate-800" />
          <Skeleton className="h-5 w-16 bg-slate-800 rounded-full" />
        </div>
      </div>

      <main className="max-w-xl mx-auto p-4 space-y-6">
        <div className="space-y-2">
          <Skeleton className="h-8 w-48 bg-slate-800" />
          <Skeleton className="h-3 w-64 bg-slate-800/50" />
        </div>

        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <Skeleton key={i} className="h-40 w-full bg-slate-900/50 rounded-2xl border border-slate-800" />
          ))}
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 bg-slate-900/90 backdrop-blur-lg border-t border-slate-800 p-3 h-20">
        <div className="max-w-xl mx-auto flex justify-around items-center h-full">
          {[...Array(3)].map((_, i) => (
            <Skeleton key={i} className="h-10 w-16 bg-slate-800" />
          ))}
        </div>
      </div>
    </div>
  )
}
