import { ArrowLeft, AlertTriangle, UserSearch, Wallet, Sparkles, Lightbulb, Send, FileText, X, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Alert } from '../data';

export function DetailView({ alert, onBack }: { alert: Alert, onBack: () => void }) {
  return (
    <div className="flex-1 overflow-hidden flex flex-col h-full">
      {/* Breadcrumb */}
      <div className="px-4 md:px-8 py-4 flex items-center gap-2 text-on-surface-variant text-xs font-medium">
        <button onClick={onBack} className="flex items-center gap-1 hover:text-secondary transition-colors cursor-pointer">
          <ArrowLeft className="w-4 h-4" />
          Back to Queue
        </button>
        <span className="text-outline-variant">/</span>
        <span className="text-on-surface">{alert.name}</span>
      </div>

      {/* Split Layout */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-y-auto lg:overflow-hidden px-4 md:px-8 pb-8 gap-8">
        
        {/* Left Column (Entity Data) */}
        <div className="w-full lg:w-[70%] flex flex-col gap-6 lg:overflow-y-auto pr-0 lg:pr-2 custom-scrollbar">
          
          {/* Profile Header Card */}
          <section className="bg-surface-container-lowest p-4 md:p-6 rounded-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-outline-variant/10">
            <div className="flex items-center gap-4 md:gap-6">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-primary-fixed rounded-xl flex items-center justify-center text-primary font-bold text-xl md:text-2xl shrink-0">
                {alert.name.substring(0, 2).toUpperCase()}
              </div>
              <div>
                <h1 className="text-xl md:text-2xl font-bold tracking-tight text-on-surface mb-1">{alert.name}</h1>
                <div className="flex flex-wrap items-center gap-2 md:gap-3">
                  <span className="text-[10px] md:text-xs font-mono text-on-surface-variant">ID: {alert.id}</span>
                  <span className="px-2 py-0.5 bg-surface-container-high rounded text-[0.6rem] md:text-[0.65rem] font-bold text-on-surface-variant uppercase tracking-wider">
                    {alert.type === 'B2B' ? 'Corporate' : 'Individual'}
                  </span>
                  {alert.score >= 80 && (
                    <span className="flex items-center gap-1 text-[0.6rem] md:text-[0.65rem] text-tertiary font-bold">
                      <span className="w-2 h-2 rounded-full bg-tertiary animate-pulse"></span>
                      Critical Alert
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Risk Gauge */}
            <div className="flex items-center gap-4 md:pr-4 self-end md:self-auto">
              <div className="text-right">
                <div className="text-[0.65rem] font-bold text-on-surface-variant uppercase tracking-widest mb-1">Risk Score</div>
                <div className="text-3xl font-black tabular-nums text-tertiary">
                  {alert.score}<span className="text-sm font-normal text-on-surface-variant">/100</span>
                </div>
              </div>
              <div className="relative w-16 h-16">
                <svg className="w-full h-full transform -rotate-90">
                  <circle className="text-surface-container" cx="32" cy="32" fill="transparent" r="28" stroke="currentColor" strokeWidth="6"></circle>
                  <circle 
                    className="text-tertiary" 
                    cx="32" cy="32" fill="transparent" r="28" stroke="currentColor" 
                    strokeDasharray="176" 
                    strokeDashoffset={176 - (176 * alert.score) / 100} 
                    strokeWidth="6"
                  ></circle>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <AlertTriangle className="text-tertiary w-5 h-5" />
                </div>
              </div>
            </div>
          </section>

          {/* Risk Drivers Section */}
          <section className="grid grid-cols-1 gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-bold text-on-surface tracking-tight">Risk Drivers</h2>
              <span className="text-[0.65rem] text-on-surface-variant">Last updated: 2 mins ago</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-surface-container-lowest p-5 rounded-xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 border border-outline-variant/10">
                <div className="flex items-start justify-between mb-3">
                  <UserSearch className="text-tertiary w-5 h-5" />
                  <span className="text-[0.6rem] font-bold text-tertiary uppercase bg-tertiary/10 px-2 py-1 rounded">High Impact</span>
                </div>
                <h3 className="text-xs font-bold text-on-surface mb-1.5">PEP Watchlist Match</h3>
                <p className="text-[0.7rem] text-on-surface-variant leading-relaxed">Director added to PEP (Politically Exposed Person) watchlist via World-Check database.</p>
              </div>
              <div className="bg-surface-container-lowest p-5 rounded-xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 border border-outline-variant/10">
                <div className="flex items-start justify-between mb-3">
                  <Wallet className="text-amber-500 w-5 h-5" />
                  <span className="text-[0.6rem] font-bold text-amber-600 uppercase bg-amber-500/10 px-2 py-1 rounded">Moderate Impact</span>
                </div>
                <h3 className="text-xs font-bold text-on-surface mb-1.5">Anomalous Wire Transfer</h3>
                <p className="text-[0.7rem] text-on-surface-variant leading-relaxed">$500,000 wire transfer to high-risk jurisdiction (Dubai) detected.</p>
              </div>
            </div>
          </section>

          {/* Activity Timeline */}
          <section className="flex-1 flex flex-col gap-4">
            <h2 className="text-sm font-bold text-on-surface tracking-tight">Activity Timeline & Audit Trail</h2>
            <div className="bg-surface-container-lowest p-6 rounded-xl flex-1">
              <div className="relative space-y-8 before:absolute before:inset-0 before:ml-2.5 before:h-full before:w-0.5 before:-translate-x-1/2 before:bg-outline-variant/20">
                
                {/* Today Event 2 */}
                <div className="relative flex items-start gap-6">
                  <div className="absolute left-0 mt-1.5 h-5 w-5 -translate-x-1/2 rounded-full border-4 border-surface-container-lowest bg-tertiary shadow-sm"></div>
                  <div className="flex flex-col gap-1 pl-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[0.65rem] font-bold text-tertiary uppercase">Today 09:02</span>
                      <span className="px-1.5 py-0.5 bg-tertiary/5 text-tertiary text-[0.6rem] font-bold rounded">AI FLAG</span>
                    </div>
                    <h4 className="text-xs font-bold text-on-surface">Account Frozen - Automated Action</h4>
                    <p className="text-[0.7rem] text-on-surface-variant leading-relaxed">
                      Signzy AI flagged the transaction. The risk score was elevated from <span className="font-bold">20</span> to <span className="font-bold">85</span>. The compliance engine triggered an immediate account freeze pending manual review.
                    </p>
                  </div>
                </div>

                {/* Today Event 1 */}
                <div className="relative flex items-start gap-6">
                  <div className="absolute left-0 mt-1.5 h-5 w-5 -translate-x-1/2 rounded-full border-4 border-surface-container-lowest bg-amber-500 shadow-sm"></div>
                  <div className="flex flex-col gap-1 pl-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[0.65rem] font-bold text-amber-600 uppercase">Today 09:00</span>
                      <span className="px-1.5 py-0.5 bg-amber-500/10 text-amber-600 text-[0.6rem] font-bold rounded">AI FLAG</span>
                    </div>
                    <h4 className="text-xs font-bold text-on-surface">Wire transfer initiated</h4>
                    <p className="text-[0.7rem] text-on-surface-variant leading-relaxed">An outbound transfer of $500,000 to an Emirates NBD account ending in *8829 was initiated.</p>
                  </div>
                </div>

                {/* Yesterday */}
                <div className="relative flex items-start gap-6">
                  <div className="absolute left-0 mt-1.5 h-5 w-5 -translate-x-1/2 rounded-full border-4 border-surface-container-lowest bg-outline-variant shadow-sm"></div>
                  <div className="flex flex-col gap-1 pl-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[0.65rem] font-bold text-on-surface-variant uppercase">Yesterday</span>
                    </div>
                    <h4 className="text-xs font-bold text-on-surface">Routine background check cleared</h4>
                    <p className="text-[0.7rem] text-on-surface-variant leading-relaxed">The quarterly automated screening for adverse media returned no results.</p>
                  </div>
                </div>

              </div>
            </div>
          </section>

        </div>

        {/* Right Column (AI Copilot) */}
        <motion.div 
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 250, damping: 25, delay: 0.1 }}
          className="w-full lg:w-[30%] h-auto lg:h-full min-h-[500px]"
        >
          <div className="glass-panel h-full rounded-2xl border border-white/40 shadow-xl flex flex-col overflow-hidden">
            
            {/* AI Header */}
            <div className="p-6 border-b border-outline-variant/10 flex items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg risk-gradient flex items-center justify-center text-white shrink-0">
                  <Sparkles className="w-4 h-4 fill-current" />
                </div>
                <h2 className="text-sm font-bold text-on-surface">AI Resolution Copilot</h2>
              </div>
              <span className="flex items-center gap-1.5 px-2 py-0.5 bg-secondary/10 text-secondary text-[0.6rem] font-bold rounded-full shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                Live Agent
              </span>
            </div>

            {/* AI Body */}
            <div className="flex-1 p-6 overflow-y-auto space-y-6 custom-scrollbar">
              <div className="space-y-4">
                <div className="text-[0.65rem] font-bold text-on-surface-variant uppercase tracking-widest">Analytic Summary</div>
                <div className="bg-surface-container-lowest/60 p-4 rounded-xl border border-white/60">
                  <p className="text-[0.75rem] text-on-surface leading-relaxed italic">
                    "Based on the recent <span className="text-tertiary font-semibold">PEP match</span> and unusual wire volume, {alert.name} has exceeded your institution's risk appetite. The combination of high-value transfer to a gray-listed jurisdiction and political exposure of a key controller necessitates immediate escalation."
                  </p>
                  <div className="mt-4 pt-4 border-t border-outline-variant/10">
                    <p className="text-[0.7rem] font-bold text-secondary flex items-center gap-2">
                      <Lightbulb className="w-4 h-4" />
                      Recommendation:
                    </p>
                    <p className="text-[0.7rem] text-on-surface-variant mt-1">
                      Recommend requesting updated Source of Funds (SoF) documentation and conducting an Enhanced Due Diligence (EDD) interview with the Primary Account Holder.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="text-[0.65rem] font-bold text-on-surface-variant uppercase tracking-widest">Quick Actions</div>
                <button className="w-full py-3 px-4 risk-gradient text-white rounded-lg text-xs font-bold flex items-center justify-between group cursor-pointer">
                  Generate RFI Email to Client
                  <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="w-full py-3 px-4 bg-surface-container-highest text-on-surface-variant hover:text-on-surface hover:bg-surface-variant rounded-lg text-xs font-bold flex items-center justify-between transition-colors cursor-pointer">
                  File Suspicious Activity Report (SAR)
                  <FileText className="w-4 h-4" />
                </button>
                <button className="w-full py-3 px-4 border border-outline-variant/30 text-on-surface-variant hover:bg-white rounded-lg text-xs font-medium flex items-center justify-between transition-colors cursor-pointer">
                  Dismiss Alert (False Positive)
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* AI Footer */}
            <div className="p-4 bg-surface-container-low border-t border-outline-variant/10">
              <div className="relative">
                <input 
                  className="w-full bg-surface-container-lowest border-none rounded-lg py-2.5 pl-4 pr-10 text-[0.7rem] focus:ring-1 focus:ring-secondary/30 outline-none" 
                  placeholder="Ask Copilot for more data..." 
                  type="text" 
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 text-secondary cursor-pointer">
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </div>
  );
}
