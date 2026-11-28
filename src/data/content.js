export const CONTACT = {
  email: 'bariskiymetli123@outlook.com',
  github: 'https://github.com/bazzy2',
  instagram: 'https://instagram.com/brkymetli',
  linkedin: 'https://www.linkedin.com/in/bar%C4%B1%C5%9F-k%C4%B1ymetli-0aa7b9360/',
};

export const CONTENT = {
  tr: {
    nav: {
      menu: 'Menü',
      close: 'Kapat',
      items: [
        { id: 'hero', label: 'Ana Sayfa' },
        { id: 'work', label: 'Projeler' },
        { id: 'about', label: 'Hakkımda' },
        { id: 'contact', label: 'İletişim' },
      ],
    },
    hero: {
      headline: 'Sade, işlevsel ve akılda kalıcı web arayüzleri tasarlayıp kodluyorum.',
      intro:
        'Ben Barış Kıymetli. Burdur’da Web Tasarımı ve Kodlama eğitimi alıyor, Figma’da tasarladığım arayüzleri temiz ve hızlı frontend koduyla hayata geçiriyorum.',
      portraitAlt: 'Barış Kıymetli portre çizimi',
      ctaWork: 'Seçili işler',
      ctaContact: 'İletişime geç',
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
      openNotes: 'Kitabı aç',
      closeNotes: 'Kapat',
      items: [
        {
          id: 'kbdmousepad',
          index: '01',
          title: 'KbdMousePad',
          subtitle: '1000Hz Klavye & Mouse → Xbox 360 Kontrolcü',
          year: '2026',
          role: 'Masaüstü Uygulama · C#',
          stack: ['C#', 'Raw Input', '1000Hz', 'Virtual Controller'],
          linkLabel: 'GitHub Repo ↗',
          url: 'https://github.com/bazzy2/KbdMousePad',
          summary:
            'Klavye ve mouse girdilerini 1000Hz yüksek yoklama hızıyla sanal Xbox 360 kontrolcüsüne dönüştüren modern, reWASD tarzı masaüstü haritalama aracı.',
          notes: [
            'Windows Raw Input API ile gecikmesiz mouse-to-right-joystick dönüşümü ve hassas ölü bölge (deadzone) ayarı geliştirildi.',
            'Sade arayüzü ve düşük CPU yüküyle oyun içi anlık tepki verecek şekilde C# ile mimarisi kuruldu.',
          ],
        },
        {
          id: 'yoresepeti',
          index: '02',
          title: 'YöreSepeti',
          subtitle: 'Mobil E-Ticaret UI/UX — Figma',
          year: '2026',
          role: 'UI/UX Tasarım',
          stack: ['Figma', 'Mobil UI/UX', 'Prototip'],
          linkLabel: 'Figma Prototipi ↗',
          url: 'https://www.figma.com/design/YPOPdxatXZwH50N3vASzFX/Y%C3%B6reSepeti?node-id=0-1&t=n7nXabrP7RGmPssf-1',
          summary:
            'Yerel üreticileri ve yöresel ürünleri sade bir mobil alışveriş deneyimiyle buluşturan e-ticaret arayüzü.',
          notes: [
            'Karmaşık kategori yapıları yerine hızlı keşif ve temiz ürün kartlarıyla okunabilir bir alışveriş akışı kurgulandı.',
            'Figma üzerinde bileşen tabanlı tasarım sistemi ve interaktif ekran geçişleri hazırlandı.',
          ],
        },
        {
          id: 'terminal-valor',
          index: '03',
          title: 'Oyun İçi Web Arayüzleri',
          subtitle: 'Terminal Valor — Frontend & UI',
          year: '2026',
          role: 'Frontend Geliştirme',
          stack: ['HTML5', 'CSS3', 'JavaScript'],
          linkLabel: 'GitHub Repo ↗',
          url: 'https://github.com/EmirhanRadicus/Terminal-Valor-Klavye-Delikanl-s-',
          summary:
            'Terminal Valor (Klavye Delikanlısı) için geliştirilen oyun içi web arayüzleri ve frontend ekranları.',
          notes: [
            'Oyun içi atmosfere uygun kontrastlı arayüz bileşenleri ve akıcı geçişler geliştirildi.',
            'Hafif ve performanslı frontend yapısıyla doğrudan oyun içi kullanıma uyumlu hale getirildi.',
          ],
        },
      ],
    },
    about: {
      title: 'Hakkımda',
      bio:
        'Mehmet Akif Ersoy Üniversitesi’nde Web Tasarımı ve Kodlama öğrencisiyim. Sosyal medya ve marka görsellerinden modern web arayüzlerine kadar her işte temiz hiyerarşi, güçlü tipografi ve yüksek okunabilirliğe odaklanıyorum.',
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
          label: 'Frontend & Kodlama',
          value: 'HTML5, CSS3 / Modern CSS, JavaScript, React, jQuery, C#, Responsive Tasarım',
        },
        {
          num: '05',
          label: 'Diller & Durum',
          value: 'Türkçe (Ana Dil) · English B2/C1 — Freelance’e açık',
        },
      ],
    },
    contact: {
      leadMuted: 'Aklında bir proje mi var?',
      leadBold: 'Birlikte çalışalım.',
      buttonLabel: 'İletişime Geç',
      bubbleQuestion: 'Aklında ne var?',
      senderPlaceholder: 'E-posta adresin veya adın',
      bubblePlaceholder: 'Kısa bir mesaj yazabilirsin...',
      copyEmail: 'Kopyala',
      copied: 'Kopyalandı',
      writeNow: 'Gönder',
      sending: 'Gönderiliyor...',
      sent: 'Mesajın gönderildi ✓',
      sendError: 'Gönderilemedi, tekrar dene',
      closeDrawer: 'Kapat',
    },
    footer: {
      copyright: '© 2026 Barış Kıymetli',
    },
  },

  en: {
    nav: {
      menu: 'Menu',
      close: 'Close',
      items: [
        { id: 'hero', label: 'Home' },
        { id: 'work', label: 'Work' },
        { id: 'about', label: 'About' },
        { id: 'contact', label: 'Contact' },
      ],
    },
    hero: {
      headline: 'Designing and coding clear, functional, memorable web interfaces.',
      intro:
        'I’m Barış Kıymetli, a Web Design & Coding student in Burdur, Turkey. I turn Figma interface concepts into clean, fast frontend code.',
      portraitAlt: 'Barış Kıymetli portrait drawing',
      ctaWork: 'Selected work',
      ctaContact: 'Get in touch',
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
      openNotes: 'Open book',
      closeNotes: 'Close',
      items: [
        {
          id: 'kbdmousepad',
          index: '01',
          title: 'KbdMousePad',
          subtitle: '1000Hz Keyboard & Mouse → Virtual Xbox 360 Controller',
          year: '2026',
          role: 'Desktop App · C#',
          stack: ['C#', 'Raw Input', '1000Hz', 'Virtual Controller'],
          linkLabel: 'GitHub Repo ↗',
          url: 'https://github.com/bazzy2/KbdMousePad',
          summary:
            'Modern 1000Hz reWASD-style desktop mapper translating keyboard and Raw Input mouse motion into a virtual Xbox 360 controller.',
          notes: [
            'Built with Windows Raw Input API for low-latency mouse-to-right-joystick translation and tunable response curves.',
            'Engineered in C# with a lean interface and minimal CPU footprint for responsive gameplay.',
          ],
        },
        {
          id: 'yoresepeti',
          index: '02',
          title: 'YöreSepeti',
          subtitle: 'Mobile E-Commerce UI/UX — Figma',
          year: '2026',
          role: 'UI/UX Design',
          stack: ['Figma', 'Mobile UI/UX', 'Prototype'],
          linkLabel: 'Figma Prototype ↗',
          url: 'https://www.figma.com/design/YPOPdxatXZwH50N3vASzFX/Y%C3%B6reSepeti?node-id=0-1&t=n7nXabrP7RGmPssf-1',
          summary:
            'A mobile e-commerce interface connecting local producers and regional products through a clean shopping flow.',
          notes: [
            'Designed around fast discovery, clear hierarchy, and uncluttered product cards.',
            'Built as a component-based design system and interactive prototype in Figma.',
          ],
        },
        {
          id: 'terminal-valor',
          index: '03',
          title: 'In-Game Web Interfaces',
          subtitle: 'Terminal Valor — Frontend & UI',
          year: '2026',
          role: 'Frontend Development',
          stack: ['HTML5', 'CSS3', 'JavaScript'],
          linkLabel: 'GitHub Repo ↗',
          url: 'https://github.com/EmirhanRadicus/Terminal-Valor-Klavye-Delikanl-s-',
          summary:
            'In-game web interfaces and frontend views built for Terminal Valor (Klavye Delikanlısı).',
          notes: [
            'High-contrast UI views and smooth transitions tailored to the in-game atmosphere.',
            'Lightweight frontend architecture built for responsive in-game performance.',
          ],
        },
      ],
    },
    about: {
      title: 'About',
      bio:
        'Web Design & Coding student at Mehmet Akif Ersoy University. Across social visuals and modern web interfaces, I focus on clear hierarchy, strong typography, and effortless readability.',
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
          label: 'Frontend & Engineering',
          value: 'HTML5, CSS3 / Modern CSS, JavaScript, React, jQuery, C#, Responsive Design',
        },
        {
          num: '05',
          label: 'Languages & Status',
          value: 'Turkish (Native) · English B2/C1 — Open for freelance',
        },
      ],
    },
    contact: {
      leadMuted: 'Have a project in mind?',
      leadBold: 'Let’s work together.',
      buttonLabel: 'Get in Touch',
      bubbleQuestion: 'Something on your mind?',
      senderPlaceholder: 'Your email or name',
      bubblePlaceholder: 'Write a quick note...',
      copyEmail: 'Copy',
      copied: 'Copied',
      writeNow: 'Send',
      sending: 'Sending...',
      sent: 'Message sent ✓',
      sendError: 'Could not send, try again',
      closeDrawer: 'Close',
    },
    footer: {
      copyright: '© 2026 Barış Kıymetli',
    },
  },
};
