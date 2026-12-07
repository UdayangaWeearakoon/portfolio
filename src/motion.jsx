// motion.jsx: the scroll fade-in wrapper and the ring of tool logos that circles the hero photo.
// Used by: sections.jsx (Reveal), App.jsx (OrbitRing). Uses: icons.jsx for the logos.

import { useEffect, useRef, useState } from 'react';
import { TechIcon } from './icons';

// Two rings of tools: the outer one turns clockwise, the inner one the other way, slower and faster
const OUTER_RING = ['Python', 'LangChain', 'FastAPI', 'Claude', 'PostgreSQL', 'AWS'];
const INNER_RING = ['React', 'Docker', 'Next.js', 'Git'];

// Brand colours, lightened where the real one would vanish on the dark page; missing ones use the text colour
const BRAND_COLOURS = {
  Python: '#4B8BBE', FastAPI: '#05998B', Claude: '#D97757', PostgreSQL: '#5A7FE0', AWS: '#FF9900',
  React: '#3FB8D8', Docker: '#2496ED', Git: '#F05032',
};

// ---- Fade in on scroll ----

/** Shows its children with a short fade once they scroll into view; stays shown after that. */
export const Reveal = ({ children }) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Step 1: watch until a tenth of the block is on screen, then stop watching
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setIsVisible(true);
      observer.disconnect();
    }, { threshold: 0.1 });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return <div ref={ref} className={`reveal ${isVisible ? 'is-visible' : ''}`}>{children}</div>;
};

// ---- Logo rings ----

/** One logo tile, placed on its ring by angle; the tile spins backwards so the logo stays upright. */
const RingLogo = ({ name, angle, isSmall }) => {
  const radians = (angle * Math.PI) / 180;
  const position = { left: `${50 + 50 * Math.cos(radians)}%`, top: `${50 + 50 * Math.sin(radians)}%` };
  const sizeClass = isSmall ? 'w-10 h-10 rounded-lg' : 'w-12 h-12 rounded-xl';
  return (
    <span className="absolute -translate-x-1/2 -translate-y-1/2" style={position}>
      <span className={`orbit-tile grid place-items-center ${sizeClass}`} style={{ color: BRAND_COLOURS[name] }} title={name}>
        <TechIcon name={name} size={isSmall ? 18 : 22} />
      </span>
    </span>
  );
};

/** A circle line with logos spaced evenly on it; ringClass sets its size and spin direction in index.css. */
const Ring = ({ tools, ringClass, startAngle, isSmall = false }) => (
  <div className={`orbit-ring ${ringClass}`}>
    {tools.map((name, i) => (
      <RingLogo key={name} name={name} angle={startAngle + (i * 360) / tools.length} isSmall={isSmall} />
    ))}
  </div>
);

/** Wraps the hero photo: a soft glow and two turning rings of logos sit behind the head and shoulders. */
export const OrbitRing = ({ children }) => (
  <div className="hero-portrait relative mx-auto lg:mx-0 mt-16 lg:mt-0">
    {/* A square stage over the top of the photo, nudged down so the rings centre on the chest and clear the header */}
    <div className="absolute inset-x-0 top-0 lg:top-[8%] aspect-square" aria-hidden="true">
      <div className="orbit-glow" />
      <Ring tools={OUTER_RING} ringClass="orbit-outer" startAngle={-90} />
      <Ring tools={INNER_RING} ringClass="orbit-inner" startAngle={-45} isSmall />
    </div>
    <div className="relative">{children}</div>
  </div>
);
