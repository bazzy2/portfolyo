import { useEffect, useRef, useState } from 'react';
import { SITE_CONFIG } from '../data/content';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import VenomFollower from './VenomFollower';

const MAX_BLOBS = 14;
const MAX_STRANDS = 12;

const VERT_SRC = `
attribute vec2 a_pos;
void main() {
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`;

// All coordinates are scaled by 0.01 (1 unit = 100px) so mediump 16-bit mobile GPUs NEVER overflow!
const FRAG_SRC = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_btn;
uniform vec2 u_btnHalf;
uniform vec2 u_mouse;
uniform float u_pull;
uniform float u_dark;
uniform vec4 u_blobs[${MAX_BLOBS}];
uniform vec4 u_strandA[${MAX_STRANDS}];
uniform vec4 u_strandB[${MAX_STRANDS}];

float smin(float a, float b, float k) {
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}

float sdPill(vec2 p, vec2 halfSize) {
  float r = halfSize.y;
  vec2 q = abs(p) - vec2(max(halfSize.x - r, 0.0), 0.0);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

float sdFibrousStrand(vec2 p, vec2 a, vec2 b, vec4 params) {
  vec2 ab = b - a;
  float lenSq = dot(ab, ab);
  if (lenSq < 0.0004) return 10.0;
  float len = sqrt(lenSq);
  vec2 dir = ab / len;
  vec2 perp = vec2(-dir.y, dir.x);

  float t = clamp(dot(p - a, ab) / lenSq, 0.0, 1.0);
  float bow = sin(t * 3.14159265) * params.w;
  vec2 spinePt = mix(a, b, t) + perp * bow;

  float pinch = sin(t * 3.14159265);
  float rBase = mix(params.x, params.z, t);
  float r = mix(rBase, params.y, pow(pinch, 0.72));

  return length(p - spinePt) - r;
}

float symbioteNoise(vec2 p, float t) {
  vec2 q = p * 2.6;
  float n = sin(q.x * 2.1 + t * 1.9 + sin(q.y * 1.7 - t * 1.4)) * 0.5;
  n += sin(q.y * 2.9 - t * 2.3 + cos(q.x * 2.4 + t * 1.1)) * 0.35;
  n += cos((q.x + q.y) * 3.8 + t * 3.1) * 0.15;
  return n;
}

float fiberRelief(vec2 p, vec2 pullDir, float t) {
  vec2 perp = vec2(-pullDir.y, pullDir.x);
  float along = dot(p, pullDir) * 3.2;
  float across = dot(p, perp) * 14.0;
  float fibers = sin(across + sin(along * 1.8 - t * 2.2) * 1.4) * 0.65;
  fibers += sin(across * 2.1 - t * 1.5 + cos(along * 2.6)) * 0.35;
  return fibers;
}

float mapField(vec2 p) {
  vec2 bp = p - u_btn;
  float ripple = symbioteNoise(bp, u_time) * (0.028 + u_pull * 0.035);
  float d = sdPill(bp, u_btnHalf) + ripple;

  float kBlob = 0.20 + u_pull * 0.08;
  for (int i = 0; i < ${MAX_BLOBS}; i++) {
    vec4 b = u_blobs[i];
    if (b.z > 0.005) {
      float db = length(p - b.xy) - b.z;
      d = smin(d, db, kBlob);
    }
  }

  float kStrand = 0.11;
  for (int j = 0; j < ${MAX_STRANDS}; j++) {
    vec4 sa = u_strandA[j];
    vec4 sb = u_strandB[j];
    if (sb.x > 0.002) {
      float ds = sdFibrousStrand(p, sa.xy, sa.zw, sb);
      d = smin(d, ds, kStrand);
    }
  }

  return d;
}

float getHeight(vec2 p, vec2 pullDir) {
  float d = mapField(p);
  float edge = clamp(-d / 0.24, 0.0, 1.0);
  float dome = sqrt(max(0.0, 1.0 - (1.0 - edge) * (1.0 - edge)));
  float fibers = fiberRelief(p - u_btn, pullDir, u_time) * (0.045 + u_pull * 0.035) * smoothstep(0.0, 0.4, edge);
  return dome + fibers;
}

void main() {
  // Normalized units (1.0 = 100 CSS px) — completely safe on 16-bit mobile GPUs
  vec2 p = vec2(gl_FragCoord.x, u_res.y - gl_FragCoord.y) * 0.01;

  float d = mapField(p);

  float dShadow = mapField(p - vec2(0.03, 0.10));
  float shadowAlpha = smoothstep(0.20, -0.03, dShadow) * mix(0.22, 0.52, u_dark);

  float alpha = smoothstep(0.014, -0.014, d);

  if (alpha < 0.002) {
    if (shadowAlpha < 0.002) discard;
    gl_FragColor = vec4(0.0, 0.0, 0.0, shadowAlpha);
    return;
  }

  vec2 toMouse = u_mouse - u_btn;
  vec2 pullDir = length(toMouse) > 0.01 ? normalize(toMouse) : vec2(1.0, 0.0);

  float eps = 0.016;
  float hL = getHeight(p - vec2(eps, 0.0), pullDir);
  float hR = getHeight(p + vec2(eps, 0.0), pullDir);
  float hU = getHeight(p - vec2(0.0, eps), pullDir);
  float hD = getHeight(p + vec2(0.0, eps), pullDir);
  vec3 N = normalize(vec3((hL - hR) * 2.1, (hU - hD) * 2.1, 0.34));

  vec3 V = vec3(0.0, 0.0, 1.0);

  vec3 L1 = normalize(vec3(-0.42, -0.62, 0.66));
  vec3 L2 = normalize(vec3(0.68, 0.44, 0.58));
  vec3 H1 = normalize(L1 + V);
  vec3 H2 = normalize(L2 + V);

  float diff = max(dot(N, L1), 0.0);
  float specSharp = pow(max(dot(N, H1), 0.0), 150.0);
  float specBroad = pow(max(dot(N, H1), 0.0), 28.0);
  float specRim = pow(max(dot(N, H2), 0.0), 56.0);
  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.0);

  vec3 baseCol = vec3(0.012, 0.013, 0.018);
  vec3 col = baseCol + vec3(0.036, 0.04, 0.055) * diff;

  col += vec3(0.96, 0.98, 1.0) * specSharp * 0.96;
  col += vec3(0.55, 0.60, 0.72) * specBroad * 0.22;
  col += vec3(0.64, 0.74, 0.96) * specRim * mix(0.30, 0.50, u_dark);

  vec3 fresnelCol = mix(vec3(0.34, 0.38, 0.46), vec3(0.54, 0.62, 0.84), u_dark);
  col += fresnelCol * fresnel * mix(0.38, 0.60, u_dark);

  float outAlpha = max(alpha, shadowAlpha);
  vec3 outCol = mix(vec3(0.0), col, alpha);

  gl_FragColor = vec4(outCol, outAlpha);
}
`;

function compileShader(gl, type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    gl.deleteShader(s);
    return null;
  }
  return s;
}

export default function VenomContact({ copy, theme, lang = 'tr' }) {
  const arenaRef = useRef(null);
  const canvasRef = useRef(null);
  const btnRef = useRef(null);
  const drawerRef = useRef(null);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [followerActive, setFollowerActive] = useState(false);
  const [followerOrigin, setFollowerOrigin] = useState(null);
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sendStatus, setSendStatus] = useState('idle'); // idle | invalid | sending | sent | error

  const stateRef = useRef({
    mouseX: 0,
    mouseY: 0,
    inside: false,
    btnX: 0,
    btnY: 0,
    btnVx: 0,
    btnVy: 0,
    pull: 0,
    bursts: [],
    theme,
  });

  useEffect(() => {
    stateRef.current.theme = theme;
  }, [theme]);

  useEffect(() => {
    const arena = arenaRef.current;
    const canvas = canvasRef.current;
    if (!arena || !canvas) return;

    const gl = canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: false });
    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );
    const locPos = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(locPos);
    gl.vertexAttribPointer(locPos, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(prog, 'u_res');
    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uBtn = gl.getUniformLocation(prog, 'u_btn');
    const uBtnHalf = gl.getUniformLocation(prog, 'u_btnHalf');
    const uMouse = gl.getUniformLocation(prog, 'u_mouse');
    const uPull = gl.getUniformLocation(prog, 'u_pull');
    const uDark = gl.getUniformLocation(prog, 'u_dark');
    const uBlobs = gl.getUniformLocation(prog, 'u_blobs');
    const uStrandA = gl.getUniformLocation(prog, 'u_strandA');
    const uStrandB = gl.getUniformLocation(prog, 'u_strandB');

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    let width = 0;
    let height = 0;
    let dpr = 1;
    const blobData = new Float32Array(MAX_BLOBS * 4);
    const strandA = new Float32Array(MAX_STRANDS * 4);
    const strandB = new Float32Array(MAX_STRANDS * 4);

    const resize = () => {
      const rect = arena.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const maxDpr = window.innerWidth < 768 ? 1.25 : 2;
      dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();
    window.addEventListener('resize', resize);

    const updatePoint = (clientX, clientY) => {
      const rect = arena.getBoundingClientRect();
      stateRef.current.mouseX = clientX - rect.left;
      stateRef.current.mouseY = clientY - rect.top;
      stateRef.current.inside = true;
    };

    const onPointerMove = (e) => updatePoint(e.clientX, e.clientY);
    const onPointerDown = (e) => updatePoint(e.clientX, e.clientY);
    const onPointerLeave = () => {
      stateRef.current.inside = false;
    };

    const onTouchStart = (e) => {
      if (e.touches && e.touches[0]) {
        updatePoint(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const onTouchMove = (e) => {
      if (e.touches && e.touches[0]) {
        updatePoint(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const onTouchEnd = () => {
      setTimeout(() => {
        stateRef.current.inside = false;
      }, 280);
    };

    arena.addEventListener('pointermove', onPointerMove);
    arena.addEventListener('pointerdown', onPointerDown);
    arena.addEventListener('pointerleave', onPointerLeave);
    arena.addEventListener('pointercancel', onPointerLeave);
    arena.addEventListener('touchstart', onTouchStart, { passive: true });
    arena.addEventListener('touchmove', onTouchMove, { passive: true });
    arena.addEventListener('touchend', onTouchEnd, { passive: true });

    let rafId = null;

    const animate = (now) => {
      const t = now * 0.001;
      const st = stateRef.current;
      const cx = width / 2;
      const cy = height / 2;

      const dx = st.inside ? st.mouseX - cx : 0;
      const dy = st.inside ? st.mouseY - cy : 0;
      const dist = Math.hypot(dx, dy);
      const PULL_RADIUS = Math.min(390, Math.max(250, width * 0.45));

      const targetPull = st.inside ? Math.max(0, 1 - dist / PULL_RADIUS) : 0;
      st.pull += (targetPull - st.pull) * 0.1;

      const maxOffset = 44;
      const pullFactor = st.pull * 0.34;
      const targetBtnX = st.inside ? Math.max(-maxOffset, Math.min(maxOffset, dx * pullFactor)) : 0;
      const targetBtnY = st.inside ? Math.max(-maxOffset, Math.min(maxOffset, dy * pullFactor)) : 0;

      st.btnVx = (st.btnVx + (targetBtnX - st.btnX) * 0.14) * 0.76;
      st.btnVy = (st.btnVy + (targetBtnY - st.btnY) * 0.14) * 0.76;
      st.btnX += st.btnVx;
      st.btnY += st.btnVy;

      const bx = cx + st.btnX;
      const by = cy + st.btnY;

      if (btnRef.current) {
        const sc = 1 + st.pull * 0.045;
        btnRef.current.style.transform = `translate3d(${st.btnX.toFixed(2)}px, ${st.btnY.toFixed(2)}px, 0) scale(${sc.toFixed(3)})`;
      }

      // Scale factor from CSS px to shader normalized units (devicePx * 0.01)
      const S = dpr * 0.01;

      blobData.fill(0);
      strandA.fill(0);
      strandB.fill(0);
      let bIdx = 0;
      let sIdx = 0;

      const pushBlob = (x, y, r) => {
        if (bIdx >= MAX_BLOBS) return;
        blobData[bIdx * 4] = x * S;
        blobData[bIdx * 4 + 1] = y * S;
        blobData[bIdx * 4 + 2] = r * S;
        blobData[bIdx * 4 + 3] = 1;
        bIdx++;
      };

      const pushStrand = (x1, y1, x2, y2, rStart, rMid, rEnd, curve) => {
        if (sIdx >= MAX_STRANDS) return;
        strandA[sIdx * 4] = x1 * S;
        strandA[sIdx * 4 + 1] = y1 * S;
        strandA[sIdx * 4 + 2] = x2 * S;
        strandA[sIdx * 4 + 3] = y2 * S;
        strandB[sIdx * 4] = rStart * S;
        strandB[sIdx * 4 + 1] = rMid * S;
        strandB[sIdx * 4 + 2] = rEnd * S;
        strandB[sIdx * 4 + 3] = curve * S;
        sIdx++;
      };

      // 1. Living breathing perimeter lobes
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + t * 0.48;
        const rx = 104 + Math.sin(t * 2.0 + i * 1.9) * (7 + st.pull * 7);
        const ry = 31 + Math.cos(t * 2.2 + i * 1.5) * (5 + st.pull * 5);
        pushBlob(bx + Math.cos(a) * rx, by + Math.sin(a) * ry, 13 + Math.sin(t * 2.8 + i) * 3);
      }

      // 2. Fibrous ("lif lif") Venom strands
      if (st.pull > 0.03) {
        const angle = Math.atan2(st.mouseY - by, st.mouseX - bx);
        const perpX = -Math.sin(angle);
        const perpY = Math.cos(angle);

        const fiberCount = 9;
        for (let k = 0; k < fiberCount; k++) {
          const norm = (k / (fiberCount - 1)) * 2 - 1;
          const anchorAngle = angle + norm * 0.9;
          const ax = bx + Math.cos(anchorAngle) * 102;
          const ay = by + Math.sin(anchorAngle) * 34;

          const reach = Math.min(1, Math.pow(st.pull, 0.68) * (1.06 - Math.abs(norm) * 0.24));
          const tipSpread = norm * (6 + (1 - st.pull) * 14);
          const tx = ax + (st.mouseX + perpX * tipSpread - ax) * reach;
          const ty = ay + (st.mouseY + perpY * tipSpread - ay) * reach;

          const isThickMain = k === 3 || k === 5;
          const rStart = (isThickMain ? 8.5 : 5.5) * (0.5 + st.pull * 0.65);
          const rMid = (isThickMain ? 2.8 : 1.45) * (0.55 + st.pull * 0.55);
          const rEnd = (isThickMain ? 6.0 : 3.2) * (0.45 + st.pull * 0.65);
          const curve = Math.sin(t * 3.6 + k * 1.7) * (14 * (1 - st.pull * 0.35)) + norm * 16;

          pushStrand(ax, ay, tx, ty, rStart, rMid, rEnd, curve);
        }

        if (st.pull > 0.2) {
          for (let w = 0; w < 3; w++) {
            const u = 0.3 + w * 0.2;
            const sideA = w % 2 === 0 ? -1 : 1;
            const span = (22 + (1 - u) * 36) * st.pull;
            const cxWeb = bx + (st.mouseX - bx) * u;
            const cyWeb = by + (st.mouseY - by) * u;
            const x1 = cxWeb + perpX * span * sideA;
            const y1 = cyWeb + perpY * span * sideA;
            const x2 = cxWeb - perpX * span * 0.85 * sideA + Math.cos(angle) * 18;
            const y2 = cyWeb - perpY * span * 0.85 * sideA + Math.sin(angle) * 18;
            pushStrand(x1, y1, x2, y2, 3.2, 1.15, 3.0, Math.sin(t * 4.2 + w * 2.1) * 8);
          }
        }

        if (st.pull > 0.14) {
          pushBlob(st.mouseX, st.mouseY, 7 + st.pull * 11);
        }
      }

      // 3. Click splash bursts
      for (let i = st.bursts.length - 1; i >= 0; i--) {
        const p = st.bursts[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx = (p.vx + (bx - p.x) * 0.015) * 0.91;
        p.vy = (p.vy + (by - p.y) * 0.015) * 0.91;
        p.life -= 0.022;
        if (p.life <= 0) {
          st.bursts.splice(i, 1);
          continue;
        }
        pushBlob(p.x, p.y, p.r * p.life);
      }

      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, t);
      gl.uniform2f(uBtn, bx * S, by * S);
      gl.uniform2f(uBtnHalf, 118 * S, 38 * S);
      gl.uniform2f(uMouse, st.mouseX * S, st.mouseY * S);
      gl.uniform1f(uPull, st.pull);
      gl.uniform1f(uDark, st.theme === 'dark' ? 1.0 : 0.0);
      gl.uniform4fv(uBlobs, blobData);
      gl.uniform4fv(uStrandA, strandA);
      gl.uniform4fv(uStrandB, strandB);

      gl.drawArrays(gl.TRIANGLES, 0, 6);

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      arena.removeEventListener('pointermove', onPointerMove);
      arena.removeEventListener('pointerdown', onPointerDown);
      arena.removeEventListener('pointerleave', onPointerLeave);
      arena.removeEventListener('pointercancel', onPointerLeave);
      arena.removeEventListener('touchstart', onTouchStart);
      arena.removeEventListener('touchmove', onTouchMove);
      arena.removeEventListener('touchend', onTouchEnd);
    };
  }, []);

  const handleButtonClick = () => {
    const arena = arenaRef.current;
    if (arena) {
      const rect = arena.getBoundingClientRect();
      const bx = rect.width / 2 + stateRef.current.btnX;
      const by = rect.height / 2 + stateRef.current.btnY;
      for (let i = 0; i < 7; i++) {
        const a = (i / 7) * Math.PI * 2 + Math.random() * 0.4;
        const speed = 6 + Math.random() * 7;
        stateRef.current.bursts.push({
          x: bx,
          y: by,
          vx: Math.cos(a) * speed,
          vy: Math.sin(a) * speed,
          r: 10 + Math.random() * 7,
          life: 1,
        });
      }
    }
    setDrawerOpen((open) => {
      const next = !open;
      if (next) {
        setTimeout(() => {
          drawerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 80);
      }
      return next;
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${SITE_CONFIG.email}`;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMsg = message.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail);

    if (!cleanName || !emailValid || !cleanMsg) {
      setSendStatus('invalid');
      return;
    }
    if (sendStatus === 'sending') return;

    setSendStatus('sending');
    try {
      if (!isSupabaseConfigured || !supabase) {
        throw new Error('Supabase not configured');
      }
      const { error } = await supabase.from('messages').insert({
        name: cleanName,
        email: cleanEmail,
        message: cleanMsg,
      });
      if (error) throw error;
      setSendStatus('sent');
      setName('');
      setEmail('');
      setMessage('');
      setTimeout(() => setSendStatus('idle'), 5000);
    } catch {
      setSendStatus('error');
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="contact-callout">
          <h2 className="contact-heading">
            <span className="contact-heading-muted">{copy.leadMuted}</span>
            <span className="contact-heading-bold">{copy.leadBold}</span>
          </h2>
        </div>

        <div className="venom-arena" ref={arenaRef}>
          <canvas ref={canvasRef} className="venom-webgl" aria-hidden="true" />

          <button
            ref={btnRef}
            type="button"
            className="venom-btn"
            onMouseEnter={() => {
              if (!followerActive && btnRef.current) {
                const r = btnRef.current.getBoundingClientRect();
                setFollowerOrigin({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
                setFollowerActive(true);
              }
            }}
            onClick={handleButtonClick}
            aria-expanded={drawerOpen}
          >
            <span>{copy.buttonLabel}</span>
            <span aria-hidden="true">{drawerOpen ? '↓' : '↗'}</span>
          </button>
        </div>

        {drawerOpen && (
          <div className="contact-drawer-animated" ref={drawerRef}>
            <div className="contact-drawer">
              <form onSubmit={handleSubmit} noValidate>
                <div className="speech-bubble">{copy.bubbleQuestion}</div>
                <div className="contact-form-row">
                  <input
                    type="text"
                    name="name"
                    autoComplete="name"
                    className="speech-input"
                    placeholder={copy.namePlaceholder}
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (sendStatus === 'invalid') setSendStatus('idle');
                    }}
                    required
                  />
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    className="speech-input"
                    placeholder={copy.emailPlaceholder}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (sendStatus === 'invalid') setSendStatus('idle');
                    }}
                    required
                  />
                </div>
                <textarea
                  name="message"
                  className="speech-reply"
                  placeholder={copy.bubblePlaceholder}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (sendStatus === 'invalid') setSendStatus('idle');
                  }}
                  required
                />

                {sendStatus === 'invalid' && (
                  <p className="form-feedback form-feedback--error" role="alert">
                    {copy.validationError}
                  </p>
                )}
                {sendStatus === 'error' && (
                  <p className="form-feedback form-feedback--error" role="alert">
                    {copy.sendError}
                  </p>
                )}
                {sendStatus === 'sent' && (
                  <p className="form-feedback form-feedback--success" role="status">
                    {copy.sent}
                  </p>
                )}

                <div style={{ marginTop: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                  <button
                    type="submit"
                    className="editorial-link"
                    disabled={sendStatus === 'sending'}
                  >
                    <span>
                      {sendStatus === 'sending' ? copy.sending : copy.writeNow}
                    </span>
                    {sendStatus !== 'sending' && <span aria-hidden="true">↗</span>}
                  </button>
                  <button
                    type="button"
                    className="drawer-close-btn"
                    onClick={() => setDrawerOpen(false)}
                  >
                    {copy.closeDrawer} ×
                  </button>
                </div>
              </form>

              <div className="contact-links-col">
                <div>
                  <span className="kicker" style={{ display: 'block', marginBottom: 10 }}>
                    {copy.emailLabel}
                  </span>
                  <div className="email-box">
                    <span className="email-address">{SITE_CONFIG.email}</span>
                    <button
                      type="button"
                      className="drawer-close-btn"
                      onClick={handleCopyEmail}
                    >
                      {copied ? copy.copied : copy.copyEmail}
                    </button>
                  </div>
                </div>

                <div className="social-row">
                  <a
                    href={SITE_CONFIG.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link"
                  >
                    Instagram ↗
                  </a>
                  <a
                    href={SITE_CONFIG.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link"
                  >
                    GitHub ↗
                  </a>
                  <a
                    href={SITE_CONFIG.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link"
                  >
                    LinkedIn ↗
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <VenomFollower
        active={followerActive}
        origin={followerOrigin}
        lang={lang}
        drawerOpen={drawerOpen}
        onCatch={() => {
          setDrawerOpen(true);
          const contactEl = document.getElementById('contact');
          if (contactEl) {
            contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }}
      />
    </section>
  );
}
