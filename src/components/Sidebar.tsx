import { Shield, Home, List, BarChart2, Settings, HelpCircle } from 'lucide-react';

export function Sidebar({ currentView, onViewChange }: { currentView: string, onViewChange: (view: string) => void }) {
  return (
    <aside className="fixed bottom-0 left-0 w-full h-16 md:top-0 md:h-full z-40 md:w-20 flex flex-row md:flex-col border-t md:border-t-0 md:border-r border-slate-200/50 bg-slate-100 text-[0.75rem] leading-tight tracking-tight">
      <div className="hidden md:flex flex-col items-center pt-6 gap-1">
        <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
          <Shield className="w-6 h-6" fill="currentColor" />
        </div>
        <span className="font-black text-[10px] uppercase tracking-widest text-slate-900 mt-2">pKYC</span>
      </div>
      
      <nav className="flex flex-row md:flex-col gap-1 md:gap-4 flex-1 w-full items-center justify-around md:justify-start md:mt-8 px-2 md:px-0">
        <NavItem icon={<Home className="w-5 h-5" />} label="Home" isActive={false} />
        <NavItem 
          icon={<List className="w-5 h-5" />} 
          label="Queue" 
          isActive={currentView === 'queue' || currentView === 'detail'} 
          onClick={() => onViewChange('queue')}
        />
        <NavItem icon={<BarChart2 className="w-5 h-5" />} label="Reports" isActive={false} />
        <NavItem icon={<Settings className="w-5 h-5" />} label="Settings" isActive={false} />
      </nav>

      <div className="hidden md:flex mt-auto pb-4 flex-col items-center gap-4">
        <button className="text-slate-500 hover:text-indigo-600 transition-colors">
          <HelpCircle className="w-5 h-5" />
        </button>
        <img
          alt="User Avatar"
          className="w-10 h-10 rounded-full object-cover ring-2 ring-white/20"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuA8izJUglw4RDb3LAl1oKCTT9TXazx7Mb_MBHJQ80dAMQ63oB2mLaEejFDgLqTTMf-91JGgB4U7wOmJ93fS5gblSEjWIs9J8cnrJGx1CZ98hLmA9mnLlisZun-yF3CkABKQUVWktIjrraeIERyyGgIIAJkyUWGD3R162eF9tphaP4nbKazPKyEZiqANFOmwIdIPc5i1rrBbzf-sutlmvuFkY8pH_Oo9LSe8l26u8gVM8tBs9JAM_sKpHqPztj4bGXM_p3LZr7yn4xI"
        />
      </div>
    </aside>
  );
}

function NavItem({ icon, label, isActive, onClick }: { icon: React.ReactNode, label: string, isActive: boolean, onClick?: () => void }) {
  if (isActive) {
    return (
      <button 
        onClick={onClick}
        className="w-12 h-12 md:w-12 md:h-12 flex flex-col items-center justify-center gap-1 rounded-xl text-indigo-600 md:border-r-2 md:border-indigo-600 bg-slate-200 transition-all duration-200 scale-95"
      >
        {icon}
        <span className="text-[9px] font-bold hidden md:block">{label}</span>
      </button>
    );
  }
  return (
    <button 
      onClick={onClick}
      className="w-12 h-12 md:w-12 md:h-12 flex flex-col items-center justify-center gap-1 rounded-xl text-slate-500 hover:text-slate-800 hover:bg-slate-200 transition-all duration-200 scale-95 active:scale-90"
    >
      {icon}
      <span className="text-[9px] font-medium hidden md:block">{label}</span>
    </button>
  );
}
