import React from 'react';

export const CrimsonDivider: React.FC<{ className?: string }> = ({
  className = 'w-32 h-5 text-[#7C1220]',
}) => (
  <svg
    viewBox="0 0 220 26"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M8 13H84M136 13H212"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeOpacity="0.5"
      strokeLinecap="round"
    />
    <path
      d="M84 13C92 13 96 6 102 6C106 6 108 10 110 13C112 10 114 6 118 6C124 6 128 13 136 13"
      stroke="currentColor"
      strokeWidth="1.15"
      strokeLinecap="round"
    />
    <path
      d="M84 13C92 13 96 20 102 20C106 20 108 16 110 13C112 16 114 20 118 20C124 20 128 13 136 13"
      stroke="currentColor"
      strokeWidth="1.15"
      strokeLinecap="round"
    />
    <path
      d="M110 7.5L114.5 13L110 18.5L105.5 13L110 7.5Z"
      fill="currentColor"
      fillOpacity="0.88"
    />
    <circle cx="75" cy="13" r="1.6" fill="currentColor" fillOpacity="0.65" />
    <circle cx="145" cy="13" r="1.6" fill="currentColor" fillOpacity="0.65" />
    <circle cx="8" cy="13" r="1.3" fill="currentColor" fillOpacity="0.4" />
    <circle cx="212" cy="13" r="1.3" fill="currentColor" fillOpacity="0.4" />
  </svg>
);

export const CrimsonCardCrest: React.FC<{ className?: string }> = ({
  className = 'w-44 h-9 text-[#7C1220]',
}) => (
  <svg
    viewBox="0 0 240 44"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M22 34C48 34 62 24 84 22C102 20 112 10 120 4C128 10 138 20 156 22C178 24 192 34 218 34"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
    />
    <path
      d="M52 34C72 32 88 28 104 26C112 25 117 18 120 13C123 18 128 25 136 26C152 28 168 32 188 34"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeOpacity="0.6"
      strokeLinecap="round"
    />
    <path
      d="M120 8L125 16L120 22L115 16L120 8Z"
      fill="#9B1B30"
    />
    <path
      d="M95 24C92 18 85 16 80 20C84 23 89 24 95 24Z"
      fill="currentColor"
      fillOpacity="0.7"
    />
    <path
      d="M145 24C148 18 155 16 160 20C156 23 151 24 145 24Z"
      fill="currentColor"
      fillOpacity="0.7"
    />
    <circle cx="120" cy="30" r="2.2" fill="currentColor" />
    <circle cx="107" cy="30" r="1.4" fill="currentColor" fillOpacity="0.6" />
    <circle cx="133" cy="30" r="1.4" fill="currentColor" fillOpacity="0.6" />
  </svg>
);

export const CrimsonRoseEmblem: React.FC<{ className?: string }> = ({
  className = 'w-8 h-8',
}) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="24" cy="24" r="21" fill="#FBF5F2" stroke="#9B1B30" strokeWidth="1.2" />
    <path
      d="M24 11C28 11 33 14 34 19C35 24 31 30 24 33C17 30 13 24 14 19C15 14 20 11 24 11Z"
      fill="#9B1B30"
      fillOpacity="0.16"
    />
    <path
      d="M24 14C27.5 14 30.5 17 30.5 21C30.5 25 27.5 28.5 24 30C20.5 28.5 17.5 25 17.5 21C17.5 17 20.5 14 24 14Z"
      fill="#7C1220"
    />
    <path
      d="M24 16.5C26 16.5 27.8 18.2 27.8 20.5C27.8 22.8 26 24.8 24 25.6C22 24.8 20.2 22.8 20.2 20.5C20.2 18.2 22 16.5 24 16.5Z"
      fill="#B82940"
    />
    <path
      d="M24 18.6C25 18.6 25.8 19.4 25.8 20.4C25.8 21.4 25 22.2 24 22.2C23 22.2 22.2 21.4 22.2 20.4C22.2 19.4 23 18.6 24 18.6Z"
      fill="#F5C7CE"
    />
    <path
      d="M17 31C19 34 22 35.5 24 36.5C26 35.5 29 34 31 31"
      stroke="#5C6B43"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
  </svg>
);

export const CrimsonWelcomeVignette: React.FC<{ className?: string }> = ({
  className = 'w-[148px] h-[148px] sm:w-[162px] sm:h-[162px]',
}) => (
  <svg
    viewBox="0 0 200 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Outer botanical wreath */}
    <circle
      cx="100"
      cy="100"
      r="72"
      stroke="#7C1220"
      strokeWidth="1.1"
      strokeDasharray="3 5"
      strokeOpacity="0.45"
    />
    <circle
      cx="100"
      cy="100"
      r="64"
      stroke="#9B1B30"
      strokeWidth="1.2"
      strokeOpacity="0.7"
    />
    {/* Mughal inner pointed arch */}
    <path
      d="M66 138V86C66 72 80 62 100 48C120 62 134 72 134 86V138H66Z"
      stroke="#7C1220"
      strokeWidth="1.5"
      fill="#9B1B30"
      fillOpacity="0.06"
    />
    <path
      d="M73 132V89C73 78 84 69 100 58C116 69 127 78 127 89V132H73Z"
      stroke="#9B1B30"
      strokeWidth="0.9"
      strokeOpacity="0.5"
    />
    {/* Hanging crescent & star */}
    <line x1="100" y1="58" x2="100" y2="79" stroke="#7C1220" strokeWidth="1" />
    <path
      d="M106 89C104.2 92.2 100.8 94.3 96.9 94.3C91.1 94.3 86.5 89.6 86.5 83.9C86.5 79.3 89.5 75.4 93.7 74C91.3 76.2 90 79.4 90.4 82.9C91 88.2 95.8 91.9 101.1 91.3C102.9 91.1 104.6 90.3 106 89Z"
      fill="#7C1220"
    />
    <path
      d="M107 79L108.5 82.4L112 83.5L108.5 84.6L107 88L105.5 84.6L102 83.5L105.5 82.4L107 79Z"
      fill="#9B1B30"
    />
    {/* Monogram initials */}
    <text
      x="100"
      y="120"
      textAnchor="middle"
      fill="#6B0F1A"
      fontFamily="Cinzel, Georgia, serif"
      fontSize="15"
      fontWeight="600"
      letterSpacing="2"
    >
      A &amp; I
    </text>
    {/* Symmetrical rosebuds at base */}
    <circle cx="100" cy="164" r="6.5" fill="#9B1B30" />
    <circle cx="100" cy="164" r="3.2" fill="#D97383" />
    <circle cx="84" cy="161" r="4.5" fill="#7C1220" />
    <circle cx="116" cy="161" r="4.5" fill="#7C1220" />
    <path
      d="M72 156C65 151 62 145 63 140C69 143 74 149 76 156H72Z"
      fill="#5C6B43"
      fillOpacity="0.8"
    />
    <path
      d="M128 156C135 151 138 145 137 140C131 143 126 149 124 156H128Z"
      fill="#5C6B43"
      fillOpacity="0.8"
    />
  </svg>
);

export const CrimsonCornerFlourish: React.FC<{ className?: string }> = ({
  className = 'w-28 h-28 text-[#7C1220]',
}) => (
  <svg
    viewBox="0 0 140 140"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M10 130V42C10 24 24 10 42 10H130"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeOpacity="0.4"
    />
    <path
      d="M20 120V48C20 32 32 20 48 20H120"
      stroke="currentColor"
      strokeWidth="0.8"
      strokeOpacity="0.25"
    />
    <path
      d="M18 18C28 18 38 24 44 34C32 34 22 28 18 18Z"
      fill="currentColor"
      fillOpacity="0.65"
    />
    <path
      d="M42 18C52 14 64 16 70 24C58 26 48 24 42 18Z"
      fill="currentColor"
      fillOpacity="0.4"
    />
    <path
      d="M18 42C14 52 16 64 24 70C26 58 24 48 18 42Z"
      fill="currentColor"
      fillOpacity="0.4"
    />
    <circle cx="28" cy="28" r="4" fill="#9B1B30" />
    <circle cx="28" cy="28" r="1.8" fill="#FBF5F2" />
  </svg>
);
