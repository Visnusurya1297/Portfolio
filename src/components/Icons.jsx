import React from 'react';

export function ServiceIcon({ type }) {
  if (type === 'monitor') {
    return (
      <svg
        width="38"
        height="38"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          x="4"
          y="6"
          width="32"
          height="22"
          rx="2.5"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M15 14L11.5 17L15 20"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M25 14L28.5 17L25 20"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M21.5 13L18.5 21"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M14 34H26M20 28V34"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (type === 'api') {
    return (
      <svg
        width="38"
        height="38"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect
          x="6"
          y="7"
          width="28"
          height="10"
          rx="2"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <rect
          x="6"
          y="23"
          width="28"
          height="10"
          rx="2"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <circle cx="11.5" cy="12" r="1.3" fill="currentColor" />
        <circle cx="11.5" cy="28" r="1.3" fill="currentColor" />
        <path
          d="M17 12H28M17 28H28M20 17V23"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg
      width="38"
      height="38"
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <ellipse cx="20" cy="10" rx="12" ry="4.5" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M8 10V20C8 22.485 13.373 24.5 20 24.5C26.627 24.5 32 22.485 32 20V10"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M8 20V30C8 32.485 13.373 34.5 20 34.5C26.627 34.5 32 32.485 32 30V20"
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  );
}

export function CodeBracketLeft() {
  return (
    <svg
      className="hero-bracket hero-bracket-left"
      viewBox="0 0 64 90"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M52 10L12 45L52 80"
        stroke="#F06543"
        strokeOpacity="0.32"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CodeBracketRight() {
  return (
    <svg
      className="hero-bracket hero-bracket-right"
      viewBox="0 0 64 90"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M12 10L52 45L12 80"
        stroke="#F06543"
        strokeOpacity="0.32"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function DeveloperAvatar() {
  return (
    <svg
      className="hero-avatar-svg"
      viewBox="0 0 320 340"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Developer illustration for Visnusurya"
    >
      <defs>
        <linearGradient id="jacketGrad" x1="160" y1="185" x2="160" y2="340" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1B2B38" />
          <stop offset="100%" stopColor="#0E171F" />
        </linearGradient>
        <linearGradient id="hoodieGrad" x1="160" y1="180" x2="160" y2="340" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
        <linearGradient id="skinGrad" x1="160" y1="78" x2="160" y2="178" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D99B72" />
          <stop offset="100%" stopColor="#BA7B54" />
        </linearGradient>
      </defs>

      {/* Outer Puffer Jacket Shoulders */}
      <path
        d="M52 340C54 256 92 214 134 204L160 218L186 204C228 214 266 256 268 340H52Z"
        fill="url(#jacketGrad)"
        stroke="#273A4A"
        strokeWidth="2"
      />
      {/* Puffer horizontal stitch lines */}
      <path d="M68 262H124M196 262H252" stroke="#243646" strokeWidth="2" strokeLinecap="round" />
      <path d="M59 298H126M194 298H261" stroke="#243646" strokeWidth="2" strokeLinecap="round" />

      {/* Warm Hoodie Center */}
      <path
        d="M122 206C134 218 148 224 160 224C172 224 186 218 198 206L205 340H115L122 206Z"
        fill="url(#hoodieGrad)"
      />
      {/* Hoodie collar & drawstrings */}
      <path
        d="M126 196C136 226 184 226 194 196"
        stroke="#B45309"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path d="M148 226V268M172 226V268" stroke="#FDE68A" strokeWidth="3" strokeLinecap="round" />
      {/* Subtle </> emblem on hoodie */}
      <text
        x="160"
        y="302"
        textAnchor="middle"
        fill="#121E28"
        fontSize="22"
        fontWeight="700"
        fontFamily="monospace"
        opacity="0.85"
      >
        &lt;VS/&gt;
      </text>

      {/* Neck */}
      <rect x="142" y="166" width="36" height="44" rx="14" fill="#BA7B54" />
      <path d="M142 178C152 186 168 186 178 178" fill="#9E623E" opacity="0.5" />

      {/* Ears */}
      <ellipse cx="115" cy="128" rx="8" ry="13" fill="#C4835A" />
      <ellipse cx="205" cy="128" rx="8" ry="13" fill="#C4835A" />

      {/* Face */}
      <rect x="118" y="76" width="84" height="102" rx="40" fill="url(#skinGrad)" />

      {/* Hair */}
      <path
        d="M116 116C114 82 132 58 162 58C192 58 208 80 204 116C198 95 186 86 160 88C136 90 124 98 116 116Z"
        fill="#161E26"
      />
      <path
        d="M126 78C144 64 182 64 196 82"
        stroke="#24313D"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Eyebrows */}
      <path d="M132 108C138 104 146 105 151 108" stroke="#1C242C" strokeWidth="3" strokeLinecap="round" />
      <path d="M169 108C174 105 182 104 188 108" stroke="#1C242C" strokeWidth="3" strokeLinecap="round" />

      {/* Glasses */}
      <rect x="128" y="113" width="26" height="19" rx="5" stroke="#1E293B" strokeWidth="2.8" fill="rgba(255,255,255,0.08)" />
      <rect x="166" y="113" width="26" height="19" rx="5" stroke="#1E293B" strokeWidth="2.8" fill="rgba(255,255,255,0.08)" />
      <path d="M154 121H166" stroke="#1E293B" strokeWidth="2.6" />

      {/* Eyes */}
      <circle cx="141" cy="122" r="3.2" fill="#161E26" />
      <circle cx="179" cy="122" r="3.2" fill="#161E26" />
      <circle cx="142.2" cy="120.8" r="1" fill="#FFFFFF" />
      <circle cx="180.2" cy="120.8" r="1" fill="#FFFFFF" />

      {/* Nose & Warm Smile */}
      <path d="M160 124V137L155 140" stroke="#9E623E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path
        d="M144 150C152 160 168 160 176 150"
        stroke="#FFFFFF"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M143 149C152 155 168 155 177 149"
        stroke="#7C3F23"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
