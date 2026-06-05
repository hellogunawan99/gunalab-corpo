import type { CompanyInfo } from './types';

export const company: CompanyInfo = {
  name: 'Gunalab',
  foundedYear: 2018,
  tagline: 'Laboratorium inovasi teknologi untuk produk digital yang berdampak.',
  mission: [
    'Merancang dan membangun perangkat lunak yang membuat organisasi lebih lincah, manusiawi, dan berkelanjutan.',
    'Menggabungkan riset, desain, dan rekayasa untuk memecahkan masalah yang sebelumnya dianggap mustahil.',
    'Membentuk kemitraan jangka panjang yang tumbuh seiring kapabilitas klien.',
  ],
  vision: 'Menjadi mitra teknologi paling tepercaya di Asia Tenggara dalam satu dekade mendatang.',
  values: [
    {
      title: 'Inovasi Berarti',
      description:
        'Kami hanya mengejar ide yang bisa diuji dan menghasilkan nilai terukur. Eksperimen tanpa tujuan bukan budaya kami.',
      icon: 'Sparkles',
    },
    {
      title: 'Integritas Tanpa Kompromi',
      description:
        'Transparansi tentang keterbatasan, risiko, dan trade-off adalah prasyarat untuk setiap hubungan profesional kami.',
      icon: 'ShieldCheck',
    },
    {
      title: 'Kolaborasi Intensif',
      description:
        'Klien adalah co-author. Kami bekerja dengan ritme yang cepat, async-friendly, dan penuh dokumentasi.',
      icon: 'Users',
    },
    {
      title: 'Dampak Berkelanjutan',
      description:
        'Kami mengukur keberhasilan dengan outcome bisnis, bukan vanity metric. Produk harus hidup setelah peluncuran.',
      icon: 'Leaf',
    },
    {
      title: 'Keunggulan Teknis',
      description:
        'Standar kualitas kode, keamanan, dan performa adalah harga masuk. Kami menolak "cukup jadi".',
      icon: 'Wrench',
    },
  ],
  timeline: [
    {
      year: '2018',
      title: 'Gunalab berdiri di Denpasar',
      description:
        'Didirikan oleh empat engineer dan desainer yang ingin membuktikan produk dunia bisa lahir dari Indonesia.',
    },
    {
      year: '2019',
      title: 'Klien enterprise pertama',
      description:
        'Mengerjakan platform logistik regional dengan throughput 12 juta transaksi per bulan.',
    },
    {
      year: '2021',
      title: 'Pembukaan divisi AI',
      description:
        'Merekrut tim riset dan meluncurkan lini layanan computer vision serta NLP untuk sektor publik dan fintech.',
    },
    {
      year: '2023',
      title: 'Ekspansi ke Singapura & Tokyo',
      description:
        'Membuka kantor representasi dan bermitra dengan tiga perusahaan listed untuk transformasi digital.',
    },
    {
      year: '2025',
      title: '120+ proyek, 38 penghargaan',
      description:
        'Melampaui 100 proyek komersial, 38 penghargaan industri, dan 92% klien melakukan repeat engagement.',
    },
    {
      year: '2026',
      title: 'Gunalab Open Lab',
      description:
        'Meluncurkan inisiatif riset terbuka dan program fellowship untuk talenta teknik Indonesia.',
    },
  ],
  stats: [
    { value: '120+', label: 'Proyek komersial' },
    { value: '38', label: 'Penghargaan industri' },
    { value: '14', label: 'Negara klien' },
    { value: '92%', label: 'Repeat engagement' },
  ],
  address: 'Gunalab HQ — Jl. Sunset Road No. 88, Kuta, Badung, Bali 80361, Indonesia',
  phone: '+62 361 9000 8800',
  email: 'hello@gunalab.id',
  hours: 'Senin–Jumat, 09.00–18.00 WITA',
  social: [
    { name: 'LinkedIn', href: 'https://www.linkedin.com/company/gunalab' },
    { name: 'GitHub', href: 'https://github.com/gunalab' },
    { name: 'X', href: 'https://twitter.com/gunalab' },
    { name: 'Instagram', href: 'https://instagram.com/gunalab' },
    { name: 'YouTube', href: 'https://youtube.com/@gunalab' },
  ],
  mapEmbed:
    'https://www.openstreetmap.org/export/embed.html?bbox=115.165%2C-8.715%2C115.185%2C-8.700&layer=mapnik&marker=-8.7075%2C115.1750',
  mapLink: 'https://www.openstreetmap.org/?mlat=-8.7075&mlon=115.1750#map=16/-8.7075/115.1750',
  coordinates: { lat: -8.7075, lng: 115.175 },
};
