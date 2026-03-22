import { Play, Pause, RotateCcw, Zap, Settings, Moon, Sun } from 'lucide-react';

interface ControlPanelProps {
  isPaused: boolean;
  onTogglePause: () => void;
  onReset: () => void;
  onTriggerEmergency: (responderId: string) => void;
  responderIds: string[];
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

export function ControlPanel({
  isPaused,
  onTogglePause,
  onReset,
  onTriggerEmergency,
  responderIds,
  darkMode,
  onToggleDarkMode,
}: ControlPanelProps) {
  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-4 border border-slate-700">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-2">
          <Settings className="w-5 h-5 text-slate-400" />
          <span className="font-semibold text-white">Simulation Controls</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onTogglePause}
            className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${
              isPaused
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                : 'bg-orange-600 hover:bg-orange-700 text-white'
            }`}
          >
            {isPaused ? (
              <>
                <Play className="w-4 h-4" />
                Resume
              </>
            ) : (
              <>
                <Pause className="w-4 h-4" />
                Pause
              </>
            )}
          </button>

          <button
            onClick={onReset}
            className="px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg font-medium transition-all flex items-center gap-2"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>

          <div className="relative group">
            <button className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-all flex items-center gap-2">
              <Zap className="w-4 h-4" />
              Emergency
            </button>
            <div className="absolute right-0 mt-2 w-48 bg-slate-800 border border-slate-700 rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-50">
              <div className="p-2 space-y-1">
                {responderIds.map((id) => (
                  <button
                    key={id}
                    onClick={() => onTriggerEmergency(id)}
                    className="w-full text-left px-3 py-2 text-sm text-white hover:bg-slate-700 rounded transition-colors"
                  >
                    Trigger for {id}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={onToggleDarkMode}
            className="p-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-all"
            title={darkMode ? 'Light Mode' : 'Dark Mode'}
          >
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </div>
  );
}
