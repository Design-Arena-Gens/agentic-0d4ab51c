export default function Page() {
  return (
    <main>
      <div className="container">
        <div className="header">
          <div className="badge">Monte Sina? ? SVG</div>
          <h1 className="title">?ngel bajando del Monte Sina?</h1>
          <p className="subtitle">
            Una composici?n en SVG con cielo nocturno, cumbres oscuras y un ?ngel radiante que desciende entre velos de luz.
          </p>
        </div>

        <div className="card" aria-hidden="false">
          <svg
            className="figure"
            viewBox="0 0 1200 800"
            role="img"
            aria-labelledby="title desc"
            xmlns="http://www.w3.org/2000/svg"
          >
            <title id="title">?ngel descendiendo del Monte Sina?</title>
            <desc id="desc">
              Cielo estrellado sobre una cordillera oscura. Un ?ngel luminoso con halo y alas desciende en el centro, emanando rayos dorados.
            </desc>

            <defs>
              <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1a2b52" />
                <stop offset="55%" stopColor="#0b1426" />
                <stop offset="100%" stopColor="#070d16" />
              </linearGradient>

              <radialGradient id="angelGlow" cx="50%" cy="40%" r="40%">
                <stop offset="0%" stopColor="rgba(255, 217, 138, 0.25)" />
                <stop offset="60%" stopColor="rgba(255, 217, 138, 0.08)" />
                <stop offset="100%" stopColor="rgba(255, 217, 138, 0)" />
              </radialGradient>

              <linearGradient id="wingGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                <stop offset="60%" stopColor="#eaeef7" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#c7d3e9" stopOpacity="0.8" />
              </linearGradient>

              <linearGradient id="robeGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#dfe7f6" />
              </linearGradient>

              <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur in="SourceGraphic" stdDeviation="6" />
              </filter>

              <filter id="mountainBlur" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur in="SourceGraphic" stdDeviation="1.2" />
              </filter>

              <radialGradient id="moonGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#dbe7ff" />
              </radialGradient>
            </defs>

            {/* Sky */}
            <rect x="0" y="0" width="1200" height="800" fill="url(#skyGrad)" />

            {/* Moon */}
            <g transform="translate(980, 120)">
              <circle r="36" fill="url(#moonGrad)" opacity="0.9" />
              <circle r="70" fill="none" stroke="#e4edff" strokeOpacity="0.12" />
              <circle r="110" fill="none" stroke="#e4edff" strokeOpacity="0.06" />
            </g>

            {/* Stars */}
            <g fill="#d7e3ff">
              {[
                [80, 90, 0.9], [150, 160, 0.8], [220, 70, 0.7], [300, 140, 0.9], [360, 60, 0.75],
                [430, 100, 0.9], [520, 80, 0.85], [590, 50, 0.8], [650, 120, 0.9], [710, 70, 0.8],
                [770, 150, 0.9], [830, 90, 0.75], [900, 60, 0.85], [1040, 80, 0.8], [1120, 140, 0.9],
                [60, 220, 0.7], [140, 260, 0.8], [210, 230, 0.9], [290, 280, 0.8], [370, 210, 0.85],
                [450, 250, 0.9], [530, 220, 0.75], [610, 260, 0.85], [690, 230, 0.9], [770, 260, 0.8],
                [850, 220, 0.75], [930, 260, 0.85], [1010, 230, 0.9], [1090, 260, 0.8], [1170, 220, 0.75]
              ].map(([x,y,o], i) => (
                <circle key={i} cx={x} cy={y} r="2.2" opacity={o} className="star" />
              ))}
            </g>

            {/* Mountains layers */}
            <g>
              <path d="M0 620 L130 540 L210 600 L310 520 L430 570 L560 510 L640 560 L770 500 L870 560 L980 520 L1080 560 L1200 520 L1200 800 L0 800 Z" fill="var(--mountain-3)" />
              <path d="M0 650 L120 560 L220 600 L300 560 L400 600 L520 540 L620 590 L740 530 L840 590 L960 550 L1060 600 L1200 560 L1200 800 L0 800 Z" fill="var(--mountain-2)" filter="url(#mountainBlur)" />
              <path d="M0 690 L140 610 L240 650 L330 620 L450 660 L560 610 L660 660 L780 610 L900 660 L1020 620 L1120 660 L1200 630 L1200 800 L0 800 Z" fill="var(--mountain-1)" opacity="0.9" />
            </g>

            {/* Sinai silhouette (central peak) */}
            <path d="M380 680 C 460 540, 530 520, 600 520 C 670 520, 740 540, 820 680 L 380 680 Z" fill="#0e1527" />

            {/* Angel glow */}
            <ellipse cx="600" cy="340" rx="260" ry="180" fill="url(#angelGlow)" />

            {/* Light rays */}
            <g stroke="#ffd98a" strokeOpacity="0.18" strokeWidth="2" filter="url(#soft)">
              {Array.from({ length: 16 }).map((_, i) => {
                const angle = (i / 16) * Math.PI * 2;
                const x = 600 + Math.cos(angle) * 320;
                const y = 340 + Math.sin(angle) * 220;
                return <line key={i} x1="600" y1="340" x2={x} y2={y} />;
              })}
            </g>

            {/* Angel group */}
            <g className="angel-float" transform="translate(0, -10)">
              {/* Halo */}
              <g className="halo" transform="translate(600, 275)">
                <ellipse rx="58" ry="16" fill="none" stroke="var(--gold)" strokeWidth="4" />
                <ellipse rx="58" ry="16" fill="none" stroke="#fff6d6" strokeOpacity="0.5" />
              </g>

              {/* Head */}
              <circle cx="600" cy="300" r="22" fill="#fff" />

              {/* Body/Robe */}
              <path d="M560 320 C 575 360, 585 450, 600 520 C 615 450, 625 360, 640 320 C 620 330, 580 330, 560 320 Z" fill="url(#robeGrad)" stroke="#ffffff" strokeOpacity="0.5" />

              {/* Arms */}
              <path d="M560 340 C 575 355, 585 360, 600 365 C 615 360, 625 355, 640 340" fill="none" stroke="#f7fbff" strokeWidth="6" strokeLinecap="round" />

              {/* Wings Left */}
              <g transform="translate(0, 10)">
                <path d="M560 340 C 510 320, 470 330, 440 360 C 420 380, 420 410, 450 430 C 470 445, 500 450, 530 440" fill="url(#wingGrad)" opacity="0.95" />
                {Array.from({ length: 8 }).map((_, i) => (
                  <path key={i} d={`M540 ${340 + i * 10} C 500 ${330 + i * 9}, 470 ${340 + i * 9}, 450 ${360 + i * 10}`} stroke="#edf2ff" strokeOpacity={0.7 - i * 0.06} fill="none" />
                ))}
              </g>

              {/* Wings Right */}
              <g transform="translate(0, 10)">
                <path d="M640 340 C 690 320, 730 330, 760 360 C 780 380, 780 410, 750 430 C 730 445, 700 450, 670 440" fill="url(#wingGrad)" opacity="0.95" />
                {Array.from({ length: 8 }).map((_, i) => (
                  <path key={i} d={`M660 ${340 + i * 10} C 700 ${330 + i * 9}, 730 ${340 + i * 9}, 750 ${360 + i * 10}`} stroke="#edf2ff" strokeOpacity={0.7 - i * 0.06} fill="none" />
                ))}
              </g>

              {/* Light veil */}
              <path d="M520 370 C 540 430, 580 450, 600 520 C 620 450, 660 430, 680 370 C 650 380, 550 380, 520 370 Z" fill="#fff6d6" opacity="0.35" filter="url(#soft)" />
            </g>

            {/* Foreground haze */}
            <rect x="0" y="520" width="1200" height="280" fill="url(#angelGlow)" opacity="0.2" />
          </svg>
          <div className="caption">SVG generativo, sin im?genes externas. Animaciones sutiles de brillo y flotaci?n.</div>
        </div>
      </div>
    </main>
  );
}
