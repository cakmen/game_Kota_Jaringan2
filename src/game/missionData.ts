export type ConnectionTypeId = 'kabel' | 'wifi' | 'bluetooth' | 'internet';

export interface ConnectionConcept {
  id: ConnectionTypeId;
  title: string;
  shortTag: string;
  description: string;
  example: string;
}

export interface ConnectionScenario {
  id: string;
  location: string;
  situation: string;
  options: { id: ConnectionTypeId; label: string }[];
  correctId: ConnectionTypeId;
  correctExplanation: string;
  wrongExplanation: string;
}

export type DeviceId = 'modem' | 'router' | 'switch' | 'access_point' | 'nic';

export interface NetworkDevice {
  id: DeviceId;
  name: string;
  subtitle: string;
  description: string;
  analogy: string;
  matchSituation: string;
}

export const CONNECTION_CONCEPTS: ConnectionConcept[] = [
  {
    id: 'kabel',
    title: 'Koneksi Kabel',
    shortTag: 'Fisik & Stabil',
    description:
      'Perangkat dihubungkan secara langsung menggunakan kabel jaringan (seperti kabel UTP atau fiber optik). Cocok untuk komputer meja atau laboratorium sekolah karena sinyalnya stabil.',
    example: 'Contoh: Komputer di laboratorium TIK sekolah terhubung ke switch memakai kabel LAN.',
  },
  {
    id: 'wifi',
    title: 'Wi-Fi',
    shortTag: 'Nirkabel Lokal',
    description:
      'Cara menghubungkan perangkat ke jaringan lokal tanpa kabel menggunakan gelombang radio. Praktis untuk laptop, tablet, dan ponsel.',
    example: 'Contoh: Laptop murid terhubung ke jaringan ruang kelas melalui Access Point Wi-Fi.',
  },
  {
    id: 'bluetooth',
    title: 'Bluetooth',
    shortTag: 'Jarak Dekat',
    description:
      'Koneksi nirkabel jarak sangat dekat (biasanya sekitar 1–10 meter) untuk menghubungkan dua perangkat secara langsung tanpa perlu jaringan besar.',
    example: 'Contoh: Ponsel mengirim foto ke laptop teman di sebelah atau menyambung ke speaker.',
  },
  {
    id: 'internet',
    title: 'Internet',
    shortTag: 'Jaringan Global',
    description:
      'Jaringan sangat luas yang menghubungkan jutaan jaringan komputer dan perangkat di seluruh dunia agar bisa saling bertukar informasi.',
    example: 'Contoh: Mengakses situs belajar online, mencari materi di perpustakaan digital, atau mengirim surel.',
  },
];

export const CONNECTION_SCENARIOS: ConnectionScenario[] = [
  {
    id: 'scenario-1',
    location: 'Lab Komputer Sekolah',
    situation:
      'Ibu Guru meminta 20 komputer meja di laboratorium dihubungkan ke jaringan lokal agar koneksinya stabil dan tidak mudah terputus saat ujian.',
    options: [
      { id: 'kabel', label: 'Koneksi Kabel' },
      { id: 'wifi', label: 'Wi-Fi' },
      { id: 'bluetooth', label: 'Bluetooth' },
    ],
    correctId: 'kabel',
    correctExplanation:
      'Tepat! Koneksi kabel membuat komputer meja di laboratorium terhubung lebih stabil dan tidak terpengaruh gangguan sinyal nirkabel.',
    wrongExplanation:
      'Kurang tepat. Untuk komputer meja yang posisinya tetap di laboratorium, koneksi kabel lebih stabil dibandingkan Wi-Fi maupun Bluetooth yang jaraknya terbatas.',
  },
  {
    id: 'scenario-2',
    location: 'Perpustakaan Kota',
    situation:
      'Dina membawa ponsel dan tablet ke ruang baca perpustakaan dan ingin tersambung ke jaringan sekolah tanpa menarik kabel ke meja baca.',
    options: [
      { id: 'kabel', label: 'Koneksi Kabel' },
      { id: 'wifi', label: 'Wi-Fi' },
      { id: 'bluetooth', label: 'Bluetooth' },
    ],
    correctId: 'wifi',
    correctExplanation:
      'Benar! Wi-Fi memungkinkan ponsel dan tablet terhubung ke jaringan lokal perpustakaan secara nirkabel dan bebas bergerak.',
    wrongExplanation:
      'Belum tepat. Ponsel dan tablet di ruang baca lebih cocok memakai Wi-Fi untuk terhubung ke jaringan lokal secara nirkabel, bukan kabel atau Bluetooth.',
  },
  {
    id: 'scenario-3',
    location: 'Ruang Musik & Rumah',
    situation:
      'Bima ingin memutar rekaman suara tugas sekolah dari ponselnya ke speaker portabel yang berada tepat di samping meja belajar.',
    options: [
      { id: 'kabel', label: 'Koneksi Kabel' },
      { id: 'wifi', label: 'Wi-Fi' },
      { id: 'bluetooth', label: 'Bluetooth' },
    ],
    correctId: 'bluetooth',
    correctExplanation:
      'Betul! Bluetooth dirancang khusus untuk koneksi nirkabel jarak dekat antarperangkat, seperti ponsel ke speaker atau earphone.',
    wrongExplanation:
      'Kurang sesuai. Untuk menyambungkan ponsel dengan speaker di jarak dekat secara langsung tanpa jaringan, pilihan terbaik adalah Bluetooth.',
  },
];

export const NETWORK_DEVICES: NetworkDevice[] = [
  {
    id: 'modem',
    name: 'Modem',
    subtitle: 'Gerbang ke Penyedia Internet',
    description:
      'Menghubungkan jaringan rumah atau sekolah dengan layanan koneksi dari penyedia jasa internet (ISP) sehingga akses internet bisa masuk.',
    analogy: 'Ibarat pintu gerbang utama kota menuju jalan raya dunia luar.',
    matchSituation: 'Menghubungkan jaringan gedung dengan layanan dari penyedia internet (ISP).',
  },
  {
    id: 'router',
    name: 'Router',
    subtitle: 'Pengarah Lalu Lintas Data',
    description:
      'Mengarahkan lalu lintas paket data antarjaringan yang berbeda agar setiap informasi sampai ke tujuan yang tepat.',
    analogy: 'Ibarat pengatur lalu lintas di persimpangan jalan utama kota.',
    matchSituation: 'Mengarahkan lalu lintas data antarjaringan agar sampai ke tujuan.',
  },
  {
    id: 'switch',
    name: 'Switch',
    subtitle: 'Penghubung Jaringan Lokal',
    description:
      'Menghubungkan beberapa komputer atau perangkat dalam satu jaringan lokal (LAN) menggunakan kabel jaringan.',
    analogy: 'Ibarat terminal cabang yang menyambungkan banyak komputer di satu ruangan.',
    matchSituation: 'Menghubungkan banyak komputer di satu ruangan dalam jaringan lokal.',
  },
  {
    id: 'access_point',
    name: 'Access Point',
    subtitle: 'Pemancar Koneksi Wi-Fi',
    description:
      'Menyediakan titik akses Wi-Fi agar laptop, ponsel, dan tablet bisa bergabung ke jaringan kabel secara nirkabel.',
    analogy: 'Ibarat menara pemancar sinyal nirkabel di dalam sekolah atau kantor.',
    matchSituation: 'Menyediakan sinyal Wi-Fi agar ponsel dan laptop dapat masuk ke jaringan.',
  },
  {
    id: 'nic',
    name: 'Kartu Jaringan (NIC)',
    subtitle: 'Komponen di Dalam Perangkat',
    description:
      'Komponen di dalam komputer atau ponsel yang membantu perangkat tersebut terhubung ke jaringan kabel maupun nirkabel.',
    analogy: 'Ibarat port atau antena khusus pada kendaraan agar bisa masuk ke jalan kota.',
    matchSituation: 'Komponen di dalam komputer/ponsel yang membantunya terhubung ke jaringan.',
  },
];

export const MISSION_SUMMARY_POINTS = [
  {
    title: 'Pengertian Jaringan & Koneksi',
    body: 'Jaringan memungkinkan perangkat saling terhubung untuk bertukar data. Kita bisa memilih koneksi kabel (stabil), Wi-Fi (nirkabel lokal), atau Bluetooth (jarak dekat).',
  },
  {
    title: 'Wi-Fi Tidak Sama dengan Internet',
    body: 'Wi-Fi hanya menghubungkan perangkatmu ke jaringan lokal. Tanpa sambungan aktif dari modem ke penyedia internet, Wi-Fi tetap menyala tetapi internet belum tentu tersedia.',
  },
  {
    title: 'Peran 5 Perangkat Utama',
    body: 'Modem menghubungkan ke penyedia internet, Router mengarahkan data antarjaringan, Switch menyambungkan perangkat lokal, Access Point memancarkan Wi-Fi, dan NIC ada di dalam perangkat.',
  },
];
