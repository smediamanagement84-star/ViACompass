import React from 'react';

interface CountryFlagProps {
  countryId: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_CLASSES: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'w-5 h-3.5',
  md: 'w-6 h-4',
  lg: 'w-9 h-6',
};

export const CountryFlag: React.FC<CountryFlagProps> = ({
  countryId,
  size = 'sm',
  className = '',
}) => {
  const baseClass = `inline-block shrink-0 rounded-[3px] overflow-hidden border border-black/15 dark:border-white/20 ${SIZE_CLASSES[size]} ${className}`;

  switch (countryId) {
    case 'australia':
      return (
        <svg viewBox="0 0 60 40" className={baseClass} aria-hidden="true">
          <rect width="60" height="40" fill="#012169" />
          {/* Simplified crisp Union Jack canton */}
          <path d="M0,0 L30,20 M30,0 L0,20" stroke="#FFFFFF" strokeWidth="3.6" />
          <path d="M0,0 L30,20 M30,0 L0,20" stroke="#C8102E" strokeWidth="1.8" />
          <path d="M15,0 V20 M0,10 H30" stroke="#FFFFFF" strokeWidth="6" />
          <path d="M15,0 V20 M0,10 H30" stroke="#C8102E" strokeWidth="3.2" />
          {/* Commonwealth Star & Southern Cross */}
          <circle cx="15" cy="30" r="3.2" fill="#FFFFFF" />
          <circle cx="45" cy="9" r="1.7" fill="#FFFFFF" />
          <circle cx="38" cy="17" r="1.7" fill="#FFFFFF" />
          <circle cx="52" cy="15" r="1.7" fill="#FFFFFF" />
          <circle cx="45" cy="29" r="1.9" fill="#FFFFFF" />
          <circle cx="48.5" cy="21.5" r="1.2" fill="#FFFFFF" />
        </svg>
      );

    case 'canada':
      return (
        <svg viewBox="0 0 60 40" className={baseClass} aria-hidden="true">
          <rect width="60" height="40" fill="#FFFFFF" />
          <rect width="15" height="40" fill="#D80621" />
          <rect x="45" width="15" height="40" fill="#D80621" />
          <path
            d="M30 7 L32.4 13.5 L36.8 12.2 L35.2 18.2 L39.8 17.5 L38.6 20 L41 21.8 L35.2 24.4 L35.8 27.2 L31 26.4 L31 33 H29 L29 26.4 L24.2 27.2 L24.8 24.4 L19 21.8 L21.4 20 L20.2 17.5 L24.8 18.2 L23.2 12.2 L27.6 13.5 Z"
            fill="#D80621"
          />
        </svg>
      );

    case 'denmark':
      return (
        <svg viewBox="0 0 60 40" className={baseClass} aria-hidden="true">
          <rect width="60" height="40" fill="#C60C30" />
          <rect x="17" width="6.5" height="40" fill="#FFFFFF" />
          <rect y="16.75" width="60" height="6.5" fill="#FFFFFF" />
        </svg>
      );

    case 'finland':
      return (
        <svg viewBox="0 0 60 40" className={baseClass} aria-hidden="true">
          <rect width="60" height="40" fill="#FFFFFF" />
          <rect x="17" width="8" height="40" fill="#003580" />
          <rect y="16" width="60" height="8" fill="#003580" />
        </svg>
      );

    case 'germany':
      return (
        <svg viewBox="0 0 60 40" className={baseClass} aria-hidden="true">
          <rect width="60" height="13.34" fill="#000000" />
          <rect y="13.33" width="60" height="13.34" fill="#DD0000" />
          <rect y="26.66" width="60" height="13.34" fill="#FFCE00" />
        </svg>
      );

    case 'india':
      return (
        <svg viewBox="0 0 60 40" className={baseClass} aria-hidden="true">
          <rect width="60" height="13.34" fill="#FF9933" />
          <rect y="13.33" width="60" height="13.34" fill="#FFFFFF" />
          <rect y="26.66" width="60" height="13.34" fill="#138808" />
          <circle
            cx="30"
            cy="20"
            r="4.8"
            fill="none"
            stroke="#000080"
            strokeWidth="1.2"
          />
          <circle cx="30" cy="20" r="1.2" fill="#000080" />
          <path
            d="M30 15.2 V24.8 M25.2 20 H34.8 M26.6 16.6 L33.4 23.4 M33.4 16.6 L26.6 23.4"
            stroke="#000080"
            strokeWidth="0.7"
          />
        </svg>
      );

    case 'japan':
      return (
        <svg viewBox="0 0 60 40" className={baseClass} aria-hidden="true">
          <rect width="60" height="40" fill="#FFFFFF" />
          <circle cx="30" cy="20" r="10.5" fill="#BC002D" />
        </svg>
      );

    case 'new-zealand':
      return (
        <svg viewBox="0 0 60 40" className={baseClass} aria-hidden="true">
          <rect width="60" height="40" fill="#012169" />
          {/* Union Jack canton */}
          <path d="M0,0 L30,20 M30,0 L0,20" stroke="#FFFFFF" strokeWidth="3.6" />
          <path d="M0,0 L30,20 M30,0 L0,20" stroke="#C8102E" strokeWidth="1.8" />
          <path d="M15,0 V20 M0,10 H30" stroke="#FFFFFF" strokeWidth="6" />
          <path d="M15,0 V20 M0,10 H30" stroke="#C8102E" strokeWidth="3.2" />
          {/* Southern Cross: 4 red stars with white borders */}
          <g stroke="#FFFFFF" strokeWidth="0.9" fill="#C8102E">
            <polygon points="45,5.5 45.9,8.2 48.7,8.2 46.4,9.8 47.3,12.5 45,10.9 42.7,12.5 43.6,9.8 41.3,8.2 44.1,8.2" />
            <polygon points="37.5,14.5 38.3,16.9 40.8,16.9 38.8,18.4 39.5,20.8 37.5,19.3 35.5,20.8 36.2,18.4 34.2,16.9 36.7,16.9" />
            <polygon points="52.5,13 53.2,15.2 55.5,15.2 53.6,16.5 54.3,18.7 52.5,17.4 50.7,18.7 51.4,16.5 49.5,15.2 51.8,15.2" />
            <polygon points="45,27 46,30.1 49.2,30.1 46.6,31.9 47.6,35 45,33.1 42.4,35 43.4,31.9 40.8,30.1 44,30.1" />
          </g>
        </svg>
      );

    case 'south-korea':
      return (
        <svg viewBox="0 0 60 40" className={baseClass} aria-hidden="true">
          <rect width="60" height="40" fill="#FFFFFF" />
          {/* Taegeuk */}
          <g transform="translate(30,20) rotate(-34)">
            <path d="M-8,0 A8,8 0 0,1 8,0 A4,4 0 0,1 0,0 A4,4 0 0,0 -8,0 Z" fill="#CD2E3A" />
            <path d="M8,0 A8,8 0 0,1 -8,0 A4,4 0 0,1 0,0 A4,4 0 0,0 8,0 Z" fill="#0047A0" />
          </g>
          {/* Four corner trigrams */}
          <g stroke="#111111" strokeWidth="1.6" strokeLinecap="butt">
            {/* Top-left */}
            <g transform="translate(13,9) rotate(-34)">
              <line x1="-5" y1="-2.6" x2="5" y2="-2.6" />
              <line x1="-5" y1="0" x2="5" y2="0" />
              <line x1="-5" y1="2.6" x2="5" y2="2.6" />
            </g>
            {/* Bottom-right */}
            <g transform="translate(47,31) rotate(-34)">
              <line x1="-5" y1="-2.6" x2="-1" y2="-2.6" />
              <line x1="1" y1="-2.6" x2="5" y2="-2.6" />
              <line x1="-5" y1="0" x2="-1" y2="0" />
              <line x1="1" y1="0" x2="5" y2="0" />
              <line x1="-5" y1="2.6" x2="-1" y2="2.6" />
              <line x1="1" y1="2.6" x2="5" y2="2.6" />
            </g>
            {/* Top-right */}
            <g transform="translate(47,9) rotate(34)">
              <line x1="-5" y1="-2.6" x2="-1" y2="-2.6" />
              <line x1="1" y1="-2.6" x2="5" y2="-2.6" />
              <line x1="-5" y1="0" x2="5" y2="0" />
              <line x1="-5" y1="2.6" x2="-1" y2="2.6" />
              <line x1="1" y1="2.6" x2="5" y2="2.6" />
            </g>
            {/* Bottom-left */}
            <g transform="translate(13,31) rotate(34)">
              <line x1="-5" y1="-2.6" x2="5" y2="-2.6" />
              <line x1="-5" y1="0" x2="-1" y2="0" />
              <line x1="1" y1="0" x2="5" y2="0" />
              <line x1="-5" y1="2.6" x2="5" y2="2.6" />
            </g>
          </g>
        </svg>
      );

    case 'uae':
      return (
        <svg viewBox="0 0 60 40" className={baseClass} aria-hidden="true">
          <rect x="15" width="45" height="13.34" fill="#00732F" />
          <rect x="15" y="13.33" width="45" height="13.34" fill="#FFFFFF" />
          <rect x="15" y="26.66" width="45" height="13.34" fill="#000000" />
          <rect width="15" height="40" fill="#FF0000" />
        </svg>
      );

    case 'uk':
      return (
        <svg viewBox="0 0 60 40" className={baseClass} aria-hidden="true">
          <rect width="60" height="40" fill="#012169" />
          <path d="M0,0 L60,40 M60,0 L0,40" stroke="#FFFFFF" strokeWidth="7.5" />
          <path d="M0,0 L60,40 M60,0 L0,40" stroke="#C8102E" strokeWidth="3.6" />
          <path d="M30,0 V40 M0,20 H60" stroke="#FFFFFF" strokeWidth="11.5" />
          <path d="M30,0 V40 M0,20 H60" stroke="#C8102E" strokeWidth="6.5" />
        </svg>
      );

    case 'usa':
      return (
        <svg viewBox="0 0 60 40" className={baseClass} aria-hidden="true">
          <rect width="60" height="40" fill="#FFFFFF" />
          <g fill="#B22234">
            <rect y="0" width="60" height="3.08" />
            <rect y="6.16" width="60" height="3.08" />
            <rect y="12.32" width="60" height="3.08" />
            <rect y="18.48" width="60" height="3.08" />
            <rect y="24.64" width="60" height="3.08" />
            <rect y="30.8" width="60" height="3.08" />
            <rect y="36.92" width="60" height="3.08" />
          </g>
          <rect width="26" height="21.54" fill="#3C3B6E" />
          <g fill="#FFFFFF">
            <circle cx="4.5" cy="4.2" r="1" />
            <circle cx="10.5" cy="4.2" r="1" />
            <circle cx="16.5" cy="4.2" r="1" />
            <circle cx="22.5" cy="4.2" r="1" />
            <circle cx="7.5" cy="8.4" r="1" />
            <circle cx="13.5" cy="8.4" r="1" />
            <circle cx="19.5" cy="8.4" r="1" />
            <circle cx="4.5" cy="12.6" r="1" />
            <circle cx="10.5" cy="12.6" r="1" />
            <circle cx="16.5" cy="12.6" r="1" />
            <circle cx="22.5" cy="12.6" r="1" />
            <circle cx="7.5" cy="16.8" r="1" />
            <circle cx="13.5" cy="16.8" r="1" />
            <circle cx="19.5" cy="16.8" r="1" />
          </g>
        </svg>
      );

    default:
      return null;
  }
};
