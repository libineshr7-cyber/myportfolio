interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

const sizeMap = {
  sm: 'h-8 w-8',
  md: 'h-10 w-10',
  lg: 'h-14 w-14',
};

export function Logo({ size = 'md', showText = true }: LogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`${sizeMap[size]} shrink-0 drop-shadow-[0_0_10px_rgba(56,189,248,0.28)]`}
      >
        <defs>
          <linearGradient id="lru-shield-grad" x1="6" y1="4" x2="42" y2="44" gradientUnits="userSpaceOnUse">
            <stop stopColor="#38BDF8" />
            <stop offset="1" stopColor="#22D3EE" />
          </linearGradient>
        </defs>
        {/* Outer Hex-Shield */}
        <path
          d="M24 3L41 10.5V23.5C41 33.8 33.8 41.6 24 45C14.2 41.6 7 33.8 7 23.5V10.5L24 3Z"
          fill="#081020"
          stroke="url(#lru-shield-grad)"
          strokeWidth="2"
        />
        {/* Inner Technical Frame */}
        <path
          d="M24 7.5L36.5 13V23.2C36.5 31.1 31.2 37.2 24 40C16.8 37.2 11.5 31.1 11.5 23.2V13L24 7.5Z"
          fill="#050A14"
          stroke="#38BDF8"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
        {/* Monogram L R U */}
        <text
          x="24"
          y="27"
          textAnchor="middle"
          fill="#F8FAFC"
          fontFamily="'Space Grotesk', sans-serif"
          fontWeight="700"
          fontSize="11.5"
          letterSpacing="0.8"
        >
          LRU
        </text>
        {/* Cyber Node Accent */}
        <circle cx="24" cy="13.5" r="2" fill="#22D3EE" />
        <line x1="24" y1="15.5" x2="24" y2="17.5" stroke="#38BDF8" strokeOpacity="0.6" strokeWidth="1.2" />
      </svg>

      {showText && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-lg font-bold tracking-tight text-slate-50">
            Libinesh <span className="text-sky-400">R U</span>
          </span>
          <span className="mt-0.5 font-mono text-[10px] tracking-widest text-sky-400/80 uppercase">
            Cybersecurity
          </span>
        </span>
      )}
    </span>
  );
}
