import { Search, Bell } from 'lucide-react';

export function Topbar({ isDetailView }: { isDetailView?: boolean }) {
  return (
    <header className="fixed top-0 left-0 md:left-20 right-0 h-16 z-30 flex items-center justify-between px-4 md:px-6 bg-white/80 backdrop-blur-md border-b border-slate-200/30 shadow-sm text-sm font-medium tabular-nums">
      <div className="flex items-center gap-4 md:gap-8 flex-1">
        <h1 className="text-base md:text-lg font-bold tracking-tighter text-slate-900 whitespace-nowrap">Signzy pKYC Engine</h1>
        <div className="relative w-full max-w-md hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
          <input
            className="w-full bg-surface-container-low border-none rounded-lg pl-10 pr-4 py-1.5 text-xs focus:ring-1 focus:ring-secondary/30 transition-all placeholder:text-slate-400 outline-none"
            placeholder={isDetailView ? "Search entity, ID, or case..." : "Search entities, cases, or UBOs..."}
            type="text"
          />
        </div>
      </div>
      <div className="flex items-center gap-2 md:gap-4">
        <button className="p-2 text-slate-600 hover:text-indigo-500 transition-all opacity-80 hover:opacity-100 relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-tertiary rounded-full border-2 border-white"></span>
        </button>
        <div className="h-6 w-[1px] bg-slate-200 mx-1 md:mx-2"></div>
        <div className="flex flex-col items-end leading-none">
          <span className="text-[10px] md:text-[11px] font-bold text-slate-900">{isDetailView ? 'C. Compliance' : 'Chief Compliance Officer'}</span>
          <span className="text-[8px] md:text-[9px] text-slate-500">{isDetailView ? 'Chief Officer' : 'Master Auditor'}</span>
        </div>
      </div>
    </header>
  );
}
