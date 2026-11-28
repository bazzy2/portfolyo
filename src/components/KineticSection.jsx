import { useEffect, useMemo, useRef } from 'react';

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

export default function KineticSection({ copy }) {
  const runwayRef = useRef(null);
  const wordRefs = useRef([]);
  const lineRefs = useRef([]);

  const lines = useMemo(() => {
    let globalWordIdx = 0;
    return copy.phrases.map((phrase, lineIdx) => {
      const words = phrase.split(' ').map((word, wIdx, arr) => ({
        word,
        idx: globalWordIdx++,
        lineIdx,
        wIdx,
        totalWordsInLine: arr.length,
      }));
      return { phrase, words };
    });
  }, [copy.phrases]);

  useEffect(() => {
    let target = 0;
    let current = 0;
    let rafId = null;

    const readScroll = () => {
      const el = runwayRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const scrollable = Math.max(1, el.offsetHeight - vh);
      target = clamp01(-rect.top / scrollable);
    };

    const tick = () => {
      // Silky GSAP ScrollSmoother-like inertia lerp
      current += (target - current) * 0.085;

      // Each line occupies a clean scroll beat; final 20% holds all 3 crystal-clear together
      const lineWindows = [
        [0.02, 0.30],
        [0.26, 0.56],
        [0.52, 0.80],
      ];

      // Determine final "all settled" phase (0.80 -> 0.94) so all 3 lines lock at 100% sharp focus
      const settleAll = easeOutCubic(clamp01((current - 0.80) / 0.14));

      lines.forEach((line, lIdx) => {
        const [start, end] = lineWindows[lIdx];
        const span = end - start;
        const lineEl = lineRefs.current[lIdx];

        // Subtle Liminal depth-of-field on the line level:
        // Active line is sharp & scale(1); already-passed line softly recedes until final settle brings all 3 sharp
        const passed = clamp01((current - (end + 0.04)) / 0.14);
        const depthRecede = passed * (1 - settleAll);

        if (lineEl) {
          if (depthRecede < 0.005) {
            lineEl.style.transform = 'none';
            lineEl.style.opacity = '1';
            lineEl.style.filter = 'none';
          } else {
            const sc = 1 - depthRecede * 0.045;
            const op = 1 - depthRecede * 0.56;
            const bl = depthRecede * 2.6;
            lineEl.style.transform = `scale(${sc.toFixed(4)})`;
            lineEl.style.opacity = op.toFixed(3);
            lineEl.style.filter = `blur(${bl.toFixed(2)}px)`;
          }
        }

        // Liminal signature word-by-word optical rack-focus reveal
        line.words.forEach((meta) => {
          const el = wordRefs.current[meta.idx];
          if (!el) return;

          const stagger = (meta.wIdx / Math.max(1, meta.totalWordsInLine)) * (span * 0.52);
          const dur = span * 0.55;
          const raw = clamp01((current - (start + stagger)) / dur);
          const p = easeOutCubic(raw);
          const rem = 1 - p;

          if (raw >= 0.996) {
            el.style.opacity = '1';
            el.style.transform = 'none';
            el.style.filter = 'none';
          } else if (raw <= 0.002) {
            el.style.opacity = '0';
            el.style.transform = 'translate3d(24px, 0px, 0px)';
            el.style.filter = 'blur(12px)';
          } else {
            const tx = rem * 24;
            const blur = rem * 12;
            el.style.opacity = p.toFixed(3);
            el.style.transform = `translate3d(${tx.toFixed(2)}px, 0px, 0px)`;
            el.style.filter = blur > 0.15 ? `blur(${blur.toFixed(2)}px)` : 'none';
          }
        });
      });

      rafId = requestAnimationFrame(tick);
    };

    readScroll();
    current = target;
    window.addEventListener('scroll', readScroll, { passive: true });
    window.addEventListener('resize', readScroll, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', readScroll);
      window.removeEventListener('resize', readScroll);
    };
  }, [lines]);

  return (
    <section id="kinetic" className="kinetic-section">
      <div ref={runwayRef} className="kinetic-runway">
        <div className="kinetic-sticky">
          <div className="liminal-stage">
            <div className="container">
              <div className="liminal-lines">
                {lines.map((line, lIdx) => (
                  <p
                    key={lIdx}
                    ref={(el) => {
                      lineRefs.current[lIdx] = el;
                    }}
                    className={`liminal-line ${lIdx === 1 ? 'liminal-line--muted' : ''}`}
                    aria-label={line.phrase}
                  >
                    {line.words.map((meta) => (
                      <span
                        key={meta.idx}
                        ref={(el) => {
                          wordRefs.current[meta.idx] = el;
                        }}
                        className="liminal-word"
                        aria-hidden="true"
                      >
                        {meta.word}
                      </span>
                    ))}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
