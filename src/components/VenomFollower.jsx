import { useEffect, useRef, useState } from 'react';

const ASOL_API_URL = 'https://asol-chat.notbaristr24.workers.dev';

const COPY = {
  tr: {
    intro: 'Ben Asol. Sohbet için tıkla.',
    portrait: 'Çok yakışıklı adamdır.',
    cv: 'Tek tıkla PDF. Doğrudan özgeçmiş.',
    contactBtn: 'İş konuşacaksan doğru yerdesin.',
    workBtn: 'Laf değil icraat burada.',
    kinetic: 'İyi söz.',
    projects: {
      kbdmousepad: 'KbdMousePad — C# ve Raw Input ile 1000Hz sanal Xbox kolu.',
      yoresepeti: 'YöreSepeti — Figma’da 13 ekranlık mobil e-ticaret tasarımı.',
      'terminal-valor': 'Terminal Valor — Saf HTML/CSS/JS oyun içi masaüstü arayüzü.',
      'baris-insaat': 'Barış İnşaat — Kurumsal kimlik, afiş, broşür ve kartvizit.',
    },
    about: {
      '01': 'Ortalama 3.91, her yerde bulamazsın.',
      '02': 'Hem UI tasarım hem frontend geliştirme.',
      '03': 'Figma, Photoshop, Illustrator ve XD.',
      '04': 'Temiz HTML, modern CSS, JS ve React.',
      '05': 'İngilizce B2/C1 — staj ve freelance’e açık.',
    },
    outside: 'ASELSAN Ankara teknik gezisinden kareler.',
    blog: '8 Şubat – 4 Haziran arası staj notları.',
    footer: 'Sayfanın sonu. Sorun varsa bana tıkla.',
    chatTitle: 'Asol',
    chatSub: 'Barış’ın portfolyo asistanı',
    chatWelcome: 'Ben Asol. Barış, projeleri, staj durumu veya iletişim hakkında sorabilirsin.',
    chatPlaceholder: 'Barış hakkında bir şey sor...',
    chatSend: 'Gönder',
    chatQuick: ['Staj durumu?', 'Projelerini anlat', 'Nasıl ulaşırım?'],
    chatGoContact: 'İletişim formu ↓',
  },
  en: {
    intro: 'I’m Asol. Click to chat.',
    portrait: 'Good-looking guy, honestly.',
    cv: 'One-click PDF resume.',
    contactBtn: 'Ready to talk work? Right here.',
    workBtn: 'Skip the talk, see the work.',
    kinetic: 'Good line.',
    projects: {
      kbdmousepad: 'KbdMousePad — 1000Hz virtual Xbox mapper in C# & Raw Input.',
      yoresepeti: 'YöreSepeti — 13-screen mobile e-commerce UI in Figma.',
      'terminal-valor': 'Terminal Valor — Zero-dependency in-game desktop UI.',
      'baris-insaat': 'Barış İnşaat — Brand identity, poster, brochure & cards.',
    },
    about: {
      '01': '3.91 GPA — you won’t find that everywhere.',
      '02': 'Handles both UI design and frontend.',
      '03': 'Figma, Photoshop, Illustrator, and XD.',
      '04': 'Clean HTML, modern CSS, JS, and React.',
      '05': 'English B2/C1 — open for internships & freelance.',
    },
    outside: 'Shots from the ASELSAN Ankara technical trip.',
    blog: 'Internship notes (Feb 8 – Jun 4).',
    footer: 'End of the page. Click me if you have a question.',
    chatTitle: 'Asol',
    chatSub: 'Barış’s portfolio assistant',
    chatWelcome: 'I’m Asol. Ask me about Barış, his projects, internship dates, or contact info.',
    chatPlaceholder: 'Ask something about Barış...',
    chatSend: 'Send',
    chatQuick: ['Internship?', 'Tell me about projects', 'Contact info'],
    chatGoContact: 'Contact form ↓',
  },
};

function detectContext(target, lang) {
  const d = COPY[lang] || COPY.tr;

  // If a project folder modal is currently open, keep telling its story!
  const openFolio = document.querySelector('.folio-modal-backdrop[data-project-id]');
  if (openFolio) {
    const pid = openFolio.getAttribute('data-project-id');
    if (pid && d.projects[pid]) return d.projects[pid];
  }

  if (!target || typeof target.closest !== 'function') return null;

  // Specific buttons first
  if (target.closest('a[href="/cv.pdf"]')) return d.cv;
  if (target.closest('.venom-btn') || target.closest('a[href="#contact"]')) return d.contactBtn;
  if (target.closest('a[href="#work"]')) return d.workBtn;

  // Portrait
  if (target.closest('.hero-portrait-wrap')) return d.portrait;

  // Kinetic manifesto band
  if (target.closest('#kinetic')) return d.kinetic;

  // Project folder cards
  const folioCard = target.closest('.folio-pedestal[data-project-id]');
  if (folioCard) {
    const pid = folioCard.getAttribute('data-project-id');
    if (pid && d.projects[pid]) return d.projects[pid];
  }

  // About ledger rows (01..05)
  const aboutRow = target.closest('.about-ledger-row[data-about-row]');
  if (aboutRow) {
    const num = aboutRow.getAttribute('data-about-row');
    if (num && d.about[num]) return d.about[num];
  }

  // Outside photo stack
  if (target.closest('.photo-stack-card') || target.closest('.photo-stack-stage')) {
    return d.outside;
  }

  // Blog cards
  if (target.closest('.blog-card') || target.closest('#blog')) {
    if (target.closest('.blog-card') || target.closest('.blog-empty')) {
      return d.blog;
    }
  }

  // Footer
  if (target.closest('.site-footer')) return d.footer;

  return null;
}

/**
 * Asol — Barış's persistent Venom symbiote companion.
 * Spawns immediately on site load, waves hello ("Ben Asol."), follows the cursor
 * from a polite distance with idle animations (blinking, glancing, breathing, waving),
 * and delivers tailored commentary across every section and open project folder.
 */
export default function VenomFollower({ lang = 'tr', onCatch }) {
  const canvasRef = useRef(null);
  const orbBtnRef = useRef(null);
  const bubbleRef = useRef(null);
  const chatEndRef = useRef(null);
  const [bubbleText, setBubbleText] = useState(() => (COPY[lang] || COPY.tr).intro);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatSending, setChatSending] = useState(false);
  const [chatMessages, setChatMessages] = useState(() => [
    { role: 'model', text: (COPY[lang] || COPY.tr).chatWelcome },
  ]);
  const hideTimerRef = useRef(null);
  const langRef = useRef(lang);
  const chatOpenRef = useRef(false);
  const introDoneRef = useRef(false);

  useEffect(() => {
    chatOpenRef.current = chatOpen;
    if (chatOpen) setBubbleText('');
  }, [chatOpen]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, chatOpen]);

  useEffect(() => {
    langRef.current = lang;
    if (!introDoneRef.current) {
      setBubbleText((COPY[lang] || COPY.tr).intro);
    }
  }, [lang]);

  const sendToAsol = async (textToSend) => {
    const clean = textToSend.trim();
    if (!clean || chatSending) return;
    const userMsg = { role: 'user', text: clean };
    const nextHistory = [...chatMessages, userMsg];
    setChatMessages(nextHistory);
    setChatInput('');
    setChatSending(true);

    try {
      const res = await fetch(ASOL_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: clean,
          history: chatMessages.slice(-6),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (data?.reply) {
        setChatMessages((prev) => [...prev, { role: 'model', text: data.reply }]);
      } else if (res.status === 503) {
        setChatMessages((prev) => [
          ...prev,
          {
            role: 'model',
            text:
              lang === 'tr'
                ? 'API anahtarı henüz bağlanmadı. Şimdilik iletişim formundan Barış’a ulaşabilirsin.'
                : 'API key is not connected yet. You can reach Barış via the contact form.',
          },
        ]);
      } else {
        throw new Error('Request failed');
      }
    } catch {
      setChatMessages((prev) => [
        ...prev,
        {
          role: 'model',
          text:
            lang === 'tr'
              ? 'Bağlantı kurulamadı. İstersen doğrudan iletişim formundan yazabilirsin.'
              : 'Could not connect right now. Feel free to use the contact form directly.',
        },
      ]);
    } finally {
      setChatSending(false);
    }
  };

  // Initial greeting on load: "Ben Asol." while waving for ~3.6 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      introDoneRef.current = true;
      setBubbleText((cur) => {
        if (cur === COPY.tr.intro || cur === COPY.en.intro) return '';
        return cur;
      });
    }, 3600);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = window.innerWidth;
    let h = window.innerHeight;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    // Spawn gracefully on upper-right side of Hero
    const startX = Math.max(120, w - 130);
    const startY = 148;

    let mouseX = startX;
    let mouseY = startY;
    let hasMovedMouse = false;
    let lastMoveTime = performance.now();
    const spawnTime = performance.now();

    let x = startX;
    let y = startY;
    let vx = 0;
    let vy = 0;
    let bubbleX = startX;
    let bubbleY = startY - 64;
    let scaleIn = 0.05;

    // Idle eye blink & glance state
    let nextBlinkAt = performance.now() + 2600;
    let blinkAmount = 0;
    let idleGlanceAngle = 0;
    let nextGlanceAt = performance.now() + 3000;

    const trail = Array.from({ length: 6 }, (_, i) => ({
      x: startX,
      y: startY,
      r: 13 - i * 1.7,
    }));

    const updateContextFromTarget = (target) => {
      // If chat panel, Lightbox, or Blog reader is open, stay quiet
      if (chatOpenRef.current || document.querySelector('.lightbox-backdrop, .blog-modal-backdrop')) {
        setBubbleText('');
        return;
      }

      if (
        target &&
        typeof target.closest === 'function' &&
        (target.closest('.venom-follower-bubble') ||
          target.closest('.venom-follower-hitbox') ||
          target.closest('.asol-chat-panel'))
      ) {
        return;
      }

      const nextLine = detectContext(target, langRef.current);
      if (nextLine) {
        introDoneRef.current = true;
        if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
        setBubbleText(nextLine);
      } else if (introDoneRef.current) {
        if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
        hideTimerRef.current = setTimeout(() => {
          // Keep open folder story visible if folder is still open
          const openFolio = document.querySelector('.folio-modal-backdrop[data-project-id]');
          if (openFolio) {
            const pid = openFolio.getAttribute('data-project-id');
            const d = COPY[langRef.current] || COPY.tr;
            if (pid && d.projects[pid]) {
              setBubbleText(d.projects[pid]);
              return;
            }
          }
          setBubbleText('');
        }, 650);
      }
    };

    const onPointerMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      hasMovedMouse = true;
      lastMoveTime = performance.now();
      updateContextFromTarget(e.target);
    };

    // Also update immediately when clicking a project folder open/closed
    const onClick = (e) => {
      setTimeout(() => {
        updateContextFromTarget(e.target);
      }, 60);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('click', onClick, { passive: true });

    let rafId = null;

    const draw = (now) => {
      const t = now * 0.001;
      const sinceSpawn = (now - spawnTime) * 0.001;
      const idleSec = (now - lastMoveTime) * 0.001;
      const isIntroWaving = sinceSpawn < 3.6;
      const isIdle = hasMovedMouse && idleSec > 2.2;

      scaleIn += (1 - scaleIn) * 0.09;

      // Blinking animation every ~3.4 - 5.2s
      if (now >= nextBlinkAt) {
        blinkAmount = 1;
        nextBlinkAt = now + 3200 + Math.random() * 2200;
      }
      if (blinkAmount > 0.01) {
        blinkAmount *= 0.8;
      } else {
        blinkAmount = 0;
      }

      // Idle curious eye glancing
      if (isIdle && now >= nextGlanceAt) {
        idleGlanceAngle = (Math.random() - 0.5) * Math.PI * 1.4;
        nextGlanceAt = now + 1800 + Math.random() * 1800;
      }

      const dx = mouseX - x;
      const dy = mouseY - y;
      const dist = Math.hypot(dx, dy) || 1;
      const cursorAngle = Math.atan2(dy, dx);
      const lookAngle = isIdle ? idleGlanceAngle : cursorAngle;

      const STALK_DIST = 118;
      let targetX = x;
      let targetY = y;

      if (!hasMovedMouse) {
        targetX = Math.max(120, w - 130);
        targetY = 148;
      } else if (dist > STALK_DIST + 14) {
        // Glide calmly toward the stalking radius, then stop cleanly inside the deadzone
        targetX = mouseX - Math.cos(cursorAngle) * STALK_DIST;
        targetY = mouseY - Math.sin(cursorAngle) * STALK_DIST;
      }

      // Calm, weighted physics (no jittering, no pendulum swinging)
      vx = (vx + (targetX - x) * 0.026) * 0.84;
      vy = (vy + (targetY - y) * 0.026) * 0.84;
      if (Math.abs(vx) < 0.03) vx = 0;
      if (Math.abs(vy) < 0.03) vy = 0;
      x += vx;
      y += vy;

      x = Math.max(28, Math.min(w - 28, x));
      y = Math.max(28, Math.min(h - 28, y));

      // Subtle vertical breathing ONLY on the drawn body (never shakes the speech bubble!)
      const breathBobY = Math.sin(t * 1.45) * 2.0;
      const drawX = x;
      const drawY = y + breathBobY;

      let prevX = drawX;
      let prevY = drawY;
      for (let i = 0; i < trail.length; i++) {
        const p = trail[i];
        p.x += (prevX - p.x) * (0.24 - i * 0.02);
        p.y += (prevY - p.y) * (0.24 - i * 0.02);
        prevX = p.x;
        prevY = p.y;
      }

      if (orbBtnRef.current) {
        orbBtnRef.current.style.transform = `translate3d(${drawX - 22}px, ${drawY - 22}px, 0) scale(${scaleIn.toFixed(
          3
        )})`;
      }
      if (bubbleRef.current) {
        const bw = bubbleRef.current.offsetWidth || 240;
        const bh = bubbleRef.current.offsetHeight || 38;
        const desiredBx = Math.max(14, Math.min(w - bw - 14, x - bw / 2));
        const desiredBy = y < bh + 46 ? y + 34 : y - bh - 32;
        // Smooth, rock-steady bubble anchor with deadzone so text stays completely still & readable
        const bdx = desiredBx - bubbleX;
        const bdy = desiredBy - bubbleY;
        if (Math.hypot(bdx, bdy) > 1.5) {
          bubbleX += bdx * 0.14;
          bubbleY += bdy * 0.14;
        }
        bubbleRef.current.style.transform = `translate3d(${Math.round(bubbleX)}px, ${Math.round(
          bubbleY
        )}px, 0)`;
      }

      ctx.clearRect(0, 0, w, h);

      const speed = Math.hypot(vx, vy);
      const breathe = 1 + Math.sin(t * 1.6) * 0.03;
      const bodyR = 20 * scaleIn * breathe;

      // 1. Soft ground shadow
      ctx.save();
      ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
      ctx.beginPath();
      ctx.ellipse(drawX + 2, y + 27 * scaleIn, bodyR * 0.82, 4.5 * scaleIn, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 2. Calm waving symbiote hand on arrival (and occasional gentle idle wave)
      const idleWavePhase = isIdle && Math.sin(t * 0.45) > 0.82;
      if (isIntroWaving || idleWavePhase) {
        const wave = Math.sin(t * 6.5) * 0.34;
        const baseAngle = -0.65;
        const armAngle = baseAngle + wave;
        const ax0 = drawX + Math.cos(baseAngle) * (bodyR * 0.75);
        const ay0 = drawY + Math.sin(baseAngle) * (bodyR * 0.75);
        const elbowX = drawX + Math.cos(armAngle - 0.15) * (bodyR + 14 * scaleIn);
        const elbowY = drawY + Math.sin(armAngle - 0.15) * (bodyR + 14 * scaleIn);
        const handX = drawX + Math.cos(armAngle) * (bodyR + 25 * scaleIn);
        const handY = drawY + Math.sin(armAngle) * (bodyR + 25 * scaleIn);

        ctx.save();
        ctx.strokeStyle = '#090a0e';
        ctx.fillStyle = '#090a0e';
        ctx.lineCap = 'round';
        ctx.lineWidth = 4.6 * scaleIn;
        ctx.beginPath();
        ctx.moveTo(ax0, ay0);
        ctx.quadraticCurveTo(elbowX, elbowY, handX, handY);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(handX, handY, 4.2 * scaleIn, 0, Math.PI * 2);
        ctx.fill();
        for (let f = -1; f <= 1; f++) {
          const fa = armAngle + f * 0.36;
          ctx.lineWidth = 2.1 * scaleIn;
          ctx.beginPath();
          ctx.moveTo(handX, handY);
          ctx.lineTo(
            handX + Math.cos(fa) * 7.5 * scaleIn,
            handY + Math.sin(fa) * 7.5 * scaleIn
          );
          ctx.stroke();
        }
        ctx.restore();
      }

      // 3. Gentle organic black tendrils reaching toward the cursor
      const reachLen = Math.min(dist * 0.32, 34 + speed * 2.2) * scaleIn;
      const tendrilAngles = [-0.42, -0.14, 0.16, 0.44];
      ctx.save();
      ctx.strokeStyle = '#0a0b0e';
      ctx.lineCap = 'round';
      for (let i = 0; i < tendrilAngles.length; i++) {
        const a = cursorAngle + tendrilAngles[i] + Math.sin(t * 2.0 + i * 1.9) * 0.1;
        const len = (hasMovedMouse ? reachLen : 12 * scaleIn) * (i === 1 || i === 2 ? 1.0 : 0.72);
        const startTx = drawX + Math.cos(a) * (bodyR * 0.65);
        const startTy = drawY + Math.sin(a) * (bodyR * 0.65);
        const midA = a + Math.sin(t * 2.4 + i * 2.3) * 0.18;
        const ctrlX = drawX + Math.cos(midA) * (bodyR + len * 0.55);
        const ctrlY = drawY + Math.sin(midA) * (bodyR + len * 0.55);
        const endX = drawX + Math.cos(a) * (bodyR + len);
        const endY = drawY + Math.sin(a) * (bodyR + len);

        ctx.lineWidth = (i === 1 || i === 2 ? 3.8 : 2.4) * scaleIn;
        ctx.beginPath();
        ctx.moveTo(startTx, startTy);
        ctx.quadraticCurveTo(ctrlX, ctrlY, endX, endY);
        ctx.stroke();

        ctx.fillStyle = '#0a0b0e';
        ctx.beginPath();
        ctx.arc(endX, endY, (i === 1 || i === 2 ? 2.2 : 1.5) * scaleIn, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // 4. Trailing liquid goo droplets (only visible while actually moving)
      if (speed > 0.35) {
        ctx.save();
        ctx.fillStyle = '#0b0c10';
        for (let i = trail.length - 1; i >= 0; i--) {
          const p = trail[i];
          const r = Math.max(1.5, p.r * scaleIn * Math.min(1, speed * 0.45));
          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // 5. Main glossy organic breathing symbiote body
      ctx.save();
      ctx.translate(drawX, drawY);
      const grad = ctx.createRadialGradient(
        -bodyR * 0.35,
        -bodyR * 0.38,
        bodyR * 0.12,
        0,
        0,
        bodyR * 1.15
      );
      grad.addColorStop(0, '#3a4152');
      grad.addColorStop(0.28, '#14161c');
      grad.addColorStop(0.75, '#07080a');
      grad.addColorStop(1, '#020203');
      ctx.fillStyle = grad;

      ctx.beginPath();
      const lobes = 24;
      for (let i = 0; i <= lobes; i++) {
        const theta = (i / lobes) * Math.PI * 2;
        const wobble =
          Math.sin(theta * 3 + t * 1.9) * 1.1 +
          Math.cos(theta * 5 - t * 1.5) * 0.7;
        const stretch =
          hasMovedMouse && speed > 0.4
            ? Math.max(0, Math.cos(theta - cursorAngle)) * Math.min(5.5, speed * 0.4)
            : 0;
        const r = (bodyR + wobble + stretch) * scaleIn;
        const px = Math.cos(theta) * r;
        const py = Math.sin(theta) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = 'rgba(180, 200, 235, 0.28)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // 6. Expressive white Venom eyes with natural blink & idle glance
      const lookX = Math.cos(lookAngle) * 4.0 * scaleIn;
      const lookY = Math.sin(lookAngle) * 3.8 * scaleIn;
      const eyeH = Math.max(0.45, 2.7 * (1 - blinkAmount * 0.88)) * scaleIn;
      ctx.fillStyle = '#f7f9fc';

      ctx.save();
      ctx.translate(lookX - 6.2 * scaleIn, lookY - 1.5 * scaleIn);
      ctx.rotate(-0.32);
      ctx.beginPath();
      ctx.ellipse(0, 0, 5.2 * scaleIn, eyeH, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.translate(lookX + 6.2 * scaleIn, lookY - 1.5 * scaleIn);
      ctx.rotate(0.32);
      ctx.beginPath();
      ctx.ellipse(0, 0, 5.2 * scaleIn, eyeH, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.restore();

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('click', onClick);
    };
  }, []);

  const d = COPY[lang] || COPY.tr;

  return (
    <>
      <canvas ref={canvasRef} className="venom-follower-canvas" aria-hidden="true" />
      <button
        ref={bubbleRef}
        type="button"
        className={`venom-follower-bubble ${bubbleText && !chatOpen ? 'is-visible' : ''}`}
        onClick={() => setChatOpen(true)}
        tabIndex={bubbleText && !chatOpen ? 0 : -1}
      >
        {bubbleText}
      </button>
      <button
        ref={orbBtnRef}
        type="button"
        className="venom-follower-hitbox"
        onClick={() => setChatOpen((o) => !o)}
        aria-label={d.intro}
        title={d.intro}
      />

      {chatOpen && (
        <aside className="asol-chat-panel" role="dialog" aria-label="Asol Chat">
          <div className="asol-chat-head">
            <div>
              <strong className="asol-chat-name">{d.chatTitle}</strong>
              <span className="asol-chat-sub">{d.chatSub}</span>
            </div>
            <div className="asol-chat-head-actions">
              <button
                type="button"
                className="asol-chat-link"
                onClick={() => {
                  setChatOpen(false);
                  onCatch?.();
                }}
              >
                {d.chatGoContact}
              </button>
              <button
                type="button"
                className="asol-chat-close"
                onClick={() => setChatOpen(false)}
                aria-label="Kapat"
              >
                ×
              </button>
            </div>
          </div>

          <div className="asol-chat-body">
            {chatMessages.map((m, i) => (
              <div
                key={i}
                className={`asol-msg ${m.role === 'user' ? 'asol-msg--user' : 'asol-msg--bot'}`}
              >
                {m.text}
              </div>
            ))}
            {chatSending && <div className="asol-msg asol-msg--bot">...</div>}
            <div ref={chatEndRef} />
          </div>

          {chatMessages.length <= 2 && (
            <div className="asol-quick-row">
              {d.chatQuick.map((q) => (
                <button
                  key={q}
                  type="button"
                  className="asol-quick-chip"
                  disabled={chatSending}
                  onClick={() => sendToAsol(q)}
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          <form
            className="asol-chat-form"
            onSubmit={(e) => {
              e.preventDefault();
              sendToAsol(chatInput);
            }}
          >
            <input
              type="text"
              className="asol-chat-input"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder={d.chatPlaceholder}
              maxLength={300}
              disabled={chatSending}
            />
            <button
              type="submit"
              className="asol-chat-send"
              disabled={chatSending || !chatInput.trim()}
            >
              {d.chatSend}
            </button>
          </form>
        </aside>
      )}
    </>
  );
}
