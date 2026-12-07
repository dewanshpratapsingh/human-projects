import { useId } from 'react';
import Icon from '../Icon/Icon.jsx';
import styles from './HeroArt.module.css';

// Globe geometry (SVG viewBox is 520 x 520)
const CX = 260;
const CY = 280;
const R = 128;

// People standing on the globe, in the same pill + dot shape as the logo mark.
const PEOPLE = [-38, 0, 38].map((deg, i) => {
  const rad = (deg * Math.PI) / 180;
  return {
    deg,
    x: CX + R * Math.sin(rad),
    y: CY - R * Math.cos(rad),
    scale: i === 1 ? 1.15 : 1,
    fill: ['var(--brand-violet)', 'gradient', 'var(--brand-blue)'][i],
  };
});

// Dashed connectors from each floating card to the globe's edge.
const LINKS = [
  { d: 'M95 104 Q100 190 158 214', end: [158, 214] },
  { d: 'M440 190 Q432 232 382 246', end: [382, 246] },
  { d: 'M112 388 Q122 352 160 346', end: [160, 346] },
  { d: 'M405 448 Q396 402 346 384', end: [346, 384] },
];

const SPARKLES = [
  { x: 92, y: 200, s: 0.9 },
  { x: 452, y: 96, s: 0.7 },
  { x: 476, y: 360, s: 0.8 },
  { x: 230, y: 470, s: 0.6 },
];

const STAR = 'M0-10C1-2 2-1 10 0C2 1 1 2 0 10C-1 2-2 1-10 0C-2-1-1-2 0-10Z';

/** Decorative illustration: people building a better world together. */
export default function HeroArt({ cards = [], className = '' }) {
  const uid = useId().replace(/:/g, '');
  const id = (name) => `${uid}-${name}`;

  return (
    <div className={`${styles.art} ${className}`} aria-hidden="true">
      <svg className={styles.svg} viewBox="0 0 520 520">
        <defs>
          <linearGradient id={id('globe')} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--brand-violet)" />
            <stop offset="0.55" stopColor="var(--brand-indigo)" />
            <stop offset="1" stopColor="var(--brand-navy)" />
          </linearGradient>
          <radialGradient id={id('shine')} cx="0.32" cy="0.28" r="0.6">
            <stop offset="0" stopColor="#fff" stopOpacity="0.35" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={id('fade')}>
            <stop offset="0.35" stopColor="#fff" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </radialGradient>
          <pattern id={id('dots')} width="18" height="18" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.4" fill="var(--color-primary)" fillOpacity="0.22" />
          </pattern>
          <mask id={id('dotMask')}>
            <rect width="520" height="520" fill={`url(#${id('fade')})`} />
          </mask>
          <clipPath id={id('clip')}>
            <circle cx={CX} cy={CY} r={R} />
          </clipPath>
        </defs>

        {/* Dotted field fading out from the centre */}
        <rect width="520" height="520" fill={`url(#${id('dots')})`} mask={`url(#${id('dotMask')})`} />

        {/* Orbits behind the globe */}
        <g className={styles.orbitSlow}>
          <circle cx={CX} cy={CY} r="200" className={styles.ringDashed} />
          <circle cx={CX + 200} cy={CY} r="6" fill="var(--brand-violet)" />
          <circle cx="107" cy="409" r="4.5" fill="var(--brand-indigo)" />
        </g>
        <g className={styles.orbitReverse}>
          <circle cx={CX} cy={CY} r="166" className={styles.ringDotted} />
          <circle cx={CX - 166} cy={CY} r="4" fill="var(--brand-blue)" />
        </g>

        {/* Connectors to the floating cards */}
        {LINKS.map((link, i) => (
          <g key={link.d}>
            <path d={link.d} className={styles.link} style={{ animationDelay: `${i * -0.6}s` }} />
            <circle cx={link.end[0]} cy={link.end[1]} r="4" className={styles.node} style={{ animationDelay: `${0.6 + i * 0.4}s` }} />
          </g>
        ))}

        {/* The globe */}
        <g className={styles.globe}>
          <circle cx={CX} cy={CY} r={R} fill={`url(#${id('globe')})`} />
          <g clipPath={`url(#${id('clip')})`} className={styles.grid}>
            {[
              [CY, 128, 20],
              [CY - 52, 116, 17],
              [CY + 52, 116, 17],
              [CY - 98, 78, 11],
              [CY + 98, 78, 11],
            ].map(([cy, rx, ry]) => (
              <ellipse key={cy} cx={CX} cy={cy} rx={rx} ry={ry} />
            ))}
            {[0, 1, 2].map((n) => (
              <ellipse
                key={n}
                cx={CX}
                cy={CY}
                rx={R}
                ry={R}
                className={styles.meridian}
                style={{ animationDelay: `${n * -3}s` }}
              />
            ))}
          </g>
          <circle cx={CX} cy={CY} r={R} fill={`url(#${id('shine')})`} />
        </g>

        {/* People standing on top of the world */}
        {PEOPLE.map((p, i) => (
          <g
            key={p.deg}
            transform={`translate(${p.x} ${p.y}) rotate(${p.deg}) scale(${p.scale})`}
          >
            <g className={styles.person} style={{ animationDelay: `${1.1 + i * 0.15}s` }}>
              <rect x="-10" y="-36" width="20" height="34" rx="10" fill={p.fill === 'gradient' ? `url(#${id('globe')})` : p.fill} />
              <circle className={styles.head} cy="-48" r="9.5" fill={p.fill === 'gradient' ? 'var(--brand-blue)' : p.fill} style={{ animationDelay: `${2 + i * 0.5}s` }} />
            </g>
          </g>
        ))}

        {/* Twinkling sparkles */}
        {SPARKLES.map((s, i) => (
          <g key={`${s.x}-${s.y}`} transform={`translate(${s.x} ${s.y}) scale(${s.s})`}>
            <path d={STAR} className={styles.sparkle} style={{ animationDelay: `${i * 0.9}s` }} />
          </g>
        ))}
      </svg>

      {cards.map((card, i) => (
        <div key={card.label} className={`${styles.card} ${styles[card.pos]}`} style={{ '--i': i }}>
          <span className={styles.cardIcon}>
            <Icon name={card.icon} size={18} />
          </span>
          <span className={styles.cardText}>
            <strong>{card.label}</strong>
            <small>{card.meta}</small>
          </span>
        </div>
      ))}
    </div>
  );
}
