import { useEffect, useState } from 'react';
import { TopNav } from './components/TopNav';
import { TitleScreen } from './components/TitleScreen';
import { MissionDashboard } from './components/MissionDashboard';
import { Area1Connections } from './components/Area1Connections';
import { Area2Devices } from './components/Area2Devices';
import { Area3Crossword } from './components/Area3Crossword';
import { MissionResults } from './components/MissionResults';
import { LumiHomeModal } from './components/LumiHomeModal';
import {
  navigateToLumiHome,
  resolveLumiHomeUrl,
  saveLumiHomeUrl,
} from './game/lumiNavigation';
import {
  createInitialProgress,
  getCompletedStagesCount,
  type MissionProgress,
  type ScreenView,
} from './game/missionLogic';

const SESSION_KEY = 'misi5_kota_jaringan_progress_v1';

function loadSessionProgress(): MissionProgress {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return createInitialProgress();
    const parsed = JSON.parse(raw) as Partial<MissionProgress>;
    return {
      ...createInitialProgress(),
      ...parsed,
    };
  } catch {
    return createInitialProgress();
  }
}

export default function App() {
  const [progress, setProgress] = useState<MissionProgress>(() => loadSessionProgress());
  const [lumiHomeUrl, setLumiHomeUrl] = useState<string | null>(() => resolveLumiHomeUrl());
  const [showLumiModal, setShowLumiModal] = useState(false);

  const [screen, setScreen] = useState<ScreenView>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') {
        return 'dashboard';
      }
    }
    return 'title';
  });

  useEffect(() => {
    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(progress));
    } catch {
      // Abaikan jika sessionStorage diblokir di mode privat
    }
  }, [progress]);

  useEffect(() => {
    document.body.dataset.state =
      screen === 'title' ? 'title' : screen === 'results' ? 'gameover' : 'playing';
  }, [screen]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [screen]);

  useEffect(() => {
    if (screen !== 'title' || showLumiModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === 'BUTTON' || tag === 'A' || tag === 'INPUT') return;
        e.preventDefault();
        setScreen('dashboard');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [screen, showLumiModal]);

  const completedStages = getCompletedStagesCount(progress);

  const handleResetMission = () => {
    const fresh = createInitialProgress();
    setProgress(fresh);
    try {
      sessionStorage.removeItem(SESSION_KEY);
    } catch {
      // Abaikan
    }
    setScreen('dashboard');
  };

  const handleGoLumiHome = () => {
    if (lumiHomeUrl) {
      navigateToLumiHome(lumiHomeUrl);
      return;
    }

    // Jika dibuka langsung tanpa parameter ?home= atau referrer Lumi, tampilkan pengaturan URL Lumi
    setShowLumiModal(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <TopNav
        currentScreen={screen}
        completedStages={completedStages}
        lumiHomeUrl={lumiHomeUrl}
        onGoLumiHome={handleGoLumiHome}
        onGoGameStart={() => setScreen('title')}
        onGoDashboard={() => setScreen('dashboard')}
        onResetMission={handleResetMission}
      />

      <div className="flex-1">
        {screen === 'title' && (
          <TitleScreen
            completedStages={completedStages}
            lumiHomeUrl={lumiHomeUrl}
            onStartMission={() => setScreen('dashboard')}
            onGoLumiHome={handleGoLumiHome}
          />
        )}

        {screen === 'dashboard' && (
          <MissionDashboard
            progress={progress}
            onNavigate={(target) => setScreen(target)}
          />
        )}

        {screen === 'area1' && (
          <Area1Connections
            initialCompleted={progress.area1Completed}
            onBack={() => setScreen('dashboard')}
            onComplete={(correctCount) => {
              setProgress((prev) => ({
                ...prev,
                area1Completed: true,
                area1Correct: correctCount,
              }));
              setScreen('area2');
            }}
          />
        )}

        {screen === 'area2' && (
          <Area2Devices
            initialCompleted={progress.area2Completed}
            onBack={() => setScreen('dashboard')}
            onComplete={(correctCount) => {
              setProgress((prev) => ({
                ...prev,
                area2Completed: true,
                area2Correct: correctCount,
              }));
              setScreen('area3');
            }}
          />
        )}

        {screen === 'area3' && (
          <Area3Crossword
            onBack={() => setScreen('dashboard')}
            onComplete={(correctWordsCount, hintsUsed) => {
              setProgress((prev) => ({
                ...prev,
                area3Completed: true,
                area3Correct: correctWordsCount,
                area3HintsUsed: hintsUsed,
              }));
              setScreen('results');
            }}
          />
        )}

        {screen === 'results' && (
          <MissionResults
            progress={progress}
            lumiHomeUrl={lumiHomeUrl}
            onRetryMission={handleResetMission}
            onBackToDashboard={() => setScreen('dashboard')}
            onGoLumiHome={handleGoLumiHome}
          />
        )}
      </div>

      {showLumiModal && (
        <LumiHomeModal
          initialUrl={lumiHomeUrl ?? ''}
          onClose={() => setShowLumiModal(false)}
          onGoGameStart={() => setScreen('title')}
          onSaveAndGo={(validUrl) => {
            const saved = saveLumiHomeUrl(validUrl);
            if (saved) {
              setLumiHomeUrl(saved);
              setShowLumiModal(false);
              navigateToLumiHome(saved);
            }
          }}
        />
      )}
    </div>
  );
}
