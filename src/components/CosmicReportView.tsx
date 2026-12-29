import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import {
  COSMIC_MILESTONES,
  CosmicMilestone,
  TURKISH_MONTHS_SHORT,
} from '../data/cosmicYearData';
import {
  CosmicReport,
  getFractionForCalendarPoint,
} from '../utils/cosmicCalculator';
import { CosmicPostcard } from './CosmicPostcard';

interface CosmicReportViewProps {
  report: CosmicReport;
  onReplayBox: () => void;
  onCreateNew: () => void;
  onSelectMilestoneDate: (month: number, day: number, hour: number, minute: number) => void;
}

export function CosmicReportView({
  report,
  onReplayBox,
  onCreateNew,
  onSelectMilestoneDate,
}: CosmicReportViewProps) {
  const [selectedTimelineMs, setSelectedTimelineMs] = useState<CosmicMilestone>(
    report.closestMilestone
  );

  // Curated 11 anchor milestones along the horizontal ruler so points never crowd
  const rulerMilestoneIds = [
    'big-bang',
    'first-stars',
    'milky-way-birth',
    'cosmic-noon',
    'supernova-alchemy',
    'dark-energy-shift',
    'sun-birth',
    'first-life',
    'great-oxidation',
    'cambrian-explosion',
    'homo-sapiens',
  ];
  const rulerMilestones = COSMIC_MILESTONES.filter((m) =>
    rulerMilestoneIds.includes(m.id)
  );

  const userPercent = Math.max(0.5, Math.min(99.5, report.yearFraction * 100));

  return (
    <article className="relative w-full pb-24">
      {/* Immersive Universe Backdrop of That Exact Era */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{ background: report.era.fallbackGradient }}
      >
        <img
          src={report.era.imageUrl}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover opacity-22"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#07090E]/82 via-[#07090E]/88 to-[#07090E]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 pt-8 sm:pt-12">
        {/* Quiet top editorial breadcrumb & return action */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
          <button
            type="button"
            onClick={onCreateNew}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 text-xs font-medium text-[#B8B2A6] transition-colors hover:text-[#F5F1E8] whitespace-nowrap"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Yeni Doğum Günü Hazırla</span>
          </button>

          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#A6A095] tabular-nums">
            <span>{report.archiveCode}</span>
            <span aria-hidden="true">·</span>
            <span>{report.era.name}</span>
            <span aria-hidden="true">·</span>
            <span>{report.cosmicFullLabel}</span>
          </div>
        </div>

        {/* Hero Postcard Stage */}
        <section aria-label="Kozmik Kartpostal" className="mx-auto max-w-4xl">
          <CosmicPostcard report={report} onReplayBox={onReplayBox} />
        </section>

        {/* Full-Width 4-Column Precision Cosmic Metrics Strip */}
        <section
          aria-label="Kozmik Ölçümler"
          className="mt-14 grid grid-cols-1 border-y border-white/10 sm:grid-cols-2 lg:grid-cols-4"
        >
          <div className="py-6 sm:pr-6 lg:border-r lg:border-white/10">
            <p className="text-xs text-[#9C968B]">Evrenin O Anki Yaşı</p>
            <p className="mt-2 font-mono text-2xl font-medium text-[#F5F1E8] tabular-nums">
              {report.universeAgeFormatted}
            </p>
            <p className="mt-1 font-mono text-xs text-[#858077] tabular-nums">
              Büyük Patlama sonrası
            </p>
          </div>

          <div className="border-t border-white/10 py-6 sm:border-t-0 sm:pl-6 lg:border-r lg:px-6">
            <p className="text-xs text-[#9C968B]">Günümüzden Uzaklık</p>
            <p className="mt-2 font-mono text-2xl font-medium text-[#E5BE73] tabular-nums">
              {report.yearsAgoFormatted}
            </p>
            <p className="mt-1 font-mono text-xs text-[#858077] tabular-nums">
              Şimdiki andan önce
            </p>
          </div>

          <div className="border-t border-white/10 py-6 sm:pr-6 lg:border-t-0 lg:border-r lg:px-6">
            <p className="text-xs text-[#9C968B]">Kozmik Yıl İlerlemesi</p>
            <p className="mt-2 font-mono text-2xl font-medium text-[#F5F1E8] tabular-nums">
              {report.yearPercentFormatted}
            </p>
            <p className="mt-1 font-mono text-xs text-[#858077] tabular-nums">
              {report.dayOfYear}. gün / {report.totalDaysInCosmicYear} gün
            </p>
          </div>

          <div className="border-t border-white/10 py-6 sm:pl-6 lg:border-t-0 lg:pl-6">
            <p className="text-xs text-[#9C968B]">Kozmik Sıcaklık ve Ölçek</p>
            <p className="mt-2 font-mono text-2xl font-medium text-[#F5F1E8] tabular-nums">
              {report.cosmicTemperatureLabel}
            </p>
            <p className="mt-1 font-mono text-xs text-[#858077] tabular-nums">
              Ufuk: ~{report.observableDiameterLabel}
            </p>
          </div>
        </section>

        {/* Asymmetric Curatorial Report (70% Main Essay / 30% Archival Margin Notes) */}
        <section className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Main Essay Column */}
          <div className="lg:col-span-7 xl:col-span-8">
            <p className="font-mono text-xs tracking-[0.16em] text-[#D4A853]">
              01. O GÜNÜN EVREN RAPORU
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#F6F2EA] sm:text-4xl">
              {report.dayNarrativeTitle}
            </h2>

            <div className="mt-6 max-w-prose space-y-5 text-[15px] leading-[1.8] text-[#D2CCC1]">
              <p>{report.dayNarrativeBody}</p>
              <p className="text-[#B6B0A4]">{report.hourPrecisionInsight}</p>
            </div>

            {/* Closest Milestone Highlight */}
            <div className="mt-10 border-t border-white/10 pt-8">
              <p className="font-mono text-xs tracking-[0.14em] text-[#9C968B]">
                EN YAKIN KOZMİK DÖNÜM NOKTASI · {report.closestMilestone.yearsAgoLabel}
              </p>
              <h3 className="mt-2 font-serif text-2xl font-medium text-[#F5F1E8]">
                {report.closestMilestone.title}
              </h3>
              <p className="mt-3 max-w-prose text-sm leading-relaxed text-[#C7C1B6]">
                {report.closestMilestone.detail}
              </p>
              <p className="mt-3 max-w-prose text-xs leading-relaxed text-[#969086]">
                Bilimsel not: {report.closestMilestone.scientificNote}
              </p>
            </div>
          </div>

          {/* Archival Margin Column (Accession Definition List) */}
          <aside className="lg:col-span-5 xl:col-span-4">
            <div className="rounded-lg border border-white/10 bg-[#0D111A]/90 p-6">
              <p className="font-mono text-xs tracking-[0.14em] text-[#D4A853]">
                ARŞİV KÜNYESİ
              </p>

              <dl className="mt-5 divide-y divide-white/10 text-sm">
                <div className="py-3.5 first:pt-0">
                  <dt className="text-xs text-[#8D877E]">Kozmik Çağ</dt>
                  <dd className="mt-1 font-medium text-[#F2EEE6]">
                    {report.era.name} ({report.era.dateRangeLabel})
                  </dd>
                </div>

                <div className="py-3.5">
                  <dt className="text-xs text-[#8D877E]">O Anın Gökyüzü</dt>
                  <dd className="mt-1 leading-relaxed text-[#D0CAC0]">
                    {report.era.skyAtmosphere}
                  </dd>
                </div>

                <div className="py-3.5">
                  <dt className="text-xs text-[#8D877E]">Baskın Element Profili</dt>
                  <dd className="mt-1 text-[#D0CAC0]">{report.era.elementalComposition}</dd>
                </div>

                {report.previousMilestone && (
                  <div className="py-3.5">
                    <dt className="text-xs text-[#8D877E]">Önceki Dönüm Noktası</dt>
                    <dd className="mt-1 text-[#F2EEE6]">{report.previousMilestone.title}</dd>
                    <dd className="mt-0.5 font-mono text-xs text-[#9C968B] tabular-nums">
                      {report.distanceFromPreviousLabel}
                    </dd>
                  </div>
                )}

                {report.nextMilestone && (
                  <div className="py-3.5 last:pb-0">
                    <dt className="text-xs text-[#8D877E]">Sonraki Dönüm Noktası</dt>
                    <dd className="mt-1 text-[#F2EEE6]">{report.nextMilestone.title}</dd>
                    <dd className="mt-0.5 font-mono text-xs text-[#9C968B] tabular-nums">
                      {report.distanceToNextLabel}
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          </aside>
        </section>

        {/* Interactive 13.8-Billion-Year Cosmic Year Timeline */}
        <section className="mt-20 border-t border-white/10 pt-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs tracking-[0.16em] text-[#D4A853]">
                02. 13.8 MİLYAR YILLIK ZAMAN ÇİZELGESİ
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium text-[#F6F2EA]">
                Kozmik Yılda Konumun
              </h2>
            </div>
            <p className="font-mono text-xs text-[#9C968B] tabular-nums">
              1 Ocak 00:00 (Büyük Patlama) — 31 Aralık 23:59 (Bugün)
            </p>
          </div>

          {/* Horizontal Calibrated Ruler */}
          <div className="mt-10 rounded-lg border border-white/10 bg-[#0D111A]/85 p-6 sm:p-8">
            <div className="relative pt-10 pb-8">
              {/* Base Track */}
              <div className="h-[2px] w-full bg-white/15" />

              {/* Elapsed Golden Progress */}
              <div
                className="absolute top-10 left-0 h-[2px] bg-[#D4A853]"
                style={{ width: `${userPercent}%` }}
              />

              {/* Milestone Nodes */}
              {rulerMilestones.map((ms) => {
                const frac = getFractionForCalendarPoint(
                  ms.month,
                  ms.day,
                  ms.hour,
                  ms.minute,
                  ms.second ?? 0
                );
                const leftPct = Math.max(1, Math.min(99, frac * 100));
                const isSelected = selectedTimelineMs.id === ms.id;

                return (
                  <button
                    key={ms.id}
                    type="button"
                    onClick={() => setSelectedTimelineMs(ms)}
                    style={{ left: `${leftPct}%` }}
                    title={`${ms.shortTitle} (${ms.day} ${TURKISH_MONTHS_SHORT[ms.month - 1]})`}
                    aria-label={`${ms.title} dönüm noktasını incele`}
                    className="group absolute top-10 -translate-x-1/2 -translate-y-1/2 cursor-pointer p-2 focus-visible:outline-2 focus-visible:outline-[#E5BE73]"
                  >
                    <span
                      className={`block h-2.5 w-2.5 rounded-full border transition-transform duration-150 group-hover:scale-125 ${
                        isSelected
                          ? 'border-[#F8F5EE] bg-[#E5BE73] scale-125'
                          : 'border-white/50 bg-[#07090E]'
                      }`}
                    />
                  </button>
                );
              })}

              {/* User Exact Birth Marker */}
              <div
                style={{ left: `${userPercent}%` }}
                className="pointer-events-none absolute top-0 -translate-x-1/2 flex flex-col items-center"
              >
                <span className="font-mono text-[11px] font-medium text-[#E5BE73] whitespace-nowrap tabular-nums">
                  Sen · {report.cosmicDateLabel}
                </span>
                <div className="mt-1 h-5 w-[1.5px] bg-[#E5BE73]" />
                <div className="h-3.5 w-3.5 -mt-1.5 rounded-full border-2 border-[#07090E] bg-[#E5BE73]" />
              </div>

              {/* 12 Month Labels Below */}
              <div className="mt-6 grid grid-cols-12 text-center font-mono text-[10px] text-[#7D7870]">
                {TURKISH_MONTHS_SHORT.map((m, idx) => (
                  <span
                    key={m}
                    className={
                      idx + 1 === report.month ? 'font-semibold text-[#E5BE73]' : undefined
                    }
                  >
                    {m}
                  </span>
                ))}
              </div>
            </div>

            {/* Selected Milestone Inspector */}
            <div className="mt-4 flex flex-col justify-between gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center">
              <div className="max-w-2xl">
                <p className="font-mono text-xs text-[#D4A853] tabular-nums">
                  {selectedTimelineMs.day} {TURKISH_MONTHS_SHORT[selectedTimelineMs.month - 1]} ·{' '}
                  {String(selectedTimelineMs.hour).padStart(2, '0')}:
                  {String(selectedTimelineMs.minute).padStart(2, '0')} ·{' '}
                  {selectedTimelineMs.yearsAgoLabel}
                </p>
                <h3 className="mt-1 font-serif text-xl font-medium text-[#F5F1E8]">
                  {selectedTimelineMs.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#BEB8AC]">
                  {selectedTimelineMs.summary}
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  onSelectMilestoneDate(
                    selectedTimelineMs.month,
                    selectedTimelineMs.day,
                    selectedTimelineMs.hour,
                    selectedTimelineMs.minute
                  )
                }
                className="min-h-[40px] cursor-pointer rounded-md border border-white/15 px-4 py-2 text-xs font-medium text-[#EDE9E0] transition-colors hover:border-[#D4A853]/60 hover:text-[#E5BE73] whitespace-nowrap shrink-0 self-start sm:self-center"
              >
                Bu Anın Kartpostalını Gör
              </button>
            </div>
          </div>
        </section>

        {/* Personal Cosmic Blink Reflection (Based on Real Birth Year) */}
        <section className="mt-20 border-t border-white/10 pt-14">
          <p className="font-mono text-xs tracking-[0.16em] text-[#D4A853]">
            03. KOZMİK SANİYE PERSPEKTİFİ
          </p>
          <h2 className="mt-2 font-serif text-3xl font-medium text-[#F6F2EA]">
            Gerçek Doğum Yılın ({report.year}) Evrenin Saatinde Ne Kadar Sürüyor?
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#B6B0A4]">
            Doğum günün Kozmik Yıl’da {report.cosmicDateLabel} sayfasına düşerken, gerçek takvimdeki{' '}
            {report.personalBlink.humanAgeYears} yıllık yaşamın 31 Aralık gecesi saat 23:59:59’un
            hemen içinde, bir göz kırpımı kadar kısa bir ışık izi bırakır.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-lg border border-white/10 bg-[#0D111A]/85 p-6">
              <p className="text-xs text-[#9C968B]">Gerçek Doğum Anının Kozmik Saati</p>
              <p className="mt-2 font-mono text-xl font-medium text-[#E5BE73] tabular-nums">
                {report.personalBlink.dec31Timestamp}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#969086]">
                Gece yarısına yalnızca {report.personalBlink.cosmicMillisecondsBeforeMidnight} kala dünyaya geldin.
              </p>
            </div>

            <div className="rounded-lg border border-white/10 bg-[#0D111A]/85 p-6">
              <p className="text-xs text-[#9C968B]">Kozmik Yıl Ölçeğinde Yaşın</p>
              <p className="mt-2 font-mono text-xl font-medium text-[#F5F1E8] tabular-nums">
                {report.personalBlink.cosmicSecondsLived}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#969086]">
                Kozmik takvimde 1 saniye 438 gerçek yıla eşittir; insan ömrü yaklaşık 0,18 saniyedir.
              </p>
            </div>

            <div className="rounded-lg border border-white/10 bg-[#0D111A]/85 p-6">
              <p className="text-xs text-[#9C968B]">Doğduğundan Beri Galaktik Yolculuğun</p>
              <p className="mt-2 font-mono text-xl font-medium text-[#F5F1E8] tabular-nums">
                {report.personalBlink.galacticDistanceBillionKm}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#969086]">
                Güneş Sistemi ile birlikte Samanyolu merkezi etrafında kat ettiğin yaklaşık mesafe.
              </p>
            </div>
          </div>
        </section>
      </div>
    </article>
  );
}
