import { useState, useEffect } from 'react';
import { Shield, Bell } from 'lucide-react';
import { Responder, Alert } from './types';
import { generateInitialResponders, updateResponderData, checkForAlerts, defaultThresholds } from './utils/simulationEngine';
import { ResponderCard } from './components/ResponderCard';
import { ResponderDetailModal } from './components/ResponderDetailModal';
import { AlertPanel } from './components/AlertPanel';
import { ControlPanel } from './components/ControlPanel';
import { TeamOverview } from './components/TeamOverview';

function App() {
  const [responders, setResponders] = useState<Responder[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [selectedResponder, setSelectedResponder] = useState<Responder | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [emergencyScenario, setEmergencyScenario] = useState<string | null>(null);
  const [darkMode, setDarkMode] = useState(true);
  const [showAlerts, setShowAlerts] = useState(false);

  useEffect(() => {
    setResponders(generateInitialResponders());
  }, []);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setResponders(prevResponders => {
        const updatedResponders = prevResponders.map(responder =>
          updateResponderData(responder, emergencyScenario)
        );

        const newAlerts: Alert[] = [];
        updatedResponders.forEach(responder => {
          const responderAlerts = checkForAlerts(responder, defaultThresholds);
          newAlerts.push(...responderAlerts);
        });

        if (newAlerts.length > 0) {
          setAlerts(prev => [...prev, ...newAlerts].slice(-50));
        }

        return updatedResponders;
      });

      if (emergencyScenario) {
        setTimeout(() => setEmergencyScenario(null), 5000);
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [isPaused, emergencyScenario]);

  const handleReset = () => {
    setResponders(generateInitialResponders());
    setAlerts([]);
    setEmergencyScenario(null);
    setIsPaused(false);
  };

  const handleAcknowledgeAlert = (alertId: string) => {
    setAlerts(prev =>
      prev.map(alert =>
        alert.id === alertId ? { ...alert, acknowledged: true } : alert
      )
    );
  };

  const handleDismissAlert = (alertId: string) => {
    setAlerts(prev => prev.filter(alert => alert.id !== alertId));
  };

  const activeAlerts = alerts.filter(a => !a.acknowledged);

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-slate-950' : 'bg-slate-100'} transition-colors`}>
      <div className="max-w-[1920px] mx-auto p-4 md:p-6 space-y-6">
        <header className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 backdrop-blur-sm rounded-lg p-6 border border-blue-700/50">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <div className="bg-blue-600 p-3 rounded-lg">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-white">
                  Emergency Response Command Center
                </h1>
                <p className="text-blue-200 text-sm md:text-base">
                  Real-Time Wearable Device Monitoring System
                </p>
              </div>
            </div>
            <button
              onClick={() => setShowAlerts(!showAlerts)}
              className="relative p-3 bg-slate-800 hover:bg-slate-700 rounded-lg transition-all"
            >
              <Bell className="w-6 h-6 text-white" />
              {activeAlerts.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center animate-pulse">
                  {activeAlerts.length}
                </span>
              )}
            </button>
          </div>
        </header>

        <ControlPanel
          isPaused={isPaused}
          onTogglePause={() => setIsPaused(!isPaused)}
          onReset={handleReset}
          onTriggerEmergency={setEmergencyScenario}
          responderIds={responders.map(r => r.id)}
          darkMode={darkMode}
          onToggleDarkMode={() => setDarkMode(!darkMode)}
        />

        <TeamOverview responders={responders} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xl font-semibold text-white flex items-center gap-2">
              <div className="w-1 h-6 bg-blue-500 rounded" />
              Active Responders
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {responders.map(responder => (
                <ResponderCard
                  key={responder.id}
                  responder={responder}
                  onClick={() => setSelectedResponder(responder)}
                />
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-white flex items-center gap-2">
              <div className="w-1 h-6 bg-red-500 rounded" />
              Alert System
              {activeAlerts.length > 0 && (
                <span className="bg-red-500 text-white text-sm px-2 py-1 rounded-full">
                  {activeAlerts.length}
                </span>
              )}
            </h2>
            <div className="bg-slate-900/50 backdrop-blur-sm rounded-lg p-4 border border-slate-700">
              <AlertPanel
                alerts={alerts}
                onAcknowledge={handleAcknowledgeAlert}
                onDismiss={handleDismissAlert}
              />
            </div>
          </div>
        </div>

        {selectedResponder && (
          <ResponderDetailModal
            responder={selectedResponder}
            onClose={() => setSelectedResponder(null)}
          />
        )}
      </div>
    </div>
  );
}

export default App;
