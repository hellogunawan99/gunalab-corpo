import type { Service } from './types';

export const services: Service[] = [
  {
    slug: 'platform-engineering',
    title: 'Platform Engineering',
    tagline: 'Membangun pondasi produk yang bisa berkembang tanpa rewrite.',
    icon: 'Cpu',
    description:
      'Kami merancang dan mengimplementasikan platform software yang menjadi rumah bagi seluruh produk digital Anda—dengan developer experience yang membuat tim engineering 2–3× lebih cepat.',
    specs: [
      { label: 'Arsitektur', value: 'Event-driven, modular monolith → microservices' },
      { label: 'Observabilitas', value: 'OpenTelemetry, Grafana, SLO-driven alerting' },
      { label: 'Deployment', value: 'GitOps, progressive delivery, canary otomatis' },
      { label: 'Bahasa utama', value: 'TypeScript, Go, Rust' },
    ],
    benefits: [
      'Time-to-market untuk fitur baru berkurang hingga 60%.',
      'Biaya infrastruktur rata-rata turun 28% setelah 6 bulan.',
      'Insiden produksi berkurang 70% lewat platform reliability yang matang.',
    ],
    tech: ['TypeScript', 'Node.js', 'Go', 'Kubernetes', 'PostgreSQL', 'gRPC'],
  },
  {
    slug: 'ai-ml',
    title: 'AI & Machine Learning',
    tagline: 'Solusi AI yang berakar pada data Anda, bukan demo belaka.',
    icon: 'Brain',
    description:
      'Tim riset kami mengaplikasikan Large Language Models, computer vision, dan sistem rekomendasi pada kasus nyata—dari otomasi dokumen hingga prediksi operasional.',
    specs: [
      { label: 'Modalitas', value: 'Teks, gambar, suara, tabular, time-series' },
      { label: 'Deployment', value: 'On-prem, private cloud, atau hybrid' },
      { label: 'Evaluasi', value: 'Offline + online, A/B, human-in-the-loop' },
      { label: 'Toolkit', value: 'PyTorch, Hugging Face, LangGraph, Pinecone' },
    ],
    benefits: [
      'Otomatisasi pekerjaan manual yang sebelumnya menyita 40% waktu tim.',
      'Akurasi model yang bisa diaudit dan dijelaskan ke regulator.',
      'Pipeline yang siap produksi dengan biaya inference yang terkontrol.',
    ],
    tech: ['Python', 'PyTorch', 'LangChain', 'Pinecone', 'Ray', 'Triton'],
  },
  {
    slug: 'cloud-devops',
    title: 'Cloud & DevOps',
    tagline: 'Infrastruktur yang menjadi kekuatan, bukan penghambat.',
    icon: 'Cloud',
    description:
      'Kami memigrasikan, memodernisasi, dan mengotomasi infrastruktur Anda di AWS, GCP, atau Azure—dengan keamanan dan kepatuhan sebagai default.',
    specs: [
      { label: 'Multi-cloud', value: 'AWS, GCP, Azure, OCI' },
      { label: 'IaC', value: 'Terraform, Pulumi, Crossplane' },
      { label: 'Keamanan', value: 'SOC 2, ISO 27001 ready' },
      { label: 'FinOps', value: 'Cost guardrail & unit-economics dashboard' },
    ],
    benefits: [
      'Onboarding environment baru dalam hitungan jam, bukan minggu.',
      'Skalabilitas elastis yang menahan lonjakan 10× tanpa campur tangan manual.',
      'Audit kepatuhan berjalan paralel dengan pengembangan fitur.',
    ],
    tech: ['Terraform', 'Pulumi', 'Argo CD', 'Crossplane', 'Datadog', 'Vault'],
  },
  {
    slug: 'product-design',
    title: 'Product & Design',
    tagline: 'Desain yang bukan kosmetik—desain yang menggerakkan metrik.',
    icon: 'PenTool',
    description:
      'Kami menggabungkan product discovery, desain antarmuka, dan design system untuk membuat produk yang disukai pengguna dan tahan lama.',
    specs: [
      { label: 'Metodologi', value: 'Dual-track Agile, Continuous Discovery' },
      { label: 'Artefak', value: 'Research repo, design system, prototype Hi-Fi' },
      { label: 'Aksesibilitas', value: 'WCAG 2.2 AA sebagai standar minimum' },
      { label: 'Pengukuran', value: 'HEART, North Star Metric, experimentation' },
    ],
    benefits: [
      'Keputusan produk berbasis data kualitatif dan kuantitatif.',
      'Design system yang menghemat 35% jam kerja desain tim internal.',
      'Tingkat konversi dan retensi yang terukur sebelum maupun sesudah rilis.',
    ],
    tech: ['Figma', 'Maze', 'Dovetail', 'Storybook', 'Framer', 'Hotjar'],
  },
  {
    slug: 'data-analytics',
    title: 'Data & Analytics',
    tagline: 'Dari data mentah menjadi keputusan yang terukur dampaknya.',
    icon: 'BarChart3',
    description:
      'Membangun data warehouse modern, pipeline ETL/ELT, dan dashboard yang dapat dipercaya oleh董事会 hingga tim operasional.',
    specs: [
      { label: 'Arsitektur', value: 'Lakehouse, streaming + batch' },
      { label: 'Modeling', value: 'dbt, Data Vault, dimensional' },
      { label: 'Visualisasi', value: 'Looker, Metabase, Superset' },
      { label: 'Governance', value: 'Lineage, katalog, akses berbasis peran' },
    ],
    benefits: [
      'Satu sumber kebenaran untuk metrik lintas fungsi.',
      'Pengambilan keputusan yang lebih cepat dengan self-service analytics.',
      'Kepatuhan terhadap privasi data (PDPA, GDPR) yang melekat pada desain.',
    ],
    tech: ['Snowflake', 'BigQuery', 'dbt', 'Airflow', 'Kafka', 'Fivetran'],
  },
  {
    slug: 'cybersecurity',
    title: 'Cybersecurity',
    tagline: 'Pertahanan yang dirancang sejak baris kode pertama.',
    icon: 'ShieldCheck',
    description:
      'Layanan keamanan end-to-end: threat modeling, security testing, DevSecOps pipeline, dan respon insiden untuk organisasi yang tidak bisa menanggung risiko kebocoran data.',
    specs: [
      { label: 'Assessment', value: 'Threat modeling, penetration test, code review' },
      { label: 'DevSecOps', value: 'SAST/DAST/SCA pada setiap PR' },
      { label: 'Monitoring', value: 'SIEM 24/7, UEBA, threat intel' },
      { label: 'Compliance', value: 'ISO 27001, SOC 2, PCI DSS' },
    ],
    benefits: [
      'Kerentanan kritis ditemukan sebelum mencapai produksi.',
      'Waktu deteksi insiden rata-rata di bawah 7 menit.',
      'Kesiapan audit yang tidak lagi menjadi proyek dadakan.',
    ],
    tech: ['Snyk', 'Semgrep', 'Burp', 'Splunk', 'Wazuh', 'HashiCorp Vault'],
  },
];
