import { FormEvent, useMemo, useState } from 'react';
import { ArrowRight, Clock } from 'lucide-react';
import { CosmicAstrolabe } from './components/CosmicAstrolabe';
import { CosmicCalendarSection } from './components/CosmicCalendarSection';
import { CosmicReportView } from './components/CosmicReportView';
import { GiftBoxCeremony } from './components/GiftBoxCeremony';
import { StarfieldCanvas } from './components/StarfieldCanvas';
import { FEATURED_PRESETS } from './data/cosmicYearData';
import {
  calculateCosmicReport,
  decodeGiftFromUrl,
  GiftInput,
} from './utils/cosmicCalculator';

type AppView = 'create' | 'gift-box' | 'report';

const DEFAULT_INPUT: GiftInput = {
  recipientName: '',
  senderName: '',
  birthDate: '1996-05-14',
  birthTime: '14:30',
  includeTime: true,
  personalNote: '',
};

export default function App() {
  const initialSharedGift = useMemo(() => decodeGiftFromUrl(), []);

  const [formInput, setFormInput] = useState<GiftInput>(
    initialSharedGift ?? DEFAULT_INPUT
  );
  // If user opened a shared gift URL (?d=...), start directly at the sealed Gift Box!
  const [view, setView] = useState<AppView>(initialSharedGift ? 'gift-box' : 'create');
  const [burstKey, setBurstKey] = useState(0);

  const report = useMemo(() => calculateCosmicReport(formInput), [formInput]);

  const handlePrepareGift = (e: FormEvent) => {
    e.preventDefault();
    setView('gift-box');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleApplyPreset = (date: string, time: string) => {
    setFormInput((prev) => ({
      ...prev,
      birthDate: date,
      birthTime: time,
      includeTime: true,
    }));
  };

  const handleOpenMilestoneAsGift = (
    month: number,
    day: number,
    hour: number,
    minute: number
  ) => {
    const mm = String(month).padStart(2, '0');
    const dd = String(day).padStart(2, '0');
    const hh = String(hour).padStart(2, '0');
    const min = String(minute).padStart(2, '0');
    setFormInput((prev) => ({
      ...prev,
      birthDate: `1996-${mm}-${dd}`,
      birthTime: `${hh}:${min}`,
      includeTime: true,
    }));
    setView('gift-box');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId: string) => {
    if (view !== 'create') {
      setView('create');
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#07090E] text-[#EDE9E0]">
      {/* Ambient Starfield & Gift Burst Layer */}
      <StarfieldCanvas burstKey={burstKey} accentHex={report.era.accentHex} />

      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#07090E]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => {
              setView('create');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="cursor-pointer font-serif text-2xl font-semibold tracking-tight text-[#F6F2EA] whitespace-nowrap shrink-0"
          >
            cosday
          </button>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Ana menü"
            className="hidden items-center gap-7 text-sm font-medium text-[#A9A398] md:flex"
          >
            <button
              type="button"
              onClick={() => {
                setView('create');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="cursor-pointer transition-colors hover:text-[#F6F2EA] whitespace-nowrap shrink-0"
            >
              Hediye Oluştur
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('kozmik-takvim')}
              className="cursor-pointer transition-colors hover:text-[#F6F2EA] whitespace-nowrap shrink-0"
            >
              Kozmik Takvim
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('ornek-anlar')}
              className="cursor-pointer transition-colors hover:text-[#F6F2EA] whitespace-nowrap shrink-0"
            >
              Örnek Anlar
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('nasil-calisir')}
              className="cursor-pointer transition-colors hover:text-[#F6F2EA] whitespace-nowrap shrink-0"
            >
              Ölçek
            </button>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="shrink-0">
            {view === 'create' ? (
              <button
                type="button"
                onClick={() => {
                  setView('gift-box');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="min-h-[40px] cursor-pointer rounded-md bg-[#D4A853] px-4 py-2 text-xs font-semibold text-[#07090E] transition-colors hover:bg-[#E5BE73] whitespace-nowrap shrink-0"
              >
                Kutuyu Hazırla
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setView('create');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="min-h-[40px] cursor-pointer rounded-md border border-[#D4A853]/60 px-4 py-2 text-xs font-semibold text-[#E5BE73] transition-colors hover:bg-[#D4A853] hover:text-[#07090E] whitespace-nowrap shrink-0"
              >
                Yeni Hediye
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Stage Routing */}
      <main className="relative z-10">
        {view === 'create' && (
          <>
            {/* Stage 1: Full-Width Observatory Hero & Gift Form */}
            <section className="mx-auto max-w-6xl px-6 pt-12 pb-16 lg:pt-16">
              <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
                {/* Left Column: Editorial Headline & Precision Birth Input Form */}
                <div className="flex flex-col justify-between lg:col-span-7">
                  <div>
                    <p className="font-mono text-xs tracking-[0.18em] text-[#D4A853]">
                      13.8 MİLYAR YIL · TEK BİR TAKVİM YILI
                    </p>
                    <h1 className="mt-3 font-serif text-4xl font-medium leading-[1.12] tracking-tight text-[#F6F2EA] sm:text-5xl lg:text-[54px]">
                      Evrenin takviminde doğduğun saniye.
                    </h1>
                    <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#B2ACA0] sm:text-[15px]">
                      Evrenin 13.8 milyar yıllık tarihini tek bir yıla sığdıran Kozmik Yıl ölçeğinde
                      doğum tarihini ve saatini gir; o anın evren raporunu ve kartpostalını içeren
                      kişisel bir hediye kutusu hazırla.
                    </p>
                  </div>

                  {/* Clean Structured Gift Form */}
                  <form
                    onSubmit={handlePrepareGift}
                    className="mt-8 rounded-lg border border-white/12 bg-[#0D111A]/90 p-6 sm:p-7"
                  >
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      {/* Birth Date */}
                      <div>
                        <label
                          htmlFor="birth-date"
                          className="block text-xs font-medium text-[#CBC5B9]"
                        >
                          Doğum Tarihi
                        </label>
                        <input
                          id="birth-date"
                          type="date"
                          required
                          value={formInput.birthDate}
                          onChange={(e) =>
                            setFormInput((prev) => ({
                              ...prev,
                              birthDate: e.target.value,
                            }))
                          }
                          className="mt-2 w-full min-h-[44px] rounded-md border border-white/15 bg-[#07090E] px-3.5 py-2.5 font-mono text-sm text-[#F5F1E8] tabular-nums focus:border-[#D4A853] focus:outline-none [color-scheme:dark]"
                        />
                      </div>

                      {/* Birth Time */}
                      <div>
                        <div className="flex items-center justify-between">
                          <label
                            htmlFor="birth-time"
                            className="block text-xs font-medium text-[#CBC5B9]"
                          >
                            Doğum Saati
                          </label>
                          <label className="inline-flex cursor-pointer items-center gap-1.5 text-[11px] text-[#9C968B]">
                            <input
                              type="checkbox"
                              checked={formInput.includeTime}
                              onChange={(e) =>
                                setFormInput((prev) => ({
                                  ...prev,
                                  includeTime: e.target.checked,
                                }))
                              }
                              className="h-3.5 w-3.5 accent-[#D4A853]"
                            />
                            <span>Saat ekle</span>
                          </label>
                        </div>
                        <div className="relative mt-2">
                          <input
                            id="birth-time"
                            type="time"
                            disabled={!formInput.includeTime}
                            value={formInput.birthTime}
                            onChange={(e) =>
                              setFormInput((prev) => ({
                                ...prev,
                                birthTime: e.target.value,
                              }))
                            }
                            className="w-full min-h-[44px] rounded-md border border-white/15 bg-[#07090E] px-3.5 py-2.5 font-mono text-sm text-[#F5F1E8] tabular-nums focus:border-[#D4A853] focus:outline-none disabled:opacity-40 [color-scheme:dark]"
                          />
                        </div>
                      </div>

                      {/* Recipient Name */}
                      <div>
                        <label
                          htmlFor="recipient-name"
                          className="block text-xs font-medium text-[#CBC5B9]"
                        >
                          Kimin İçin? (Opsiyonel)
                        </label>
                        <input
                          id="recipient-name"
                          type="text"
                          maxLength={48}
                          placeholder="Örn. Deniz"
                          value={formInput.recipientName}
                          onChange={(e) =>
                            setFormInput((prev) => ({
                              ...prev,
                              recipientName: e.target.value,
                            }))
                          }
                          className="mt-2 w-full min-h-[44px] rounded-md border border-white/15 bg-[#07090E] px-3.5 py-2.5 text-sm text-[#F5F1E8] placeholder:text-[#666159] focus:border-[#D4A853] focus:outline-none"
                        />
                      </div>

                      {/* Sender Name */}
                      <div>
                        <label
                          htmlFor="sender-name"
                          className="block text-xs font-medium text-[#CBC5B9]"
                        >
                          Kimden? (Opsiyonel)
                        </label>
                        <input
                          id="sender-name"
                          type="text"
                          maxLength={48}
                          placeholder="Örn. Mert"
                          value={formInput.senderName}
                          onChange={(e) =>
                            setFormInput((prev) => ({
                              ...prev,
                              senderName: e.target.value,
                            }))
                          }
                          className="mt-2 w-full min-h-[44px] rounded-md border border-white/15 bg-[#07090E] px-3.5 py-2.5 text-sm text-[#F5F1E8] placeholder:text-[#666159] focus:border-[#D4A853] focus:outline-none"
                        />
                      </div>
                    </div>

                    {/* Optional Gift Note */}
                    <div className="mt-5">
                      <label
                        htmlFor="personal-note"
                        className="block text-xs font-medium text-[#CBC5B9]"
                      >
                        Kartpostal Arkası İçin Hediye Notu (Opsiyonel)
                      </label>
                      <textarea
                        id="personal-note"
                        rows={2}
                        maxLength={220}
                        placeholder="Kartpostalın arka yüzünde görünecek kısa bir doğum günü notu..."
                        value={formInput.personalNote}
                        onChange={(e) =>
                          setFormInput((prev) => ({
                            ...prev,
                            personalNote: e.target.value,
                          }))
                        }
                        className="mt-2 w-full resize-none rounded-md border border-white/15 bg-[#07090E] px-3.5 py-2.5 text-sm text-[#F5F1E8] placeholder:text-[#666159] focus:border-[#D4A853] focus:outline-none"
                      />
                    </div>

                    <div className="mt-6 flex flex-col justify-between gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center">
                      <p className="inline-flex items-center gap-2 font-mono text-[11px] text-[#9C968B] tabular-nums">
                        <Clock className="h-3.5 w-3.5 text-[#D4A853] shrink-0" />
                        <span>Her 1 saat farkı evrende 1,58 milyon yıla eşittir</span>
                      </p>

                      <button
                        type="submit"
                        className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-md bg-[#D4A853] px-6 py-2.5 text-sm font-semibold text-[#07090E] transition-colors hover:bg-[#E5BE73] whitespace-nowrap shrink-0"
                      >
                        <span>Hediye Kutusunu Hazırla</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </form>
                </div>

                {/* Right Column: Live Interactive Cosmic Astrolabe Preview */}
                <div className="flex flex-col justify-center rounded-lg border border-white/10 bg-[#0B0F18]/85 p-6 sm:p-8 lg:col-span-5">
                  <div className="mb-4 flex items-center justify-between text-xs font-mono text-[#9A948A]">
                    <span>CANLI KOZMİK KONUM</span>
                    <span className="tabular-nums text-[#E5BE73]">{report.archiveCode}</span>
                  </div>

                  <CosmicAstrolabe report={report} />

                  <div className="mt-6 border-t border-white/10 pt-4 text-center">
                    <p className="font-serif text-base italic text-[#D5CFC3]">
                      “{report.era.postcardPoem}”
                    </p>
                  </div>
                </div>
              </div>

              {/* Full-Width 4-Column Cosmic Year Scale Strip Below Hero */}
              <div
                id="nasil-calisir"
                className="mt-14 grid grid-cols-2 border-y border-white/10 lg:grid-cols-4"
              >
                <div className="py-5 pr-4 lg:border-r lg:border-white/10">
                  <p className="text-xs text-[#958F85]">1 Kozmik Gün</p>
                  <p className="mt-1 font-mono text-lg font-medium text-[#F5F1E8] tabular-nums">
                    37,8 Milyon Yıl
                  </p>
                </div>
                <div className="py-5 pl-4 lg:border-r lg:border-white/10 lg:px-6">
                  <p className="text-xs text-[#958F85]">1 Kozmik Saat</p>
                  <p className="mt-1 font-mono text-lg font-medium text-[#F5F1E8] tabular-nums">
                    1,58 Milyon Yıl
                  </p>
                </div>
                <div className="border-t border-white/10 py-5 pr-4 lg:border-t-0 lg:border-r lg:px-6">
                  <p className="text-xs text-[#958F85]">1 Kozmik Dakika</p>
                  <p className="mt-1 font-mono text-lg font-medium text-[#F5F1E8] tabular-nums">
                    26.256 Yıl
                  </p>
                </div>
                <div className="border-t border-white/10 py-5 pl-4 lg:border-t-0 lg:pl-6">
                  <p className="text-xs text-[#958F85]">1 Kozmik Saniye</p>
                  <p className="mt-1 font-mono text-lg font-medium text-[#E5BE73] tabular-nums">
                    438 Yıl
                  </p>
                </div>
              </div>

              {/* Featured Moments Quick Selector */}
              <div id="ornek-anlar" className="mt-12">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-serif text-2xl font-medium text-[#F5F1E8]">
                    Örnek Kozmik Anlar
                  </h2>
                  <span className="text-xs text-[#969086]">
                    Hızlıca denemek için bir tarih seç
                  </span>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {FEATURED_PRESETS.map((preset) => {
                    const isSelected =
                      formInput.birthDate === preset.date &&
                      formInput.birthTime === preset.time;
                    return (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => handleApplyPreset(preset.date, preset.time)}
                        className={`flex min-h-[68px] cursor-pointer flex-col justify-center rounded-md border px-4 py-3 text-left transition-colors ${
                          isSelected
                            ? 'border-[#D4A853] bg-[#141A29]'
                            : 'border-white/10 bg-[#0D111A]/80 hover:border-white/25'
                        }`}
                      >
                        <span className="font-mono text-xs font-medium text-[#E5BE73] tabular-nums">
                          {preset.label}
                        </span>
                        <span className="mt-1 text-sm text-[#DED8CC]">{preset.caption}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Full Interactive Globaia Cosmic Year Archive Explorer */}
            <CosmicCalendarSection onOpenMilestoneGift={handleOpenMilestoneAsGift} />
          </>
        )}

        {view === 'gift-box' && (
          <GiftBoxCeremony
            report={report}
            onStartOpen={() => setBurstKey((k) => k + 1)}
            onCompleteOpen={() => {
              setView('report');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onBackToEdit={() => setView('create')}
          />
        )}

        {view === 'report' && (
          <CosmicReportView
            report={report}
            onReplayBox={() => {
              setView('gift-box');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onCreateNew={() => {
              setView('create');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onSelectMilestoneDate={handleOpenMilestoneAsGift}
          />
        )}
      </main>

      {/* Quiet Archival Footer */}
      <footer className="relative z-10 border-t border-white/10 bg-[#07090E]/90">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-6 py-8 text-xs text-[#858077] sm:flex-row sm:items-center">
          <div>
            <span className="font-serif text-base font-medium text-[#DFD9CE]">cosday</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <span>Kozmik Yıl doğum günü hediye kutusu ve evren kartpostalı</span>
          </div>
          <div>
            <span>Carl Sagan & GLOBAÏA Cosmic Year ölçeğinden (13.8 milyar yıl = 1 yıl) ilhamla</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
