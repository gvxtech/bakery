import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  subtitle?: 'HOMEMADE GOODIES' | 'HOME MADE GOODIES';
}

/**
 * Faithful vector emblem preserving the circular LA FELICITÀ crest:
 * double champagne-gold rings, scored artisan bread illustration,
 * crossed wheat stalks, and original serif typography.
 */
export const LaFelicitaEmblem: React.FC<LogoProps> = ({
  className = '',
  size = 'md',
}) => {
  const dimensions =
    size === 'sm' ? 'w-14 h-14' : size === 'lg' ? 'w-44 h-44 sm:w-52 sm:h-52' : 'w-32 h-32';

  return (
    <svg
      viewBox="0 0 260 260"
      className={`${dimensions} ${className}`}
      role="img"
      aria-label="LA FELICITÀ — Home Made Goodies, Happiness Starts Here"
    >
      <defs>
        <linearGradient id="champagneGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F4EBDD" />
          <stop offset="35%" stopColor="#D6C18A" />
          <stop offset="75%" stopColor="#B69B62" />
          <stop offset="100%" stopColor="#E6D29E" />
        </linearGradient>
        <path id="topArcPath" d="M 42,130 A 88,88 0 0,1 218,130" />
        <path id="bottomArcPath" d="M 40,138 A 90,90 0 0,0 220,138" />
      </defs>

      {/* Outer and inner circular emblem rings */}
      <circle
        cx="130"
        cy="130"
        r="122"
        fill="#0B2118"
        fillOpacity="0.68"
        stroke="url(#champagneGold)"
        strokeWidth="1.6"
      />
      <circle
        cx="130"
        cy="130"
        r="114"
        fill="none"
        stroke="url(#champagneGold)"
        strokeWidth="0.7"
        strokeOpacity="0.65"
      />

      {/* Curved Top Descriptor */}
      <text
        fill="url(#champagneGold)"
        fontSize="10.5"
        fontFamily="Manrope, sans-serif"
        fontWeight="500"
        letterSpacing="3.2"
      >
        <textPath href="#topArcPath" startOffset="50%" textAnchor="middle">
          HOME MADE GOODIES
        </textPath>
      </text>

      {/* Artisan Scored Bread Illustration */}
      <g transform="translate(130, 82)" stroke="url(#champagneGold)" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M -36,12 C -36,-10 -18,-22 0,-22 C 18,-22 36,-10 36,12 C 36,18 28,21 0,21 C -28,21 -36,18 -36,12 Z"
          fill="#153528"
          strokeWidth="1.6"
        />
        {/* Lattice / artisan loaf scores */}
        <path d="M -20,-15 C -10,-6 -4,4 0,16" strokeWidth="1.3" />
        <path d="M -4,-20 C 4,-9 11,3 15,16" strokeWidth="1.3" />
        <path d="M 13,-17 C 19,-9 24,1 26,13" strokeWidth="1.3" />
        <path d="M 20,-14 C 10,-5 4,4 -1,16" strokeWidth="1.3" />
        <path d="M 4,-20 C -5,-9 -11,2 -15,16" strokeWidth="1.3" />
        <path d="M -14,-16 C -20,-8 -25,1 -26,13" strokeWidth="1.3" />
        {/* Crust base contour */}
        <path d="M -33,14 Q 0,19 33,14" strokeWidth="1" strokeOpacity="0.7" />
      </g>

      {/* Hairline dividers flanking brand wordmark */}
      <line x1="22" y1="128" x2="36" y2="128" stroke="url(#champagneGold)" strokeWidth="0.9" strokeOpacity="0.7" />
      <line x1="224" y1="128" x2="238" y2="128" stroke="url(#champagneGold)" strokeWidth="0.9" strokeOpacity="0.7" />

      {/* Brand Wordmark */}
      <text
        x="130"
        y="136"
        textAnchor="middle"
        fill="url(#champagneGold)"
        fontSize="24"
        fontFamily="Cormorant Garamond, Georgia, serif"
        fontWeight="600"
        letterSpacing="3.4"
      >
        LA FELICITÀ
      </text>

      {/* Crossed Wheat Stalks */}
      <g transform="translate(130, 162)" stroke="url(#champagneGold)" fill="none" strokeLinecap="round">
        {/* Left stalk stem */}
        <path d="M 24,10 Q -4,4 -38,-14" strokeWidth="1.2" />
        {/* Right stalk stem */}
        <path d="M -24,10 Q 4,4 38,-14" strokeWidth="1.2" />
        {/* Left wheat grains */}
        <ellipse cx="-14" cy="0" rx="4.2" ry="1.8" transform="rotate(-24 -14 0)" fill="#D6C18A" fillOpacity="0.75" strokeWidth="0.8" />
        <ellipse cx="-22" cy="-4" rx="4.2" ry="1.8" transform="rotate(-26 -22 -4)" fill="#D6C18A" fillOpacity="0.75" strokeWidth="0.8" />
        <ellipse cx="-30" cy="-9" rx="3.8" ry="1.6" transform="rotate(-28 -30 -9)" fill="#D6C18A" fillOpacity="0.75" strokeWidth="0.8" />
        <ellipse cx="-19" cy="-9" rx="3.8" ry="1.6" transform="rotate(-55 -19 -9)" fill="#D6C18A" fillOpacity="0.55" strokeWidth="0.8" />
        <ellipse cx="-28" cy="-14" rx="3.4" ry="1.5" transform="rotate(-55 -28 -14)" fill="#D6C18A" fillOpacity="0.55" strokeWidth="0.8" />
        {/* Right wheat grains */}
        <ellipse cx="14" cy="0" rx="4.2" ry="1.8" transform="rotate(24 14 0)" fill="#D6C18A" fillOpacity="0.75" strokeWidth="0.8" />
        <ellipse cx="22" cy="-4" rx="4.2" ry="1.8" transform="rotate(26 22 -4)" fill="#D6C18A" fillOpacity="0.75" strokeWidth="0.8" />
        <ellipse cx="30" cy="-9" rx="3.8" ry="1.6" transform="rotate(28 30 -9)" fill="#D6C18A" fillOpacity="0.75" strokeWidth="0.8" />
        <ellipse cx="19" cy="-9" rx="3.8" ry="1.6" transform="rotate(55 19 -9)" fill="#D6C18A" fillOpacity="0.55" strokeWidth="0.8" />
        <ellipse cx="28" cy="-14" rx="3.4" ry="1.5" transform="rotate(55 28 -14)" fill="#D6C18A" fillOpacity="0.55" strokeWidth="0.8" />
      </g>

      {/* Curved Bottom Tagline */}
      <text
        fill="url(#champagneGold)"
        fontSize="10"
        fontFamily="Manrope, sans-serif"
        fontWeight="500"
        letterSpacing="3.0"
      >
        <textPath href="#bottomArcPath" startOffset="50%" textAnchor="middle">
          HAPPINESS STARTS HERE
        </textPath>
      </text>
    </svg>
  );
};
