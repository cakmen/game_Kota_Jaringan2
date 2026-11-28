import { ArrowLeft, ArrowRight, CheckCircle2, Lock, PlayCircle } from 'lucide-react';
import { CityMapIllustration } from './CityIllustration';
import {
  canAccessArea,
  getCompletedStagesCount,
  type MissionProgress,
  type ScreenView,
} from '../game/missionLogic';

interface MissionDashboardProps {
  progress: MissionProgress;
  onNavigate: (screen: ScreenView) => void;
}

export function MissionDashboard({ progress, onNavigate }: MissionDashboardProps) {
  const completedCount = getCompletedStagesCount(progress);
  const progressPct = Math.round((completedCount / 3) * 100);

  const stages = [
    {
      id: 'area1' as const,
      number: 'Area 1',
      title: 'Kenali Koneksi',
      location: 'Rumah & Sekolah',
      summary:
        'Pelajari perbedaan koneksi kabel, Wi-Fi, Bluetooth, internet, dan selesaikan 3 studi kasus koneksi.',
      unlocked: canAccessArea('area1', progress),
      completed: progress.area1Completed,
      scoreLabel: progress.area1Completed ? `${progress.area1Correct}/3 benar` : null,
    },
    {
      id: 'area2' as const,
      number: 'Area 2',
      title: 'Kenali Perangkat',
      location: 'Perpustakaan & Kantor',
      summary:
        'Kenali fungsi modem, router, switch, access point, dan NIC, lalu pasangkan setiap perangkat dengan fungsinya.',
      unlocked: canAccessArea('area2', progress),
      completed: progress.area2Completed,
      scoreLabel: progress.area2Completed ? `${progress.area2Correct}/5 benar` : null,
    },
    {
      id: 'area3' as const,
      number: 'Area 3',
      title: 'Pusat Kendali — Tantangan TTS',
      location: 'Pusat Kendali Kota & Rumah Sakit',
      summary:
        'Uji pemahamanmu lewat Teka-Teki Silang 9 istilah jaringan untuk memulihkan seluruh koneksi kota.',
      unlocked: canAccessArea('area3', progress),
      completed: progress.area3Completed,
      scoreLabel: progress.area3Completed ? `${progress.area3Correct}/9 kata benar` : null,
    },
  ];

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
      {/* Header & Progres Misi */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <div className="space-y-1">
          <p className="text-xs font-medium text-sky-700">Dashboard Teknisi Kota</p>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
            Peta Misi Kota Jaringan
          </h1>
          <p className="text-sm text-slate-600">
            Selesaikan ketiga area secara berurutan agar seluruh bangunan di kota terhubung kembali.
          </p>
        </div>

        <div className="w-full md:w-72 space-y-1.5">
          <div className="flex items-center justify-between text-xs font-medium text-slate-700 tabular-nums">
            <span>Progres Pemulihan</span>
            <span>
              {completedCount}/3 Tahap ({progressPct}%)
            </span>
          </div>
          <div
            className="h-2.5 w-full bg-slate-200 rounded-full overflow-hidden"
            role="progressbar"
            aria-valuenow={progressPct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Progres misi Kota Jaringan"
          >
            <div
              className="h-full bg-sky-600 transition-all duration-200"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Peta Visual Kota */}
      <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5">
        <CityMapIllustration completedStages={completedCount} compact />
      </section>

      {/* Daftar 3 Area Berurutan */}
      <section aria-label="Tahapan Misi">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {stages.map((stage) => {
            const statusText = stage.completed
              ? 'Selesai'
              : stage.unlocked
                ? 'Siap Dikerjakan'
                : 'Terkunci';

            return (
              <div
                key={stage.id}
                className={`flex flex-col justify-between rounded-2xl border p-5 transition-colors ${
                  stage.completed
                    ? 'bg-emerald-50/40 border-emerald-200'
                    : stage.unlocked
                      ? 'bg-white border-sky-200 shadow-sm'
                      : 'bg-slate-50 border-slate-200 opacity-85'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs font-medium">
                    <span className="text-slate-500">
                      {stage.number} · {stage.location}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-semibold ${
                        stage.completed
                          ? 'text-emerald-700'
                          : stage.unlocked
                            ? 'text-sky-700'
                            : 'text-slate-500'
                      }`}
                    >
                      {stage.completed ? (
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : stage.unlocked ? (
                        <PlayCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      {statusText}
                    </span>
                  </div>

                  <h2 className="text-lg font-bold text-slate-900">{stage.title}</h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{stage.summary}</p>
                </div>

                <div className="pt-5 mt-4 border-t border-slate-200/80 flex items-center justify-between gap-3">
                  <span className="text-xs font-medium text-slate-500 tabular-nums">
                    {stage.scoreLabel ?? (stage.unlocked ? 'Belum dikerjakan' : 'Selesaikan tahap sebelumnya')}
                  </span>
                  <button
                    type="button"
                    disabled={!stage.unlocked}
                    onClick={() => onNavigate(stage.id)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
                      stage.unlocked
                        ? stage.completed
                          ? 'bg-white border border-slate-300 text-slate-800 hover:bg-slate-50 cursor-pointer'
                          : 'bg-sky-600 text-white hover:bg-sky-700 cursor-pointer'
                        : 'bg-slate-200 text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    <span>
                      {stage.completed
                        ? 'Buka Ulang'
                        : stage.unlocked
                          ? `Masuk ${stage.number}`
                          : 'Terkunci'}
                    </span>
                    {stage.unlocked && <ArrowRight className="w-4 h-4" aria-hidden="true" />}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Navigasi Bawah */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <button
          type="button"
          onClick={() => onNavigate('title')}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Kembali ke Halaman Judul</span>
        </button>

        {canAccessArea('results', progress) && (
          <button
            type="button"
            onClick={() => onNavigate('results')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-sm font-semibold text-white transition-colors cursor-pointer"
          >
            <span>Lihat Hasil Misi</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </main>
  );
}
