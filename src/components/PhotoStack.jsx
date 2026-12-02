import { useCallback, useEffect, useRef, useState } from 'react';

const BASE_ROTATIONS = [2, -2.5, 3.8, -3.8, 5, -5];
const FAN_TILTS = [-5.5, 2.8, -2.2, 3.2, -3.4, 5];
const FAN_Y_OFFSETS = [-10, 10, -8, 12, -10, 8];

/**
 * Arranges cards cleanly from left to right across the stage width.
 */
function generateLeftToRightTransforms(count, stageWidth, cardW) {
  if (count <= 1) return ['translate(0px, 0px) rotate(0deg)'];

  // On mobile/narrow viewports, arrange in two clean horizontal rows (3 + 3) so every card is visible
  if (stageWidth < 680) {
    const perRow = Math.ceil(count / 2);
    const maxSpanX = Math.max(120, stageWidth - cardW - 12);
    return Array.from({ length: count }, (_, i) => {
      const row = i < perRow ? 0 : 1;
      const col = row === 0 ? i : i - perRow;
      const colsInRow = row === 0 ? perRow : count - perRow;
      const t = colsInRow > 1 ? col / (colsInRow - 1) - 0.5 : 0;
      const x = Math.round(t * Math.min(maxSpanX, (colsInRow - 1) * (cardW * 0.72)));
      const y = row === 0 ? -96 : 96;
      const r = FAN_TILTS[i % FAN_TILTS.length] * 0.75;
      return `translate(${x}px, ${y}px) rotate(${r.toFixed(1)}deg)`;
    });
  }

  // Desktop: clean left-to-right horizontal spread spanning the full container width
  const maxSpan = Math.max(220, stageWidth - cardW - 16);
  const idealSpan = (count - 1) * (cardW * 0.86);
  const span = Math.min(maxSpan, idealSpan);

  return Array.from({ length: count }, (_, i) => {
    const t = i / (count - 1) - 0.5;
    const x = Math.round(t * span);
    const y = FAN_Y_OFFSETS[i % FAN_Y_OFFSETS.length];
    const r = FAN_TILTS[i % FAN_TILTS.length];
    return `translate(${x}px, ${y}px) rotate(${r.toFixed(1)}deg)`;
  });
}

export default function PhotoStack({ items, zoomLabel, tabListLabel, onZoom }) {
  const [topCardIndex, setTopCardIndex] = useState(0);
  const [isGroupHovered, setIsGroupHovered] = useState(false);
  const [clickedIndex, setClickedIndex] = useState(null);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [spreadTransforms, setSpreadTransforms] = useState([]);
  const stageRef = useRef(null);
  const spinTimerRef = useRef(null);

  const computeSpread = useCallback(() => {
    const rect = stageRef.current?.getBoundingClientRect();
    const stageW = rect ? rect.width : 1080;
    const cardW = stageW < 680 ? 172 : 212;
    return generateLeftToRightTransforms(items.length, stageW, cardW);
  }, [items.length]);

  useEffect(() => {
    if (!isGroupHovered) return;
    const onResize = () => setSpreadTransforms(computeSpread());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [isGroupHovered, computeSpread]);

  useEffect(() => {
    return () => {
      if (spinTimerRef.current) clearTimeout(spinTimerRef.current);
    };
  }, []);

  const handleMouseEnter = () => {
    setSpreadTransforms(computeSpread());
    setIsGroupHovered(true);
  };

  const handleMouseLeave = () => {
    setHoveredCard(null);
    setIsGroupHovered(false);
  };

  const handleCardClick = (index) => {
    if (!isGroupHovered) {
      // Touch / collapsed tap opens the left-to-right spread
      setSpreadTransforms(computeSpread());
      setIsGroupHovered(true);
      return;
    }

    // While spread, clicking spins the card in place and promotes it to active/top
    // while keeping the spread open until the pointer leaves the stage area.
    setClickedIndex(index);
    setTopCardIndex(index);
    if (spinTimerRef.current) clearTimeout(spinTimerRef.current);
    spinTimerRef.current = setTimeout(() => {
      setClickedIndex(null);
    }, 650);
  };

  const activeItem = items[topCardIndex] || items[0];

  return (
    <div className="photo-stack-root">
      <div
        ref={stageRef}
        className={`photo-stack-stage ${isGroupHovered ? 'is-spread' : ''}`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div className="photo-stack-deck">
          {items.map((item, index) => {
            const stackPos = (index - topCardIndex + items.length) % items.length;
            const isTop = stackPos === 0;
            const isClicked = clickedIndex === index;
            const isHovered = hoveredCard === index && isGroupHovered;

            const baseRot = BASE_ROTATIONS[index % BASE_ROTATIONS.length];
            const stackedTransform = `translateY(${stackPos * 7}px) scale(${(
              1 -
              stackPos * 0.04
            ).toFixed(3)}) rotate(${isTop ? 0 : baseRot}deg)`;

            const spreadTransform = spreadTransforms[index] || stackedTransform;
            const finalTransform = isGroupHovered
              ? `${spreadTransform}${isHovered ? ' translateY(-10px) scale(1.06)' : ''}`
              : stackedTransform;

            const zIndex = isClicked
              ? 70
              : isHovered
                ? 60
                : isGroupHovered
                  ? index + 10
                  : items.length - stackPos;

            return (
              <button
                key={item.src}
                type="button"
                className={`photo-stack-card ${isTop && !isGroupHovered ? 'is-top' : ''} ${
                  isClicked ? 'is-spinning' : ''
                }`}
                style={{
                  transform: finalTransform,
                  zIndex,
                }}
                onClick={() => handleCardClick(index)}
                onMouseEnter={() => {
                  setHoveredCard(index);
                  if (isGroupHovered) setTopCardIndex(index);
                }}
                onMouseLeave={() => setHoveredCard((cur) => (cur === index ? null : cur))}
                aria-label={`${item.name} — ${item.caption}`}
              >
                <div className="photo-stack-card-inner">
                  <div className="photo-stack-media">
                    <img
                      src={item.src}
                      alt={item.name}
                      width={720}
                      height={960}
                      className="photo-stack-img"
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                    />
                  </div>
                  <div className="photo-stack-card-meta">
                    <span className="photo-stack-card-title">{item.name}</span>
                    <span className="photo-stack-card-caption">{item.caption}</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Minimal active photo caption bar + direct selector */}
      <div className="photo-stack-footer">
        <div className="photo-stack-active-info">
          <div className="photo-stack-active-top">
            <span className="mono-label photo-stack-counter" lang="en">
              {String(topCardIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
            </span>
            <span className="photo-stack-active-name">{activeItem.name}</span>
          </div>
          <p className="photo-stack-active-caption">{activeItem.caption}</p>
        </div>

        <div className="photo-stack-controls">
          <div className="photo-stack-dots" role="group" aria-label={tabListLabel}>
            {items.map((item, idx) => (
              <button
                key={item.src}
                type="button"
                aria-pressed={idx === topCardIndex}
                className={`photo-stack-dot ${idx === topCardIndex ? 'is-active' : ''}`}
                onClick={() => {
                  setIsGroupHovered(false);
                  setTopCardIndex(idx);
                }}
                aria-label={`${idx + 1}: ${item.name}`}
              >
                {String(idx + 1).padStart(2, '0')}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="photo-stack-zoom-btn"
            onClick={() => onZoom?.(activeItem)}
          >
            {zoomLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
