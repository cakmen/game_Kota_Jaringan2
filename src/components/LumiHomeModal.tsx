import { useState } from 'react';
import { ExternalLink, Home, X } from 'lucide-react';
import { sanitizeHttpUrl } from '../game/lumiNavigation';

interface LumiHomeModalProps {
  initialUrl: string;
  onClose: () => void;
  onSaveAndGo: (validUrl: string) => void;
  onGoGameStart: () => void;
}

export function LumiHomeModal({
  initialUrl,
  onClose,
  onSaveAndGo,
  onGoGameStart,
}: LumiHomeModalProps) {
  const [urlInput, setUrlInput] = useState(initialUrl);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const valid = sanitizeHttpUrl(urlInput);
    if (!valid) {
      setError('Masukkan URL lengkap yang valid, diawali https:// atau http://');
      return;
    }
    setError(null);
    onSaveAndGo(valid);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lumi-modal-title"
    >
      <div className="bg-white border border-slate-200 rounded-2xl max-w-md w-full p-5 sm:p-6 space-y-4 shadow-lg">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <h2 id="lumi-modal-title" className="text-lg font-bold text-slate-900">
              Atur Tautan Beranda Lumi
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Masukkan alamat halaman Beranda aplikasi Lumi Anda satu kali, atau tambahkan parameter{' '}
              <code className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded">
                ?home=URL_LUMI
              </code>{' '}
              pada tautan di Lumi.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela pengaturan Beranda Lumi"
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="space-y-1.5">
            <label htmlFor="lumi-home-url" className="block text-xs font-semibold text-slate-700">
              URL Halaman Beranda Lumi
            </label>
            <input
              id="lumi-home-url"
              type="url"
              value={urlInput}
              onChange={(e) => {
                setUrlInput(e.target.value);
                if (error) setError(null);
              }}
              placeholder="https://contoh-lumi-anda.com"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
              autoFocus
            />
            {error && <p className="text-xs text-rose-600 font-medium">{error}</p>}
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => {
                onClose();
                onGoGameStart();
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-xs sm:text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <Home className="w-4 h-4" aria-hidden="true" />
              <span>Ke Awal Misi</span>
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-xs sm:text-sm font-semibold text-white cursor-pointer"
            >
              <span>Simpan &amp; Kembali ke Lumi</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
