"use client";

export function DesktopWallpaper() {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden select-none"
      aria-hidden="true"
      style={{
        background:
          "linear-gradient(170deg, #1b44a8 0%, #2455c5 48%, #3567d4 76%, #174d3c 76.2%, #133f31 100%)",
      }}
    >
      {/* Subtle architectural grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.09]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #f7f3e9 1px, transparent 1px), linear-gradient(to bottom, #f7f3e9 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Torn paper horizon clouds & editorial brush strokes */}
      <svg
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 w-full h-full"
      >
        {/* Top torn cream paper strip */}
        <path
          d="M0 0 H1600 V34 L1520 26 L1410 38 L1295 22 L1180 35 L1060 20 L930 34 L810 19 L690 36 L560 22 L430 34 L310 18 L195 33 L85 20 L0 32 Z"
          fill="#F7F3E9"
          opacity="0.9"
        />

        {/* Soft cobalt-cream scrapbook cloud shapes */}
        <path
          d="M1080 180 C1120 110, 1230 95, 1300 138 C1355 110, 1440 135, 1475 188 C1530 195, 1555 235, 1525 270 H1050 C1020 232, 1035 190, 1080 180 Z"
          fill="#F7F3E9"
          opacity="0.16"
        />
        <path
          d="M240 240 C275 185, 365 178, 415 212 C455 190, 520 210, 540 250 H210 C192 225, 210 202, 240 240 Z"
          fill="#EFE6D6"
          opacity="0.14"
        />

        {/* Sweeping hand-painted cobalt ribbon */}
        <path
          d="M-60 660 C280 560, 520 710, 860 610 C1160 520, 1380 570, 1660 490"
          fill="none"
          stroke="#4B77DB"
          strokeWidth="44"
          strokeLinecap="round"
          opacity="0.28"
        />

        {/* Torn paper ridge separating sky from botanical hill */}
        <path
          d="M0 676 Q260 622, 540 658 T1120 632 T1600 660 V900 H0 Z"
          fill="#F7F3E9"
          opacity="0.94"
        />
        <path
          d="M0 692 Q270 638, 560 674 T1140 648 T1600 676 V900 H0 Z"
          fill="#174D3C"
        />
        <path
          d="M0 738 Q420 690, 880 730 T1600 704 V900 H0 Z"
          fill="#123D30"
          opacity="0.82"
        />

        {/* Subtle coral botanical sprig right corner */}
        <g transform="translate(1375, 535) rotate(-14)" opacity="0.82">
          <path
            d="M40 160 C35 100, 48 52, 72 10"
            stroke="#F7F3E9"
            strokeWidth="3"
            fill="none"
          />
          <path d="M52 96 C22 86, 12 64, 24 48 C40 58, 48 76, 52 96 Z" fill="#E85B50" />
          <path d="M58 68 C86 58, 102 38, 92 22 C74 30, 62 48, 58 68 Z" fill="#E85B50" />
          <path d="M44 128 C16 120, 4 100, 14 84 C32 92, 42 108, 44 128 Z" fill="#E85B50" opacity="0.85" />
          <path d="M64 42 C58 18, 72 4, 88 8 C84 26, 76 36, 64 42 Z" fill="#E85B50" />
        </g>

        {/* Minimal corner watermark typography */}
        <text
          x="1560"
          y="632"
          textAnchor="end"
          fontFamily="monospace"
          fontSize="13"
          fontWeight="700"
          fill="#F7F3E9"
          opacity="0.34"
          letterSpacing="3"
        >
          SATYA.OS // WORKSPACE 01
        </text>
      </svg>

      {/* Subtle photocopy speckle texture */}
      <div className="absolute inset-0 paper-grain opacity-40" />
    </div>
  );
}
