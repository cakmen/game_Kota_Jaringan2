import { ArrowLeft, ArrowRight, Compass, ShieldCheck } from 'lucide-react';
import { CityMapIllustration } from './CityIllustration';

interface TitleScreenProps {
  completedStages: number;
  lumiHomeUrl: string | null;
  onStartMission: () => void;
  onGoLumiHome: () => void;
}

export function TitleScreen({
  completedStages,
  lumiHomeUrl,
  onStartMission,
  onGoLumiHome,
}: TitleScreenProps) {
  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Kolom Kiri: Judul, Subjudul, Peran Teknisi, Tombol Mulai */}
        <div className="lg:col-span-5 space-y-5">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
            <span>Informatika SMP</span>
            <span aria-hidden="true">·</span>
            <span>Keamanan &amp; Literasi Digital</span>
          </div>

          <div className="space-y-2.5">
            <h1 className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-slate-900 leading-tight tracking-tight [text-wrap:balance]">
              Misi 5: Kota Jaringan
            </h1>
            <p className="text-lg sm:text-xl font-semibold text-sky-700">
              Misi Memahami Koneksi dan Perangkat
            </p>
          </div>

          <p className="text-base text-slate-600 leading-relaxed">
            Kota sedang mengalami gangguan komunikasi data antara rumah, sekolah,
            perpustakaan, kantor, dan rumah sakit. Berperanlah sebagai{' '}
            <strong className="font-semibold text-slate-800">
              Teknisi Kota Jaringan
            </strong>{' '}
            untuk memulihkan sambungan jaringan kota langkah demi langkah.
          </p>

          <div className="space-y-2.5 pt-1 text-sm text-slate-600">
            <div className="flex items-start gap-2.5">
              <Compass className="w-4 h-4 text-sky-600 mt-0.5 shrink-0" aria-hidden="true" />
              <span>3 tahap misi berurutan: Kenali Koneksi, Kenali Perangkat, dan TTS Pusat Kendali.</span>
            </div>
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600 mt-0.5 shrink-0" aria-hidden="true" />
              <span>Fokus edukasi: memahami cara kerja koneksi jaringan yang aman dan tepat.</span>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              type="button"
              data-start="true"
              onClick={onStartMission}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-base font-semibold text-white bg-sky-600 hover:bg-sky-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 transition-colors cursor-pointer"
            >
              <span>{completedStages > 0 ? 'Lanjutkan Misi' : 'Mulai Misi'}</span>
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </button>

            {lumiHomeUrl ? (
              <a
                href={lumiHomeUrl}
                target="_top"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Kembali ke Beranda Lumi</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={onGoLumiHome}
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Kembali ke Beranda Lumi</span>
              </button>
            )}
          </div>
        </div>

        {/* Kolom Kanan: Ilustrasi Kota Digital */}
        <div className="lg:col-span-7">
          <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-sm">
            <CityMapIllustration completedStages={completedStages} />
          </div>
        </div>
      </div>
    </main>
  );
}
