export type SectionAnimKind =
  | 'learning'
  | 'about'
  | 'projects'
  | 'experience'
  | 'education'
  | 'cover-letter'
  | 'contact';

interface SectionAnimProps {
  kind: SectionAnimKind;
  size?: number;
}

export function SectionAnim({ kind, size = 18 }: SectionAnimProps) {
  if (kind === 'learning') {
    return (
      <span className="sec-anim sec-anim--learning" aria-hidden="true">
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <circle className="anim-neural-ring" cx="12" cy="12" r="7.5" stroke="currentColor" strokeWidth="1.6" strokeDasharray="3 3" />
          <circle className="anim-neural-core" cx="12" cy="12" r="3" fill="currentColor" />
          <circle className="anim-spark" cx="19.5" cy="5.5" r="1.8" fill="#38bdf8" />
        </svg>
      </span>
    );
  }

  if (kind === 'about') {
    return (
      <span className="sec-anim sec-anim--about" aria-hidden="true">
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <rect className="anim-layer-bottom" x="4" y="13" width="16" height="4" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
          <rect className="anim-layer-mid" x="4" y="8.5" width="16" height="4" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
          <circle className="anim-spark" cx="19" cy="5" r="2" fill="currentColor" />
        </svg>
      </span>
    );
  }

  if (kind === 'projects') {
    return (
      <span className="sec-anim sec-anim--projects" aria-hidden="true">
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <rect className="anim-phone" x="7" y="3" width="10" height="18" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
          <line x1="10.5" y1="18" x2="13.5" y2="18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <circle className="anim-ping-dot" cx="16.5" cy="5.5" r="2.2" fill="#10b981" />
        </svg>
      </span>
    );
  }

  if (kind === 'experience') {
    return (
      <span className="sec-anim sec-anim--experience" aria-hidden="true">
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <g className="anim-briefcase">
            <rect x="3.5" y="7.5" width="17" height="12" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
            <path d="M9 7.5V5.5C9 4.67 9.67 4 10.5 4H13.5C14.33 4 15 4.67 15 5.5V7.5" stroke="currentColor" strokeWidth="1.8" />
            <path d="M3.5 12.5H20.5" stroke="currentColor" strokeWidth="1.6" />
          </g>
        </svg>
      </span>
    );
  }

  if (kind === 'education') {
    return (
      <span className="sec-anim sec-anim--education" aria-hidden="true">
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <g className="anim-grad-cap">
            <path d="M12 4.5L2.5 9.2L12 13.9L21.5 9.2L12 4.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M6.5 11.4V16.2C6.5 17.8 9 19.2 12 19.2C15 19.2 17.5 17.8 17.5 16.2V11.4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            <line className="anim-tassel" x1="20.5" y1="9.8" x2="20.5" y2="16.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </g>
          <circle className="anim-star" cx="19.5" cy="4.5" r="1.4" fill="#f59e0b" />
        </svg>
      </span>
    );
  }

  if (kind === 'cover-letter') {
    return (
      <span className="sec-anim sec-anim--letter" aria-hidden="true">
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <g className="anim-doc">
            <rect x="5" y="3.5" width="14" height="17" rx="2.2" stroke="currentColor" strokeWidth="1.8" />
            <line className="anim-line-1" x1="8.5" y1="8.5" x2="15.5" y2="8.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            <line className="anim-line-2" x1="8.5" y1="12.5" x2="15.5" y2="12.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            <line className="anim-line-3" x1="8.5" y1="16.5" x2="12.5" y2="16.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          </g>
        </svg>
      </span>
    );
  }

  return (
    <span className="sec-anim sec-anim--contact" aria-hidden="true">
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <path
          className="anim-plane"
          d="M21 4L10 14.5M21 4L14.5 20.5L10 14.5M21 4L3.5 10.5L10 14.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
