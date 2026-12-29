export type IllustrationVariant =
  | 'workspace'
  | 'builder'
  | 'commerce'
  | 'checkout'
  | 'design'
  | 'payment'
  | 'support'
  | 'contact'
  | 'eco';

interface AliveIllustrationProps {
  src: string;
  alt: string;
  variant: IllustrationVariant;
  className?: string;
  imgClassName?: string;
  delayOffsetSec?: number;
}

const MOTION_CLASS: Record<IllustrationVariant, string> = {
  workspace: 'alive-workspace',
  builder: 'alive-builder',
  commerce: 'alive-commerce',
  checkout: 'alive-checkout',
  design: 'alive-design',
  payment: 'alive-payment',
  support: 'alive-support',
  contact: 'alive-support',
  eco: 'alive-builder',
};

const AURA_GRADIENT: Record<IllustrationVariant, string> = {
  workspace: 'radial-gradient(circle, rgba(99,91,255,0.16) 0%, rgba(51,45,117,0.06) 55%, transparent 74%)',
  builder: 'radial-gradient(circle, rgba(51,45,117,0.16) 0%, rgba(244,63,94,0.08) 55%, transparent 74%)',
  commerce: 'radial-gradient(circle, rgba(79,70,229,0.15) 0%, rgba(51,45,117,0.06) 55%, transparent 74%)',
  checkout: 'radial-gradient(circle, rgba(51,45,117,0.15) 0%, rgba(99,102,241,0.08) 55%, transparent 74%)',
  design: 'radial-gradient(circle, rgba(244,63,94,0.13) 0%, rgba(99,91,255,0.09) 55%, transparent 74%)',
  payment: 'radial-gradient(circle, rgba(51,45,117,0.16) 0%, rgba(56,189,248,0.09) 55%, transparent 74%)',
  support: 'radial-gradient(circle, rgba(99,91,255,0.16) 0%, rgba(244,63,94,0.09) 55%, transparent 74%)',
  contact: 'radial-gradient(circle, rgba(51,45,117,0.15) 0%, rgba(99,102,241,0.09) 55%, transparent 74%)',
  eco: 'radial-gradient(circle, rgba(16,185,129,0.16) 0%, rgba(51,45,117,0.08) 55%, transparent 74%)',
};

export function AliveIllustration({
  src,
  alt,
  variant,
  className = '',
  imgClassName = 'max-w-full max-h-full object-contain',
  delayOffsetSec = 0,
}: AliveIllustrationProps) {
  const accentDelay = `${(-delayOffsetSec).toFixed(2)}s`;
  const motionDelay = `${(-delayOffsetSec * 0.7).toFixed(2)}s`;

  return (
    <div className={`relative flex items-center justify-center select-none ${className}`}>
      {/* Soft breathing ambient aura behind the human character */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-full alive-aura-pulse"
        style={{ background: AURA_GRADIENT[variant], animationDelay: motionDelay }}
      />

      {/* Subtle scene-matched floating micro-accents around the edges */}
      <svg
        aria-hidden="true"
        viewBox="0 0 240 200"
        fill="none"
        className="pointer-events-none absolute inset-0 w-full h-full overflow-visible"
      >
        {(variant === 'workspace' || variant === 'design') && (
          <>
            <g className="alive-accent-float" style={{ animationDelay: accentDelay }}>
              <rect
                x="14"
                y="24"
                width="20"
                height="14"
                rx="3"
                stroke="#635bff"
                strokeOpacity="0.4"
                strokeWidth="1.5"
                fill="#ffffff"
                fillOpacity="0.7"
              />
              <line x1="18" y1="31" x2="29" y2="31" stroke="#332d75" strokeOpacity="0.35" strokeWidth="1.5" />
            </g>
            <g className="alive-accent-drift" style={{ animationDelay: motionDelay }}>
              <path
                d="M210 38 l5 5 m0 -5 l-5 5"
                stroke="#f43f5e"
                strokeOpacity="0.55"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </g>
          </>
        )}

        {(variant === 'builder' || variant === 'eco') && (
          <>
            <circle
              cx="26"
              cy="46"
              r="8"
              stroke="#332d75"
              strokeOpacity="0.24"
              strokeWidth="1.5"
              strokeDasharray="4 3"
              className="alive-ring-sweep"
              style={{ transformOrigin: '26px 46px' }}
            />
            <g className="alive-accent-float" style={{ animationDelay: accentDelay }}>
              <rect
                x="200"
                y="26"
                width="12"
                height="12"
                rx="2.5"
                fill="#332d75"
                fillOpacity="0.2"
              />
            </g>
          </>
        )}

        {(variant === 'commerce' || variant === 'checkout') && (
          <>
            <g className="alive-accent-drift" style={{ animationDelay: accentDelay }}>
              <path
                d="M24 34 h14 l-2 10 h-10 z"
                stroke="#332d75"
                strokeOpacity="0.35"
                strokeWidth="1.5"
                fill="#635bff"
                fillOpacity="0.1"
              />
            </g>
            <circle
              cx="212"
              cy="148"
              r="5"
              fill="#f43f5e"
              fillOpacity="0.32"
              className="alive-accent-float"
              style={{ animationDelay: motionDelay }}
            />
          </>
        )}

        {variant === 'payment' && (
          <>
            <g className="alive-accent-float" style={{ animationDelay: accentDelay }}>
              <circle cx="28" cy="34" r="10" stroke="#332d75" strokeOpacity="0.25" strokeWidth="1.5" />
              <path
                d="M24 34 l3 3 l5 -6"
                stroke="#332d75"
                strokeOpacity="0.5"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
            <g className="alive-accent-drift" style={{ animationDelay: motionDelay }}>
              <rect
                x="198"
                y="42"
                width="18"
                height="12"
                rx="2"
                stroke="#635bff"
                strokeOpacity="0.4"
                strokeWidth="1.4"
              />
            </g>
          </>
        )}

        {(variant === 'support' || variant === 'contact') && (
          <>
            <circle
              cx="198"
              cy="38"
              r="11"
              stroke="#635bff"
              strokeOpacity="0.35"
              strokeWidth="1.5"
              className="alive-signal-ping"
              style={{ transformOrigin: '198px 38px' }}
            />
            <g className="alive-accent-float" style={{ animationDelay: accentDelay }}>
              <rect
                x="184"
                y="26"
                width="26"
                height="18"
                rx="5"
                stroke="#332d75"
                strokeOpacity="0.35"
                strokeWidth="1.4"
                fill="#ffffff"
                fillOpacity="0.85"
              />
              <circle cx="192" cy="35" r="1.5" fill="#332d75" fillOpacity="0.5" />
              <circle cx="197" cy="35" r="1.5" fill="#332d75" fillOpacity="0.5" />
              <circle cx="202" cy="35" r="1.5" fill="#f43f5e" fillOpacity="0.65" />
            </g>
            <circle
              cx="26"
              cy="144"
              r="4.5"
              fill="#635bff"
              fillOpacity="0.26"
              className="alive-accent-drift"
              style={{ animationDelay: motionDelay }}
            />
          </>
        )}
      </svg>

      {/* Alive breathing & gently acting illustration layer (mix-blend-multiply on the stacking-context wrapper so white backgrounds become truly transparent against the aura & card) */}
      <div
        className={`relative z-10 w-full h-full flex items-center justify-center mix-blend-multiply ${MOTION_CLASS[variant]} transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-108`}
        style={{ animationDelay: motionDelay }}
      >
        <img
          src={src}
          alt={alt}
          className={imgClassName}
          referrerPolicy="no-referrer"
        />
      </div>
    </div>
  );
}
