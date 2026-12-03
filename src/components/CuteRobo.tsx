interface CuteRoboProps {
  size?: number;
}

export function CuteRobo({ size = 22 }: CuteRoboProps) {
  return (
    <span className="cute-robo-wrap" aria-hidden="true">
      <svg
        className="cute-robo-svg"
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Antenna */}
        <line x1="16" y1="3.5" x2="16" y2="7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <circle className="cute-robo-antenna" cx="16" cy="3" r="2" fill="#fde047" />

        {/* Ears */}
        <rect x="4" y="11" width="2.5" height="6" rx="1.25" fill="currentColor" opacity="0.85" />
        <rect x="25.5" y="11" width="2.5" height="6" rx="1.25" fill="currentColor" opacity="0.85" />

        {/* Head */}
        <rect x="6.5" y="7.5" width="19" height="13" rx="5" fill="#ffffff" />
        {/* Visor */}
        <rect x="9" y="10" width="14" height="8" rx="3" fill="#0f172a" />

        {/* Happy Blinking Eyes */}
        <circle className="cute-robo-eye" cx="13" cy="14" r="1.5" fill="#38bdf8" />
        <circle className="cute-robo-eye" cx="19" cy="14" r="1.5" fill="#38bdf8" />

        {/* Tiny Body & Arms */}
        <rect x="10.5" y="21" width="11" height="6" rx="2.5" fill="#ffffff" opacity="0.95" />
        <line className="cute-robo-arm-l" x1="9.5" y1="22.5" x2="6.5" y2="20" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
        <line className="cute-robo-arm-r" x1="22.5" y1="22.5" x2="25.5" y2="20" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />

        {/* Feet */}
        <line className="cute-robo-leg-l" x1="13" y1="27" x2="13" y2="29.5" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
        <line className="cute-robo-leg-r" x1="19" y1="27" x2="19" y2="29.5" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
      <span className="cute-robo-shadow" />
    </span>
  );
}
