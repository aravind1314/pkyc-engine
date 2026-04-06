import { Filter, Download, Sparkles, Building2, User, Globe, TrendingUp, TrendingDown, Clock, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { mockAlerts, Alert } from '../data';

export function QueueView({ onSelectAlert }: { onSelectAlert: (alert: Alert) => void }) {
  return (
    <div className="max-w-[1600px] mx-auto p-4 md:p-8">
      {/* Page Header */}
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-secondary font-bold tracking-widest text-[10px] uppercase">Compliance Control</span>
            <div className="w-1 h-1 rounded-full bg-outline-variant"></div>
            <span className="text-on-surface-variant text-[10px]">Updated 2m ago</span>
          </div>
          <h2 className="text-2xl md:text-[2rem] font-bold -tracking-[0.02em] text-on-surface">Continuous Monitoring Alerts</h2>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-surface-container-highest rounded-lg text-xs font-semibold hover:bg-surface-variant transition-colors">
            <Filter className="w-4 h-4" />
            Filters
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-br from-secondary-dim to-secondary rounded-lg text-xs font-bold text-white shadow-lg shadow-secondary/20 hover:brightness-110 transition-all">
            <Download className="w-4 h-4" />
            Export Report
          </button>
        </div>
      </div>

      {/* Bento Layout: Tabs & Stats */}
      <div className="grid grid-cols-12 gap-6 mb-8">
        {/* Tabs Container */}
        <div className="col-span-12 lg:col-span-8 bg-surface-container-lowest rounded-xl p-1 flex flex-col sm:flex-row items-center gap-1 shadow-sm border border-outline-variant/10">
          <button className="w-full sm:w-auto flex-1 flex items-center justify-center gap-2 py-3 px-4 bg-surface-container-low text-secondary font-bold rounded-lg text-xs transition-all">
            All Alerts <span className="bg-secondary/10 px-1.5 py-0.5 rounded text-[10px]">14</span>
          </button>
          <button className="w-full sm:w-auto flex-1 flex items-center justify-center gap-2 py-3 px-4 text-on-surface-variant hover:text-on-surface font-medium rounded-lg text-xs transition-all">
            Critical <span className="bg-tertiary/10 text-tertiary px-1.5 py-0.5 rounded text-[10px]">3</span>
          </button>
          <button className="w-full sm:w-auto flex-1 flex items-center justify-center gap-2 py-3 px-4 text-on-surface-variant hover:text-on-surface font-medium rounded-lg text-xs transition-all">
            Assigned to Me <span className="bg-outline-variant/20 px-1.5 py-0.5 rounded text-[10px]">5</span>
          </button>
        </div>

        {/* AI Quick Insights */}
        <div className="col-span-12 lg:col-span-4 bg-surface-container-low/80 backdrop-blur-md rounded-xl p-4 border border-outline-variant/20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary-fixed flex items-center justify-center text-secondary shrink-0">
              <Sparkles className="w-5 h-5 fill-current" />
            </div>
            <div>
              <p className="text-[10px] font-bold text-secondary uppercase tracking-wider">AI Insight</p>
              <p className="text-xs text-on-surface font-medium">Risk exposure increased by 14% this week.</p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-outline-variant cursor-pointer hover:text-secondary transition-colors shrink-0" />
        </div>
      </div>

      {/* Data Table Section */}
      <div className="bg-surface-container rounded-xl overflow-hidden">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full min-w-[900px] border-separate border-spacing-y-2 px-4 pb-4">
            <thead>
              <tr>
                <th className="py-4 px-4 text-[11px] font-bold text-on-surface-variant uppercase tracking-wider text-left">Entity Name & Type</th>
                <th className="py-4 px-4 text-[11px] font-bold text-on-surface-variant uppercase tracking-wider text-center">Current Risk Score</th>
                <th className="py-4 px-4 text-[11px] font-bold text-on-surface-variant uppercase tracking-wider text-center">Alert Trigger</th>
                <th className="py-4 px-4 text-[11px] font-bold text-on-surface-variant uppercase tracking-wider text-center">SLA Timer</th>
                <th className="py-4 px-4 text-[11px] font-bold text-on-surface-variant uppercase tracking-wider text-center">Status</th>
                <th className="py-4 px-4 text-[11px] font-bold text-on-surface-variant uppercase tracking-wider text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {mockAlerts.map((alert) => (
                <tr key={alert.id} className="bg-surface-container-lowest hover:bg-surface-container-low transition-colors group">
                  <td className="py-4 px-4 rounded-l-xl">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-slate-100 flex items-center justify-center text-slate-400">
                        {alert.iconType === 'building' && <Building2 className="w-4 h-4" />}
                        {alert.iconType === 'user' && <User className="w-4 h-4" />}
                        {alert.iconType === 'globe' && <Globe className="w-4 h-4" />}
                      </div>
                      <div>
                        <p className="text-[13px] font-bold text-on-surface">{alert.name}</p>
                        <p className="text-[10px] text-on-surface-variant">{alert.type}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4 tabular-nums">
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-sm font-bold text-on-surface">{alert.score}/100</span>
                      <div className={`flex items-center text-[10px] font-bold ${alert.trend > 0 ? 'text-tertiary' : 'text-green-600'}`}>
                        {alert.trend > 0 ? <TrendingUp className="w-3.5 h-3.5 mr-0.5" /> : <TrendingDown className="w-3.5 h-3.5 mr-0.5" />}
                        {alert.trend > 0 ? '+' : ''}{alert.trend}
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span className={`inline-flex items-center justify-center w-40 px-2 py-1.5 rounded text-[10px] font-bold border ${
                      alert.trend > 15 
                        ? 'bg-tertiary/10 text-tertiary border-tertiary/20' 
                        : alert.trend > 10
                        ? 'bg-amber-500/10 text-amber-600 border-amber-500/20'
                        : 'bg-surface-container-high text-on-surface-variant border-outline-variant/30'
                    }`}>
                      {alert.trigger}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className={`flex items-center justify-center gap-1.5 font-bold tabular-nums text-xs ${
                      alert.sla.includes('remaining') ? 'text-tertiary' : 'text-on-surface-variant font-medium'
                    }`}>
                      <Clock className="w-3.5 h-3.5" />
                      {alert.sla}
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center justify-center gap-2">
                      <span className={`w-1.5 h-1.5 rounded-full ${alert.status === 'In Review' ? 'bg-secondary' : 'bg-blue-500'}`}></span>
                      <span className="text-[11px] font-bold text-on-surface">{alert.status}</span>
                    </div>
                  </td>
                  <td className="py-4 px-4 text-center rounded-r-xl">
                    <button 
                      onClick={() => onSelectAlert(alert)}
                      className="text-[11px] font-bold text-secondary hover:underline underline-offset-4 cursor-pointer"
                    >
                      Review Profile
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Table Footer/Pagination */}
        <div className="p-4 flex items-center justify-between border-t border-outline-variant/10">
          <span className="text-[10px] font-bold text-on-surface-variant uppercase">Showing 4 of 14 alerts</span>
          <div className="flex items-center gap-1">
            <button className="p-1 rounded hover:bg-surface-container-high disabled:opacity-30">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="w-6 h-6 rounded bg-secondary text-white text-[10px] font-bold">1</button>
            <button className="w-6 h-6 rounded hover:bg-surface-container-high text-[10px] font-bold">2</button>
            <button className="p-1 rounded hover:bg-surface-container-high">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
