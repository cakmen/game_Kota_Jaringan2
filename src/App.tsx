import { useEffect, useState } from 'react';
import { TopNav } from './components/TopNav';
import { TitleScreen } from './components/TitleScreen';
import { MissionDashboard } from './components/MissionDashboard';
import { Area1Connections } from './components/Area1Connections';
import { Area2Devices } from './components/Area2Devices';
import { Area3Crossword } from './components/Area3Crossword';
import { MissionResults } from './components/MissionResults';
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

function getSafeQueryHomeUrl(): string | null {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  const raw = params.get('home') ?? params.get('beranda') ?? params.get('back');
  if (!raw) return null;
  try {
    const parsed = new URL(raw);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

function getExternalReferrer(): string | null {
  if (typeof document === 'undefined' || !document.referrer) return null;
  try {
    const ref = new URL(document.referrer);
    if (
      (ref.protocol === 'http:' || ref.protocol === 'https:') &&
      ref.href !== window.location.href
    ) {
      return ref.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export default function App() {
  const [progress, setProgress] = useState<MissionProgress>(() => loadSessionProgress());
  const [homeNotice, setHomeNotice] = useState<string | null>(null);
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
    if (screen !== 'title') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === 'BUTTON' || tag === 'A') return;
        e.preventDefault();
        setScreen('dashboard');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [screen]);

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

  const handleGoHome = () => {
    if (typeof window === 'undefined') return;

    const queryHome = getSafeQueryHomeUrl();
    if (queryHome) {
      window.location.assign(queryHome);
      return;
    }

    if (window.history.length > 1) {
      window.history.back();
      return;
    }

    const referrer = getExternalReferrer();
    if (referrer) {
      window.location.assign(referrer);
      return;
    }

    if (window.opener && !window.opener.closed) {
      window.close();
      return;
    }

    setScreen('title');
    setHomeNotice(
      'Jika game dibuka di tab baru, tutup tab ini atau tekan tombol Kembali di browser/Lumi untuk kembali ke beranda.'
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <TopNav
        currentScreen={screen}
        completedStages={completedStages}
        onGoHome={handleGoHome}
        onGoTitle={() => {
          setHomeNotice(null);
          setScreen('title');
        }}
        onGoDashboard={() => {
          setHomeNotice(null);
          setScreen('dashboard');
        }}
        onResetMission={handleResetMission}
      />

      <div className="flex-1">
        {screen === 'title' && (
          <TitleScreen
            completedStages={completedStages}
            homeNotice={homeNotice}
            onStartMission={() => {
              setHomeNotice(null);
              setScreen('dashboard');
            }}
            onGoHome={handleGoHome}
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
            onRetryMission={handleResetMission}
            onBackToDashboard={() => setScreen('dashboard')}
            onGoHome={handleGoHome}
          />
        )}
      </div>
    </div>
  );
}
