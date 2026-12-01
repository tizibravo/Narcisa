import React from 'react';

export function NarcisaLogo({ className = '', compact = false }) {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className={compact ? 'w-8 h-8' : 'w-10 h-10'}
        aria-hidden="true"
      >
        {/* Flor de loto lineal fiel a la identidad de Narcisa */}
        <path
          d="M32 7C34.5 12 34.5 17.5 32 22C29.5 17.5 29.5 12 32 7Z"
          stroke="#C6A87C"
          strokeWidth="1.25"
        />
        <path
          d="M32 22C27 17.5 21.5 14.8 17 15.5C18.8 20 23.8 22.8 29.8 23.2"
          stroke="#C6A87C"
          strokeWidth="1.25"
        />
        <path
          d="M32 22C37 17.5 42.5 14.8 47 15.5C45.2 20 40.2 22.8 34.2 23.2"
          stroke="#C6A87C"
          strokeWidth="1.25"
        />
        <path
          d="M27.5 23.2C22 22.8 16.5 21.2 13 19.2C14.8 23.5 20.5 25.4 27.5 24.8"
          stroke="#C6A87C"
          strokeWidth="1.1"
          strokeOpacity="0.75"
        />
        <path
          d="M36.5 23.2C42 22.8 47.5 21.2 51 19.2C49.2 23.5 43.5 25.4 36.5 24.8"
          stroke="#C6A87C"
          strokeWidth="1.1"
          strokeOpacity="0.75"
        />
        {/* Monograma N serif */}
        <text
          x="32"
          y="54"
          textAnchor="middle"
          fill="currentColor"
          style={{
            fontFamily: '"Cormorant Garamond", Georgia, serif',
            fontSize: '33px',
            fontWeight: 500,
          }}
        >
          N
        </text>
      </svg>

      {!compact && (
        <div className="flex flex-col leading-none">
          <span className="font-serif text-xl md:text-2xl tracking-[0.22em] font-medium">
            NARCISA
          </span>
          <span className="text-[9px] uppercase tracking-[0.28em] text-[#C6A87C] mt-1">
            Peluquería & Estética
          </span>
        </div>
      )}
    </div>
  );
}

export function InstagramIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}