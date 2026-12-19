// Single source of truth for contact & profile URLs
// Update `email` here (e.g. 'hello@bariskiymetli.com') to change it everywhere on the site.
export const SITE_CONFIG = {
  email: 'info@bariskiymetli.com',
  cvUrl: '/cv.pdf',
  github: 'https://github.com/bazzy2',
  instagram: 'https://instagram.com/brkymetli',
  linkedin: 'https://www.linkedin.com/in/bar%C4%B1%C5%9F-k%C4%B1ymetli-0aa7b9360/',
};

// Backwards-compatible alias
export const CONTACT = SITE_CONFIG;

export const CONTENT = {
  tr: {
    meta: {
      title: 'Barış Kıymetli — Web Tasarımı & Kodlama',
      awayTitle: 'Nereye gittin? Geri gel 👀 — Barış Kıymetli',
      description:
        'Barış Kıymetli — Web Tasarımı ve Kodlama. Modern UI/UX tasarım, erişilebilir arayüzler ve hızlı frontend geliştirme.',
    },
    nav: {
      menu: 'Menü',
      close: 'Kapat',
      darkTheme: 'Koyu Tema',
      lightTheme: 'Açık Tema',
      toggleDark: 'Koyu',
      toggleLight: 'Açık',
      items: [
        { id: 'hero', label: 'Ana Sayfa' },
        { id: 'work', label: 'Projeler' },
        { id: 'about', label: 'Hakkımda' },
        { id: 'blog', label: 'Blog' },
        { id: 'contact', label: 'İletişim' },
      ],
      railItems: [
        { id: 'hero', label: 'Ana Sayfa' },
        { id: 'work', label: 'Projeler' },
        { id: 'about', label: 'Hakkımda' },
        { id: 'outside', label: 'Dışarıda' },
        { id: 'blog', label: 'Blog' },
        { id: 'contact', label: 'İletişim' },
      ],
      backToTop: 'Yukarı çık',
    },
    hero: {
      headline: 'Sade, işlevsel ve akılda kalıcı web arayüzleri tasarlayıp kodluyorum.',
      intro:
        'Ben Barış Kıymetli. Burdur’da Web Tasarımı ve Kodlama eğitimi alıyor, Figma’da tasarladığım arayüzleri temiz ve hızlı frontend koduyla hayata geçiriyorum.',
      portraitAlt: 'Barış Kıymetli portre çizimi',
      ctaWork: 'Seçili işler',
      ctaContact: 'İletişime geç',
      ctaCv: 'CV / Özgeçmiş (PDF)',
    },
    kinetic: {
      phrases: [
        'Kopya şablonların ötesinde.',
        'Gereksiz süsten arınmış.',
        'Net, hızlı ve akılda kalıcı.',
      ],
    },
    work: {
      title: 'Projeler',
      openNotes: 'Dosyayı aç',
      closeNotes: 'Dosyayı kapat',
      liveDemo: 'Canlı Demo ↗',
      prevPage: 'Önceki sayfa',
      nextPage: 'Sonraki sayfa',
      zoomHint: 'Büyütmek için görsele tıkla',
      closeLightbox: 'Görseli kapat',
      filePrefix: 'DOSYA',
      viewPrefix: 'GÖRÜNÜM',
      sectionLabels: {
        problem: 'Problem / Amaç',
        approach: 'Yaklaşım & Çözüm',
        highlights: 'Öne Çıkan Teknik Detaylar',
      },
      items: [
        {
          id: 'kbdmousepad',
          index: '01',
          title: 'KbdMousePad',
          subtitle: 'Klavye & Mouse → Sanal Xbox Kontrolcü',
          year: '2026',
          images: ['/images/project-kbdmousepad-1.webp', '/images/project-kbdmousepad-2.webp'],
          linkLabel: 'GitHub Repo ↗',
          url: 'https://github.com/bazzy2/KbdMousePad',
          liveUrl: null,
          summary:
            'Klavye ve mouse girdilerini 1000Hz yoklama hızıyla sanal Xbox 360 kontrolcüsüne dönüştüren modern masaüstü haritalama aracı.',
          caseStudy: {
            problem:
              'Masaüstü oyunlarda klavye ve mouse hassasiyetini bozmadan, düşük gecikmeli ve sade bir sanal Xbox 360 kontrolcü eşleştiricisine ihtiyaç vardı.',
            approach:
              'Karmaşık menüler yerine sol/sağ analog görselleştirici, tek tık F8 kısayolu ve hazır FPS/TPS profilleriyle temiz bir karanlık kontrol paneli tasarlandı.',
            highlights: [
              'Windows Raw Input ile 1000Hz düşük gecikmeli mouse-to-right-stick aktarımı',
              'Bağımsız X/Y hassasiyet, ADS nişan çarpanı, anti-deadzone ve tepki eğrisi ayarı',
              'Oyun içi anlık profil değiştirme ve sistem imleci gizleme/kilitleme',
            ],
          },
        },
        {
          id: 'yoresepeti',
          index: '02',
          title: 'YöreSepeti',
          subtitle: 'Mobil E-Ticaret Arayüz Tasarımı',
          year: '2026',
          images: ['/images/project-yoresepeti-1.webp', '/images/project-yoresepeti-2.webp'],
          linkLabel: 'Figma Prototipi ↗',
          url: 'https://www.figma.com/design/YPOPdxatXZwH50N3vASzFX/Y%C3%B6reSepeti?node-id=0-1&t=n7nXabrP7RGmPssf-1',
          liveUrl: null,
          summary:
            'Yerel üreticileri ve yöresel ürünleri sade bir mobil alışveriş deneyimiyle buluşturan uçtan uca e-ticaret arayüzü.',
          caseStudy: {
            problem:
              'Yöresel ürün satış uygulamaları genellikle dağınık kategori yapıları ve zayıf görsel hiyerarşi nedeniyle kullanıcı güvenini ve dönüşümü düşürüyordu.',
            approach:
              'Tek elle kolay erişilen alt navigasyon, net ürün kartları ve girişten sipariş takibine kadar kesintisiz 13 ekranlık bir mobil alışveriş akışı kurgulandı.',
            highlights: [
              'Bileşen tabanlı Figma tasarım sistemi ve tutarlı tipografi/renk hiyerarşisi',
              'Anasayfa, kategoriler, favoriler, sepet, kupon ve ödeme ekranları arası interaktif akış',
              'Adres yönetimi, kart ekleme ve canlı destek ekranlarıyla eksiksiz kullanıcı yolculuğu',
            ],
          },
        },
        {
          id: 'terminal-valor',
          index: '03',
          title: 'Oyun İçi Web Arayüzleri',
          subtitle: 'Terminal Valor — Oyun İçi Masaüstü',
          year: '2026',
          images: ['/images/project-terminalvalor-1.webp', '/images/project-terminalvalor-2.webp'],
          linkLabel: 'GitHub Repo ↗',
          url: 'https://github.com/EmirhanRadicus/Terminal-Valor-Klavye-Delikanl-s-',
          liveUrl: null,
          summary:
            'Terminal Valor (Klavye Delikanlısı) için geliştirilen interaktif oyun içi masaüstü, terminal ve görev arayüzleri.',
          caseStudy: {
            problem:
              'Oyun atmosferini bölmeden oyuncunun komut çalıştırabileceği, görev takip edebileceği ve pencere yönetebileceği gerçekçi bir oyun içi işletim sistemi gerekiyordu.',
            approach:
              'Sürüklenebilir pencereler, görev çubuğu, komut satırı terminali ve Broker görevleri ekranı hafif, yüksek kontrastlı web arayüzleriyle bir araya getirildi.',
            highlights: [
              'Çoklu pencere yönetimi, masaüstü kısayolları ve canlı görev çubuğu durumu',
              'Komut ayrıştırmalı interaktif terminal, görev takibi ve yetenek ağacı ekranları',
              'Oyun içi kare hızını koruyan sıfır bağımlılıklı, hafif DOM ve CSS mimarisi',
            ],
          },
        },
        {
          id: 'smart-tv-os',
          index: '04',
          title: 'Smart TV OS & Launcher',
          subtitle: 'Android TV — tvOS / PS5 Arayüzü & Tarayıcı',
          year: '2026',
          images: ['/images/project-tvos-1.png', '/images/project-tvos-2.png'],
          linkLabel: null,
          url: null,
          liveUrl: '/demos/tv-os/',
          summary:
            'Xiaomi TV Stick 4K (Android 14) için Kotlin ile sıfırdan geliştirilen sinematik tvOS/PS5 launcher, dinamik ses motoru ve sanal imleçli TV tarayıcısı.',
          caseStudy: {
            problem:
              'Standart Android TV arayüzleri reklam ve öneri kalabalığıyla ağır çalışıyor; aile kullanımında Netflix ve YouTube geçişleri gereksiz adımlar gerektiriyordu.',
            approach:
              'Saf Apple TV (tvOS) sadeliğinde süper elips (squircle) 16:9 vektör kartlar, odaklanılan uygulamaya göre değişen ambient arka plan, PS5 esintili organik su-hava ses motoru ve tam siyah sinematik karşılama akışları tasarlandı.',
            highlights: [
              'Sıfırdan Kotlin ile yazılmış 60fps donanım hızlandırmalı Android TV launcher + sanal fare imleçli WebView tarayıcı',
              'YouTube RSS üzerinden Shorts filtreli canlı yeni video takibi ve saat bazlı akıllı gece geçiş akışı',
              'Gerçek zamanlı sentezlenen PS5 tarzı ambiyans & su-kayması geçiş sesleri ve interaktif web vitrin demosu',
            ],
          },
        },
      ],
    },
    about: {
      title: 'Hakkımda',
      bio:
        'Mehmet Akif Ersoy Üniversitesi’nde Web Tasarımı ve Kodlama öğrencisiyim. Sosyal medya ve marka görsellerinden modern web arayüzlerine kadar her işte temiz hiyerarşi, güçlü tipografi ve yüksek okunabilirliğe odaklanıyorum.',
      ctaCv: 'CV / Özgeçmiş (PDF) ↗',
      rows: [
        {
          num: '01',
          label: 'Eğitim & Konum',
          value: 'MAKÜ Bucak Emin Gülmez Teknik Bilimler MYO — Web Tasarımı ve Kodlama · Burdur, Türkiye',
        },
        {
          num: '02',
          label: 'Odak & Çalışma Alanları',
          value: 'UI/UX Arayüz Tasarımı, Frontend Geliştirme, Marka Kimliği, Sosyal Medya Tasarımı',
        },
        {
          num: '03',
          label: 'Tasarım Araçları',
          value: 'Figma, Adobe Photoshop, Adobe Illustrator, Adobe XD',
        },
        {
          num: '04',
          label: 'Geliştirme',
          value: 'HTML5, CSS3 / Modern CSS, JavaScript, React, jQuery, Responsive Tasarım',
        },
        {
          num: '05',
          label: 'Diller & Durum',
          value: 'Türkçe (Ana Dil) · English B2/C1 — Freelance’e açık',
        },
      ],
    },
    outside: {
      title: 'Bazen Dışarı Çıkıyorum',
      subtitle:
        'Sadece monitör karşısında yaşamıyorum; arada gerçek dünyaya karışıp sahadan notlar topluyorum.',
      zoomLabel: 'Büyüt ↗',
      tabListLabel: 'Fotoğraf seçimi',
      closeLightbox: 'Görseli kapat',
      entries: [
        {
          id: 'aselsan-2026',
          index: '01',
          title: 'ASELSAN Teknik Gezisi',
          meta: 'Ekim 2026 — Ankara',
          summary:
            'Üniversite ekibiyle Ankara’ya düzenlediğimiz teknik gezide ASELSAN yerleşkesini, Millet Kütüphanesi’ni ve Anıtkabir’i ziyaret ettik.',
          items: [
            {
              src: '/images/aselsan-1.webp',
              name: 'ASELSAN Yerleşkesi',
              caption: 'Ekipçe ASELSAN girişinde hatıra karesi.',
            },
            {
              src: '/images/aselsan-2.webp',
              name: 'Kampüs Avlusu',
              caption: 'Yerleşke turu sırasında güneşli avlu mimarisi.',
            },
            {
              src: '/images/aselsan-3.webp',
              name: 'Anıtkabir Meydanı',
              caption: 'Ankara programının en anlamlı durağı.',
            },
            {
              src: '/images/aselsan-4.webp',
              name: 'Millet Kütüphanesi',
              caption: 'Cihannüma Salonu’nun kubbesi ve küresi.',
            },
            {
              src: '/images/aselsan-5.webp',
              name: 'Anıtkabir Mozolesi',
              caption: 'İkindi ışığında tören alanı ve mozole.',
            },
            {
              src: '/images/aselsan-6.gif',
              name: 'Konferans Salonu',
              caption: 'ASELSAN sunumunda arkadan sadece omzum çıkmış.',
            },
          ],
        },
      ],
    },
    blog: {
      title: 'Blog & Notlar',
      subtitle: 'Yaptığım işler, yapmayı planladığım fikirler ve süreçten kısa notlar.',
      filterAria: 'Kategori filtresi',
      loading: 'Yazılar yükleniyor...',
      emptyPublished: 'Henüz yayınlanmış bir yazı yok — ilk paylaşım yakında burada olacak.',
      readMore: 'Devamını oku',
      closeModal: 'Yazıyı kapat',
      categories: {
        all: 'Tümü',
        built: 'Yaptıklarım',
        planning: 'Planladıklarım',
        notes: 'Notlar',
      },
    },
    contact: {
      leadMuted: 'Aklında bir proje mi var?',
      leadBold: 'Birlikte çalışalım.',
      buttonLabel: 'İletişime Geç',
      bubbleQuestion: 'Aklında ne var?',
      namePlaceholder: 'Adın',
      emailPlaceholder: 'E-posta adresin',
      bubblePlaceholder: 'Projen veya mesajın hakkında kısaca yazabilirsin...',
      emailLabel: 'E-posta',
      copyEmail: 'Kopyala',
      copied: 'Kopyalandı',
      writeNow: 'Gönder',
      sending: 'Gönderiliyor...',
      sent: 'Mesajın gönderildi ✓',
      sendError: 'Gönderilemedi, lütfen tekrar dene veya doğrudan e-posta at.',
      validationError: 'Lütfen adını, geçerli bir e-posta adresini ve mesajını eksiksiz doldur.',
      closeDrawer: 'Kapat',
    },
    footer: {
      copyright: '© 2026 Barış Kıymetli',
      cvLabel: 'CV (PDF)',
    },
  },

  en: {
    meta: {
      title: 'Barış Kıymetli — Web Design & Coding',
      awayTitle: 'Hey, come back! 👀 — Barış Kıymetli',
      description:
        'Barış Kıymetli — Web Design & Coding. Modern UI/UX design, accessible interfaces, and fast frontend engineering.',
    },
    nav: {
      menu: 'Menu',
      close: 'Close',
      darkTheme: 'Dark Theme',
      lightTheme: 'Light Theme',
      toggleDark: 'Dark',
      toggleLight: 'Light',
      items: [
        { id: 'hero', label: 'Home' },
        { id: 'work', label: 'Work' },
        { id: 'about', label: 'About' },
        { id: 'blog', label: 'Blog' },
        { id: 'contact', label: 'Contact' },
      ],
      railItems: [
        { id: 'hero', label: 'Home' },
        { id: 'work', label: 'Work' },
        { id: 'about', label: 'About' },
        { id: 'outside', label: 'Outside' },
        { id: 'blog', label: 'Blog' },
        { id: 'contact', label: 'Contact' },
      ],
      backToTop: 'Back to top',
    },
    hero: {
      headline: 'Designing and coding clear, functional, memorable web interfaces.',
      intro:
        'I’m Barış Kıymetli, a Web Design & Coding student in Burdur, Turkey. I turn Figma interface concepts into clean, fast frontend code.',
      portraitAlt: 'Barış Kıymetli portrait drawing',
      ctaWork: 'Selected work',
      ctaContact: 'Get in touch',
      ctaCv: 'Resume / CV (PDF)',
    },
    kinetic: {
      phrases: [
        'Beyond copycat templates.',
        'Stripped of unnecessary noise.',
        'Clear, fast, and memorable.',
      ],
    },
    work: {
      title: 'Projects',
      openNotes: 'Open file',
      closeNotes: 'Close file',
      liveDemo: 'Live Demo ↗',
      prevPage: 'Previous page',
      nextPage: 'Next page',
      zoomHint: 'Click image to enlarge',
      closeLightbox: 'Close image',
      filePrefix: 'FILE',
      viewPrefix: 'VIEW',
      sectionLabels: {
        problem: 'Problem / Goal',
        approach: 'Approach & Solution',
        highlights: 'Key Technical Highlights',
      },
      items: [
        {
          id: 'kbdmousepad',
          index: '01',
          title: 'KbdMousePad',
          subtitle: 'Keyboard & Mouse → Virtual Xbox Controller',
          year: '2026',
          images: ['/images/project-kbdmousepad-1.webp', '/images/project-kbdmousepad-2.webp'],
          linkLabel: 'GitHub Repo ↗',
          url: 'https://github.com/bazzy2/KbdMousePad',
          liveUrl: null,
          summary:
            'Modern 1000Hz desktop mapper translating keyboard and Raw Input mouse motion into a virtual Xbox 360 controller.',
          caseStudy: {
            problem:
              'PC players needed a clean, low-latency virtual Xbox 360 controller mapper that preserves raw mouse precision without bloated menus.',
            approach:
              'Designed a dark, focused workspace featuring live left/right stick visualizers, an instant F8 toggle, and quick FPS/TPS sensitivity presets.',
            highlights: [
              '1000Hz low-latency mouse-to-right-stick translation via Windows Raw Input',
              'Independent X/Y sensitivity, ADS multiplier, anti-deadzone, and response curve sliders',
              'Instant in-game profile switching with cursor lock and leak prevention',
            ],
          },
        },
        {
          id: 'yoresepeti',
          index: '02',
          title: 'YöreSepeti',
          subtitle: 'Mobile E-Commerce Interface',
          year: '2026',
          images: ['/images/project-yoresepeti-1.webp', '/images/project-yoresepeti-2.webp'],
          linkLabel: 'Figma Prototype ↗',
          url: 'https://www.figma.com/design/YPOPdxatXZwH50N3vASzFX/Y%C3%B6reSepeti?node-id=0-1&t=n7nXabrP7RGmPssf-1',
          liveUrl: null,
          summary:
            'An end-to-end mobile e-commerce interface connecting local producers and regional products through a clean shopping flow.',
          caseStudy: {
            problem:
              'Regional food marketplaces often suffer from cluttered navigation and weak visual hierarchy, hurting user trust and checkout completion.',
            approach:
              'Crafted a thumb-friendly 13-screen mobile flow with clear product cards, clean categories, and a streamlined checkout journey.',
            highlights: [
              'Component-driven Figma design system with consistent typography and color scale',
              'Interactive prototype spanning Home, Categories, Favorites, Cart, Coupons, and Checkout',
              'Complete end-to-end coverage including address management, payment methods, and support',
            ],
          },
        },
        {
          id: 'terminal-valor',
          index: '03',
          title: 'In-Game Web Interfaces',
          subtitle: 'Terminal Valor — In-Game Desktop UI',
          year: '2026',
          images: ['/images/project-terminalvalor-1.webp', '/images/project-terminalvalor-2.webp'],
          linkLabel: 'GitHub Repo ↗',
          url: 'https://github.com/EmirhanRadicus/Terminal-Valor-Klavye-Delikanl-s-',
          liveUrl: null,
          summary:
            'Interactive in-game desktop OS, terminal, and mission interfaces built for Terminal Valor (Klavye Delikanlısı).',
          caseStudy: {
            problem:
              'The game required an authentic in-game desktop OS where players could run terminal commands, manage windows, and track missions seamlessly.',
            approach:
              'Built a lightweight, high-contrast desktop environment with draggable windows, live taskbar state, command terminal, and Broker mission views.',
            highlights: [
              'Multi-window desktop manager with shortcuts and real-time taskbar indicators',
              'Interactive command-parsing terminal, mission tracker, and skill tree views',
              'Zero-dependency, lean DOM and CSS architecture built for smooth in-game frame rates',
            ],
          },
        },
        {
          id: 'smart-tv-os',
          index: '04',
          title: 'Smart TV OS & Launcher',
          subtitle: 'Android TV — tvOS / PS5 Interface & Browser',
          year: '2026',
          images: ['/images/project-tvos-1.png', '/images/project-tvos-2.png'],
          linkLabel: null,
          url: null,
          liveUrl: '/demos/tv-os/',
          summary:
            'A custom Kotlin Android TV launcher, PS5-inspired dynamic soundscape, and virtual-cursor TV browser built from scratch for Xiaomi TV Stick 4K.',
          caseStudy: {
            problem:
              'Stock Android TV home screens are cluttered with ads and recommendations, slowing down everyday streaming and making Netflix-to-YouTube transitions tedious.',
            approach:
              'Designed a pure tvOS-inspired interface with superellipse (squircle) 16:9 vector cards, dynamic ambient backgrounds, PS5-style organic liquid audio cues, and cinematic full-black welcome flows.',
            highlights: [
              'Custom 60fps hardware-accelerated Kotlin Android TV launcher paired with a D-pad virtual-cursor WebView browser',
              'Shorts-filtered live YouTube channel tracking via RSS with time-aware night transition flow',
              'Real-time synthesized PS5-inspired ambient & liquid-glide sound engine plus live interactive web showcase',
            ],
          },
        },
      ],
    },
    about: {
      title: 'About',
      bio:
        'Web Design & Coding student at Mehmet Akif Ersoy University. Across social visuals and modern web interfaces, I focus on clear hierarchy, strong typography, and effortless readability.',
      ctaCv: 'Resume / CV (PDF) ↗',
      rows: [
        {
          num: '01',
          label: 'Education & Base',
          value: 'MAKÜ Bucak Emin Gülmez Vocational School — Web Design & Coding · Burdur, Turkey',
        },
        {
          num: '02',
          label: 'Focus & Disciplines',
          value: 'UI/UX Interface Design, Frontend Development, Brand Identity, Social Media Design',
        },
        {
          num: '03',
          label: 'Design Tools',
          value: 'Figma, Adobe Photoshop, Adobe Illustrator, Adobe XD',
        },
        {
          num: '04',
          label: 'Development',
          value: 'HTML5, CSS3 / Modern CSS, JavaScript, React, jQuery, Responsive Design',
        },
        {
          num: '05',
          label: 'Languages & Status',
          value: 'Turkish (Native) · English B2/C1 — Open for freelance',
        },
      ],
    },
    outside: {
      title: 'Proof I Touch Grass',
      subtitle:
        'I don’t just live behind a monitor; occasionally stepping out to see how things work in the real world.',
      zoomLabel: 'Enlarge ↗',
      tabListLabel: 'Photo selector',
      closeLightbox: 'Close image',
      entries: [
        {
          id: 'aselsan-2026',
          index: '01',
          title: 'ASELSAN Technical Trip',
          meta: 'October 2026 — Ankara',
          summary:
            'Visited the ASELSAN campus, the Presidential National Library, and Anıtkabir during our university technical trip to Ankara.',
          items: [
            {
              src: '/images/aselsan-1.webp',
              name: 'ASELSAN Campus',
              caption: 'Group snapshot at the ASELSAN entrance.',
            },
            {
              src: '/images/aselsan-2.webp',
              name: 'Campus Courtyard',
              caption: 'Afternoon light across the building facade.',
            },
            {
              src: '/images/aselsan-3.webp',
              name: 'Anıtkabir Plaza',
              caption: 'The most meaningful stop of our Ankara itinerary.',
            },
            {
              src: '/images/aselsan-4.webp',
              name: 'National Library',
              caption: 'Looking up at the Cihannüma Reading Hall dome.',
            },
            {
              src: '/images/aselsan-5.webp',
              name: 'Anıtkabir Mausoleum',
              caption: 'Ceremonial plaza in late afternoon sun.',
            },
            {
              src: '/images/aselsan-6.gif',
              name: 'Conference Hall',
              caption: 'Spotted my shoulder in the back row of the ASELSAN talk.',
            },
          ],
        },
      ],
    },
    blog: {
      title: 'Blog & Notes',
      subtitle: 'Things I have built, ideas I plan to build, and quick notes along the way.',
      filterAria: 'Category filter',
      loading: 'Loading posts...',
      emptyPublished: 'No published posts yet — first update coming soon.',
      readMore: 'Read more',
      closeModal: 'Close post',
      categories: {
        all: 'All',
        built: 'Built',
        planning: 'Planning',
        notes: 'Notes',
      },
    },
    contact: {
      leadMuted: 'Have a project in mind?',
      leadBold: 'Let’s work together.',
      buttonLabel: 'Get in Touch',
      bubbleQuestion: 'Something on your mind?',
      namePlaceholder: 'Your name',
      emailPlaceholder: 'Your email address',
      bubblePlaceholder: 'Tell me briefly about your project or message...',
      emailLabel: 'E-mail',
      copyEmail: 'Copy',
      copied: 'Copied',
      writeNow: 'Send',
      sending: 'Sending...',
      sent: 'Message sent ✓',
      sendError: 'Could not send, please try again or email directly.',
      validationError: 'Please enter your name, a valid email address, and your message.',
      closeDrawer: 'Close',
    },
    footer: {
      copyright: '© 2026 Barış Kıymetli',
      cvLabel: 'CV (PDF)',
    },
  },
};
