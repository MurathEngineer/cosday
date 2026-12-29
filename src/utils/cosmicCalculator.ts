import {
  COSMIC_ERAS,
  COSMIC_MILESTONES,
  CosmicEra,
  CosmicEraId,
  CosmicMilestone,
  TURKISH_MONTHS,
} from '../data/cosmicYearData';

export const UNIVERSE_AGE_YEARS = 13_800_000_000; // 13.8 billion years
export const STANDARD_YEAR_SECONDS = 365 * 86_400; // 31,536,000 s
export const YEARS_PER_COSMIC_SECOND = UNIVERSE_AGE_YEARS / STANDARD_YEAR_SECONDS; // ~437.595 years
export const YEARS_PER_COSMIC_MINUTE = YEARS_PER_COSMIC_SECOND * 60; // ~26,255.7 years
export const YEARS_PER_COSMIC_HOUR = YEARS_PER_COSMIC_SECOND * 3600; // ~1,575,342 years
export const YEARS_PER_COSMIC_DAY = UNIVERSE_AGE_YEARS / 365; // ~37,808,219 years

export interface GiftInput {
  recipientName: string;
  senderName: string;
  birthDate: string; // YYYY-MM-DD
  birthTime: string; // HH:mm
  includeTime: boolean;
  personalNote: string;
}

export interface CosmicReport {
  input: GiftInput;
  month: number; // 1-12
  day: number; // 1-31
  year: number;
  hour: number;
  minute: number;
  dayOfYear: number; // 1-365 (or 366)
  totalDaysInCosmicYear: number;
  yearFraction: number; // 0..1
  yearPercentFormatted: string;
  cosmicDateLabel: string; // e.g. "14 Mayıs"
  cosmicTimeLabel: string; // e.g. "14:30"
  cosmicFullLabel: string; // e.g. "14 Mayıs · 14:30"
  universeAgeYears: number;
  yearsAgo: number;
  universeAgeFormatted: string;
  yearsAgoFormatted: string;
  cosmicTemperatureLabel: string;
  observableDiameterLabel: string;
  era: CosmicEra;
  closestMilestone: CosmicMilestone;
  previousMilestone: CosmicMilestone | null;
  nextMilestone: CosmicMilestone | null;
  distanceFromPreviousLabel: string;
  distanceToNextLabel: string;
  dayNarrativeTitle: string;
  dayNarrativeBody: string;
  hourPrecisionInsight: string;
  personalBlink: {
    humanAgeYears: number;
    cosmicSecondsLived: string;
    cosmicMillisecondsBeforeMidnight: string;
    dec31Timestamp: string;
    galacticDistanceBillionKm: string;
  };
  archiveCode: string;
}

function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

const MONTH_DAYS_STANDARD = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const MONTH_DAYS_LEAP = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

export function getFractionForCalendarPoint(
  month: number,
  day: number,
  hour: number,
  minute: number,
  second = 0,
  useLeap = false
): number {
  const monthDays = useLeap ? MONTH_DAYS_LEAP : MONTH_DAYS_STANDARD;
  const totalDays = useLeap ? 366 : 365;
  let daysBefore = 0;
  for (let m = 1; m < month; m++) {
    daysBefore += monthDays[m - 1];
  }
  const dayIndex = Math.max(0, Math.min(totalDays - 1, daysBefore + (day - 1)));
  const totalSeconds = totalDays * 86_400;
  const elapsedSeconds = dayIndex * 86_400 + hour * 3600 + minute * 60 + second;
  return Math.max(0, Math.min(0.9999999, elapsedSeconds / totalSeconds));
}

export function formatCosmicDurationTr(years: number): string {
  const abs = Math.abs(years);
  if (abs >= 1_000_000_000) {
    return `${(abs / 1_000_000_000).toFixed(2).replace('.', ',')} Milyar Yıl`;
  }
  if (abs >= 1_000_000) {
    const val = abs / 1_000_000;
    const formatted = val >= 100 ? Math.round(val).toString() : val.toFixed(1).replace('.', ',');
    return `${formatted} Milyon Yıl`;
  }
  if (abs >= 10_000) {
    return `${Math.round(abs / 1000).toLocaleString('tr-TR')} Bin Yıl`;
  }
  if (abs >= 1000) {
    return `${Math.round(abs).toLocaleString('tr-TR')} Yıl`;
  }
  return `${Math.max(1, Math.round(abs))} Yıl`;
}

function getEraForDate(month: number, day: number): CosmicEraId {
  if (month <= 2) return 'cosmic-dawn';
  if (month <= 6) return 'milky-way';
  if (month <= 8 || (month === 9 && day <= 15)) return 'solar-nebula';
  if (month <= 11) return 'living-ocean';
  if (month === 12 && day <= 30) return 'ancient-earth';
  return 'human-moment';
}

/**
 * Computes approximate CMB background temperature (Kelvin) at universe age t (in Gyr).
 * Uses smooth cosmological scaling from T_CMB = 2.725 K at t = 13.8 Gyr.
 */
function estimateCosmicTemperature(ageYears: number): string {
  if (ageYears < 400_000) {
    return '> 3.000 K (Plazma Çağı)';
  }
  const ageGyr = Math.max(0.0004, ageYears / 1_000_000_000);
  // Approximate scale factor a(t) ~ (t / 13.8)^(2/3) in matter era, blended softly into dark energy era
  const ratio = ageGyr / 13.8;
  const scaleFactor = Math.pow(ratio, 0.66) * (0.88 + 0.12 * ratio);
  const tempK = 2.725 / Math.max(0.0009, scaleFactor);
  if (tempK >= 1000) {
    return `${Math.round(tempK).toLocaleString('tr-TR')} K`;
  }
  if (tempK >= 20) {
    return `${tempK.toFixed(0)} K`;
  }
  return `${tempK.toFixed(2).replace('.', ',')} K`;
}

function estimateObservableDiameter(ageYears: number): string {
  const ratio = Math.max(0.001, ageYears / UNIVERSE_AGE_YEARS);
  // Comoving observable universe today is ~93 billion light-years across; proper radius scales with horizon
  const properBillionLy = 93 * Math.pow(ratio, 0.72);
  if (properBillionLy < 1) {
    return `${Math.max(1, Math.round(properBillionLy * 1000))} Milyon Işık Yılı`;
  }
  return `${properBillionLy.toFixed(1).replace('.', ',')} Milyar Işık Yılı`;
}

function buildCuratorialNarrative(
  month: number,
  day: number,
  hour: number,
  minute: number,
  ageYears: number,
  yearsAgo: number,
  closest: CosmicMilestone
): { title: string; body: string; hourInsight: string } {
  const dateStr = `${day} ${TURKISH_MONTHS[month - 1]}`;
  const timeStr = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;

  // December 31 ultra-high-resolution narratives
  if (month === 12 && day === 31) {
    if (hour === 23 && minute >= 59) {
      return {
        title: 'Gece Yarısının Son Dakikası: İnsanlığın Tüm Kayıtlı Hikâyesi',
        body: `Doğum anın kozmik takvimde 31 Aralık’ın son dakikasına denk geliyor. Evren 13.8 milyar yıllık uzun yolculuğunu neredeyse tamamlamış durumda. Bu tek dakikanın içinde tarım doğdu, ilk şehirler kuruldu, yazı icat edildi, sanat ve bilim serpildi. Kozmik ölçekte bir nefeslik bu anda evren ilk kez kendi geçmişini anlayabilen bilinçli gözlerle gökyüzüne bakıyor.`,
        hourInsight: `31 Aralık saat ${timeStr} anında her bir kozmik dakika yalnızca 26.256 yıla, her bir saniye ise 438 yıla karşılık gelir. Doğduğun saat, uygarlık tarihinin tam kalbinde duruyor.`,
      };
    }
    if (hour === 23 && minute >= 50) {
      return {
        title: 'Modern İnsanın Şafağı',
        body: `Kozmik yılın bitimine yalnızca dakikalar kala doğdun. Afrika’nın uçsuz bucaksız düzlüklerinde Homo sapiens ilk adımlarını atıyor, ateşin çevresinde ilk hikâyeler anlatılıyor ve dilin dokusu örülüyordu. Henüz hiçbir şehir yoktu ama yıldızlara bakıp merak duyan zihin artık uyanmıştı.`,
        hourInsight: `Saat ${timeStr} anı, günümüzden yaklaşık ${formatCosmicDurationTr(yearsAgo)} öncesine denk gelir; bu saat dilimindeki her 1 dakika 26.256 yıllık insanlık tarihini kapsar.`,
      };
    }
    if (hour >= 18) {
      return {
        title: 'Yılın Son Akşamı: Doğa ve İnsanın Kesişimi',
        body: `31 Aralık akşamında evren neredeyse bugünkü görünümündeydi. Kıtalar yerlerine oturmuş, Akdeniz ve Himalayalar şekillenmiş, Afrika savanlarında iki ayak üzerinde yürüyen ilk atalarımız ufka doğru bakmaya başlamıştı. Kozmik yılın son birkaç saatinde Dünya, insanlığın doğuşuna hazırlanıyordu.`,
        hourInsight: `Doğum saatin olan ${timeStr}, günümüzden yaklaşık ${formatCosmicDurationTr(yearsAgo)} öncesini işaret eder; bir saat önce ile bir saat sonra arasında 1.57 milyon yıllık evrimsel bir köprü vardır.`,
      };
    }
    return {
      title: 'Büyük Finalin Sabahı',
      body: `Kozmik yılın son günü olan 31 Aralık’ta doğdun. Dinozorların vedasından milyonlarca yıl sonra memeliler kıtaların hakimi olmuş, balinalar okyanuslara dönmüş ve geniş çayırlarda yeni ekosistemler kurulmuştu. Bugünkü dünyanın coğrafyası ve iklimi son şeklini alıyordu.`,
      hourInsight: `31 Aralık saat ${timeStr} anı günümüzden ${formatCosmicDurationTr(yearsAgo)} öncesidir. Yılın son gününde bile tek bir saat, 1.57 milyon yıllık jeolojik zamanı içine alır.`,
    };
  }

  // Month-by-month bespoke curatorial prose enriched with exact distance to milestones
  const monthNarratives: Record<number, { title: string; body: string }> = {
    1: {
      title: 'İlk Işığın ve Genç Evrenin Günleri',
      body: `Doğum günün olan ${dateStr}, 13.8 milyar yıllık Kozmik Yıl’ın en kadim sayfası olan Ocak ayına düşüyor. Evren henüz bebeklik çağında; uzay bugünkünden çok daha sıcak, yoğun ve hareketli. İlk dev yıldızlar karanlık hidrojen bulutlarını yararak tutuşuyor, bebek galaksiler kozmik ağın iplikçikleri boyunca bir araya geliyordu. Güneş’imiz ve Dünya’mızın doğmasına daha sekiz kozmik ay—yaklaşık 9 milyar yıl—vardı.`,
    },
    2: {
      title: 'Kozmik Ağın Örüldüğü Şubat',
      body: `${dateStr} anında evren yaklaşık ${formatCosmicDurationTr(ageYears)} yaşındaydı. Şubat ayı, evrenin büyük mimarisinin kurulduğu dönemdir: Dev galaksi kümeleri kütleçekiminin çekimiyle toplanıyor, genç galaksilerin merkezlerindeki kara delikler kuasar olarak parlıyordu. Gökyüzünde henüz Samanyolu’nun düzenli sarmalları yoktu, ancak onu oluşturacak yıldız nehirleri çoktan birbirine yaklaşıyordu.`,
    },
    3: {
      title: 'Samanyolu’nun Doğduğu Mevsim',
      body: `Doğum anın olan ${dateStr}, kendi galaksimiz Samanyolu’nun şekillendiği Mart ayına denk geliyor. Evrenin bu baharında milyarlarca yıldız ortak bir merkez etrafında dönmeye başlayarak galaktik yuvamızı kurdu. Genç ve parlak mavi yıldızlar hızla parlayıp sönüyor, evrenin kimyasal mirasını zenginleştiriyordu.`,
    },
    4: {
      title: 'Kozmik Öğle: Yıldız Doğum Fırtınası',
      body: `${dateStr} tarihinde evren tarihinin en görkemli ışık şölenine tanıklık ediyordu. "Kozmik Öğle" adı verilen bu Nisan günlerinde galaksiler, bugünkünden on kat daha yüksek bir hızla yeni yıldızlar doğuruyordu. Uzay derinliğindeki her bulutsu yeni güneşlerin beşiğiydi; gökyüzü hiç olmadığı kadar parlak ve gençti.`,
    },
    5: {
      title: 'Yıldızların Kalbinde Elementlerin Dövülüşü',
      body: `Doğum günün Mayıs ayının kozmik sessizliğinde, aslında evrenin en büyük simyasına denk gelir. Bu günlerde Samanyolu’nun sarmal kollarında ardı ardına patlayan süpernovalar, yıldız çekirdeklerinde dövülmüş karbonu, oksijeni, kalsiyumu ve demiri uzaya saçıyordu. Bugün nefes aldığın hava ve kalbinin attığı beden, Mayıs ayının bu yıldız tozlarından miras kaldı.`,
    },
    6: {
      title: 'Sarmal Galaksilerin Olgunlaşma Çağı',
      body: `${dateStr} anında evren yarı yaşına yaklaşıyordu. Haziran ayında Samanyolu çalkantılı gençlik çarpışmalarını geride bırakıp zarif sarmal kollarını dengeledi. Galaksimizdeki yıldızlararası gaz bulutları, bir gün kayaç gezegenleri oluşturacak ağır elementlerle giderek zenginleşiyordu.`,
    },
    7: {
      title: 'Kozmik Dengenin Değiştiği Temmuz',
      body: `Temmuz ayı, evrenin kaderinin sessizce yön değiştirdiği mevsimdir. ${dateStr} anında karanlık enerji maddenin kütleçekimine üstün gelmeye başlıyor ve uzayın genişlemesi hızlanıyordu. Samanyolu’nun dış kollarında ise geleceğin Güneş Sistemi’ni kuracak olan sakin bir gaz ve toz bölgesi yavaşça birikiyordu.`,
    },
    8: {
      title: 'Güneş Öncesi Sessiz Hazırlık',
      body: `${dateStr} günü, bizim yıldızımızın doğuşuna ramak kala yaşanan o büyük kozmik nefes alışa denk gelir. Evren artık yaklaşık ${formatCosmicDurationTr(ageYears)} yaşındaydı. Samanyolu’nun Avcı kolunda ağır elementlerce zengin soğuk bir moleküler bulut, yakın bir süpernovanın titreşimiyle kendi içine çökmeye hazırlanıyordu.`,
    },
    9: {
      title: 'Güneş’in, Dünya’nın ve İlk Yaşamın Ayı',
      body: `Kozmik Yıl’ın en dönüştürücü ayı olan Eylül’de doğdun. ${dateStr} civarında Güneş’imiz yeni tutuşmuş, çevresindeki toz diskinden Dünya ve Ay şekillenmiş, kızgın gezegen kabuğu soğuyarak ilk okyanuslara kavuşuyordu. Eylül’ün sonlarına doğru ise bu genç okyanuslarda evrenin bildiğimiz ilk canlı hücreleri uyanacaktı.`,
    },
    10: {
      title: 'Güneş Işığını Hasat Eden Gezegen',
      body: `${dateStr} anında Dünya artık mavi-yeşil kıyı şeritlerine sahip canlı bir gezegendi. Ekim ayında mikroskobik canlılar Güneş ışığını doğrudan enerjiye dönüştüren fotosentezi icat etti. Okyanuslardan atmosfere yükselen oksijen, milyarlarca yıl sürecek bir dönüşümü başlattı ve gökyüzüne bugünkü rengini verdi.`,
    },
    11: {
      title: 'Karmaşık Hücrelerin Sabırlı Evrimi',
      body: `Kasım ayı, Dünya’da yaşamın derinleştiği ve ustalaştığı sessiz bir laboratuvar gibidir. ${dateStr} anında okyanuslarda çekirdekli karmaşık hücreler (ökaryotlar) gelişiyor, hücreler ilk kez birbiriyle iş birliği yaparak çok hücreli yaşamın temellerini atıyordu. Kıtalar henüz sessizdi ama denizlerin altında büyük bir biyolojik sıçramanın hazırlığı sürüyordu.`,
    },
    12: {
      title: 'Yaşamın Büyük Şöleni: Aralık',
      body: `Kozmik Yıl’ın en hareketli ayı olan Aralık’ta doğdun! ${dateStr} anında Dünya’da yaşam artık gözle görülür, renkli ve karmaşık bir mucizeye dönüşmüştü. ${closest.title} dönemine komşu olan bu kozmik günde okyanuslar, ormanlar ve gökyüzü hızla çeşitleniyor; gezegenimiz bugünkü canlı zenginliğine adım adım yaklaşıyordu.`,
    },
  };

  const base = monthNarratives[month] || monthNarratives[1];

  const hourInsight = `Saat ${timeStr} detayını eklediğin için konumun ±${formatCosmicDurationTr(
    YEARS_PER_COSMIC_HOUR / 2
  )} hassasiyetle sabitlendi. Kozmik takvimde aynı gün içinde sabah 08:00 ile gece 22:00 arasında bile 22 milyon yıllık bir evren tarihi akar.`;

  return {
    title: base.title,
    body: base.body,
    hourInsight,
  };
}

export function calculateCosmicReport(input: GiftInput): CosmicReport {
  const parts = input.birthDate.split('-').map(Number);
  const year = parts[0] || 1995;
  const month = Math.max(1, Math.min(12, parts[1] || 5));
  const useLeap = month === 2 && parts[2] === 29;
  const maxDay = (useLeap ? MONTH_DAYS_LEAP : MONTH_DAYS_STANDARD)[month - 1];
  const day = Math.max(1, Math.min(maxDay, parts[2] || 14));

  let hour = 12;
  let minute = 0;
  if (input.includeTime && input.birthTime) {
    const tParts = input.birthTime.split(':').map(Number);
    if (!Number.isNaN(tParts[0])) hour = Math.max(0, Math.min(23, tParts[0]));
    if (!Number.isNaN(tParts[1])) minute = Math.max(0, Math.min(59, tParts[1]));
  }

  const totalDaysInCosmicYear = useLeap ? 366 : 365;
  const monthDays = useLeap ? MONTH_DAYS_LEAP : MONTH_DAYS_STANDARD;
  let dayOfYear = day;
  for (let m = 1; m < month; m++) {
    dayOfYear += monthDays[m - 1];
  }

  const yearFraction = getFractionForCalendarPoint(month, day, hour, minute, 0, useLeap);
  const universeAgeYears = yearFraction * UNIVERSE_AGE_YEARS;
  const yearsAgo = Math.max(0, UNIVERSE_AGE_YEARS - universeAgeYears);

  const eraId = getEraForDate(month, day);
  const era = COSMIC_ERAS[eraId];

  // Find previous, next, and closest milestones
  let previousMilestone: CosmicMilestone | null = null;
  let nextMilestone: CosmicMilestone | null = null;
  let closestMilestone = COSMIC_MILESTONES[0];
  let minDiff = Infinity;

  for (const ms of COSMIC_MILESTONES) {
    const msFraction = getFractionForCalendarPoint(
      ms.month,
      ms.day,
      ms.hour,
      ms.minute,
      ms.second ?? 0,
      useLeap
    );
    const diff = Math.abs(msFraction - yearFraction);
    if (diff < minDiff) {
      minDiff = diff;
      closestMilestone = ms;
    }
    if (msFraction <= yearFraction) {
      previousMilestone = ms;
    } else if (!nextMilestone) {
      nextMilestone = ms;
    }
  }

  const prevFraction = previousMilestone
    ? getFractionForCalendarPoint(
        previousMilestone.month,
        previousMilestone.day,
        previousMilestone.hour,
        previousMilestone.minute,
        previousMilestone.second ?? 0,
        useLeap
      )
    : 0;
  const nextFraction = nextMilestone
    ? getFractionForCalendarPoint(
        nextMilestone.month,
        nextMilestone.day,
        nextMilestone.hour,
        nextMilestone.minute,
        nextMilestone.second ?? 0,
        useLeap
      )
    : 1;

  const distPrevYears = Math.max(0, (yearFraction - prevFraction) * UNIVERSE_AGE_YEARS);
  const distNextYears = Math.max(0, (nextFraction - yearFraction) * UNIVERSE_AGE_YEARS);

  const cosmicDateLabel = `${day} ${TURKISH_MONTHS[month - 1]}`;
  const cosmicTimeLabel = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
  const cosmicFullLabel = input.includeTime
    ? `${cosmicDateLabel} · ${cosmicTimeLabel}`
    : `${cosmicDateLabel} · 12:00`;

  const narrative = buildCuratorialNarrative(
    month,
    day,
    hour,
    minute,
    universeAgeYears,
    yearsAgo,
    closestMilestone
  );

  // Personal Cosmic Blink (actual birth year relative to current year)
  const currentYear = new Date().getFullYear();
  const humanAgeYears = Math.max(1, currentYear - year);
  const cosmicSecs = humanAgeYears / YEARS_PER_COSMIC_SECOND;
  const cosmicMs = cosmicSecs * 1000;
  const secondsBeforeMidnight = Math.min(59.999, cosmicSecs);
  const exactSecondVal = (60 - secondsBeforeMidnight).toFixed(3);
  // Solar system orbits Milky Way at ~230 km/s => ~7.25 billion km per Earth year
  const galacticDist = (humanAgeYears * 7.25).toFixed(1).replace('.', ',');

  const archiveCode = `CD-${String(month).padStart(2, '0')}${String(day).padStart(2, '0')}-${String(
    hour
  ).padStart(2, '0')}${String(minute).padStart(2, '0')}`;

  return {
    input,
    month,
    day,
    year,
    hour,
    minute,
    dayOfYear,
    totalDaysInCosmicYear,
    yearFraction,
    yearPercentFormatted: `%${(yearFraction * 100).toFixed(2).replace('.', ',')}`,
    cosmicDateLabel,
    cosmicTimeLabel,
    cosmicFullLabel,
    universeAgeYears,
    yearsAgo,
    universeAgeFormatted:
      universeAgeYears < 1_000_000
        ? formatCosmicDurationTr(universeAgeYears)
        : formatCosmicDurationTr(universeAgeYears),
    yearsAgoFormatted: formatCosmicDurationTr(yearsAgo),
    cosmicTemperatureLabel: estimateCosmicTemperature(universeAgeYears),
    observableDiameterLabel: estimateObservableDiameter(universeAgeYears),
    era,
    closestMilestone,
    previousMilestone,
    nextMilestone,
    distanceFromPreviousLabel:
      distPrevYears < 500 ? 'Tam dönüm noktasında' : `${formatCosmicDurationTr(distPrevYears)} sonra`,
    distanceToNextLabel:
      distNextYears < 500 ? 'Hemen eşiğinde' : `${formatCosmicDurationTr(distNextYears)} önce`,
    dayNarrativeTitle: narrative.title,
    dayNarrativeBody: narrative.body,
    hourPrecisionInsight: narrative.hourInsight,
    personalBlink: {
      humanAgeYears,
      cosmicSecondsLived: `${cosmicSecs.toFixed(3).replace('.', ',')} sn`,
      cosmicMillisecondsBeforeMidnight: `${Math.round(cosmicMs)} ms`,
      dec31Timestamp: `31 Aralık · 23:59:${exactSecondVal.padStart(6, '0')}`,
      galacticDistanceBillionKm: `${galacticDist} Milyar km`,
    },
    archiveCode,
  };
}

export function encodeGiftToUrl(input: GiftInput): string {
  const params = new URLSearchParams();
  params.set('d', input.birthDate);
  if (input.includeTime && input.birthTime) {
    params.set('t', input.birthTime);
  }
  if (input.recipientName.trim()) {
    params.set('to', input.recipientName.trim());
  }
  if (input.senderName.trim()) {
    params.set('from', input.senderName.trim());
  }
  if (input.personalNote.trim()) {
    params.set('msg', input.personalNote.trim());
  }
  const base = `${window.location.origin}${window.location.pathname}`;
  return `${base}?${params.toString()}`;
}

export function decodeGiftFromUrl(): GiftInput | null {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  const d = params.get('d');
  if (!d || !/^\d{4}-\d{2}-\d{2}$/.test(d)) return null;
  const t = params.get('t') || '12:00';
  return {
    birthDate: d,
    birthTime: /^\d{2}:\d{2}$/.test(t) ? t : '12:00',
    includeTime: params.has('t'),
    recipientName: params.get('to') || '',
    senderName: params.get('from') || '',
    personalNote: params.get('msg') || '',
  };
}

export function isLeapDate(year: number, month: number, day: number): boolean {
  return isLeapYear(year) && month === 2 && day === 29;
}
