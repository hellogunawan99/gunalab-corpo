import type { Project } from './types';

export const projects: Project[] = [
  {
    slug: 'loka-logistik',
    client: 'Loka Logistik Nusantara',
    title: 'Platform Logistik Multi-Moda Nasional',
    summary:
      'Membangun ulang platform pelacakan dan dispatch untuk armada 14.000 kendaraan di 32 provinsi.',
    industry: 'Logistik & Supply Chain',
    category: 'cloud',
    cover: 'loka-cover',
    accent: 'from-cyan-500/40 to-violet-500/30',
    results: [
      { metric: 'Peningkatan visibilitas armada', value: '+74%' },
      { metric: 'Pengurangan idle time', value: '−41%' },
      { metric: 'Throughput transaksi', value: '12 jt/bln' },
    ],
    testimonial: {
      quote:
        'Gunalab tidak hanya menulis kode, mereka menantang asumsi kami. Hasilnya melampaui ekspektasi.',
      author: 'Putri Mahesa',
      role: 'CTO, Loka Logistik',
    },
    body: [
      'Tantangan: sistem lama berbasis batch processing menyebabkan data telat hingga 6 jam, membuat keputusan dispatch menjadi reaktif.',
      'Pendekatan: arsitektur event-driven dengan Kafka, deployment ke Kubernetes, dan dashboard observabilitas real-time untuk 14.000 kendaraan.',
      'Hasil: visibilitas armada mendekati 100%, waktu idle turun 41%, dan dispatcher dapat membuat keputusan dalam hitungan detik, bukan jam.',
    ],
  },
  {
    slug: 'artha-kredit',
    client: 'Artha Kredit Plus',
    title: 'Sistem Penilaian Kredit Berbasis AI',
    summary:
      'Model machine learning untuk menilai kelayakan kredit UMKM dengan Explainable AI.',
    industry: 'Fintech',
    category: 'ai',
    cover: 'artha-cover',
    accent: 'from-lime-500/40 to-cyan-500/30',
    results: [
      { metric: 'Approval time', value: '14 hari → 6 menit' },
      { metric: 'Tingkat default', value: '−23%' },
      { metric: 'AUC model', value: '0.91' },
    ],
    testimonial: {
      quote:
        'Model mereka tidak hanya akurat—ia bisa dijelaskan ke regulator. Itu yang membuat kami tenang.',
      author: 'Bambang Wirajaya',
      role: 'Direktur Risiko',
    },
    body: [
      'Tantangan: proses underwriting UMKM membutuhkan 14 hari dan 60% data tidak terstruktur, menghambat inklusi keuangan.',
      'Pendekatan: pipeline ML end-to-end dengan feature store, SHAP untuk interpretabilitas, dan validasi regulator-friendly.',
      'Hasil: keputusan kredit dalam 6 menit dengan tingkat default turun 23%, sambil tetap memenuhi требования OJK.',
    ],
  },
  {
    slug: 'padi-pertanian',
    client: 'Padi Nusantara Cooperative',
    title: 'Platform IoT untuk Pertanian Presisi',
    summary:
      'Sensor tanah dan cuaca yang terhubung ke dashboard analitik untuk 8.000 petani kecil.',
    industry: 'Agrikultur',
    category: 'iot',
    cover: 'padi-cover',
    accent: 'from-lime-500/40 to-emerald-500/30',
    results: [
      { metric: 'Hasil panen', value: '+28%' },
      { metric: 'Penggunaan air', value: '−34%' },
      { metric: 'Petani aktif', value: '8.400' },
    ],
    body: [
      'Tantangan: petani kecil tidak memiliki akses data real-time untuk mengoptimalkan penggunaan air dan pupuk.',
      'Pendekatan: sensor IoT low-power (LoRaWAN), edge computing on-device, dan dashboard mobile-first multibahasa.',
      'Hasil: rata-rata hasil panen naik 28% dan penggunaan air turun 34% untuk 8.400 petani di Jawa dan Sumatera.',
    ],
  },
  {
    slug: 'senada-pemerintah',
    client: 'Kementerian Investasi',
    title: 'Portal Layanan Perizinan Terintegrasi',
    summary:
      'Platform perizinan online yang menyatukan 47 layanan dari 12 kementerian.',
    industry: 'Sektor Publik',
    category: 'web',
    cover: 'senada-cover',
    accent: 'from-violet-500/40 to-cyan-500/30',
    results: [
      { metric: 'Waktu rata-rata izin', value: '21 hari → 3 hari' },
      { metric: 'NPS warga', value: '+48 poin' },
      { metric: 'Penghematan biaya', value: 'Rp 2,1 T / tahun' },
    ],
    body: [
      'Tantangan: birokrasi perizinan terfragmentasi di 12 sistem berbeda, menyebabkan friction bagi pelaku usaha.',
      'Pendekatan: arsitektur microservices dengan API gateway, SSO nasional, dan observability stack sesuai стандарт gobierno.',
      'Hasil: rata-rata waktu penerbitan izin turun dari 21 hari menjadi 3 hari, dengan penghematan makro Rp 2,1 triliun per tahun.',
    ],
  },
  {
    slug: 'medika-rs',
    client: 'Medika Hospital Group',
    title: 'Rekam Medis Elektronik & Telemedis',
    summary:
      'Sistem rekam medis elektronik yang compliant dengan regulasi dan mengintegrasikan telemedis.',
    industry: 'Kesehatan',
    category: 'mobile',
    cover: 'medika-cover',
    accent: 'from-cyan-500/40 to-rose-500/30',
    results: [
      { metric: 'Waktu admisi', value: '−65%' },
      { metric: 'Kepuasan pasien', value: '+22%' },
      { metric: 'Konsultasi daring', value: '4.200 / hari' },
    ],
    body: [
      'Tantangan: 18 rumah sakit dengan sistem heterogen menyulitkan pertukaran data pasien dan klaim BPJS.',
      'Pendekatan: standarisasi ke FHIR, integrasi dengan SATUSEHAT, dan aplikasi mobile untuk konsultasi daring.',
      'Hasil: admisi turun drastis, 4.200 konsultasi daring per hari, dan rekam medis aman dengan audit penuh.',
    ],
  },
  {
    slug: 'belajar-id',
    client: 'Belajar.id Foundation',
    title: 'Platform Pembelajaran Adaptif',
    summary:
      'Sistem pembelajaran yang mempersonalisasi konten untuk 1,2 juta siswa sekolah dasar.',
    industry: 'Edutech',
    category: 'ai',
    cover: 'belajar-cover',
    accent: 'from-cyan-500/40 to-amber-500/30',
    results: [
      { metric: 'Aktif belajar mingguan', value: '78%' },
      { metric: 'Peningkatan nilai', value: '+0,8 sd' },
      { metric: 'Konten terlokalisasi', value: '34 provinsi' },
    ],
    body: [
      'Tantangan: menciptakan pengalaman belajar yang relevan untuk siswa dengan kualitas koneksi dan perangkat yang sangat bervariasi.',
      'Pendekatan: arsitektur offline-first, model adaptif berbasis Bayesian Knowledge Tracing, dan konten multibahasa daerah.',
      'Hasil: 78% siswa aktif mingguan di 34 provinsi, dengan peningkatan skor rata-rata 0,8 standar deviasi.',
    ],
  },
];

export const projectCategories = [
  { id: 'all', label: 'Semua' },
  { id: 'web', label: 'Web Platform' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'ai', label: 'AI & ML' },
  { id: 'cloud', label: 'Cloud' },
  { id: 'iot', label: 'IoT' },
] as const;
