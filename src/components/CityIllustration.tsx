import type { ConnectionTypeId, DeviceId } from '../game/missionData';

interface CityMapIllustrationProps {
  completedStages: number;
  compact?: boolean;
}

/**
 * Ilustrasi vektor Kota Digital dengan 5 bangunan utama:
 * Rumah, Sekolah, Perpustakaan, Kantor, dan Rumah Sakit.
 * Jalur koneksi menyala bertahap sesuai progres misi.
 */
export function CityMapIllustration({
  completedStages,
  compact = false,
}: CityMapIllustrationProps) {
  const stage1On = completedStages >= 1;
  const stage2On = completedStages >= 2;
  const stage3On = completedStages >= 3;

  return (
    <svg
      viewBox="0 0 760 360"
      className={`w-full h-auto select-none ${compact ? 'max-h-[280px]' : ''}`}
      role="img"
      aria-label="Peta ilustrasi Kota Jaringan dengan Rumah, Sekolah, Perpustakaan, Kantor, dan Rumah Sakit"
    >
      <defs>
        <pattern id="cityGrid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path
            d="M 24 0 L 0 0 0 24"
            fill="none"
            stroke="#e2e8f0"
            strokeWidth="0.8"
          />
        </pattern>
      </defs>

      {/* Latar blueprint kota cerah */}
      <rect width="760" height="360" rx="16" fill="#f8fafc" />
      <rect width="760" height="360" rx="16" fill="url(#cityGrid)" opacity="0.7" />

      {/* Jalan utama kota */}
      <path
        d="M 40 282 L 720 282"
        stroke="#cbd5e1"
        strokeWidth="12"
        strokeLinecap="round"
      />
      <path
        d="M 40 282 L 720 282"
        stroke="#f8fafc"
        strokeWidth="2"
        strokeDasharray="10 10"
      />

      {/* Jalur Koneksi Antarbangunan menuju Pusat Kendali */}
      {/* Rumah -> Pusat Kendali */}
      <path
        d="M 112 196 L 112 238 L 380 238 L 380 175"
        fill="none"
        stroke={stage1On ? '#0284c7' : '#cbd5e1'}
        strokeWidth={stage1On ? '4' : '3'}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {stage1On && (
        <path
          d="M 112 196 L 112 238 L 380 238 L 380 175"
          fill="none"
          stroke="#7dd3fc"
          strokeWidth="4"
          className="animate-packet-flow"
        />
      )}

      {/* Sekolah -> Pusat Kendali */}
      <path
        d="M 238 164 L 238 220 L 380 220 L 380 175"
        fill="none"
        stroke={stage1On ? '#0284c7' : '#cbd5e1'}
        strokeWidth={stage1On ? '4' : '3'}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Perpustakaan -> Pusat Kendali */}
      <path
        d="M 522 164 L 522 220 L 380 220 L 380 175"
        fill="none"
        stroke={stage2On ? '#059669' : '#cbd5e1'}
        strokeWidth={stage2On ? '4' : '3'}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {stage2On && (
        <path
          d="M 522 164 L 522 220 L 380 220 L 380 175"
          fill="none"
          stroke="#6ee7b7"
          strokeWidth="4"
          className="animate-packet-flow"
        />
      )}

      {/* Kantor & Rumah Sakit -> Pusat Kendali */}
      <path
        d="M 652 192 L 652 246 L 380 246 L 380 175"
        fill="none"
        stroke={stage3On ? '#0284c7' : '#cbd5e1'}
        strokeWidth={stage3On ? '4' : '3'}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {stage3On && (
        <path
          d="M 652 192 L 652 246 L 380 246 L 380 175"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="4"
          className="animate-packet-flow"
        />
      )}

      {/* Awan / Gerbang Internet di atas Pusat Kendali */}
      <g transform="translate(320, 20)">
        <path
          d="M 24 46 C 12 46 6 38 6 29 C 6 21 12 14 20 13 C 24 4 34 0 45 2 C 55 3 62 10 64 18 C 72 18 79 24 79 32 C 79 40 72 46 63 46 Z"
          fill="#e0f2fe"
          stroke="#0284c7"
          strokeWidth="2"
          transform="translate(18, 0)"
        />
        <text
          x="60"
          y="31"
          textAnchor="middle"
          fill="#0369a1"
          fontSize="11"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          INTERNET
        </text>
        <line
          x1="60"
          y1="48"
          x2="60"
          y2="78"
          stroke={stage3On ? '#0284c7' : '#94a3b8'}
          strokeWidth="3"
          strokeDasharray={stage3On ? undefined : '4 4'}
        />
      </g>

      {/* Pusat Kendali (Menara Router & Switch Pusat) */}
      <g transform="translate(335, 96)">
        <rect
          x="0"
          y="0"
          width="90"
          height="78"
          rx="10"
          fill="#ffffff"
          stroke={stage3On ? '#0284c7' : '#64748b'}
          strokeWidth="2.5"
        />
        <rect x="12" y="14" width="66" height="14" rx="4" fill="#0f172a" />
        <circle cx="22" cy="21" r="2.5" fill={stage1On ? '#34d399' : '#fbbf24'} />
        <circle cx="32" cy="21" r="2.5" fill={stage2On ? '#34d399' : '#94a3b8'} />
        <circle cx="42" cy="21" r="2.5" fill={stage3On ? '#34d399' : '#94a3b8'} />
        <rect x="12" y="34" width="66" height="14" rx="4" fill="#e2e8f0" />
        <line x1="20" y1="41" x2="70" y2="41" stroke="#64748b" strokeWidth="2" />
        <text
          x="45"
          y="66"
          textAnchor="middle"
          fill="#0f172a"
          fontSize="10.5"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Pusat Kendali
        </text>
      </g>

      {/* 1. Rumah */}
      <g transform="translate(56, 114)">
        <polygon points="56,4 104,40 8,40" fill="#0284c7" />
        <rect
          x="16"
          y="40"
          width="80"
          height="46"
          rx="4"
          fill="#ffffff"
          stroke="#cbd5e1"
          strokeWidth="2"
        />
        <rect x="30" y="54" width="18" height="16" rx="2" fill="#bae6fd" />
        <rect x="60" y="54" width="20" height="32" rx="2" fill="#e2e8f0" />
        {/* Sinyal Wi-Fi di Rumah */}
        <path
          d="M 86 20 Q 96 12 106 20"
          fill="none"
          stroke={stage1On ? '#0284c7' : '#94a3b8'}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <rect x="18" y="96" width="76" height="24" rx="6" fill="#ffffff" stroke="#cbd5e1" />
        <text
          x="56"
          y="112"
          textAnchor="middle"
          fill="#0f172a"
          fontSize="11.5"
          fontWeight="700"
        >
          Rumah
        </text>
      </g>

      {/* 2. Sekolah */}
      <g transform="translate(182, 74)">
        <rect x="10" y="20" width="92" height="66" rx="6" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
        <polygon points="56,0 108,22 4,22" fill="#0ea5e9" />
        <rect x="24" y="34" width="18" height="16" rx="2" fill="#e0f2fe" />
        <rect x="47" y="34" width="18" height="16" rx="2" fill="#e0f2fe" />
        <rect x="70" y="34" width="18" height="16" rx="2" fill="#e0f2fe" />
        <rect x="46" y="58" width="20" height="28" rx="2" fill="#0284c7" />
        <rect x="14" y="94" width="84" height="24" rx="6" fill="#ffffff" stroke="#cbd5e1" />
        <text
          x="56"
          y="110"
          textAnchor="middle"
          fill="#0f172a"
          fontSize="11.5"
          fontWeight="700"
        >
          Sekolah
        </text>
      </g>

      {/* 3. Perpustakaan */}
      <g transform="translate(466, 74)">
        <rect x="10" y="22" width="92" height="64" rx="6" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
        <rect x="4" y="14" width="104" height="12" rx="3" fill="#059669" />
        <rect x="24" y="34" width="12" height="38" rx="2" fill="#d1fae5" />
        <rect x="44" y="34" width="12" height="38" rx="2" fill="#d1fae5" />
        <rect x="64" y="34" width="12" height="38" rx="2" fill="#d1fae5" />
        <rect x="82" y="34" width="12" height="38" rx="2" fill="#d1fae5" />
        <rect x="8" y="94" width="96" height="24" rx="6" fill="#ffffff" stroke="#cbd5e1" />
        <text
          x="56"
          y="110"
          textAnchor="middle"
          fill="#0f172a"
          fontSize="11.5"
          fontWeight="700"
        >
          Perpustakaan
        </text>
      </g>

      {/* 4. Kantor */}
      <g transform="translate(596, 62)">
        <rect x="6" y="6" width="54" height="92" rx="5" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
        <rect x="14" y="16" width="14" height="12" rx="2" fill="#bae6fd" />
        <rect x="36" y="16" width="14" height="12" rx="2" fill="#bae6fd" />
        <rect x="14" y="34" width="14" height="12" rx="2" fill="#bae6fd" />
        <rect x="36" y="34" width="14" height="12" rx="2" fill="#bae6fd" />
        <rect x="14" y="52" width="14" height="12" rx="2" fill="#bae6fd" />
        <rect x="36" y="52" width="14" height="12" rx="2" fill="#bae6fd" />
        <rect x="24" y="72" width="18" height="26" rx="2" fill="#0f172a" />
        <rect x="2" y="106" width="62" height="22" rx="6" fill="#ffffff" stroke="#cbd5e1" />
        <text
          x="33"
          y="121"
          textAnchor="middle"
          fill="#0f172a"
          fontSize="11"
          fontWeight="700"
        >
          Kantor
        </text>
      </g>

      {/* 5. Rumah Sakit */}
      <g transform="translate(658, 96)">
        <rect x="4" y="12" width="68" height="72" rx="6" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
        <rect x="33" y="22" width="10" height="24" rx="2" fill="#e11d48" />
        <rect x="26" y="29" width="24" height="10" rx="2" fill="#e11d48" />
        <rect x="24" y="58" width="28" height="26" rx="2" fill="#e2e8f0" />
        <rect x="-4" y="92" width="84" height="22" rx="6" fill="#ffffff" stroke="#cbd5e1" />
        <text
          x="38"
          y="107"
          textAnchor="middle"
          fill="#0f172a"
          fontSize="11"
          fontWeight="700"
        >
          Rumah Sakit
        </text>
      </g>

      {/* Keterangan Status Koneksi Kota */}
      <g transform="translate(24, 308)">
        <rect width="712" height="36" rx="8" fill="#ffffff" stroke="#e2e8f0" />
        <text
          x="20"
          y="22"
          fill="#334155"
          fontSize="12"
          fontWeight="600"
          fontFamily="DM Sans, sans-serif"
        >
          Status Jaringan Kota:{' '}
          {completedStages === 0
            ? 'Gangguan terdeteksi — selesaikan Area 1, 2, dan 3 untuk memulihkan kota.'
            : completedStages === 1
              ? 'Jalur kabel & nirkabel mulai aktif (1/3 tahap pulih).'
              : completedStages === 2
                ? 'Perangkat jaringan di kota sudah terpasang rapi (2/3 tahap pulih).'
                : 'Semua bangunan kota kembali terhubung dan saling bertukar informasi!'}
        </text>
      </g>
    </svg>
  );
}

export function ConnectionIllustration({ type }: { type: ConnectionTypeId }) {
  if (type === 'kabel') {
    return (
      <svg viewBox="0 0 180 100" className="w-full h-28" aria-hidden="true">
        <rect width="180" height="100" rx="10" fill="#f1f5f9" />
        <rect x="18" y="26" width="44" height="36" rx="4" fill="#ffffff" stroke="#0284c7" strokeWidth="2" />
        <rect x="25" y="33" width="30" height="18" rx="2" fill="#bae6fd" />
        <rect x="33" y="64" width="14" height="5" rx="2" fill="#64748b" />
        <path d="M 62 48 L 118 48" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" />
        <rect x="76" y="42" width="10" height="12" rx="2" fill="#0369a1" />
        <rect x="94" y="42" width="10" height="12" rx="2" fill="#0369a1" />
        <rect x="118" y="34" width="44" height="28" rx="4" fill="#0f172a" />
        <circle cx="128" cy="48" r="3" fill="#34d399" />
        <circle cx="138" cy="48" r="3" fill="#34d399" />
        <circle cx="148" cy="48" r="3" fill="#38bdf8" />
      </svg>
    );
  }

  if (type === 'wifi') {
    return (
      <svg viewBox="0 0 180 100" className="w-full h-28" aria-hidden="true">
        <rect width="180" height="100" rx="10" fill="#f1f5f9" />
        {/* Pemancar */}
        <rect x="26" y="54" width="36" height="18" rx="4" fill="#0f172a" />
        <line x1="36" y1="54" x2="32" y2="34" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
        <line x1="52" y1="54" x2="56" y2="34" stroke="#334155" strokeWidth="3" strokeLinecap="round" />
        {/* Gelombang Wi-Fi */}
        <path d="M 74 42 Q 90 26 106 42" fill="none" stroke="#0284c7" strokeWidth="3" strokeLinecap="round" />
        <path d="M 80 50 Q 90 40 100 50" fill="none" stroke="#0284c7" strokeWidth="3" strokeLinecap="round" />
        <circle cx="90" cy="58" r="3.5" fill="#0284c7" />
        {/* Ponsel */}
        <rect x="122" y="24" width="32" height="54" rx="6" fill="#ffffff" stroke="#0284c7" strokeWidth="2" />
        <rect x="127" y="32" width="22" height="34" rx="2" fill="#e0f2fe" />
      </svg>
    );
  }

  if (type === 'bluetooth') {
    return (
      <svg viewBox="0 0 180 100" className="w-full h-28" aria-hidden="true">
        <rect width="180" height="100" rx="10" fill="#f1f5f9" />
        {/* Ponsel */}
        <rect x="24" y="24" width="30" height="52" rx="5" fill="#ffffff" stroke="#2563eb" strokeWidth="2" />
        <rect x="29" y="31" width="20" height="34" rx="2" fill="#dbeafe" />
        {/* Simbol Bluetooth */}
        <path
          d="M 86 30 L 86 70 M 86 30 L 98 40 L 76 58 M 76 40 L 98 58 L 86 70"
          fill="none"
          stroke="#2563eb"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Speaker */}
        <rect x="118" y="30" width="38" height="40" rx="8" fill="#1e293b" />
        <circle cx="137" cy="50" r="11" fill="#334155" stroke="#60a5fa" strokeWidth="2" />
        <circle cx="137" cy="50" r="4" fill="#93c5fd" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 180 100" className="w-full h-28" aria-hidden="true">
      <rect width="180" height="100" rx="10" fill="#f1f5f9" />
      <circle cx="90" cy="50" r="30" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.2" />
      <ellipse cx="90" cy="50" rx="14" ry="30" fill="none" stroke="#0284c7" strokeWidth="1.6" />
      <line x1="60" y1="50" x2="120" y2="50" stroke="#0284c7" strokeWidth="1.6" />
      <line x1="65" y1="36" x2="115" y2="36" stroke="#0284c7" strokeWidth="1.4" />
      <line x1="65" y1="64" x2="115" y2="64" stroke="#0284c7" strokeWidth="1.4" />
      <circle cx="34" cy="30" r="7" fill="#059669" />
      <circle cx="146" cy="30" r="7" fill="#059669" />
      <circle cx="34" cy="70" r="7" fill="#0284c7" />
      <circle cx="146" cy="70" r="7" fill="#0284c7" />
      <line x1="41" y1="33" x2="64" y2="42" stroke="#64748b" strokeWidth="2" />
      <line x1="139" y1="33" x2="116" y2="42" stroke="#64748b" strokeWidth="2" />
      <line x1="41" y1="67" x2="64" y2="58" stroke="#64748b" strokeWidth="2" />
      <line x1="139" y1="67" x2="116" y2="58" stroke="#64748b" strokeWidth="2" />
    </svg>
  );
}

export function DeviceIllustration({ id }: { id: DeviceId }) {
  if (id === 'modem') {
    return (
      <svg viewBox="0 0 160 90" className="w-full h-24" aria-hidden="true">
        <rect width="160" height="90" rx="8" fill="#f1f5f9" />
        <rect x="34" y="34" width="92" height="28" rx="6" fill="#0f172a" />
        <circle cx="50" cy="48" r="3" fill="#34d399" />
        <circle cx="62" cy="48" r="3" fill="#38bdf8" />
        <circle cx="74" cy="48" r="3" fill="#34d399" />
        <path d="M 10 48 L 34 48" stroke="#0284c7" strokeWidth="3" strokeDasharray="4 3" />
        <path d="M 126 48 L 150 48" stroke="#059669" strokeWidth="3" />
      </svg>
    );
  }
  if (id === 'router') {
    return (
      <svg viewBox="0 0 160 90" className="w-full h-24" aria-hidden="true">
        <rect width="160" height="90" rx="8" fill="#f1f5f9" />
        <circle cx="80" cy="46" r="24" fill="#ffffff" stroke="#0284c7" strokeWidth="2.5" />
        <path d="M 80 30 L 80 62 M 64 46 L 96 46" stroke="#0284c7" strokeWidth="2.5" />
        <polygon points="80,26 75,33 85,33" fill="#0284c7" />
        <polygon points="80,66 75,59 85,59" fill="#0284c7" />
        <polygon points="60,46 67,41 67,51" fill="#0284c7" />
        <polygon points="100,46 93,41 93,51" fill="#0284c7" />
      </svg>
    );
  }
  if (id === 'switch') {
    return (
      <svg viewBox="0 0 160 90" className="w-full h-24" aria-hidden="true">
        <rect width="160" height="90" rx="8" fill="#f1f5f9" />
        <rect x="24" y="30" width="112" height="30" rx="5" fill="#1e293b" />
        <rect x="34" y="38" width="14" height="12" rx="2" fill="#38bdf8" />
        <rect x="54" y="38" width="14" height="12" rx="2" fill="#38bdf8" />
        <rect x="74" y="38" width="14" height="12" rx="2" fill="#34d399" />
        <rect x="94" y="38" width="14" height="12" rx="2" fill="#34d399" />
        <rect x="114" y="38" width="14" height="12" rx="2" fill="#94a3b8" />
      </svg>
    );
  }
  if (id === 'access_point') {
    return (
      <svg viewBox="0 0 160 90" className="w-full h-24" aria-hidden="true">
        <rect width="160" height="90" rx="8" fill="#f1f5f9" />
        <rect x="52" y="54" width="56" height="14" rx="7" fill="#ffffff" stroke="#059669" strokeWidth="2.2" />
        <circle cx="80" cy="61" r="2.5" fill="#059669" />
        <path d="M 58 40 Q 80 22 102 40" fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M 66 47 Q 80 34 94 47" fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 160 90" className="w-full h-24" aria-hidden="true">
      <rect width="160" height="90" rx="8" fill="#f1f5f9" />
      <rect x="36" y="24" width="84" height="40" rx="4" fill="#059669" />
      <rect x="48" y="32" width="24" height="18" rx="2" fill="#0f172a" />
      <rect x="110" y="34" width="16" height="20" rx="2" fill="#cbd5e1" stroke="#334155" strokeWidth="1.5" />
      <rect x="48" y="64" width="44" height="6" rx="1" fill="#f59e0b" />
    </svg>
  );
}
