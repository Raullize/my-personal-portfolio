'use client';

import type { CSSProperties } from 'react';
import { TECH_ICONS } from '@/lib/techIcons';

const FADE_MASK = 'linear-gradient(90deg, transparent 0%, #000 7%, #000 93%, transparent 100%)';

const hexToRgba = (hex, alpha) => {
  const value = String(hex || '').replace('#', '');
  const full = value.length === 3 ? value.split('').map(char => char + char).join('') : value;
  const num = parseInt(full, 16);
  if (Number.isNaN(num) || full.length !== 6) return `rgba(148, 163, 184, ${alpha})`;
  return `rgba(${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}, ${alpha})`;
};

const TechPill = ({ item }) => {
  const icon = item.icon ? TECH_ICONS[item.icon] : null;
  const brand = item.brand ?? '#94a3b8';
  const style = {
    '--brand': brand,
    '--brand-border': hexToRgba(brand, 0.55),
    '--brand-bg': hexToRgba(brand, 0.1)
  } as CSSProperties;

  return (
    <li
      className="group/item inline-flex h-9 shrink-0 items-center gap-2 rounded-full border border-gray-700/60 bg-gray-800/40 px-3 font-mono text-[11px] leading-none text-gray-300 transition duration-200 hover:-translate-y-px hover:border-[color:var(--brand-border)] hover:bg-[color:var(--brand-bg)]"
      style={style}
      title={item.name}
    >
      {icon ? (
        <span
          className={`flex h-[18px] shrink-0 items-center justify-center text-gray-400 transition-colors duration-200 group-hover/item:text-[color:var(--brand)] ${
            item.wide ? 'w-[24px]' : 'w-[18px]'
          }`}
        >
          <svg className="h-full w-full" viewBox={icon.viewBox} fill="currentColor" aria-hidden="true">
            {icon.paths.map((d, index) => (
              <path key={index} d={d} />
            ))}
          </svg>
        </span>
      ) : null}
      <span className="text-[12px] font-bold tracking-[-0.02em] text-gray-300 transition-colors duration-200 group-hover/item:text-[color:var(--brand)]">
        {item.name}
      </span>
    </li>
  );
};

const LogoLoop = ({
  items,
  label,
  index = 0,
  duration = 42,
  reverse = false
}) => (
  <div className="group/row">
    <h4 className="mb-2.5 flex items-center gap-2.5 font-mono text-[11px] font-normal uppercase tracking-[0.16em] text-gray-500">
      <span className="text-[11px] tracking-normal text-accent-400">0{index + 1}</span>
      <span>{label}</span>
    </h4>

    <div
      className="overflow-hidden py-[5px] [-webkit-tap-highlight-color:transparent] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden motion-reduce:overflow-x-auto"
      style={{ WebkitMaskImage: FADE_MASK, maskImage: FADE_MASK }}
    >
      <div
        className="flex w-max animate-logo-loop will-change-transform group-hover/row:[animation-play-state:paused] group-focus-within/row:[animation-play-state:paused] motion-reduce:animate-none"
        style={{
          animationDuration: `${duration}s`,
          animationDirection: reverse ? 'reverse' : 'normal'
        }}
      >
        {[0, 1].map(copyIndex => (
          <ul
            key={copyIndex}
            className={`flex shrink-0 items-center gap-2 pr-2 ${copyIndex > 0 ? 'motion-reduce:hidden' : ''}`}
            aria-hidden={copyIndex > 0 ? 'true' : undefined}
          >
            {items.map(item => (
              <TechPill key={item.name} item={item} />
            ))}
          </ul>
        ))}
      </div>
    </div>
  </div>
);

export default LogoLoop;
