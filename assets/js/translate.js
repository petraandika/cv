'use strict';

(function () {
  const STORAGE_KEY = 'cv_lang';
  const toggleBtn = document.getElementById('lang-toggle');
  const toggleLabel = document.getElementById('lang-toggle-label');
  if (!toggleBtn || !toggleLabel) return;

  // Map of CSS selector -> Indonesian translation (or array of translations for multiple matches)
  const textTranslations = {
    // Sidebar
    '.sidebar .title': 'Sistem Informasi',
    '.info_more-btn span': 'Tampilkan Kontak',
    '.contact-item:nth-child(2) .contact-title': 'Telepon',
    '.contact-item:nth-child(3) .contact-title': 'Tanggal Lahir',
    '.contact-item:nth-child(3) time': '26 Juli 2005',
    '.contact-item:nth-child(4) .contact-title': 'Lokasi',

    // Navbar
    '[data-nav-target="about"]': 'Tentang',
    '[data-nav-target="resume"]': 'Resume',
    '[data-nav-target="portfolio"]': 'Portofolio',
    '[data-nav-target="sertifications"]': 'Sertifikasi',
    '[data-nav-target="contact"]': 'Kontak',

    // About section
    '[data-page="about"] .article-title': 'Tentang Saya',
    '.about-text p:nth-child(1)':
      'Saya adalah mahasiswa di Universitas Buddhi Dharma jurusan Sistem Informasi, dengan minat dan keahlian yang kuat dalam desain antarmuka pengguna (UI) dan alur pengalaman pengguna (UX). Saya senang menciptakan pengalaman digital yang intuitif dan menarik secara visual. Dengan dasar yang kuat dalam statistika, probabilitas, dan aljabar linear, saya membawa pemikiran analitis ke dalam proses desain dan pengembangan. Saya memiliki pengalaman langsung dalam mengembangkan situs web menggunakan PHP Native, yang diperkaya dengan CSS dan JavaScript untuk tata letak yang dinamis dan responsif, serta menguasai bahasa pemrograman Java. Saya juga memahami dasar-dasar jaringan komputer dan terus mengembangkan pengetahuan melalui berbagai seminar, webinar teknologi, serta telah menyelesaikan pelatihan TOEFL untuk memperkuat kemampuan bahasa Inggris akademik dan profesional. Tujuan saya adalah berkembang sebagai web developer dan desainer yang menghadirkan solusi kreatif, berpusat pada pengguna, dan efisien.',
    '.about-text p:nth-child(2)':
      'Keahlian saya adalah membangun situs web yang memiliki fitur fungsional dan ramah pengguna, sekaligus tetap menarik. Selain itu, saya menambahkan sentuhan personal pada produk Anda agar tampil memikat dan mudah digunakan. Tujuan saya adalah menyampaikan pesan dan identitas Anda dengan cara yang paling kreatif.',
    '.service-title': 'Apa yang Saya Lakukan',
    '.service-item:nth-child(1) .service-item-title': 'Desain Web',
    '.service-item:nth-child(1) .service-item-text': 'Desain modern dan berkualitas tinggi yang dibuat pada tingkat profesional.',
    '.service-item:nth-child(2) .service-item-title': 'Antarmuka Pengguna (UI)',
    '.service-item:nth-child(2) .service-item-text': 'Pengembangan situs berkualitas tinggi pada tingkat profesional.',
    '.service-item:nth-child(3) .service-item-title': 'Aplikasi Mobile',
    '.service-item:nth-child(3) .service-item-text': 'Pengembangan profesional aplikasi untuk iOS dan Android.',
    '.service-item:nth-child(4) .service-item-title': 'Kode Sumber',
    '.service-item:nth-child(4) .service-item-text': 'Saya membuat kode yang terstruktur baik menggunakan template maupun native.',

    // Resume section
    '[data-page="resume"] .article-title': 'Resume',
    '[data-page="resume"] .timeline:nth-of-type(1) .h3': 'Pendidikan',
    '[data-page="resume"] .timeline:nth-of-type(1) .timeline-item:nth-child(1) .timeline-item-title': 'Universitas Buddhi Dharma',
    '[data-page="resume"] .timeline:nth-of-type(1) .timeline-item:nth-child(1) span': '2023 — sekarang',
    '[data-page="resume"] .timeline:nth-of-type(1) .timeline-item:nth-child(1) .timeline-text':
      'Saat ini saya adalah mahasiswa semester 7 dengan IPK 3.85/4.00 pada jurusan Sistem Informasi.',
    '[data-page="resume"] .timeline:nth-of-type(1) .timeline-item:nth-child(2) .timeline-item-title': 'SMA Poris Indah',
    '[data-page="resume"] .timeline:nth-of-type(1) .timeline-item:nth-child(2) .timeline-text':
      'Sekolah Menengah Atas jurusan IPA, Lulusan SMA Poris Indah.',
    '[data-page="resume"] .timeline:nth-of-type(2) .h3': 'Pengalaman',
    '[data-page="resume"] .timeline:nth-of-type(2) .timeline-item:nth-child(1) .timeline-item-title': 'Website E-Commerce (a.midenossoft.com)',
    '[data-page="resume"] .timeline:nth-of-type(2) .timeline-item:nth-child(1) .timeline-text':
      '• Membangun platform e-commerce berbasis web menggunakan PHP, HTML, CSS, JavaScript, dan MySQL.\n• Fitur utama: top-up game, voucher, token listrik, dan pulsa.',
    '[data-page="resume"] .timeline:nth-of-type(2) .timeline-item:nth-child(2) .timeline-item-title':
      'Website Absensi (sipayroll.online & absensigurusdporis.my.id)',
    '[data-page="resume"] .timeline:nth-of-type(2) .timeline-item:nth-child(2) .timeline-text':
      '• Membangun platform absensi integrasi fingerprint & AI rekap data pada SD Poris Indah.\n• Membangun platform absensi Face ID & fitur klinik pada Klinik Kita Cikupa.',
    '[data-page="resume"] .timeline:nth-of-type(2) .timeline-item:nth-child(3) .timeline-item-title': 'Website Membership Klinik (sabiku.my.id)',
    '[data-page="resume"] .timeline:nth-of-type(2) .timeline-item:nth-child(3) .timeline-text':
      '• Membangun platform member untuk Klinik Kita Cikupa untuk benefit member.',
    '[data-page="resume"] .timeline:nth-of-type(2) .timeline-item:nth-child(4) .timeline-item-title': 'Smart Application (PT Amara Cisadane)',
    '[data-page="resume"] .timeline:nth-of-type(2) .timeline-item:nth-child(4) .timeline-text':
      '• Membangun smart application untuk membantu dan memudahkan karyawan Amara Cisadane dalam menjalankan setiap tugasnya.',
    '[data-page="resume"] .timeline:nth-of-type(2) .timeline-item:nth-child(5) .timeline-item-title':
      'Aplikasi Donasi – Khitan (on-proccess) (Klinik Kita Cikupa)',
    '[data-page="resume"] .timeline:nth-of-type(2) .timeline-item:nth-child(5) .timeline-text':
      '• Membangun smart application untuk mengumpulkan dana dari berbagai vendor untuk disumbangkan dalam bentuk layanan khitan kepada anak yatim.',
    '[data-page="resume"] .skills-title': 'Keahlian Saya',

    // Portfolio & Certifications
    '[data-page="portfolio"] .article-title': 'Portofolio',
    '[data-page="sertifications"] .article-title': 'Sertifikasi',

    // Contact section
    '[data-page="contact"] .article-title': 'Kontak',
    '.form-title': 'Formulir Kontak',
    '.form-btn span': 'Kirim Pesan'
  };

  const placeholderTranslations = {
    'input[name="fullname"]': 'Nama lengkap',
    'input[name="email"]': 'Alamat email',
    'textarea[name="message"]': 'Pesan Anda'
  };

  // Capture original English strings on first load
  const originalText = {};
  const originalPlaceholders = {};

  for (const selector of Object.keys(textTranslations)) {
    const el = document.querySelector(selector);
    if (el) originalText[selector] = el.textContent;
  }

  for (const selector of Object.keys(placeholderTranslations)) {
    const el = document.querySelector(selector);
    if (el) originalPlaceholders[selector] = el.getAttribute('placeholder') || '';
  }

  function applyLanguage(lang) {
    const isId = lang === 'id';
    document.documentElement.lang = isId ? 'id' : 'en';

    for (const [selector, idText] of Object.entries(textTranslations)) {
      const el = document.querySelector(selector);
      if (!el) continue;
      el.textContent = isId ? idText : (originalText[selector] ?? el.textContent);
    }

    for (const [selector, idPlaceholder] of Object.entries(placeholderTranslations)) {
      const el = document.querySelector(selector);
      if (!el) continue;
      el.setAttribute('placeholder', isId ? idPlaceholder : (originalPlaceholders[selector] ?? ''));
    }

    toggleLabel.textContent = isId ? 'EN' : 'ID';
    toggleBtn.setAttribute('title', isId ? 'Switch to English' : 'Terjemahkan ke Bahasa Indonesia');
    localStorage.setItem(STORAGE_KEY, lang);
  }

  toggleBtn.addEventListener('click', function () {
    const current = localStorage.getItem(STORAGE_KEY) || 'en';
    applyLanguage(current === 'en' ? 'id' : 'en');
  });

  // Restore saved language if any
  const savedLang = localStorage.getItem(STORAGE_KEY);
  if (savedLang === 'id') {
    applyLanguage('id');
  }
})();
