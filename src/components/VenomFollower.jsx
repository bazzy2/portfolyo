import { useEffect, useRef, useState } from 'react';

const CONTEXT_LINES = {
  tr: {
    wakeup: 'Yardımcı olabileceğim bir şey var mı?',
    projectFallback: 'Benzer bir proje mi planlıyorsun? Yaz, konuşalım ↗',
    photo: 'Saha notları & geziler · İletişime geçmek için tıkla ↗',
    portrait: 'Yardımcı olabileceğim bir şey var mı? ↗',
    blog: 'Staj veya proje için doğrudan yazabilirsin ↗',
    about: 'Birlikte çalışmak ister misin? Tıkla ↗',
  },
  en: {
    wakeup: 'Anything I can help you with?',
    projectFallback: 'Planning a similar project? Let’s talk ↗',
    photo: 'Field notes & trips · Click to get in touch ↗',
    portrait: 'Anything I can help you with? ↗',
    blog: 'Reach out directly for internships or projects ↗',
    about: 'Interested in working together? Click here ↗',
  },
};

function detectContext(target, lang) {
  if (!target || typeof target.closest !== 'function') return null;

  const folio = target.closest('.folio-pedestal');
  if (folio) {
    const titleEl = folio.querySelector('.folio-cover-title');
    const projectName = titleEl?.textContent?.trim();
    if (projectName) {
      return lang === 'tr'
        ? `${projectName} benzeri bir proje mi? Yaz, konuşalım ↗`
        : `Need something like ${projectName}? Let’s talk ↗`;
    }
    return CONTEXT_LINES[lang]?.projectFallback || CONTEXT_LINES.tr.projectFallback;
  }

  if (target.closest('.photo-stack-card') || target.closest('.photo-stack-stage')) {
    return CONTEXT_LINES[lang]?.photo || CONTEXT_LINES.tr.photo;
  }

  if (target.closest('.hero-portrait-wrap')) {
    return CONTEXT_LINES[lang]?.portrait || CONTEXT_LINES.tr.portrait;
  }

  if (target.closest('.blog-card')) {
    return CONTEXT_LINES[lang]?.blog || CONTEXT_LINES.tr.blog;
  }

  if (target.closest('.about-ledger-right')) {
    return CONTEXT_LINES[lang]?.about || CONTEXT_LINES.tr.about;
  }

  return null;
}

function isAnyModalOpen() {
  return Boolean(
    document.querySelector('.folio-backdrop, .lightbox-backdrop, .blog-modal-backdrop')
  );
}

/**
 * Full-viewport Venom symbiote stalker that awakens once the user hovers
 * the "İletişime Geç" button and playfully trails the cursor from a distance
 * across the entire page without blocking normal clicks.
 */
export default function VenomFollower({ active, origin, lang = 'tr', drawerOpen = false, onCatch }) {
  const canvasRef = useRef(null);
  const orbBtnRef = useRef(null);
  const bubbleRef = useRef(null);
  const [bubbleText, setBubbleText] = useState('');
  const hideTimerRef = useRef(null);
  const langRef = useRef(lang);
  const drawerOpenRef = useRef(drawerOpen);

  useEffect(() => {
    langRef.current = lang;
  }, [lang]);

  useEffect(() => {
    drawerOpenRef.current = drawerOpen;
    if (drawerOpen) {
      setBubbleText('');
    }
  }, [drawerOpen]);

  // Brief greeting on first wake-up, then stay quiet until hovering projects/photos
  useEffect(() => {
    if (!active) return;
    const greeting = CONTEXT_LINES[langRef.current]?.wakeup || CONTEXT_LINES.tr.wakeup;
    setBubbleText(greeting);
    hideTimerRef.current = setTimeout(() => {
      setBubbleText((cur) => (cur === greeting ? '' : cur));
    }, 2800);
    return () => {
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    };
  }, [active]);

  useEffect(() => {
    if (!active) return;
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

    const startX = origin?.x ?? w / 2;
    const startY = origin?.y ?? h - 120;

    let mouseX = startX;
    let mouseY = startY;
    let x = startX;
    let y = startY;
    let vx = 0;
    let vy = 0;
    let scaleIn = 0.05;

    const trail = Array.from({ length: 6 }, (_, i) => ({
      x: startX,
      y: startY,
      r: 13 - i * 1.7,
    }));

    const onPointerMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (drawerOpenRef.current || isAnyModalOpen()) {
        setBubbleText('');
        return;
      }

      if (
        e.target &&
        typeof e.target.closest === 'function' &&
        (e.target.closest('.venom-follower-bubble') || e.target.closest('.venom-follower-hitbox'))
      ) {
        return;
      }

      const nextLine = detectContext(e.target, langRef.current);
      if (nextLine) {
        if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
        setBubbleText(nextLine);
      } else {
        if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
        hideTimerRef.current = setTimeout(() => {
          setBubbleText('');
        }, 700);
      }
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let rafId = null;

    const draw = (now) => {
      const t = now * 0.001;
      scaleIn += (1 - scaleIn) * 0.09;

      const dx = mouseX - x;
      const dy = mouseY - y;
      const dist = Math.hypot(dx, dy) || 1;
      const angle = Math.atan2(dy, dx);

      const STALK_DIST = 112;
      let targetX = x;
      let targetY = y;

      if (dist > STALK_DIST + 8) {
        targetX = mouseX - Math.cos(angle) * STALK_DIST;
        targetY = mouseY - Math.sin(angle) * STALK_DIST;
      } else if (dist < 62) {
        targetX = x + Math.cos(angle + Math.PI * 0.5) * 0.6;
        targetY = y + Math.sin(angle + Math.PI * 0.5) * 0.6;
      }

      const floatX = Math.cos(t * 2.1) * 4;
      const floatY = Math.sin(t * 2.7) * 5;

      vx = (vx + (targetX + floatX - x) * 0.055) * 0.82;
      vy = (vy + (targetY + floatY - y) * 0.055) * 0.82;
      x += vx;
      y += vy;

      x = Math.max(26, Math.min(w - 26, x));
      y = Math.max(26, Math.min(h - 26, y));

      let prevX = x;
      let prevY = y;
      for (let i = 0; i < trail.length; i++) {
        const p = trail[i];
        p.x += (prevX - p.x) * (0.28 - i * 0.025);
        p.y += (prevY - p.y) * (0.28 - i * 0.025);
        prevX = p.x;
        prevY = p.y;
      }

      if (orbBtnRef.current) {
        orbBtnRef.current.style.transform = `translate3d(${x - 22}px, ${y - 22}px, 0) scale(${scaleIn.toFixed(
          3
        )})`;
      }
      if (bubbleRef.current) {
        const bw = bubbleRef.current.offsetWidth || 240;
        const bx = Math.max(14, Math.min(w - bw - 14, x - bw / 2));
        const by = y < 92 ? y + 32 : y - 62;
        bubbleRef.current.style.transform = `translate3d(${bx}px, ${by}px, 0) scale(${scaleIn.toFixed(
          3
        )})`;
      }

      ctx.clearRect(0, 0, w, h);

      const speed = Math.hypot(vx, vy);
      const bodyR = 20 * scaleIn;

      // 1. Soft ground shadow
      ctx.save();
      ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
      ctx.beginPath();
      ctx.ellipse(x + 2, y + bodyR + 7, bodyR * 0.85, 5 * scaleIn, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 2. Reaching fibrous black tendrils toward the cursor
      const reachLen = Math.min(dist * 0.44, 58 + speed * 2.6) * scaleIn;
      const tendrilAngles = [-0.42, -0.14, 0.16, 0.44];
      ctx.save();
      ctx.strokeStyle = '#0a0b0e';
      ctx.lineCap = 'round';
      for (let i = 0; i < tendrilAngles.length; i++) {
        const a = angle + tendrilAngles[i] + Math.sin(t * 4.2 + i * 1.9) * 0.14;
        const len = reachLen * (i === 1 || i === 2 ? 1.0 : 0.72);
        const startTx = x + Math.cos(a) * (bodyR * 0.65);
        const startTy = y + Math.sin(a) * (bodyR * 0.65);
        const midA = a + Math.sin(t * 5.2 + i * 2.3) * 0.24;
        const ctrlX = x + Math.cos(midA) * (bodyR + len * 0.55);
        const ctrlY = y + Math.sin(midA) * (bodyR + len * 0.55);
        const endX = x + Math.cos(a) * (bodyR + len);
        const endY = y + Math.sin(a) * (bodyR + len);

        ctx.lineWidth = (i === 1 || i === 2 ? 4.2 : 2.6) * scaleIn;
        ctx.beginPath();
        ctx.moveTo(startTx, startTy);
        ctx.quadraticCurveTo(ctrlX, ctrlY, endX, endY);
        ctx.stroke();

        ctx.fillStyle = '#0a0b0e';
        ctx.beginPath();
        ctx.arc(endX, endY, (i === 1 || i === 2 ? 2.6 : 1.7) * scaleIn, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // 3. Trailing liquid goo droplets
      ctx.save();
      ctx.fillStyle = '#0b0c10';
      for (let i = trail.length - 1; i >= 0; i--) {
        const p = trail[i];
        const r = Math.max(1.5, p.r * scaleIn);
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // 4. Main glossy organic wobbling symbiote body
      ctx.save();
      ctx.translate(x, y);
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
          Math.sin(theta * 3 + t * 4.5) * 1.6 +
          Math.cos(theta * 5 - t * 3.2) * 1.1;
        const stretch = Math.max(0, Math.cos(theta - angle)) * Math.min(7, speed * 0.45 + 2.5);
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

      // 5. White Venom eyes looking toward the cursor
      const lookX = Math.cos(angle) * 4.2 * scaleIn;
      const lookY = Math.sin(angle) * 4.2 * scaleIn;
      ctx.fillStyle = '#f7f9fc';

      ctx.save();
      ctx.translate(lookX - 6.2 * scaleIn, lookY - 1.5 * scaleIn);
      ctx.rotate(-0.32);
      ctx.beginPath();
      ctx.ellipse(0, 0, 5.2 * scaleIn, 2.7 * scaleIn, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.translate(lookX + 6.2 * scaleIn, lookY - 1.5 * scaleIn);
      ctx.rotate(0.32);
      ctx.beginPath();
      ctx.ellipse(0, 0, 5.2 * scaleIn, 2.7 * scaleIn, 0, 0, Math.PI * 2);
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
    };
  }, [active, origin]);

  if (!active) return null;

  const fallbackAria = CONTEXT_LINES[lang]?.wakeup || CONTEXT_LINES.tr.wakeup;

  return (
    <>
      <canvas ref={canvasRef} className="venom-follower-canvas" aria-hidden="true" />
      <button
        ref={bubbleRef}
        type="button"
        className={`venom-follower-bubble ${bubbleText ? 'is-visible' : ''}`}
        onClick={onCatch}
        tabIndex={bubbleText ? 0 : -1}
      >
        {bubbleText}
      </button>
      <button
        ref={orbBtnRef}
        type="button"
        className="venom-follower-hitbox"
        onClick={onCatch}
        aria-label={fallbackAria}
        title={fallbackAria}
      />
    </>
  );
}
