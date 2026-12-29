import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { CosmicReport } from '../utils/cosmicCalculator';

interface GiftBoxCeremonyProps {
  report: CosmicReport;
  onStartOpen: () => void;
  onCompleteOpen: () => void;
  onBackToEdit: () => void;
}

export function GiftBoxCeremony({
  report,
  onStartOpen,
  onCompleteOpen,
  onBackToEdit,
}: GiftBoxCeremonyProps) {
  const [phase, setPhase] = useState<'sealed' | 'opening'>('sealed');

  const handleOpen = () => {
    if (phase === 'opening') return;
    setPhase('opening');
    onStartOpen();

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    window.setTimeout(() => {
      onCompleteOpen();
    }, prefersReduced ? 180 : 1120);
  };

  const recipientDisplay = report.input.recipientName.trim()
    ? `${report.input.recipientName.trim()} için`
    : 'Senin için hazırlandı';

  return (
    <section className="relative flex min-h-[calc(100vh-73px)] w-full flex-col items-center justify-center overflow-hidden px-6 py-12">
      {/* Atmospheric preview of the universe moment waiting behind the box */}
      <div
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-1000"
        style={{
          opacity: phase === 'opening' ? 0.55 : 0.22,
          background: report.era.fallbackGradient,
        }}
      >
        <img
          src={report.era.imageUrl}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#07090E]/90 via-[#07090E]/65 to-[#07090E]/95" />
      </div>

      {/* Central Ceremony Stage */}
      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center text-center">
        <p className="font-mono text-xs tracking-[0.22em] text-[#D4A853] tabular-nums">
          KOZMİK YIL ARŞİVİ · {report.archiveCode}
        </p>

        <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight text-[#F6F2EA] sm:text-5xl">
          {recipientDisplay}
        </h1>

        <p className="mt-3 max-w-md text-sm leading-relaxed text-[#B6B1A7]">
          {report.cosmicFullLabel} anında evrenin kalbinden mühürlenmiş bir hediye kutusu ve o günün kartpostalı seni bekliyor.
        </p>

        {/* Sculpted Interactive Gift Box */}
        <div className="relative my-12 flex items-center justify-center">
          {/* Radiant golden bloom released as the lid opens */}
          {phase === 'opening' && (
            <div
              aria-hidden="true"
              className="animate-light-bloom pointer-events-none absolute h-64 w-64 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(229,190,115,0.68) 0%, rgba(229,190,115,0.16) 45%, rgba(7,9,14,0) 75%)',
              }}
            />
          )}

          <button
            type="button"
            onClick={handleOpen}
            disabled={phase === 'opening'}
            aria-label="Hediye kutusunu aç"
            className={`group relative cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#E5BE73] ${
              phase === 'sealed' ? 'animate-gift-float' : ''
            }`}
          >
            {/* Outer Box Container */}
            <div
              className={`relative h-64 w-72 sm:h-72 sm:w-80 ${
                phase === 'opening' ? 'animate-box-dissolve' : ''
              }`}
            >
              {/* Subtle ground shadow */}
              <div
                aria-hidden="true"
                className="absolute -bottom-6 left-1/2 h-8 w-56 -translate-x-1/2 rounded-full bg-black/70 blur-xl"
              />

              {/* Box Body */}
              <div className="absolute inset-x-3 bottom-0 top-14 overflow-hidden rounded-lg border border-[#D4A853]/30 bg-gradient-to-b from-[#131824] to-[#0B0E16] shadow-2xl transition-colors duration-200 group-hover:border-[#E5BE73]/60">
                {/* Vertical satin ribbon */}
                <div
                  className={`absolute inset-y-0 left-1/2 w-8 -translate-x-1/2 bg-gradient-to-r from-[#A67E35] via-[#E5BE73] to-[#A67E35] opacity-90 ${
                    phase === 'opening' ? 'animate-ribbon-release' : ''
                  }`}
                />
                {/* Fine architectural corner lines */}
                <div className="pointer-events-none absolute inset-3 rounded border border-white/[0.06]" />

                {/* Engraved bottom brass plate */}
                <div className="absolute inset-x-0 bottom-5 flex flex-col items-center">
                  <div className="bg-[#0B0E16]/95 px-4 py-1.5 border border-[#D4A853]/30">
                    <span className="block font-mono text-[11px] tracking-[0.16em] text-[#E5BE73] tabular-nums">
                      {report.cosmicFullLabel}
                    </span>
                  </div>
                </div>
              </div>

              {/* Box Lid (lifts gracefully on open) */}
              <div
                className={`absolute inset-x-0 top-6 z-20 h-16 rounded-md border border-[#E5BE73]/45 bg-gradient-to-b from-[#1B2233] to-[#111622] shadow-xl transition-transform duration-300 group-hover:-translate-y-1.5 ${
                  phase === 'opening' ? 'animate-lid-lift' : ''
                }`}
              >
                {/* Horizontal & Vertical Ribbon Band on Lid */}
                <div
                  className={`absolute inset-y-0 left-1/2 w-8 -translate-x-1/2 bg-gradient-to-r from-[#A67E35] via-[#E8C580] to-[#A67E35] ${
                    phase === 'opening' ? 'animate-ribbon-release' : ''
                  }`}
                />

                {/* Sculpted Ribbon Bow on Top of Lid */}
                <div
                  className={`absolute -top-6 left-1/2 flex -translate-x-1/2 items-center justify-center ${
                    phase === 'opening' ? 'animate-ribbon-release' : ''
                  }`}
                >
                  <svg
                    width="96"
                    height="36"
                    viewBox="0 0 96 36"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M48 26 C32 26, 12 24, 14 12 C16 3, 36 8, 48 22"
                      stroke="#E5BE73"
                      strokeWidth="3.2"
                      fill="rgba(212,168,83,0.16)"
                    />
                    <path
                      d="M48 26 C64 26, 84 24, 82 12 C80 3, 60 8, 48 22"
                      stroke="#E5BE73"
                      strokeWidth="3.2"
                      fill="rgba(212,168,83,0.16)"
                    />
                    <circle cx="48" cy="24" r="5.5" fill="#E5BE73" />
                  </svg>
                </div>

                {/* Central Wax Seal Medallion */}
                <div className="absolute -bottom-5 left-1/2 z-30 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border border-[#F3D79B]/70 bg-[#0D111A] shadow-lg transition-transform duration-200 group-hover:scale-105">
                  <span className="font-serif text-xs italic text-[#E5BE73]">cos</span>
                </div>
              </div>
            </div>
          </button>
        </div>

        {/* Direct plain-language action & escape control */}
        <div className="flex flex-col items-center gap-4">
          <button
            type="button"
            onClick={handleOpen}
            disabled={phase === 'opening'}
            className="min-h-[44px] cursor-pointer rounded-md bg-[#D4A853] px-7 py-2.5 text-sm font-semibold text-[#07090E] transition-colors duration-150 hover:bg-[#E5BE73] disabled:opacity-60 whitespace-nowrap"
          >
            {phase === 'opening' ? 'Kutu Açılıyor…' : 'Hediye Kutusunu Aç'}
          </button>

          <button
            type="button"
            onClick={onBackToEdit}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 text-xs font-medium text-[#9D988E] transition-colors hover:text-[#EDE9E0] whitespace-nowrap"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Tarihi Düzenle</span>
          </button>
        </div>
      </div>
    </section>
  );
}
