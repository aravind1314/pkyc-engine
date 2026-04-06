import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Topbar } from './components/Topbar';
import { QueueView } from './components/QueueView';
import { DetailView } from './components/DetailView';
import { Alert } from './data';

export default function App() {
  const [currentView, setCurrentView] = useState<'queue' | 'detail'>('queue');
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);

  const handleSelectAlert = (alert: Alert) => {
    setSelectedAlert(alert);
    setCurrentView('detail');
  };

  const handleBackToQueue = () => {
    setCurrentView('queue');
    setSelectedAlert(null);
  };

  return (
    <div className="bg-background text-on-surface font-body overflow-hidden h-screen flex">
      <Sidebar currentView={currentView} onViewChange={(view) => setCurrentView(view as any)} />
      
      <main className="flex-1 ml-0 md:ml-20 h-screen flex flex-col overflow-hidden pb-16 md:pb-0">
        <Topbar isDetailView={currentView === 'detail'} />
        
        <div className="flex-1 overflow-hidden flex flex-col pt-16">
          {currentView === 'queue' && (
            <div className="h-full overflow-y-auto custom-scrollbar">
              <QueueView onSelectAlert={handleSelectAlert} />
            </div>
          )}
          
          {currentView === 'detail' && selectedAlert && (
            <DetailView alert={selectedAlert} onBack={handleBackToQueue} />
          )}
        </div>
      </main>
    </div>
  );
}
