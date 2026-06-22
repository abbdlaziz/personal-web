// Bilingual content. Each translatable value is { en, id }.
// Helper: L(value, lang) -> string for the active language.
export const L = (v, lang) => (typeof v === 'object' && v !== null ? v[lang] : v)

export const ui = {
  nav: {
    about: { en: 'About', id: 'Tentang' },
    experience: { en: 'Experience', id: 'Pengalaman' },
    skills: { en: 'Skills', id: 'Keahlian' },
    education: { en: 'Education', id: 'Pendidikan' },
    contact: { en: 'Contact', id: 'Kontak' },
  },
  hero: {
    eyebrow: { en: "Hi, I'm", id: 'Halo, saya' },
    tagline: {
      en: 'I design and build scalable, high-performance web applications — leading projects from concept to deployment with Angular, Java, .NET, and Go.',
      id: 'Saya merancang dan membangun aplikasi web yang scalable dan high-performance — memimpin proyek dari konsep hingga deployment dengan Angular, Java, .NET, dan Go.',
    },
    ctaPrimary: { en: 'Get in Touch', id: 'Hubungi Saya' },
    ctaGhost: { en: 'View Experience', id: 'Lihat Pengalaman' },
    stats: [
      { value: 7, label: { en: 'Years Experience', id: 'Tahun Pengalaman' } },
      { value: 10, label: { en: 'Large-scale Projects', id: 'Proyek Skala Besar' } },
      { value: 4, label: { en: 'Companies', id: 'Perusahaan' } },
    ],
  },
  about: {
    title: { en: 'About Me', id: 'Tentang Saya' },
    p1: {
      en: 'I began my journey as a software engineer in 2019, focusing on web application development — especially on the backend. I am conscientious, hard-working, and pay close attention to detail.',
      id: 'Saya memulai perjalanan sebagai software engineer pada 2019, berfokus pada pengembangan aplikasi web — khususnya di sisi backend. Saya seorang yang teliti, pekerja keras, dan memperhatikan detail.',
    },
    p2: {
      en: 'Currently as a Senior Software Engineer, I specialize in designing and implementing scalable, high-performance web applications. My role involves leading projects across the entire software development lifecycle — from concept to deployment — ensuring robust and state-of-the-art solutions.',
      id: 'Saat ini sebagai Senior Software Engineer, saya berspesialisasi dalam merancang dan mengimplementasikan aplikasi web yang scalable dan high-performance. Peran saya mencakup memimpin proyek di seluruh fase software development lifecycle — dari konsep hingga deployment — untuk memastikan solusi yang robust dan modern.',
    },
    highlights: [
      { en: 'Flexible & quick learner — fast to master new technologies', id: 'Fleksibel & quick learner — cepat menguasai teknologi baru' },
      { en: 'Successful in both team and self-directed settings', id: 'Sukses bekerja dalam tim maupun mandiri' },
      { en: 'Communicates well with people from diverse backgrounds', id: 'Komunikatif dengan latar belakang yang beragam' },
    ],
    focusTitle: { en: 'Areas of Focus', id: 'Fokus Keahlian' },
    focus: [
      { label: { en: 'Frontend', id: 'Frontend' }, value: 90 },
      { label: { en: 'Backend', id: 'Backend' }, value: 95 },
      { label: { en: 'Cloud & DevOps', id: 'Cloud & DevOps' }, value: 85 },
      { label: { en: 'System Integration', id: 'Integrasi Sistem' }, value: 88 },
    ],
  },
  sections: {
    experience: { en: 'Professional Experience', id: 'Pengalaman Profesional' },
    skills: { en: 'Skills & Technologies', id: 'Keahlian & Teknologi' },
    education: { en: 'Education & Languages', id: 'Pendidikan & Bahasa' },
    contact: { en: "Let's Connect", id: 'Mari Terhubung' },
  },
  contact: {
    sub: {
      en: 'Open to opportunities & collaboration. Feel free to reach out.',
      id: 'Terbuka untuk peluang & kolaborasi. Jangan ragu menghubungi saya.',
    },
    phoneLabel: { en: 'Phone', id: 'Telepon' },
    locationLabel: { en: 'Location', id: 'Lokasi' },
  },
  footerNote: { en: 'Built with React, Vite & Tailwind CSS.', id: 'Dibuat dengan React, Vite & Tailwind CSS.' },
}

export const experiences = [
  {
    role: 'Senior Developer',
    company: 'Ministry of Finance Indonesia',
    date: { en: 'Jan 2023 — Jan 2026', id: 'Jan 2023 — Jan 2026' },
    projects: [
      {
        title: 'Portal Satu Data',
        stack: 'Angular 17 & .NET',
        desc: {
          en: 'A national-scale web platform to integrate & centralize data across all Ministry of Finance systems, plus secure data exchange between ministries across Indonesia.',
          id: 'Platform web skala nasional untuk mengintegrasikan & memusatkan data di seluruh sistem Kementerian Keuangan, serta pertukaran data antar-kementerian di Indonesia.',
        },
        points: [
          { en: 'Built enterprise web applications with Angular 17 & .NET', id: 'Membangun aplikasi web enterprise dengan Angular 17 & .NET' },
          { en: 'Modular & reusable Angular components based on Figma designs', id: 'Komponen Angular modular & reusable berbasis desain Figma' },
          { en: 'Global HTTP interceptors for authentication & error handling', id: 'Global HTTP interceptor untuk autentikasi & error handling' },
          { en: 'Global state management using Angular Signals', id: 'State management global menggunakan Angular Signals' },
          { en: 'Containerized deployment with Docker & Kubernetes on Azure', id: 'Deployment containerized dengan Docker & Kubernetes di Azure' },
          { en: 'CI/CD pipelines with Azure DevOps', id: 'CI/CD pipeline dengan Azure DevOps' },
        ],
      },
      {
        title: 'EIS — Executive Information System',
        stack: 'Angular',
        desc: {
          en: 'An Angular-based executive dashboard delivering real-time & analytical insights to support strategic decision-making.',
          id: 'Dashboard eksekutif berbasis Angular untuk insight real-time & analitis guna mendukung pengambilan keputusan strategis.',
        },
        points: [
          { en: 'Executive dashboards & modular reusable UI components', id: 'Dashboard eksekutif & komponen UI modular reusable' },
          { en: 'Backend API integration for analytics & reporting', id: 'Integrasi API backend untuk analitik & reporting' },
          { en: 'Role-based access control & performance optimization', id: 'Role-based access control & optimasi performa' },
        ],
      },
    ],
  },
  {
    role: 'Senior Software Engineer',
    company: 'Axiata Digital Labs',
    date: { en: 'Sep 2021 — Dec 2025', id: 'Sep 2021 — Des 2025' },
    projects: [
      {
        title: 'Enterprise Product Catalog',
        stack: 'Angular 17 & Java (Spring Boot)',
        desc: {
          en: "A web application to manage XL's entire product portfolio (telco & non-telco), built on AWS, Docker, & Kubernetes infrastructure.",
          id: 'Aplikasi web untuk mengelola seluruh portofolio produk (telco & non-telco) XL, dengan infrastruktur AWS, Docker, & Kubernetes.',
        },
        points: [
          { en: 'Built applications from scratch with Angular 17 & Java', id: 'Membangun aplikasi dari awal dengan Angular 17 & Java' },
          { en: 'Reusable & modular components per Figma, global interceptors', id: 'Komponen reusable & modular sesuai Figma, interceptor global' },
          { en: 'Automated product configuration with Camunda workflow', id: 'Otomasi konfigurasi produk dengan Camunda workflow' },
          { en: 'AWS setup & Kubernetes deployment via GitLab Pipeline', id: 'Setup AWS & deploy Kubernetes via GitLab Pipeline' },
        ],
      },
      {
        title: 'MyXL Ultimate',
        stack: 'Java (Spring Boot) & Go',
        desc: {
          en: 'A multi-platform Chat Bot for MyXL to enhance customer experience in real time across web, mobile, & messaging apps.',
          id: 'Chat Bot multi-platform untuk MyXL guna meningkatkan customer experience secara real-time di web, mobile, & messaging apps.',
        },
        points: [
          { en: 'Developed services with Java & Go', id: 'Mengembangkan service dengan Java & Go' },
          { en: 'Built APIs for the Chatbot Customer Experience project', id: 'Membuat API untuk Chatbot Customer Experience' },
          { en: 'Bug-fixing & maintenance of existing services', id: 'Bugfixing & maintenance service existing' },
        ],
      },
      {
        title: 'Axis × Vidio & Netflix',
        stack: 'Java (Spring Boot)',
        desc: {
          en: 'An integration service syncing content & services between Axis and streaming platforms (Vidio, Netflix, Prime Video) — subscriptions, content access, & billing.',
          id: 'Service integrasi yang menyinkronkan konten & layanan antara Axis dan platform streaming (Vidio, Netflix, Prime Video) — subscription, akses konten, & billing.',
        },
        points: [
          { en: 'Integration APIs for Vidio, Netflix, Prime Video subscriptions', id: 'API integrasi subscription Vidio, Netflix, Prime Video' },
          { en: 'Database management with PostgreSQL & production support', id: 'Manajemen database dengan PostgreSQL & production support' },
          { en: 'Message brokering with Solace & Kafka', id: 'Message broker dengan Solace & Kafka' },
        ],
      },
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Jati Piranti Solution',
    date: { en: 'Apr 2019 — Apr 2021', id: 'Apr 2019 — Apr 2021' },
    projects: [
      {
        title: 'Avantrade BCA',
        stack: 'Java',
        desc: {
          en: 'A comprehensive financial management platform for banking institutions — assets, liabilities, investment portfolios, real-time analytics, & regulatory compliance.',
          id: 'Platform manajemen keuangan komprehensif untuk institusi perbankan — aset, liabilitas, portofolio investasi, analitik real-time, & kepatuhan regulasi.',
        },
        points: [
          { en: 'Customer management & centralized transaction handling', id: 'Customer management & transaction handling terpusat' },
          { en: 'Back-office automation: payment, settlement, corporate actions', id: 'Otomasi back-office: payment, settlement, corporate actions' },
          { en: 'Sales monitoring, mobile sales support, & compliance', id: 'Sales monitoring, mobile sales support, & compliance' },
        ],
      },
      {
        title: 'Caready',
        stack: 'Angular 7 & Java (Spring Boot)',
        desc: {
          en: 'An auction system with 3 applications: FrontOffice, BackOffice (CMS), and Web Conductor to manage & run auctions.',
          id: 'Sistem lelang (auction) dengan 3 aplikasi: FrontOffice, BackOffice (CMS), dan Web Conductor untuk mengelola & menjalankan lelang.',
        },
        points: [
          { en: 'Built applications from scratch with Java & Angular 7', id: 'Membangun aplikasi dari awal dengan Java & Angular 7' },
          { en: 'Modular concept pattern in the Angular project', id: 'Pola modular concept di proyek Angular' },
          { en: 'Built Services & APIs with Java', id: 'Membuat Service & API dengan Java' },
        ],
      },
    ],
  },
  {
    role: 'Product Owner',
    company: 'XPRIVATE — Learn Management System',
    date: { en: 'Apr 2021 — Jul 2021', id: 'Apr 2021 — Jul 2021' },
    projects: [
      {
        title: 'Learn Management System',
        stack: 'Angular & Java',
        desc: {
          en: 'An online tutoring website to help & support partner companies.',
          id: 'Website tutoring online untuk membantu & mendukung perusahaan rekan.',
        },
        points: [
          { en: 'Built APIs for the LMS project & feature offerings', id: 'Membuat API untuk proyek LMS & feature offering' },
          { en: 'Developed BackOffice, FrontOffice, & PWA app with Angular', id: 'Mengembangkan BackOffice, FrontOffice, & aplikasi PWA dengan Angular' },
          { en: 'Designed business flow & PostgreSQL database schemas', id: 'Merancang business flow & database schema PostgreSQL' },
          { en: 'Managed the application development team', id: 'Mengelola tim pengembangan aplikasi' },
        ],
      },
    ],
  },
]

export const skillGroups = [
  {
    title: { en: 'Languages', id: 'Bahasa Pemrograman' },
    icon: 'code',
    items: ['Java (OOP)', 'Go', 'Python', '.NET / C#', 'HTML'],
  },
  {
    title: { en: 'Frameworks & Frontend', id: 'Framework & Frontend' },
    icon: 'dashboard',
    items: ['Angular 17', 'Spring Boot', 'Angular Signals', 'MVVM', 'REST API'],
  },
  {
    title: { en: 'Cloud & DevOps', id: 'Cloud & DevOps' },
    icon: 'cloud',
    items: ['AWS', 'Azure', 'Docker', 'Kubernetes', 'Jenkins', 'Azure DevOps', 'GitLab CI/CD'],
  },
  {
    title: { en: 'Data & Messaging', id: 'Data & Messaging' },
    icon: 'database',
    items: ['PostgreSQL', 'MySQL', 'Oracle', 'MongoDB', 'Kafka', 'Solace', 'Camunda'],
  },
]

export const education = [
  {
    icon: 'school',
    title: { en: 'Bachelor of Information System', id: 'Sarjana Sistem Informasi' },
    primary: { en: 'Gunadarma University — Bekasi', id: 'Universitas Gunadarma — Bekasi' },
    meta: { en: 'Sep 2015 — Mar 2020 · GPA 3.01', id: 'Sep 2015 — Mar 2020 · IPK 3.01' },
  },
  {
    icon: 'language',
    title: { en: 'Languages', id: 'Bahasa' },
    primary: { en: 'English — Intermediate working proficiency', id: 'Inggris — Kemampuan kerja menengah' },
    meta: { en: 'Indonesian — Native / bilingual proficiency', id: 'Indonesia — Penutur asli / bilingual' },
  },
  {
    icon: 'lightbulb',
    title: { en: 'Interests', id: 'Minat' },
    primary: { en: 'Tech · Music · Game · Software', id: 'Teknologi · Musik · Game · Software' },
    meta: { en: 'Always eager to learn from others', id: 'Selalu eager untuk belajar dari orang lain' },
  },
]

export const contacts = [
  { icon: 'mail', label: 'Email', value: 'abdl.alaziz95@hotmail.com', href: 'mailto:abdl.alaziz95@hotmail.com' },
  { icon: 'call', labelKey: 'phoneLabel', value: '+62 878-8533-0819', href: 'tel:+6287885330819' },
  { icon: 'work', label: 'LinkedIn', value: 'in/abbdlaziz', href: 'https://www.linkedin.com/in/abbdlaziz/' },
  { icon: 'location_on', labelKey: 'locationLabel', value: 'Jakarta, Indonesia', href: null },
]
