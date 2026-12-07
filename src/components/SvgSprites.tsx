export function SvgSprites() {
  return (
    <svg className="hidden" aria-hidden="true">
      <defs>
        <g id="floral-cluster">
          <g fill="#4F6344" fillOpacity="0.75">
            <ellipse cx="30" cy="42" rx="18" ry="6" transform="rotate(-35 30 42)" />
            <ellipse cx="52" cy="28" rx="16" ry="5" transform="rotate(20 52 28)" />
            <ellipse cx="24" cy="70" rx="14" ry="5" transform="rotate(-12 24 70)" />
            <ellipse cx="66" cy="58" rx="15" ry="4.5" transform="rotate(42 66 58)" />
          </g>
          <g transform="translate(46, 52)">
            <circle cx="0" cy="-11" r="8.5" fill="#7D2B28" />
            <circle cx="-10" cy="0" r="7.5" fill="#6B1D16" />
            <circle cx="10" cy="0" r="7.5" fill="#6B1D16" />
            <circle cx="0" cy="9" r="7.5" fill="#5F1414" />
            <circle cx="0" cy="0" r="4" fill="#D4AF37" />
          </g>
          <g transform="translate(26, 30) scale(0.65)">
            <circle cx="0" cy="-11" r="8.5" fill="#6B1D16" />
            <circle cx="-10" cy="0" r="7.5" fill="#5F1414" />
            <circle cx="10" cy="0" r="7.5" fill="#5F1414" />
            <circle cx="0" cy="9" r="7.5" fill="#4A0407" />
            <circle cx="0" cy="0" r="4" fill="#F9F7F1" />
          </g>
        </g>

        <g id="gold-sparkle">
          <path d="M12,0 L14.8,9.2 L24,12 L14.8,14.8 L12,24 L9.2,14.8 L0,12 L9.2,9.2 Z" fill="#D4AF37" />
        </g>

        <g id="corner-filigree">
          <path d="M4,44 L4,4 L44,4" fill="none" stroke="#D4AF37" strokeWidth="2" />
          <path
            d="M10,36 L10,10 L36,10"
            fill="none"
            stroke="#D4AF37"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <circle cx="10" cy="10" r="3" fill="#D4AF37" />
        </g>

        <g id="calligraphy-flourish">
          <path
            d="M8,16 C36,4 58,28 88,16 C104,10 112,6 120,16 C128,6 136,10 152,16 C182,28 204,4 232,16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M32,18 C52,26 68,8 92,16"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeOpacity="0.7"
            strokeLinecap="round"
          />
          <path
            d="M208,18 C188,26 172,8 148,16"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeOpacity="0.7"
            strokeLinecap="round"
          />
          <circle cx="120" cy="16" r="3" fill="currentColor" />
          <circle cx="108" cy="12" r="1.5" fill="currentColor" />
          <circle cx="132" cy="12" r="1.5" fill="currentColor" />
        </g>

        <g id="calligraphy-crest">
          <path
            d="M20,34 C45,10 75,44 100,24 C115,12 125,38 140,24 C155,10 175,38 200,24 C215,16 225,28 240,20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M56,14 C64,8 74,8 82,14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M158,14 C166,8 176,8 184,14"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <circle cx="120" cy="10" r="2" fill="currentColor" />
          <circle cx="113" cy="14" r="1.5" fill="currentColor" />
          <circle cx="127" cy="14" r="1.5" fill="currentColor" />
          <circle cx="70" cy="34" r="1.8" fill="currentColor" />
          <circle cx="170" cy="34" r="1.8" fill="currentColor" />
        </g>

        <g id="mosaic-star-rosette">
          <rect x="24" y="24" width="72" height="72" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <rect
            x="24"
            y="24"
            width="72"
            height="72"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            transform="rotate(45 60 60)"
          />
          <polygon
            points="60,12 72,44 108,60 72,76 60,108 48,76 12,60 48,44"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <circle cx="60" cy="60" r="16" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="60" cy="60" r="5" fill="currentColor" />
        </g>
      </defs>
    </svg>
  );
}
