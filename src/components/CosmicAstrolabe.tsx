import { TURKISH_MONTHS_SHORT } from '../data/cosmicYearData';
import { CosmicReport } from '../utils/cosmicCalculator';

interface CosmicAstrolabeProps {
  report: CosmicReport;
}

export function CosmicAstrolabe({ report }: CosmicAstrolabeProps) {
  const size = 400;
  const cx = size / 2;
  const cy = size / 2;
  const outerR = 172;
  const midR = 136;
  const innerR = 94;

  // Angle: 0 deg at 12 o'clock (-90 deg in standard SVG coords)
  const pointerAngleDeg = report.yearFraction * 360 - 90;
  const pointerRad = (pointerAngleDeg * Math.PI) / 180;
  const pxOuter = cx + Math.cos(pointerRad) * (outerR - 6);
  const pyOuter = cy + Math.sin(pointerRad) * (outerR - 6);
  const pxMid = cx + Math.cos(pointerRad) * innerR;
  const pyMid = cy + Math.sin(pointerRad) * innerR;

  // Sweep arc path from Jan 1 (12 o'clock) to user's cosmic date
  const startRad = -Math.PI / 2;
  const sweepDeg = Math.max(2, report.yearFraction * 360);
  const endRad = startRad + (sweepDeg * Math.PI) / 180;
  const largeArc = sweepDeg > 180 ? 1 : 0;
  const arcR = 154;
  const sx = cx + Math.cos(startRad) * arcR;
  const sy = cy + Math.sin(startRad) * arcR;
  const ex = cx + Math.cos(endRad) * arcR;
  const ey = cy + Math.sin(endRad) * arcR;
  const sweepPath = `M ${sx} ${sy} A ${arcR} ${arcR} 0 ${largeArc} 1 ${ex} ${ey}`;

  // Era key ticks (Jan 1, Mar 13 Milky Way, Sep 1 Sun, Sep 21 Life, Dec 25 Dinosaurs, Dec 31 Humans)
  const keyMarkers = [
    { frac: 0, label: 'Büyük Patlama' },
    { frac: 71 / 365, label: 'Samanyolu' },
    { frac: 243 / 365, label: 'Güneş' },
    { frac: 263 / 365, label: 'İlk Yaşam' },
    { frac: 358 / 365, label: 'Dinozorlar' },
  ];

  return (
    <div className="relative flex flex-col items-center justify-center">
      <div className="relative w-full max-w-[400px] aspect-square">
        {/* Subtle preview of the selected era inside the inner astrolabe lens */}
        <div
          className="absolute inset-0 m-auto h-[46%] w-[46%] overflow-hidden rounded-full border border-[#D4A853]/30"
          style={{ background: report.era.fallbackGradient }}
        >
          <img
            src={report.era.imageUrl}
            alt={report.era.name}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover opacity-80 transition-opacity duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07090E]/85 via-[#07090E]/30 to-[#07090E]/35" />
          <div className="absolute inset-0 flex flex-col items-center justify-center px-3 text-center">
            <span className="font-mono text-[11px] tabular-nums text-[#E5BE73]">
              {report.yearPercentFormatted}
            </span>
            <span className="mt-0.5 font-serif text-lg leading-tight font-medium text-[#F5F1E8]">
              {report.cosmicDateLabel}
            </span>
            <span className="mt-0.5 font-mono text-[11px] tabular-nums text-[#C9C3B8]">
              {report.cosmicTimeLabel}
            </span>
          </div>
        </div>

        <svg
          viewBox={`0 0 ${size} ${size}`}
          className="relative z-10 h-full w-full select-none"
          role="img"
          aria-label={`Kozmik Yıl kadranı: ${report.cosmicFullLabel}, ${report.era.name}`}
        >
          {/* Outer celestial rings */}
          <circle
            cx={cx}
            cy={cy}
            r={outerR}
            fill="none"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1"
          />
          <circle
            cx={cx}
            cy={cy}
            r={arcR}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="6"
          />
          <circle
            cx={cx}
            cy={cy}
            r={midR}
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="1"
            strokeDasharray="2 5"
          />
          <circle
            cx={cx}
            cy={cy}
            r={innerR}
            fill="none"
            stroke="rgba(212,168,83,0.32)"
            strokeWidth="1"
          />

          {/* Elapsed cosmic time arc */}
          <path
            d={sweepPath}
            fill="none"
            stroke="#D4A853"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.9"
          />

          {/* 12 Month ticks & labels */}
          {TURKISH_MONTHS_SHORT.map((monthLabel, idx) => {
            const angleDeg = (idx / 12) * 360 - 90;
            const rad = (angleDeg * Math.PI) / 180;
            const x1 = cx + Math.cos(rad) * (outerR - 4);
            const y1 = cy + Math.sin(rad) * (outerR - 4);
            const x2 = cx + Math.cos(rad) * (outerR + 4);
            const y2 = cy + Math.sin(rad) * (outerR + 4);
            const lx = cx + Math.cos(rad) * (outerR + 18);
            const ly = cy + Math.sin(rad) * (outerR + 18);
            const isActiveMonth = idx + 1 === report.month;

            return (
              <g key={monthLabel}>
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={isActiveMonth ? '#E5BE73' : 'rgba(255,255,255,0.28)'}
                  strokeWidth={isActiveMonth ? 1.8 : 1}
                />
                <text
                  x={lx}
                  y={ly}
                  textAnchor="middle"
                  dominantBaseline="central"
                  className="font-mono text-[10px]"
                  fill={isActiveMonth ? '#E5BE73' : 'rgba(229,225,216,0.52)'}
                  fontWeight={isActiveMonth ? 600 : 400}
                >
                  {monthLabel}
                </text>
              </g>
            );
          })}

          {/* Key cosmic milestone dots on the mid ring */}
          {keyMarkers.map((mk) => {
            const rad = (mk.frac * 360 - 90) * (Math.PI / 180);
            const mx = cx + Math.cos(rad) * midR;
            const my = cy + Math.sin(rad) * midR;
            return (
              <circle
                key={mk.label}
                cx={mx}
                cy={my}
                r="2.4"
                fill="#07090E"
                stroke="rgba(229,190,115,0.65)"
                strokeWidth="1.2"
              />
            );
          })}

          {/* Precision needle pointing to exact birth day + hour */}
          <line
            x1={pxMid}
            y1={pyMid}
            x2={pxOuter}
            y2={pyOuter}
            stroke="#E5BE73"
            strokeWidth="1.8"
          />
          <circle cx={pxOuter} cy={pyOuter} r="4.5" fill="#E5BE73" />
          <circle cx={pxOuter} cy={pyOuter} r="9" fill="rgba(229,190,115,0.18)" />
        </svg>
      </div>

      {/* Clean unboxed metadata strip below astrolabe */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-[#A8A399]">
        <span className="font-medium text-[#EDE9E0]">{report.era.name}</span>
        <span aria-hidden="true">·</span>
        <span className="font-mono tabular-nums">Evren {report.universeAgeFormatted} yaşında</span>
        <span aria-hidden="true">·</span>
        <span className="font-mono tabular-nums">{report.yearsAgoFormatted} önce</span>
      </div>
    </div>
  );
}
