(() => {
  'use strict';

  /* ========================================================================
     1. Theme Management (Dark / Light)
     ======================================================================== */
  const html = document.documentElement;
  const themeBtn = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('ar-theme');

  if (savedTheme === 'light' || savedTheme === 'dark') {
    html.setAttribute('data-theme', savedTheme);
  }

  const updateThemeIcon = () => {
    if (!themeBtn) return;
    const isLight = html.getAttribute('data-theme') === 'light';
    themeBtn.setAttribute('aria-pressed', String(isLight));
    const sun = themeBtn.querySelector('.icon-sun');
    const moon = themeBtn.querySelector('.icon-moon');
    if (sun && moon) {
      sun.style.display = isLight ? 'none' : 'block';
      moon.style.display = isLight ? 'block' : 'none';
    }
  };
  updateThemeIcon();

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      html.setAttribute('data-theme', next);
      localStorage.setItem('ar-theme', next);
      updateThemeIcon();
    });
  }

  /* ========================================================================
     2. Mobile Navigation Drawer
     ======================================================================== */
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', (e) => {
      if (!navLinks.contains(e.target) && !navToggle.contains(e.target)) {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ========================================================================
     3. Active Section Scrollspy
     ======================================================================== */
  const sections = document.querySelectorAll('main section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

  const setActiveLink = () => {
    const scrollPos = window.scrollY + 130;
    let currentId = sections[0] ? sections[0].id : '';
    sections.forEach((sec) => {
      if (scrollPos >= sec.offsetTop) {
        currentId = sec.id;
      }
    });
    navAnchors.forEach((a) => {
      const match = a.getAttribute('href') === `#${currentId}`;
      a.classList.toggle('active', match);
    });
  };

  window.addEventListener('scroll', setActiveLink, { passive: true });
  setActiveLink();

  /* ========================================================================
     4. Project Category Filtering
     ======================================================================== */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-pressed', String(b === btn));
      });
      projectCards.forEach((card) => {
        const cats = (card.dataset.category || '').split(' ');
        const show = filter === 'all' || cats.includes(filter);
        card.classList.toggle('is-hidden', !show);
      });
    });
  });

  /* ========================================================================
     5. Click-to-Play YouTube Facade (Zero Tracking on Load)
     ======================================================================== */
  document.querySelectorAll('.video-facade').forEach((facade) => {
    const loadVideo = () => {
      if (facade.dataset.loaded === 'true') return;
      const vid = facade.dataset.videoId;
      if (!vid) return;
      const iframe = document.createElement('iframe');
      iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(vid)}?autoplay=1&rel=0`;
      iframe.title = facade.dataset.title || 'Vidéo de démonstration';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;
      facade.innerHTML = '';
      facade.appendChild(iframe);
      facade.dataset.loaded = 'true';
    };

    facade.addEventListener('click', loadVideo);
    facade.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        loadVideo();
      }
    });
  });

  /* ========================================================================
     6. Copy Email & Toast Notification
     ======================================================================== */
  const toast = document.getElementById('toast');
  let toastTimer = null;

  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  };

  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email || 'achrafe.rahmouni@gmail.com';
      const lang = html.getAttribute('lang') || 'fr';
      try {
        await navigator.clipboard.writeText(email);
        showToast(lang === 'en' ? 'Email copied to clipboard!' : 'Adresse e-mail copiée !');
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  /* ========================================================================
     7. Print / Export CV PDF
     ======================================================================== */
  document.querySelectorAll('[data-print-cv]').forEach((btn) => {
    btn.addEventListener('click', () => window.print());
  });

  /* ========================================================================
     8. Scroll Reveal Animation
     ======================================================================== */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ========================================================================
     9. FR / EN Bilingual Toggle
     ======================================================================== */
  const translations = {
    en: {
      'nav.about': 'About',
      'nav.projects': 'Awards & Projects',
      'nav.experience': 'Experience',
      'nav.skills': 'Skills',
      'nav.education': 'Education',
      'nav.contact': 'Contact',
      'hero.status': 'Open to senior software & industrial R&D opportunities',
      'hero.role': 'Senior C# / .NET Software Engineer · Optical Metrology & IoT',
      'hero.lead':
        'With 8+ years of experience in C# / .NET development (WPF, Web Services, C++ sensor interoperability via Marshalling / P/Invoke), I build mission-critical industrial software — from chromatic confocal metrology (Global Industrie Award 2025) to international deployments.',
      'hero.ctaContact': 'Get in touch',
      'hero.ctaProjects': 'Explore projects',
      'hero.ctaPrint': 'Download CV (PDF)',
      'hero.location': 'Aix-en-Provence, France (Hybrid / Relocation open)',
      'hero.current': 'STIL — Marposs Group (Optical Metrology)',
      'hero.phd': 'CIFRE R&D (LIRIS) · IEEE Published Author',
      'kpi.expLabel': 'C# / .NET Software Engineering, Industry & IoT',
      'kpi.awardTitle': 'GI Award 2025',
      'kpi.awardLabel': 'PROFILO System · Eurexpo Lyon (Marposs / STIL)',
      'kpi.ieeeLabel': 'IoTSMS International Conference (LIRIS)',
      'kpi.stackLabel': 'C++ Interop (Marshalling / P/Invoke), Acquisition & Lua',
      'projects.eyebrow': 'Awards & Realizations',
      'projects.title': 'Featured Innovations & Engineering Projects',
      'projects.subtitle':
        'Concrete industrial software, metrology platforms, C++/.NET interoperability libraries, and connected IoT systems deployed in production.',
      'award.badge': 'Global Industrie Award 2025 — Eurexpo Lyon',
      'award.title': 'PROFILO — Non-Contact Chromatic Confocal Optical Profilometer',
      'award.desc':
        'Contributed to the software ecosystem behind PROFILO (Marposs / STIL), a compact sub-micron optical surface metrology station awarded a Global Industrie Award 2025 at Eurexpo Lyon.',
      'award.b1': 'PointSensorMap platform development (2.5 years) & Lua acquisition/analysis scripts for profiles and surfaces.',
      'award.b2': 'High-speed communication, calibration diagnostics, and SDK integration for STIL optical controllers (Zenith, CCS Prima, Optima+).',
      'award.b3': 'Non-contact roughness (Profilo-R) and contour (Profilo-C) analysis without sample wear or deformation.',
      'award.watch': 'Watch demo on YouTube',
      'award.playCaption': 'Click to play the PROFILO demo video',
      'ieee.badge': 'IEEE Scientific Publication — IoTSMS 2020',
      'ieee.desc':
        'CIFRE research conducted with the LIRIS laboratory (Université Lyon 1) & ISITEC International: service-oriented methodology for industrial IoT & smart-building architectures using OWL/RDF ontologies, REST APIs, .NET, Android, Python, and C++.',
      'ieee.cta': 'Read on IEEE Xplore',
      'projects.gridTitle': 'Technical Projects Portfolio',
      'filter.all': 'All',
      'filter.metrology': 'Optical Metrology (STIL)',
      'filter.interop': 'C# / .NET & Industry',
      'filter.iot': 'IoT & Logistics',
      'p1.desc':
        'Surface metrology & profilometry software suite for STIL optical sensors: Lua scripting for automated profile/surface acquisition, sensor integration, and industrial production workflows.',
      'p2.desc':
        'Automated C++ ↔ C#.NET interoperability bridge using SWIG, P/Invoke, and Marshalling to expose native C++ libraries and auto-generate managed .NET modules and classes.',
      'p3.desc':
        'Embedded web server hosted directly inside Zenith 2V & Zenith 5K optical controllers: sensor DB read/write, triggers, encoders, network settings, digital outputs, and computed data.',
      'p4.desc':
        'Log & sensor DB analyzer for calibration verification, error diagnostics, and installer packaging across 1-channel & 2-channel controllers, paired with the DLL_CHR C#/.NET SDK.',
      'p5.desc':
        '3-axis motion control software upgrade (C++/C#/WPF) integrating a new motor with soft limits, joystick control, and custom .dmc homing scripts (angular & axial end-stops).',
      'p6.desc':
        'Real-time performance benchmarking tool in C++/C#.NET measuring response times, data acquisition throughput, and latency across OPTIMA+, PRIMA, and ZENITH 5K controllers.',
      'p7.desc':
        'Industrial Pick-to-Light connected carts & cabinets (Safran, Faurecia, La Poste): LIDAR, 3-scale weighing, SPOTLED DMX/RS232 laser guidance, OCR cameras, ESP8266/M5Stack & REST/SOAP APIs.',
      'p8.desc':
        'Internal steel-coil storage logistics platform (Genesis) in C#/.NET: Halle G deployment, corrective & evolutive maintenance across 5 halls (J, K, EB1, EB6), specs & non-regression.',
      'exp.eyebrow': 'Career Path',
      'exp.title': 'Professional Experience',
      'exp.subtitle':
        'A progressive engineering career combining deep C++/.NET architecture, optical instrumentation, and international industrial deployments.',
      'exp.stil.role': 'C# / .NET Software & Optical Metrology Engineer',
      'exp.stil.date': '2022 — Present',
      'exp.stil.summary':
        'Design and development of software suites, embedded interfaces, and high-speed SDKs for chromatic confocal non-contact optical sensors.',
      'exp.stil.b1': 'PROFILO (Global Industrie Award 2025) & PointSensorMap (2.5 yrs): software evolution and Lua scripting for automated profile and surface measurement.',
      'exp.stil.b2': 'C++ / C#.NET Interoperability: engineered a .NET wrapper (SWIG, P/Invoke, Marshalling) and the DLL_CHR SDK (distance, thickness, altitude, encoders, computed data).',
      'exp.stil.b3': 'WebConfigurator (4 mos): embedded web UI hosted on Zenith 2V & Zenith 5K controllers (PHP, JS, Ajax, sensor DB, triggers, encoders, network).',
      'exp.stil.b4': 'SensorCfgViewerNet (5 mos) & Benchmark (2 mos): sensor log/calibration conformity analyzer and real-time throughput benchmarking (OPTIMA+, PRIMA, ZENITH 5K).',
      'exp.stil.b5': 'Reflet (3 mos): WPF/C#/C++ 3-axis motor controller with soft limits, joystick handling, and .dmc homing scripts.',
      'exp.kiwi.role': 'Software Engineer — C# / .NET',
      'exp.kiwi.date': 'Aug 2021 — 2022',
      'exp.kiwi.summary':
        'Consulting missions on critical logistics and e-commerce software platforms for major industrial and parcel-delivery groups.',
      'exp.kiwi.b1': 'ArcelorMittal (6 mos): C#/.NET development on the Genesis steel-coil logistics system, Halle G deployment, functional/technical specs, TMA & non-regression across 5 halls.',
      'exp.kiwi.b2': 'HOPPS GROUP / Colis Privé (3 mos): C# Web Services for parcel tracking/returns, TrustPilot review API integration, and Colis Privé / Store tracking notifications.',
      'exp.isitec.role': 'IoT & Software Engineer · CIFRE R&D Researcher',
      'exp.isitec.date': 'Mar 2017 — Jan 2021',
      'exp.isitec.summary':
        'End-to-end development of connected logistics software, embedded IoT prototypes, and industrial automation solutions paired with CIFRE doctoral research at LIRIS.',
      'exp.isitec.b1': '.NET (C#/VB.NET), C++ & Android/PDA applications for smart carts, Pick-to-Light cabinets, LIDAR/SICK detection, SPOTLED DMX/RS232 laser pointers, and OCR barcode cameras.',
      'exp.isitec.b2': 'REST/SOAP/JSON Web Services for carrier tracking, shipping labels, and signature capture (UPS, Swiss Post, TBC Post).',
      'exp.isitec.b3': 'Embedded systems (Arduino, Raspberry Pi 3B+, ESP8266, M5Stack, CAN bus) and on-site deployments & client training across Europe (France, Belgium, Netherlands, Sweden, Switzerland).',
      'exp.isitec.b4': 'CIFRE research with LIRIS (Université Lyon 1): OWL/RDF ontologies, service-oriented IoT methodology, and IEEE IoTSMS 2020 publication.',
      'exp.isitec.clients': 'Key clients & deployments: Safran, Faurecia, Toyota, La Poste (FR & CH), UPS, RTE, TBC Post (Belgium), Amsterdam, Sweden & Canada.',
      'exp.greah.role': 'R&D Intern — Electrical Engineering & Real-Time Systems',
      'exp.greah.date': '2015 — 2016',
      'exp.greah.summary':
        'Research projects at GREAH Laboratory (Université du Havre): double-star permanent-magnet synchronous machine optimization and dSPACE real-time hardware interfacing (C, Matlab, Simulink, PSIM).',
      'skills.eyebrow': 'Technical Stack',
      'skills.title': 'Skills & Expertise',
      'skills.subtitle': 'A versatile profile comfortable from low-level hardware communication up to robust enterprise .NET and web applications.',
      'skills.g1': 'Software & Interoperability',
      'skills.g2': 'IoT, Embedded & Instrumentation',
      'skills.g3': 'Web, APIs & Architecture',
      'skills.g4': 'Industrial Delivery & Methods',
      'edu.eyebrow': 'Background',
      'edu.title': 'Education, Languages & Interests',
      'edu.e1.title': 'CIFRE Doctoral Research — IoT Architectures',
      'edu.e1.desc': 'Service-oriented methodology for manufacturing logistics & smart buildings (OWL/RDF, .NET, Android, Python, C++). Published at IEEE IoTSMS 2020.',
      'edu.e2.title': "Master's Degree in Computer Science (CCI)",
      'edu.e2.desc': 'Information systems, databases (Oracle/SQL), C#, C++, Java, Python, Web, Docker, Cloud, Interoperability (OWL/Web Services), UML & BPMN.',
      'edu.e3.title': "Master's Degree in Electrical Energy Systems",
      'edu.e3.desc': 'Control systems, axis motorization, power conversion, optimization, numerical methods & industrial project management.',
      'edu.e4.title': "Bachelor's in Energy Engineering & DEUST Math/CS/Physics",
      'edu.e4.desc': 'Strong foundations in applied mathematics, physics, computer science, and industrial engineering.',
      'lang.title': 'Languages',
      'lang.fr': 'French',
      'lang.frLevel': 'Fluent / Bilingual',
      'lang.en': 'English',
      'lang.enLevel': 'Professional & Technical (IEEE)',
      'lang.ar': 'Arabic',
      'lang.arLevel': 'Native',
      'int.title': 'Interests',
      'int.music': 'Music:',
      'int.musicDesc': 'Violin (3 yrs) & Music Theory (2 yrs).',
      'int.sport': 'Sports:',
      'int.sportDesc': 'Tennis, Swimming, Karate, Kickboxing & Football.',
      'int.esport': 'Esports:',
      'int.esportDesc': 'Competitive strategy & team coordination.',
      'int.vol': 'Volunteering:',
      'int.volDesc': 'Event organization & food aid with Secours Catholique (Le Havre).',
      'contact.title': 'Looking for a Senior C# / .NET Software Engineer?',
      'contact.desc':
        'I am open to discussing permanent engineering roles, technical leadership opportunities, or ambitious R&D and industrial software projects.',
      'contact.emailBtn': 'Send an email',
      'contact.copyBtn': 'Copy email',
      'contact.cvBtn': 'Resume (PDF)',
      'footer.rights': 'All rights reserved.',
      'footer.v1': 'Classic portfolio (v1)'
    }
  };

  // Capture initial French markup from DOM (preserves inline <strong>/<em>)
  const i18nNodes = document.querySelectorAll('[data-i18n]');
  const frCache = new Map();
  i18nNodes.forEach((node) => {
    frCache.set(node.dataset.i18n, node.innerHTML);
  });

  const langToggle = document.getElementById('langToggle');
  let currentLang = localStorage.getItem('ar-lang') || 'fr';

  const applyLanguage = (lang) => {
    currentLang = lang;
    html.setAttribute('lang', lang);
    localStorage.setItem('ar-lang', lang);
    if (langToggle) {
      langToggle.textContent = lang === 'fr' ? 'EN' : 'FR';
      langToggle.setAttribute(
        'aria-label',
        lang === 'fr' ? 'Switch language to English' : 'Passer le site en français'
      );
    }
    i18nNodes.forEach((node) => {
      const key = node.dataset.i18n;
      if (lang === 'en' && translations.en[key]) {
        node.textContent = translations.en[key];
      } else if (frCache.has(key)) {
        node.innerHTML = frCache.get(key);
      }
    });
  };

  if (currentLang === 'en') {
    applyLanguage('en');
  }

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      applyLanguage(currentLang === 'fr' ? 'en' : 'fr');
    });
  }

  /* ========================================================================
     10. Dynamic Year & GoatCounter Events (CV clicks + ?ref=entreprise)
     ======================================================================== */
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  const trackEvent = (path, title) => {
    if (window.goatcounter && typeof window.goatcounter.count === 'function') {
      window.goatcounter.count({ path, title, event: true });
    }
  };

  // Track custom recruiter links like ?ref=thales
  const refParam = new URLSearchParams(window.location.search).get('ref');
  if (refParam) {
    const cleanRef = refParam.toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 40);
    if (cleanRef) {
      window.addEventListener('load', () => {
        setTimeout(() => trackEvent(`/ref/${cleanRef}`, `Visite recruteur : ${cleanRef}`), 800);
      });
    }
  }

  // Track CV PDF download clicks
  document.querySelectorAll('a[href$=".pdf"]').forEach((link) => {
    link.addEventListener('click', () => {
      trackEvent('/click/cv-pdf', 'Téléchargement CV PDF');
    });
  });
})();
