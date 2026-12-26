interface RellLogoProps {
  className?: string;
}

export function RellLogo({ className = '' }: RellLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="rellMarkTop" x1="4" y1="4" x2="32" y2="20" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3B9EFF" />
            <stop offset="100%" stopColor="#1D66F5" />
          </linearGradient>
          <linearGradient id="rellMarkLeg" x1="12" y1="16" x2="31" y2="33" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2575FC" />
            <stop offset="100%" stopColor="#0E44B8" />
          </linearGradient>
        </defs>
        <path
          d="M5 7.5C5 6.12 6.12 5 7.5 5H20.5C26.3 5 30.5 8.5 30.5 13.7C30.5 18.6 26.8 22 21.4 22.3H12.2L5 29V7.5Z"
          fill="url(#rellMarkTop)"
          fillOpacity="0.95"
        />
        <path
          d="M11.5 12.2H19.8C22.2 12.2 23.8 13.1 23.8 14.9C23.8 16.6 22.2 17.5 19.8 17.5H11.5V12.2Z"
          className="fill-slate-50 dark:fill-[#030918]"
        />
        <path
          d="M5 24.5V31.2C5 32.1 5.9 32.7 6.7 32.2L11.8 28.8V19.6L5 24.5Z"
          fill="#4DA8FF"
        />
        <path
          d="M17.2 20.6L26.8 31.8C27.5 32.6 28.7 32.8 29.6 32.2L31.4 31C32.2 30.4 32.3 29.2 31.6 28.5L23.5 19.6H17.2V20.6Z"
          fill="url(#rellMarkLeg)"
        />
      </svg>
      <span className="text-[1.22rem] font-extrabold tracking-tight leading-none">
        <span className="text-slate-900 dark:text-white">Rell </span>
        <span className="text-blue-600 dark:text-[#66b0ff]">Store</span>
      </span>
    </span>
  );
}
