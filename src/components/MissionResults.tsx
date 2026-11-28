import { ArrowLeft, Award, Map, RefreshCw, RotateCcw } from 'lucide-react';
import { CityMapIllustration } from './CityIllustration';
import { MISSION_SUMMARY_POINTS } from '../game/missionData';
import { calculateScoreBreakdown, type MissionProgress } from '../game/missionLogic';

interface MissionResultsProps {
  progress: MissionProgress;
  lumiHomeUrl: string | null;
  onRetryMission: () => void;
  onBackToDashboard: () => void;
  onGoLumiHome: () => void;
}

export function MissionResults({
  progress,
  lumiHomeUrl,
  onRetryMission,
  onBackToDashboard,
  onGoLumiHome,
}: MissionResultsProps) {
  const score = calculateScoreBreakdown(progress);

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Status & Skor Akhir */}
      <section
        className={`rounded-2xl border p-6 sm:p-8 space-y-6 ${
          score.passed
            ? 'bg-emerald-50/50 border-emerald-200'
            : 'bg-amber-50/50 border-amber-200'
        }`}
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-sm font-bold">
              {score.passed ? (
                <Award className="w-5 h-5 text-emerald-600" aria-hidden="true" />
              ) : (
                <RefreshCw className="w-5 h-5 text-amber-600" aria-hidden="true" />
              )}
              <span className={score.passed ? 'text-emerald-800' : 'text-amber-800'}>
                {score.passed ? 'Misi Berhasil' : 'Misi Perlu Diulang'}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {score.passed
                ? 'Koneksi Kota Jaringan Berhasil Dipulihkan'
                : 'Koneksi Kota Belum Sepenuhnya Pulih'}
            </h1>
            <p className="text-sm sm:text-base text-slate-700 max-w-2xl">
              {score.passed
                ? 'Kerja bagus! Kamu sudah memahami perbedaan koneksi kabel, Wi-Fi, Bluetooth, internet, serta fungsi perangkat jaringan dengan tepat.'
                : 'Tidak apa-apa, belajar memang butuh latihan. Coba tinjau kembali materi di Area 1–3 dan ulangi misi untuk meningkatkan skormu.'}
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl px-6 py-4 text-center shrink-0">
            <p className="text-xs font-medium text-slate-500">Skor Akhir</p>
            <p className="text-4xl font-extrabold text-slate-900 tabular-nums mt-1">
              {score.finalScore}
            </p>
            <p className="text-xs font-medium text-slate-600 tabular-nums mt-1">
              {score.totalCorrect} / {score.totalQuestions} jawaban benar
            </p>
          </div>
        </div>

        {/* Rincian Jawaban Benar per Area */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <p className="text-xs text-slate-500">Area 1 · Kenali Koneksi</p>
            <p className="text-xl font-bold text-slate-900 tabular-nums mt-1">
              {score.area1Correct} / {score.area1Total} benar
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <p className="text-xs text-slate-500">Area 2 · Kenali Perangkat</p>
            <p className="text-xl font-bold text-slate-900 tabular-nums mt-1">
              {score.area2Correct} / {score.area2Total} benar
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-4">
            <p className="text-xs text-slate-500">Area 3 · TTS Pusat Kendali</p>
            <p className="text-xl font-bold text-slate-900 tabular-nums mt-1">
              {score.area3Correct} / {score.area3Total} kata benar
            </p>
          </div>
        </div>
      </section>

      {/* Visualisasi Kota Pulih */}
      <section className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5">
        <CityMapIllustration completedStages={score.passed ? 3 : 2} compact />
      </section>

      {/* Ringkasan Materi */}
      <section aria-labelledby="ringkasan-materi-heading" className="space-y-4">
        <h2 id="ringkasan-materi-heading" className="text-lg font-bold text-slate-900">
          Ringkasan Materi yang Sudah Dipelajari
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {MISSION_SUMMARY_POINTS.map((point) => (
            <div
              key={point.title}
              className="bg-white border border-slate-200 rounded-2xl p-5 space-y-2"
            >
              <h3 className="text-base font-bold text-slate-900">{point.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{point.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tombol Aksi */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onRetryMission}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-sm font-semibold text-white transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Ulangi Misi</span>
          </button>
          <button
            type="button"
            onClick={onBackToDashboard}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-sm font-medium text-slate-700 transition-colors cursor-pointer"
          >
            <Map className="w-4 h-4" aria-hidden="true" />
            <span>Kembali ke Dashboard</span>
          </button>
        </div>

        {lumiHomeUrl ? (
          <a
            href={lumiHomeUrl}
            target="_top"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-sky-300 bg-sky-50 hover:bg-sky-100 text-sm font-semibold text-sky-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Kembali ke Beranda Lumi</span>
          </a>
        ) : (
          <button
            type="button"
            onClick={onGoLumiHome}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-sky-300 bg-sky-50 hover:bg-sky-100 text-sm font-semibold text-sky-800 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Kembali ke Beranda Lumi</span>
          </button>
        )}
      </div>
    </main>
  );
}
