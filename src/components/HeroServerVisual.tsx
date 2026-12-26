export function HeroServerVisual() {
  const racks = [
    { x: 118, y: 274, w: 32, h: 72, side: 14, bays: 5, delay: '0.2s', op: 0.45 },
    { x: 162, y: 244, w: 42, h: 108, side: 18, bays: 6, delay: '0.6s', op: 0.62 },
    { x: 218, y: 204, w: 54, h: 156, side: 23, bays: 8, delay: '1.1s', op: 0.8 },
    { x: 288, y: 152, w: 68, h: 216, side: 29, bays: 10, delay: '0.4s', op: 0.94 },
    { x: 374, y: 112, w: 86, h: 266, side: 38, bays: 12, delay: '0s', op: 1 },
    { x: 486, y: 154, w: 70, h: 214, side: 28, bays: 10, delay: '0.8s', op: 0.92 },
    { x: 576, y: 200, w: 56, h: 160, side: 22, bays: 8, delay: '1.3s', op: 0.78 },
    { x: 646, y: 236, w: 44, h: 118, side: 17, bays: 6, delay: '0.5s', op: 0.6 },
  ];

  return (
    <div
      aria-hidden="true"
      className="relative w-full h-full select-none pointer-events-none"
    >
      {/* Ambient cobalt backglow behind cloud & server towers */}
      <div className="hero-parallax-glow absolute inset-0 flex items-center justify-center">
        <div className="w-[78%] h-[78%] rounded-full bg-blue-600/22 dark:bg-[#145aff]/28 blur-[95px] translate-x-6 -translate-y-6" />
      </div>

      <svg
        viewBox="0 0 820 460"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible"
        preserveAspectRatio="xMidYMax meet"
      >
        <defs>
          <linearGradient id="cloudNeon" x1="280" y1="60" x2="730" y2="290" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#3B9EFF" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#66C2FF" stopOpacity="1" />
            <stop offset="100%" stopColor="#1D66F5" stopOpacity="0.7" />
          </linearGradient>

          <filter id="cloudGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="10" result="blur1" />
            <feGaussianBlur stdDeviation="3.5" result="blur2" />
            <feMerge>
              <feMergeNode in="blur1" />
              <feMergeNode in="blur2" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          <linearGradient id="rackFront" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0E2554" />
            <stop offset="45%" stopColor="#081739" />
            <stop offset="100%" stopColor="#040C22" />
          </linearGradient>

          <linearGradient id="rackSide" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#163F8F" />
            <stop offset="55%" stopColor="#0A2050" />
            <stop offset="100%" stopColor="#040D24" />
          </linearGradient>

          <linearGradient id="rackTop" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#439DFF" />
            <stop offset="100%" stopColor="#1A4EC9" />
          </linearGradient>

          <linearGradient id="floorGlow" x1="410" y1="365" x2="410" y2="455" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1E74FF" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#030918" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="beamLine" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#1D6BFF" stopOpacity="0" />
            <stop offset="35%" stopColor="#3B9EFF" stopOpacity="0.7" />
            <stop offset="65%" stopColor="#60C3FF" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#1D6BFF" stopOpacity="0" />
          </linearGradient>

          <radialGradient id="floorCenterSpot" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#2A84FF" stopOpacity="0.42" />
            <stop offset="60%" stopColor="#1042B8" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#030918" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Subtle glowing digital cloud behind servers */}
        <g className="hero-parallax-cloud" filter="url(#cloudGlow)">
          <path
            d="M368 258 H672 C716 258 750 226 750 185 C750 147 721 116 684 113 C673 67 632 34 582 34 C541 34 505 56 488 90 C475 84 461 80 445 80 C395 80 355 119 354 168 C326 177 306 203 306 234 C306 248 318 258 334 258 H368 Z"
            stroke="url(#cloudNeon)"
            strokeWidth="4.5"
            fill="rgba(22, 92, 245, 0.08)"
          />
        </g>

        {/* Perspective reflective data-center floor */}
        <g opacity="0.9">
          <ellipse cx="430" cy="396" rx="340" ry="44" fill="url(#floorCenterSpot)" />
          <line x1="20" y1="382" x2="800" y2="382" stroke="url(#beamLine)" strokeWidth="1.5" />
          <line x1="55" y1="402" x2="775" y2="402" stroke="url(#beamLine)" strokeWidth="1" opacity="0.65" />
          <line x1="100" y1="426" x2="730" y2="426" stroke="url(#beamLine)" strokeWidth="0.9" opacity="0.35" />

          {/* Perspective grid lines */}
          <path
            d="M190 382 L70 456 M290 382 L215 456 M380 382 L355 456 M460 382 L495 456 M550 382 L630 456 M640 382 L770 456"
            stroke="#2D84FF"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
          <rect x="60" y="382" width="700" height="72" fill="url(#floorGlow)" opacity="0.45" />
        </g>

        {/* Glowing angled tech streaks matching screenshot energy */}
        <path
          d="M725 186 L820 112"
          stroke="#2E86FF"
          strokeOpacity="0.55"
          strokeWidth="2"
        />
        <path
          d="M738 228 L820 162"
          stroke="#1D66F5"
          strokeOpacity="0.38"
          strokeWidth="1.4"
        />
        <path
          d="M36 378 L250 378"
          stroke="#2A84FF"
          strokeOpacity="0.42"
          strokeWidth="1.5"
        />

        {/* Ascending isometric server rack cluster */}
        <g className="hero-parallax-servers">
          {racks.map((rack, idx) => {
            const bayHeight = (rack.h - 24) / rack.bays;
            const skewY = rack.side * 0.55;
            const isHeroCenter = idx === 4;

            return (
              <g key={idx} opacity={rack.op}>
                {/* Subtle reflection below tower */}
                <polygon
                  points={`${rack.x},${rack.y + rack.h} ${rack.x + rack.w},${rack.y + rack.h} ${rack.x + rack.w},${rack.y + rack.h + 26} ${rack.x},${rack.y + rack.h + 26}`}
                  fill="#1C72FF"
                  opacity={isHeroCenter ? 0.24 : 0.14}
                />

                {/* Left isometric face */}
                <polygon
                  points={`${rack.x - rack.side},${rack.y + skewY} ${rack.x},${rack.y} ${rack.x},${rack.y + rack.h} ${rack.x - rack.side},${rack.y + rack.h - skewY * 0.2}`}
                  fill="url(#rackSide)"
                  stroke="#3B97FF"
                  strokeOpacity={isHeroCenter ? 0.65 : 0.35}
                  strokeWidth="1"
                />

                {/* Top beveled lid */}
                <polygon
                  points={`${rack.x - rack.side},${rack.y + skewY} ${rack.x},${rack.y} ${rack.x + rack.w},${rack.y + skewY * 0.22} ${rack.x + rack.w - rack.side * 0.6},${rack.y + skewY * 1.15}`}
                  fill="url(#rackTop)"
                  opacity={isHeroCenter ? 0.68 : 0.42}
                />

                {/* Main front cabinet face */}
                <rect
                  x={rack.x}
                  y={rack.y}
                  width={rack.w}
                  height={rack.h}
                  rx="2.5"
                  fill="url(#rackFront)"
                  stroke={isHeroCenter ? '#5AB0FF' : '#2C7BE5'}
                  strokeOpacity={isHeroCenter ? 0.8 : 0.48}
                  strokeWidth={isHeroCenter ? '1.6' : '1'}
                />

                {/* Highlight rim along left-front edge */}
                <line
                  x1={rack.x}
                  y1={rack.y}
                  x2={rack.x}
                  y2={rack.y + rack.h}
                  stroke="#74C4FF"
                  strokeOpacity={isHeroCenter ? 0.9 : 0.52}
                  strokeWidth={isHeroCenter ? '1.8' : '1.1'}
                />

                {/* Horizontal glowing drive bays & LED activity strips */}
                {Array.from({ length: rack.bays }).map((_, bIdx) => {
                  const by = rack.y + 12 + bIdx * bayHeight;
                  const slotW = rack.w - 14;
                  const lit = (idx + bIdx) % 3 !== 0 || isHeroCenter;
                  return (
                    <g key={bIdx}>
                      <rect
                        x={rack.x + 7}
                        y={by}
                        width={slotW}
                        height={Math.max(5, bayHeight * 0.56)}
                        rx="1.2"
                        fill="#05112B"
                        stroke="#1E4B9E"
                        strokeOpacity="0.6"
                        strokeWidth="0.7"
                      />
                      {/* Glowing blue status bar inside server bay */}
                      <rect
                        x={rack.x + 11}
                        y={by + Math.max(1.8, bayHeight * 0.2)}
                        width={lit ? slotW * 0.46 : slotW * 0.22}
                        height="2.1"
                        rx="1"
                        fill={lit ? '#42A5FF' : '#1E5CC7'}
                        className={bIdx % 2 === 0 ? 'animate-server-pulse' : ''}
                        style={{ animationDelay: `${(idx * 0.25 + bIdx * 0.14).toFixed(2)}s` }}
                      />
                      {/* Right tiny indicator dot */}
                      <circle
                        cx={rack.x + rack.w - 11}
                        cy={by + Math.max(2.8, bayHeight * 0.28)}
                        r="1.3"
                        fill={bIdx % 4 === 0 ? '#57F0C8' : '#63B8FF'}
                        opacity={lit ? 0.95 : 0.4}
                      />
                    </g>
                  );
                })}
              </g>
            );
          })}
        </g>

        {/* Subtle crisp ambient sparkles around cloud & racks */}
        <g fill="#7BC8FF">
          <circle cx="330" cy="118" r="1.6" opacity="0.6" className="animate-server-pulse" />
          <circle cx="695" cy="92" r="2" opacity="0.7" className="animate-server-pulse" style={{ animationDelay: '0.8s' }} />
          <circle cx="485" cy="64" r="1.5" opacity="0.6" className="animate-server-pulse" style={{ animationDelay: '1.4s' }} />
          <circle cx="248" cy="182" r="1.4" opacity="0.45" className="animate-server-pulse" style={{ animationDelay: '0.4s' }} />
        </g>
      </svg>
    </div>
  );
}
