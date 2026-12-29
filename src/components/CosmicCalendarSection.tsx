import { useState } from 'react';
import {
  COSMIC_ERAS,
  COSMIC_MILESTONES,
  CosmicEraId,
  TURKISH_MONTHS,
} from '../data/cosmicYearData';

interface CosmicCalendarSectionProps {
  onOpenMilestoneGift: (month: number, day: number, hour: number, minute: number) => void;
}

const ERA_ORDER: CosmicEraId[] = [
  'cosmic-dawn',
  'milky-way',
  'solar-nebula',
  'living-ocean',
  'ancient-earth',
  'human-moment',
];

export function CosmicCalendarSection({ onOpenMilestoneGift }: CosmicCalendarSectionProps) {
  const [activeEra, setActiveEra] = useState<CosmicEraId | 'all'>('all');

  const filteredMilestones =
    activeEra === 'all'
      ? COSMIC_MILESTONES
      : COSMIC_MILESTONES.filter((m) => m.eraId === activeEra);

  return (
    <section
      id="kozmik-takvim"
      className="relative z-10 mx-auto max-w-6xl border-t border-white/10 px-6 py-20"
    >
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <p className="font-mono text-xs tracking-[0.16em] text-[#D4A853]">
            GLOBAÏA KOZMİK YIL ÖLÇEĞİ
          </p>
          <h2 className="mt-2 font-serif text-3xl font-medium text-[#F6F2EA] sm:text-4xl">
            13.8 Milyar Yılın 12 Aylık Arşivi
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#ADA79C]">
            Büyük Patlama’yı 1 Ocak gece yarısına, bugünü ise 31 Aralık gece yarısına yerleştiren
            Kozmik Yıl takvimindeki tüm önemli dönüm noktalarını keşfet. Herhangi bir anı seçerek o
            günün hediye kutusunu açabilirsin.
          </p>
        </div>
      </div>

      {/* Functional Segmented Filter Bar (Buttons, not static pills) */}
      <div
        role="tablist"
        aria-label="Kozmik çağ filtresi"
        className="mt-8 flex flex-wrap items-center gap-1.5 border-b border-white/10 pb-5"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeEra === 'all'}
          onClick={() => setActiveEra('all')}
          className={`min-h-[40px] cursor-pointer rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
            activeEra === 'all'
              ? 'bg-[#D4A853] text-[#07090E]'
              : 'bg-[#10141F] text-[#B8B2A6] hover:text-[#F5F1E8]'
          }`}
        >
          Tüm Yıl ({COSMIC_MILESTONES.length})
        </button>

        {ERA_ORDER.map((eraId) => {
          const era = COSMIC_ERAS[eraId];
          const isActive = activeEra === eraId;
          return (
            <button
              key={eraId}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveEra(eraId)}
              className={`min-h-[40px] cursor-pointer rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                isActive
                  ? 'bg-[#D4A853] text-[#07090E]'
                  : 'bg-[#10141F] text-[#B8B2A6] hover:text-[#F5F1E8]'
              }`}
            >
              {era.name}
            </button>
          );
        })}
      </div>

      {/* 6 Visual Era Cards when "All" is selected, or filtered era spotlight */}
      {activeEra === 'all' && (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ERA_ORDER.map((eraId) => {
            const era = COSMIC_ERAS[eraId];
            return (
              <button
                key={eraId}
                type="button"
                onClick={() => setActiveEra(eraId)}
                className="group relative flex flex-col overflow-hidden rounded-lg border border-white/10 bg-[#0D111A] text-left transition-colors hover:border-[#D4A853]/50 cursor-pointer"
              >
                <div
                  className="relative aspect-[16/9] w-full overflow-hidden"
                  style={{ background: era.fallbackGradient }}
                >
                  <img
                    src={era.imageUrl}
                    alt={era.name}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D111A] via-transparent to-transparent" />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="font-mono text-[11px] text-[#D4A853] tabular-nums">
                      {era.dateRangeLabel} · {era.ageRangeLabel}
                    </p>
                    <h3 className="mt-1.5 font-serif text-xl font-medium text-[#F5F1E8]">
                      {era.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#ABA59A]">
                      {era.subtitle}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Clean Editorial Archive List of Milestones */}
      <div className="mt-10 divide-y divide-white/10 border-t border-b border-white/10">
        {filteredMilestones.map((ms) => {
          const timeLabel = `${String(ms.hour).padStart(2, '0')}:${String(ms.minute).padStart(
            2,
            '0'
          )}`;
          return (
            <div
              key={ms.id}
              className="grid grid-cols-1 items-center gap-4 py-4 sm:grid-cols-12"
            >
              <div className="sm:col-span-3">
                <p className="font-mono text-xs font-medium text-[#E5BE73] tabular-nums">
                  {ms.day} {TURKISH_MONTHS[ms.month - 1]} · {timeLabel}
                </p>
                <p className="mt-0.5 font-mono text-[11px] text-[#868178] tabular-nums">
                  {ms.yearsAgoLabel}
                </p>
              </div>

              <div className="sm:col-span-7">
                <h3 className="font-serif text-lg font-medium text-[#F3EFE7]">{ms.title}</h3>
                <p className="mt-0.5 text-xs leading-relaxed text-[#AAA499]">{ms.summary}</p>
              </div>

              <div className="sm:col-span-2 sm:text-right">
                <button
                  type="button"
                  onClick={() => onOpenMilestoneGift(ms.month, ms.day, ms.hour, ms.minute)}
                  className="min-h-[40px] cursor-pointer text-xs font-medium text-[#D4A853] underline-offset-4 transition-colors hover:text-[#F0D395] hover:underline whitespace-nowrap"
                >
                  Hediye Aç
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
