import { useState } from 'react';
import { Check, Download, Gift, RotateCw, Share2 } from 'lucide-react';
import { CosmicReport, encodeGiftToUrl } from '../utils/cosmicCalculator';

interface CosmicPostcardProps {
  report: CosmicReport;
  onReplayBox: () => void;
}

export function CosmicPostcard({ report, onReplayBox }: CosmicPostcardProps) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [imgError, setImgError] = useState(false);

  const recipientLabel = report.input.recipientName.trim()
    ? `${report.input.recipientName.trim()} için`
    : 'Kozmik Doğum Günü Anısı';

  const senderLabel = report.input.senderName.trim()
    ? `Sevgiyle, ${report.input.senderName.trim()}`
    : 'cosday Kozmik Yıl Arşivi';

  const postcardMessage =
    report.input.personalNote.trim() ||
    `${report.cosmicFullLabel} anında evren ${report.universeAgeFormatted} yaşındaydı. ${report.era.postcardPoem} 13.8 milyar yıllık bu büyük hikâyede, doğduğun gün evrenin unutulmaz bir sahnesine dokunuyor.`;

  const handleCopyShareLink = async () => {
    const shareUrl = encodeGiftToUrl(report.input);
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2600);
    } catch {
      // Fallback copy via temporary textarea
      const el = document.createElement('textarea');
      el.value = shareUrl;
      el.style.position = 'fixed';
      el.style.opacity = '0';
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2600);
    }
  };

  /**
   * Generates a real, print-ready 1800x1125 PNG postcard combining
   * the era's generated cosmic image and precise typography.
   */
  const handleDownloadPng = async () => {
    if (downloading) return;
    setDownloading(true);
    try {
      const width = 1800;
      const height = 1125;
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Base obsidian canvas
      ctx.fillStyle = '#07090E';
      ctx.fillRect(0, 0, width, height);

      // Load era image
      await new Promise<void>((resolve) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
          // Cover crop
          const imgRatio = img.width / img.height;
          const canvasRatio = width / height;
          let drawW = width;
          let drawH = height;
          let offsetX = 0;
          let offsetY = 0;
          if (imgRatio > canvasRatio) {
            drawW = height * imgRatio;
            offsetX = (width - drawW) / 2;
          } else {
            drawH = width / imgRatio;
            offsetY = (height - drawH) / 2;
          }
          ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
          resolve();
        };
        img.onerror = () => resolve();
        img.src = report.era.imageUrl;
      });

      // Measured contrast scrim
      const grad = ctx.createLinearGradient(0, 0, 0, height);
      grad.addColorStop(0, 'rgba(7, 9, 14, 0.62)');
      grad.addColorStop(0.45, 'rgba(7, 9, 14, 0.22)');
      grad.addColorStop(0.75, 'rgba(7, 9, 14, 0.72)');
      grad.addColorStop(1, 'rgba(7, 9, 14, 0.94)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Archival inner hairline border
      ctx.strokeStyle = 'rgba(229, 190, 115, 0.42)';
      ctx.lineWidth = 2;
      ctx.strokeRect(48, 48, width - 96, height - 96);

      // Top metadata header
      ctx.fillStyle = '#E5BE73';
      ctx.font = '500 22px "IBM Plex Mono", monospace';
      ctx.fillText(`COSDAY · KOZMİK YIL KARTPOSTALI`, 92, 112);

      ctx.textAlign = 'right';
      ctx.fillStyle = 'rgba(237, 233, 224, 0.75)';
      ctx.fillText(`ARŞİV ${report.archiveCode} · ${report.yearPercentFormatted}`, width - 92, 112);
      ctx.textAlign = 'left';

      // Bottom editorial lockup
      ctx.fillStyle = '#E5BE73';
      ctx.font = 'italic 400 34px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(recipientLabel, 92, height - 305);

      ctx.fillStyle = '#F7F3EA';
      ctx.font = '500 84px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(`${report.cosmicFullLabel}`, 92, height - 210);

      ctx.fillStyle = 'rgba(237, 233, 224, 0.9)';
      ctx.font = '500 30px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(`${report.era.name} — ${report.closestMilestone.shortTitle}`, 92, height - 150);

      // Divider line
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(92, height - 118);
      ctx.lineTo(width - 92, height - 118);
      ctx.stroke();

      // Bottom coordinates strip
      ctx.fillStyle = 'rgba(229, 225, 216, 0.78)';
      ctx.font = '400 22px "IBM Plex Mono", monospace';
      ctx.fillText(
        `Evrenin Yaşı: ${report.universeAgeFormatted}  ·  ${report.yearsAgoFormatted} önce  ·  Sıcaklık: ${report.cosmicTemperatureLabel}`,
        92,
        height - 76
      );

      const link = document.createElement('a');
      link.download = `cosday-${report.archiveCode.toLowerCase()}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="animate-postcard-rise w-full">
      {/* 3D Flippable Archival Postcard */}
      <div className="postcard-perspective w-full">
        <div
          className={`postcard-inner relative aspect-[16/10] w-full ${
            isFlipped ? 'is-flipped' : ''
          }`}
        >
          {/* FRONT FACE — Universe Vista Postcard */}
          <div
            className="postcard-face absolute inset-0 overflow-hidden rounded-xl border border-[#E5BE73]/30 shadow-2xl"
            style={{ background: report.era.fallbackGradient }}
          >
            {!imgError && (
              <img
                src={report.era.imageUrl}
                alt={`${report.era.name} — ${report.cosmicFullLabel} anındaki evren`}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover"
              />
            )}

            {/* Measured WCAG-compliant contrast scrim */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#07090E]/92 via-[#07090E]/25 to-[#07090E]/60" />

            {/* Archival inner framing hairline */}
            <div className="pointer-events-none absolute inset-3 sm:inset-5 rounded-md border border-[#E5BE73]/28" />

            {/* Postcard Front Content */}
            <div className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-10">
              {/* Top Archival Line (Zero-pill clean metadata) */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] sm:text-xs font-mono tracking-wider text-[#E5DFD3]/85">
                <span className="text-[#E5BE73]">cosday · Kozmik Yıl Kartpostalı</span>
                <span className="tabular-nums">
                  {report.archiveCode} · {report.dayOfYear}. Gün / {report.totalDaysInCosmicYear}
                </span>
              </div>

              {/* Bottom Editorial Focal Lockup */}
              <div>
                <p className="font-serif text-lg italic text-[#E5BE73] sm:text-2xl">
                  {recipientLabel}
                </p>

                <h2 className="mt-1 font-serif text-3xl font-medium tracking-tight text-[#F8F5EE] sm:text-5xl lg:text-6xl">
                  {report.cosmicFullLabel}
                </h2>

                <p className="mt-2 max-w-2xl text-sm font-medium text-[#E8E4DA] sm:text-base">
                  {report.era.name} — {report.era.subtitle}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-white/15 pt-3 text-[11px] sm:text-xs font-mono text-[#CFC9BE] tabular-nums">
                  <span>Evrenin Yaşı: {report.universeAgeFormatted}</span>
                  <span aria-hidden="true">·</span>
                  <span>{report.yearsAgoFormatted} önce</span>
                  <span aria-hidden="true">·</span>
                  <span>Sıcaklık: {report.cosmicTemperatureLabel}</span>
                </div>
              </div>
            </div>
          </div>

          {/* BACK FACE — Archival Alabaster Paper Postcard */}
          <div className="postcard-face postcard-back absolute inset-0 overflow-hidden rounded-xl border border-[#D6CEBE] bg-[#F6F3EC] text-[#1C1917] shadow-2xl">
            {/* Subtle paper margin border */}
            <div className="pointer-events-none absolute inset-3 sm:inset-5 rounded border border-[#1C1917]/12" />

            <div className="relative z-10 grid h-full grid-cols-1 md:grid-cols-12 p-6 sm:p-10 gap-6">
              {/* Left Column: Personal Cosmic Letter */}
              <div className="flex flex-col justify-between md:col-span-7 md:border-r md:border-[#1C1917]/15 md:pr-8">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.16em] text-[#78716C]">
                    KOZMİK POSTA · {report.archiveCode}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-semibold text-[#1C1917] sm:text-3xl">
                    {recipientLabel}
                  </h3>
                  <p className="mt-3 font-serif text-base leading-relaxed italic text-[#292524] sm:text-lg line-clamp-5">
                    “{postcardMessage}”
                  </p>
                </div>

                <div className="mt-4 border-t border-[#1C1917]/12 pt-3 flex items-center justify-between text-xs text-[#57534E]">
                  <span className="font-medium">{senderLabel}</span>
                  <span className="font-mono tabular-nums">{report.input.birthDate}</span>
                </div>
              </div>

              {/* Right Column: Stamp, Postmark & Cosmic Address */}
              <div className="hidden md:flex md:col-span-5 flex-col justify-between pl-2">
                {/* Postage Stamp & Circular Observatory Postmark */}
                <div className="flex items-start justify-end gap-4">
                  {/* Circular Postmark */}
                  <div className="flex h-20 w-20 flex-col items-center justify-center rounded-full border border-dashed border-[#57534E]/60 text-center -rotate-6">
                    <span className="font-mono text-[8px] tracking-widest text-[#57534E]">
                      COSDAY
                    </span>
                    <span className="font-mono text-[10px] font-medium text-[#1C1917] tabular-nums">
                      {report.cosmicDateLabel}
                    </span>
                    <span className="font-mono text-[8px] text-[#57534E]">13.8 MYR</span>
                  </div>

                  {/* Celestial Postage Stamp */}
                  <div className="flex h-24 w-20 flex-col items-center justify-between border border-[#1C1917]/25 bg-[#0B0E16] p-2 text-[#E5BE73]">
                    <span className="font-mono text-[8px] tracking-widest">KOZMİK</span>
                    <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                      <circle cx="18" cy="18" r="13" stroke="#E5BE73" strokeWidth="1" />
                      <circle cx="18" cy="18" r="4" fill="#E5BE73" />
                      <line x1="18" y1="2" x2="18" y2="34" stroke="#E5BE73" strokeWidth="0.7" opacity="0.6" />
                      <line x1="2" y1="18" x2="34" y2="18" stroke="#E5BE73" strokeWidth="0.7" opacity="0.6" />
                    </svg>
                    <span className="font-mono text-[9px] tabular-nums">{report.yearPercentFormatted}</span>
                  </div>
                </div>

                {/* Archival Address Lines */}
                <div className="space-y-3 font-mono text-xs text-[#292524]">
                  <div className="border-b border-[#1C1917]/20 pb-1.5">
                    <span className="block text-[10px] text-[#78716C]">KOZMİK KOORDİNAT</span>
                    <span className="tabular-nums">{report.cosmicFullLabel} ({report.era.name})</span>
                  </div>
                  <div className="border-b border-[#1C1917]/20 pb-1.5">
                    <span className="block text-[10px] text-[#78716C]">EVREN ZAMANI</span>
                    <span className="tabular-nums">{report.yearsAgoFormatted} önce</span>
                  </div>
                  <div className="border-b border-[#1C1917]/20 pb-1.5">
                    <span className="block text-[10px] text-[#78716C]">YAKIN DÖNÜM NOKTASI</span>
                    <span className="truncate block">{report.closestMilestone.title}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Action Toolbar Below Postcard */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setIsFlipped((prev) => !prev)}
            className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-md border border-white/15 bg-[#121622] px-4 py-2 text-xs font-medium text-[#EDE9E0] transition-colors hover:border-[#D4A853]/60 hover:text-[#F8F5EE] whitespace-nowrap shrink-0"
          >
            <RotateCw className="h-3.5 w-3.5 text-[#D4A853]" />
            <span>{isFlipped ? 'Ön Yüzü Göster' : 'Kartpostalı Çevir'}</span>
          </button>

          <button
            type="button"
            onClick={onReplayBox}
            className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-md border border-white/10 bg-transparent px-4 py-2 text-xs font-medium text-[#B8B2A6] transition-colors hover:border-white/25 hover:text-[#EDE9E0] whitespace-nowrap shrink-0"
          >
            <Gift className="h-3.5 w-3.5" />
            <span>Kutuyu Tekrar Aç</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleCopyShareLink}
            className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-md border border-white/15 bg-[#121622] px-4 py-2 text-xs font-medium text-[#EDE9E0] transition-colors hover:border-[#D4A853]/60 whitespace-nowrap shrink-0"
          >
            {copiedLink ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#92B88C]" />
                <span>Hediye Linki Kopyalandı</span>
              </>
            ) : (
              <>
                <Share2 className="h-3.5 w-3.5 text-[#D4A853]" />
                <span>Hediye Linkini Paylaş</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDownloadPng}
            disabled={downloading}
            className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-md bg-[#D4A853] px-5 py-2 text-xs font-semibold text-[#07090E] transition-colors hover:bg-[#E5BE73] disabled:opacity-60 whitespace-nowrap shrink-0"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{downloading ? 'Hazırlanıyor…' : 'Kartpostalı İndir (PNG)'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
