import type { Insight } from './types';

export const insights: Insight[] = [
  {
    slug: 'agentic-ai-2026',
    title: 'Agentic AI: Peluang dan Jebakan Untuk Perusahaan Indonesia',
    excerpt:
      'Framework untuk menilai apakah workflow Anda siap diotomasi oleh agen AI—dan tanda-tanda bahwa Anda belum siap.',
    category: 'tren',
    author: {
      name: 'Rama Adiputra',
      role: 'Head of AI Research',
      avatar: 'rama',
    },
    publishedAt: '2026-05-12',
    cover: 'agentic-cover',
    accent: 'from-cyan-500/40 to-violet-500/30',
    readingMinutes: 9,
    body: [
      'Agentic AI dipuji sebagai revolusi berikutnya. Namun 60% pilot gagal di tahun pertama karena organisasi melompat dari demo ke produksi tanpa fondasi yang tepat.',
      'Kami merangkum tiga prasyarat yang harus Anda penuhi: data deterministik untuk keputusan, observability end-to-end pada proses, dan accountability chain yang jelas.',
      'Pelajari checklist tujuh poin dan tiga red flag yang sering kami temukan di lapangan.',
    ],
  },
  {
    slug: 'platform-engineering-roi',
    title: 'Mengukur ROI Platform Engineering Tanpa Angka Ajaib',
    excerpt:
      'Cara menghitung dampak platform engineering terhadap lead time, change failure rate, dan kebahagiaan developer.',
    category: 'panduan',
    author: {
      name: 'Kirana Widya',
      role: 'Principal Platform Engineer',
      avatar: 'kirana',
    },
    publishedAt: '2026-04-28',
    cover: 'platform-cover',
    accent: 'from-lime-500/40 to-cyan-500/30',
    readingMinutes: 7,
    body: [
      'Platform engineering sering dijual dengan jargon seperti "developer experience". Angka seperti DORA dan SPACE memberi kita bahasa yang lebih presisi.',
      'Artikel ini membahas metrik mana yang benar-benar prediktif, dan bagaimana cara menghindari local optimum yang menyesatkan.',
    ],
  },
  {
    slug: 'riset-bahasa-nusantara',
    title: 'Studi Internal: Benchmark LLM untuk Bahasa Daerah',
    excerpt:
      'Hasil benchmark 14 model terhadap 9 bahasa daerah Indonesia—dan implikasinya untuk produk inklusif.',
    category: 'riset',
    author: {
      name: 'Sari Mahendra',
      role: 'Research Engineer',
      avatar: 'sari',
    },
    publishedAt: '2026-04-05',
    cover: 'bahasa-cover',
    accent: 'from-amber-500/40 to-cyan-500/30',
    readingMinutes: 12,
    body: [
      'Kami mengevaluasi 14 LLM open dan proprietary pada benchmark lokal untuk bahasa Jawa, Sunda, Minang, dan lima bahasa lainnya.',
      'Temuan: gap terbesar ada pada bahasa dengan sumber tertulis minim, bukan pada bahasa besar. Ini adalah peluang sekaligus peringatan.',
    ],
  },
  {
    slug: 'secure-by-design',
    title: 'Secure-by-Design: Memindahkan Keamanan ke Arsitektur',
    excerpt:
      'Bagaimana menulis threat model dalam 90 menit, dan mengapa itu investasi terbaik yang bisa dilakukan tim Anda.',
    category: 'panduan',
    author: {
      name: 'Doni Hartawan',
      role: 'Director of Security',
      avatar: 'doni',
    },
    publishedAt: '2026-03-22',
    cover: 'security-cover',
    accent: 'from-rose-500/40 to-violet-500/30',
    readingMinutes: 6,
    body: [
      'Threat modeling bukan ritual compliance—ia adalah cara paling murah untuk menemukan kelemahan mahal.',
      'Template ringan ini bisa digunakan di awal sprint dan sudah menyelamatkan klien kami dari tiga breach potensial tahun lalu.',
    ],
  },
  {
    slug: 'design-system-debt',
    title: 'Design System Debt: Tanda-Tanda Anda Perlu Refactor',
    excerpt:
      'Gejala halus yang menandakan design system Anda diam-diam memperlambat tim, dan cara membalik keadaan.',
    category: 'tren',
    author: {
      name: 'Anindya Pradipta',
      role: 'Design Systems Lead',
      avatar: 'anindya',
    },
    publishedAt: '2026-03-08',
    cover: 'design-cover',
    accent: 'from-violet-500/40 to-cyan-500/30',
    readingMinutes: 5,
    body: [
      'Design system yang baik seharusnya mempercepat, bukan menambah tiket. Kami merangkum tujuh sinyal bahaya dari 14 audit yang kami lakukan tahun ini.',
    ],
  },
  {
    slug: 'cloud-cost-control',
    title: 'FinOps untuk Tim Engineering, Bukan Hanya Finance',
    excerpt:
      'Prinsip "you build it, you run it" hanya bekerja bila ongkos menjadi sinyal yang engineer pahami.',
    category: 'panduan',
    author: {
      name: 'Yoga Pratama',
      role: 'Staff SRE',
      avatar: 'yoga',
    },
    publishedAt: '2026-02-20',
    cover: 'finops-cover',
    accent: 'from-cyan-500/40 to-lime-500/30',
    readingMinutes: 8,
    body: [
      'Tanpa atribusi biaya ke unit ekonomi yang jelas, tagihan cloud hanyalah angka abstrak. Pelajari cara membuat unit-economics dashboard yang dipakai setiap hari.',
    ],
  },
];
