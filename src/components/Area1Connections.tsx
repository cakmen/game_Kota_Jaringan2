import { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Info,
  RotateCcw,
} from 'lucide-react';
import { ConnectionIllustration } from './CityIllustration';
import {
  CONNECTION_CONCEPTS,
  CONNECTION_SCENARIOS,
  type ConnectionTypeId,
} from '../game/missionData';

interface Area1ConnectionsProps {
  initialCompleted: boolean;
  onBack: () => void;
  onComplete: (correctCount: number) => void;
}

export function Area1Connections({
  initialCompleted,
  onBack,
  onComplete,
}: Area1ConnectionsProps) {
  const [answers, setAnswers] = useState<Record<string, ConnectionTypeId>>({});

  const answeredCount = Object.keys(answers).length;
  const allAnswered = answeredCount === CONNECTION_SCENARIOS.length;

  const correctCount = CONNECTION_SCENARIOS.reduce((sum, s) => {
    return sum + (answers[s.id] === s.correctId ? 1 : 0);
  }, 0);

  const handleSelectOption = (scenarioId: string, optionId: ConnectionTypeId) => {
    if (answers[scenarioId]) return;
    setAnswers((prev) => ({ ...prev, [scenarioId]: optionId }));
  };

  const handleResetQuiz = () => {
    setAnswers({});
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8">
      {/* Header Area 1 */}
      <div className="space-y-2 border-b border-slate-200 pb-5">
        <div className="flex items-center gap-2 text-xs font-medium text-sky-700">
          <span>Area 1</span>
          <span aria-hidden="true">·</span>
          <span>Rumah &amp; Sekolah</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
          Kenali Koneksi Jaringan
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-3xl">
          Sebelum memperbaiki sambungan di rumah dan sekolah, kenali empat konsep dasar koneksi berikut agar tidak salah memilih jalur.
        </p>
      </div>

      {/* Bagian Materi Visual (4 Kartu Koneksi) */}
      <section aria-labelledby="materi-koneksi-heading" className="space-y-4">
        <h2 id="materi-koneksi-heading" className="text-lg font-bold text-slate-900">
          1. Jenis Koneksi dan Internet
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CONNECTION_CONCEPTS.map((concept) => (
            <article
              key={concept.id}
              className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col gap-3"
            >
              <ConnectionIllustration type={concept.id} />
              <div className="space-y-1.5">
                <p className="text-xs font-medium text-sky-700">{concept.shortTag}</p>
                <h3 className="text-base font-bold text-slate-900">{concept.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {concept.description}
                </p>
              </div>
              <p className="mt-auto pt-2.5 border-t border-slate-100 text-xs text-slate-500 leading-relaxed">
                {concept.example}
              </p>
            </article>
          ))}
        </div>

        {/* Penjelasan Penting: Wi-Fi dan Internet Tidak Sama */}
        <div className="bg-sky-50/70 border border-sky-200 rounded-2xl p-5 flex flex-col sm:flex-row gap-4 items-start">
          <div className="w-10 h-10 rounded-xl bg-sky-600 text-white flex items-center justify-center shrink-0">
            <Info className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="space-y-1.5">
            <h3 className="text-base font-bold text-slate-900">
              Penting: Wi-Fi dan Internet Tidak Sama
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              <strong>Wi-Fi</strong> hanyalah cara perangkat terhubung ke jaringan lokal secara nirkabel, sedangkan <strong>internet</strong> adalah jaringan global di seluruh dunia. Karena itu, ponsel bisa saja menampilkan ikon Wi-Fi terhubung penuh meskipun akses internet sedang putus atau tidak tersedia.
            </p>
          </div>
        </div>
      </section>

      {/* Bagian Aktivitas Interaktif: Pilih Koneksi yang Tepat */}
      <section aria-labelledby="aktivitas-area1-heading" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <h2 id="aktivitas-area1-heading" className="text-lg font-bold text-slate-900">
              2. Aktivitas: Pilih Koneksi yang Tepat
            </h2>
            <p className="text-sm text-slate-600">
              Pilih jenis koneksi terbaik untuk tiga situasi warga kota berikut.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-medium text-slate-600 tabular-nums">
              Terjawab: {answeredCount}/{CONNECTION_SCENARIOS.length} · Benar: {correctCount}
            </span>
            {answeredCount > 0 && (
              <button
                type="button"
                onClick={handleResetQuiz}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Ulangi Latihan</span>
              </button>
            )}
          </div>
        </div>

        <div className="space-y-4">
          {CONNECTION_SCENARIOS.map((scenario, idx) => {
            const chosen = answers[scenario.id];
            const isCorrect = chosen === scenario.correctId;

            return (
              <div
                key={scenario.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4"
              >
                <div className="space-y-1">
                  <p className="text-xs font-medium text-slate-500">
                    Situasi {idx + 1} · {scenario.location}
                  </p>
                  <p className="text-base font-medium text-slate-900">
                    {scenario.situation}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {scenario.options.map((opt) => {
                    const isSelected = chosen === opt.id;
                    const isAnswerRight = opt.id === scenario.correctId;

                    let btnStyle =
                      'border-slate-200 bg-slate-50 text-slate-800 hover:bg-sky-50 hover:border-sky-300';
                    if (chosen) {
                      if (isAnswerRight) {
                        btnStyle =
                          'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold';
                      } else if (isSelected && !isAnswerRight) {
                        btnStyle =
                          'border-rose-400 bg-rose-50 text-rose-900 font-semibold';
                      } else {
                        btnStyle = 'border-slate-200 bg-slate-50 text-slate-400';
                      }
                    }

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={Boolean(chosen)}
                        onClick={() => handleSelectOption(scenario.id, opt.id)}
                        className={`px-4 py-3 rounded-xl border text-sm font-medium text-left transition-colors ${btnStyle} ${
                          chosen ? 'cursor-default' : 'cursor-pointer'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                {chosen && (
                  <div
                    role="status"
                    className={`rounded-xl border p-3.5 flex items-start gap-2.5 text-sm ${
                      isCorrect
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                        : 'bg-rose-50 border-rose-200 text-rose-900'
                    }`}
                  >
                    {isCorrect ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                    ) : (
                      <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" aria-hidden="true" />
                    )}
                    <div>
                      <span className="font-semibold">
                        {isCorrect ? 'Benar: ' : 'Kurang Tepat: '}
                      </span>
                      <span>
                        {isCorrect
                          ? scenario.correctExplanation
                          : scenario.wrongExplanation}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Navigasi Bawah: Kembali & Lanjut */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Kembali</span>
        </button>

        <button
          type="button"
          disabled={!allAnswered && !initialCompleted}
          onClick={() => onComplete(allAnswered ? correctCount : 3)}
          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
            allAnswered || initialCompleted
              ? 'bg-sky-600 text-white hover:bg-sky-700 cursor-pointer'
              : 'bg-slate-200 text-slate-500 cursor-not-allowed'
          }`}
        >
          <span>
            {allAnswered
              ? 'Lanjut ke Area 2'
              : initialCompleted
                ? 'Lanjut ke Area 2'
                : `Jawab semua situasi (${answeredCount}/3)`}
          </span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </main>
  );
}
