import { Home, Map, RotateCcw } from 'lucide-react';
import type { ScreenView } from '../game/missionLogic';

interface TopNavProps {
  currentScreen: ScreenView;
  completedStages: number;
  onGoHome: () => void;
  onGoTitle: () => void;
  onGoDashboard: () => void;
  onResetMission: () => void;
}

export function TopNav({
  currentScreen,
  completedStages,
  onGoHome,
  onGoTitle,
  onGoDashboard,
  onResetMission,
}: TopNavProps) {
  const inMission = currentScreen !== 'title';

  return (
    <header className="bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-2 sm:gap-6">
        {/* Zone 1: Brand Title */}
        <button
          type="button"
          onClick={onGoTitle}
          className="text-left font-bold text-slate-900 tracking-tight whitespace-nowrap shrink-0 text-sm sm:text-lg hover:text-sky-700 transition-colors cursor-pointer"
        >
          <span className="sm:hidden">Kota Jaringan</span>
          <span className="hidden sm:inline">Misi 5: Kota Jaringan</span>
        </button>

        {/* Zone 2: Navigation Links */}
        <nav aria-label="Navigasi utama" className="flex items-center gap-1.5 sm:gap-4">
          <button
            type="button"
            onClick={onGoHome}
            title="Kembali ke Home / Beranda Lumi"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            <Home className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-sky-600" aria-hidden="true" />
            <span>Beranda</span>
          </button>

          {inMission && (
            <button
              type="button"
              onClick={onGoDashboard}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                currentScreen === 'dashboard'
                  ? 'bg-sky-50 text-sky-700'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <Map className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
              <span className="hidden sm:inline">Peta Misi</span>
              <span className="sm:hidden">Peta</span>
            </button>
          )}
        </nav>

        {/* Zone 3: Primary Action / Progres */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {inMission ? (
            <>
              <span className="hidden md:inline text-xs font-medium text-slate-500 tabular-nums whitespace-nowrap">
                Tahap selesai: {completedStages}/3
              </span>
              <button
                type="button"
                onClick={onResetMission}
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                aria-label="Ulangi misi dari awal"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Ulangi Misi</span>
                <span className="sm:hidden">Ulangi</span>
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={onGoDashboard}
              className="text-xs sm:text-sm font-semibold text-sky-700 hover:text-sky-800 px-2.5 py-1.5 rounded-lg hover:bg-sky-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Peta Misi
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
