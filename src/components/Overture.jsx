import { useEffect, useState } from 'react';
import BrandMark from './BrandMark';

export default function Overture({ visible, copy, onComplete }) {
  const [count, setCount] = useState(1);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (!visible) return;
    setCount(1);
    setExiting(false);

    let current = 1;
    const interval = setInterval(() => {
      current += 1;
      if (current >= 26) {
        setCount(26);
        clearInterval(interval);
      } else {
        setCount(current);
      }
    }, 52);

    const autoClose = setTimeout(() => {
      setExiting(true);
      setTimeout(onComplete, 720);
    }, 2400);

    const onKeyDown = (e) => {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') {
        e.preventDefault();
        clearInterval(interval);
        clearTimeout(autoClose);
        setExiting(true);
        setTimeout(onComplete, 600);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearInterval(interval);
      clearTimeout(autoClose);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [visible, onComplete]);

  if (!visible) return null;

  const handleEnter = () => {
    if (exiting) return;
    setExiting(true);
    setTimeout(onComplete, 620);
  };

  return (
    <div
      className={`overture ${exiting ? 'overture--exiting' : ''}`}
      role="dialog"
      aria-label="Barış Kıymetli Overture"
    >
      <div className="overture-line" />
      <div className="overture-center">
        <BrandMark width={64} height={34} animated />
        <div className="overture-counter">{String(count).padStart(3, '0')}</div>
        <div className="overture-name">{copy.subtitle}</div>
        <button type="button" className="overture-enter" onClick={handleEnter}>
          {copy.enter} ↵
        </button>
      </div>
      <div className="overture-hint">{copy.skipHint}</div>
    </div>
  );
}
