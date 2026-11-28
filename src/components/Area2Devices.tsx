import { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
} from 'lucide-react';
import { DeviceIllustration } from './CityIllustration';
import { NETWORK_DEVICES, type DeviceId } from '../game/missionData';

interface Area2DevicesProps {
  initialCompleted: boolean;
  onBack: () => void;
  onComplete: (correctCount: number) => void;
}

const FUNCTION_ORDER: DeviceId[] = ['switch', 'modem', 'nic', 'access_point', 'router'];

export function Area2Devices({
  initialCompleted,
  onBack,
  onComplete,
}: Area2DevicesProps) {
  const [selectedDevice, setSelectedDevice] = useState<DeviceId | null>(null);
  const [selectedFunc, setSelectedFunc] = useState<DeviceId | null>(null);
  const [matchedIds, setMatchedIds] = useState<DeviceId[]>([]);
  const [mistakeIds, setMistakeIds] = useState<DeviceId[]>([]);
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error' | 'info';
    message: string;
  } | null>(null);

  const orderedFunctions = useMemo(() => {
    return FUNCTION_ORDER.map((id) => NETWORK_DEVICES.find((d) => d.id === id)!);
  }, []);

  const allMatched = matchedIds.length === NETWORK_DEVICES.length;
  const firstTryCorrectCount = NETWORK_DEVICES.filter(
    (d) => matchedIds.includes(d.id) && !mistakeIds.includes(d.id)
  ).length;

  const tryMatch = (deviceId: DeviceId, funcId: DeviceId) => {
    const dev = NETWORK_DEVICES.find((d) => d.id === deviceId)!;
    const fnDev = NETWORK_DEVICES.find((d) => d.id === funcId)!;

    if (deviceId === funcId) {
      setMatchedIds((prev) => (prev.includes(deviceId) ? prev : [...prev, deviceId]));
      setSelectedDevice(null);
      setSelectedFunc(null);
      setFeedback({
        type: 'success',
        message: `Cocok! ${dev.name} bertugas untuk: ${dev.matchSituation.toLowerCase()}`,
      });
    } else {
      setMistakeIds((prev) => (prev.includes(deviceId) ? prev : [...prev, deviceId]));
      setSelectedDevice(null);
      setSelectedFunc(null);
      setFeedback({
        type: 'error',
        message: `Belum cocok. ${dev.name} bukan untuk "${fnDev.matchSituation.toLowerCase()}". Ingat, ${dev.name} berfungsi ${dev.subtitle.toLowerCase()}.`,
      });
    }
  };

  const handleClickDevice = (id: DeviceId) => {
    if (matchedIds.includes(id)) return;
    if (selectedFunc) {
      tryMatch(id, selectedFunc);
    } else {
      setSelectedDevice(id === selectedDevice ? null : id);
      setFeedback({
        type: 'info',
        message: `Perangkat dipilih. Sekarang pilih kartu fungsi yang sesuai di sebelah kanan.`,
      });
    }
  };

  const handleClickFunc = (id: DeviceId) => {
    if (matchedIds.includes(id)) return;
    if (selectedDevice) {
      tryMatch(selectedDevice, id);
    } else {
      setSelectedFunc(id === selectedFunc ? null : id);
      setFeedback({
        type: 'info',
        message: `Fungsi dipilih. Sekarang pilih nama perangkat yang sesuai di sebelah kiri.`,
      });
    }
  };

  const handleReset = () => {
    setSelectedDevice(null);
    setSelectedFunc(null);
    setMatchedIds([]);
    setMistakeIds([]);
    setFeedback(null);
  };

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8">
      {/* Header Area 2 */}
      <div className="space-y-2 border-b border-slate-200 pb-5">
        <div className="flex items-center gap-2 text-xs font-medium text-sky-700">
          <span>Area 2</span>
          <span aria-hidden="true">·</span>
          <span>Perpustakaan &amp; Kantor</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
          Kenali Perangkat Jaringan
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-3xl">
          Setiap bangunan membutuhkan perangkat jaringan agar data dapat mengalir dengan tepat. Pelajari lima perangkat utama berikut, lalu pasangkan dengan fungsinya.
        </p>
      </div>

      {/* Kartu Bergambar 5 Perangkat */}
      <section aria-labelledby="materi-perangkat-heading" className="space-y-4">
        <h2 id="materi-perangkat-heading" className="text-lg font-bold text-slate-900">
          1. Lima Perangkat Jaringan Utama
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
          {NETWORK_DEVICES.map((device, index) => (
            <article
              key={device.id}
              className={`bg-white border border-slate-200 rounded-2xl p-4 flex flex-col gap-3 ${
                index < 3
                  ? 'lg:col-span-2'
                  : 'lg:col-span-3 sm:col-span-1'
              }`}
            >
              <DeviceIllustration id={device.id} />
              <div className="space-y-1">
                <p className="text-xs font-medium text-emerald-700">{device.subtitle}</p>
                <h3 className="text-base font-bold text-slate-900">{device.name}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {device.description}
                </p>
              </div>
              <p className="mt-auto pt-2.5 border-t border-slate-100 text-xs text-slate-500">
                {device.analogy}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Aktivitas Mencocokkan Tap/Klik */}
      <section aria-labelledby="aktivitas-area2-heading" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <h2 id="aktivitas-area2-heading" className="text-lg font-bold text-slate-900">
              2. Aktivitas: Pasangkan Perangkat dengan Fungsinya
            </h2>
            <p className="text-sm text-slate-600">
              Ketuk atau klik satu perangkat, lalu klik fungsi yang sesuai (bisa juga sebaliknya).
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-medium text-slate-600 tabular-nums">
              Terpasang: {matchedIds.length}/{NETWORK_DEVICES.length}
            </span>
            {matchedIds.length > 0 && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Ulangi Pasangan</span>
              </button>
            )}
          </div>
        </div>

        {feedback && (
          <div
            role="status"
            className={`rounded-xl border p-3.5 flex items-start gap-2.5 text-sm ${
              feedback.type === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : feedback.type === 'error'
                  ? 'bg-rose-50 border-rose-200 text-rose-900'
                  : 'bg-sky-50 border-sky-200 text-sky-900'
            }`}
          >
            {feedback.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
            ) : feedback.type === 'error' ? (
              <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" aria-hidden="true" />
            )}
            <span>{feedback.message}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Kolom Perangkat */}
          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-slate-500">Daftar Perangkat</p>
            {NETWORK_DEVICES.map((device) => {
              const isMatched = matchedIds.includes(device.id);
              const isSelected = selectedDevice === device.id;

              return (
                <button
                  key={device.id}
                  type="button"
                  disabled={isMatched}
                  onClick={() => handleClickDevice(device.id)}
                  className={`w-full px-4 py-3.5 rounded-xl border text-left flex items-center justify-between gap-3 transition-colors ${
                    isMatched
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-900 cursor-default'
                      : isSelected
                        ? 'bg-sky-600 border-sky-600 text-white cursor-pointer'
                        : 'bg-white border-slate-200 text-slate-900 hover:border-sky-400 hover:bg-sky-50/50 cursor-pointer'
                  }`}
                >
                  <span className="font-semibold text-sm">{device.name}</span>
                  <span
                    className={`text-xs font-medium ${
                      isMatched
                        ? 'text-emerald-700'
                        : isSelected
                          ? 'text-sky-100'
                          : 'text-slate-500'
                    }`}
                  >
                    {isMatched ? 'Terpasang' : isSelected ? 'Dipilih' : 'Pilih'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Kolom Fungsi / Situasi */}
          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-slate-500">Fungsi di Kota Jaringan</p>
            {orderedFunctions.map((fn) => {
              const isMatched = matchedIds.includes(fn.id);
              const isSelected = selectedFunc === fn.id;

              return (
                <button
                  key={fn.id}
                  type="button"
                  disabled={isMatched}
                  onClick={() => handleClickFunc(fn.id)}
                  className={`w-full px-4 py-3.5 rounded-xl border text-left flex items-center justify-between gap-3 transition-colors ${
                    isMatched
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-900 cursor-default'
                      : isSelected
                        ? 'bg-sky-600 border-sky-600 text-white cursor-pointer'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-sky-400 hover:bg-sky-50/50 cursor-pointer'
                  }`}
                >
                  <span className="text-sm leading-snug">{fn.matchSituation}</span>
                  {isMatched && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Navigasi Bawah */}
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
          disabled={!allMatched && !initialCompleted}
          onClick={() => onComplete(allMatched ? firstTryCorrectCount : NETWORK_DEVICES.length)}
          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
            allMatched || initialCompleted
              ? 'bg-sky-600 text-white hover:bg-sky-700 cursor-pointer'
              : 'bg-slate-200 text-slate-500 cursor-not-allowed'
          }`}
        >
          <span>
            {allMatched || initialCompleted
              ? 'Lanjut ke Area 3 (TTS)'
              : `Pasangkan semua perangkat (${matchedIds.length}/${NETWORK_DEVICES.length})`}
          </span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </main>
  );
}
