export type CosmicEraId =
  | 'cosmic-dawn'
  | 'milky-way'
  | 'solar-nebula'
  | 'living-ocean'
  | 'ancient-earth'
  | 'human-moment';

export interface CosmicEra {
  id: CosmicEraId;
  name: string;
  subtitle: string;
  dateRangeLabel: string;
  ageRangeLabel: string;
  imageUrl: string;
  fallbackGradient: string;
  accentHex: string;
  skyAtmosphere: string;
  elementalComposition: string;
  postcardPoem: string;
}

export interface CosmicMilestone {
  id: string;
  month: number; // 1-12
  day: number; // 1-31
  hour: number; // 0-23
  minute: number; // 0-59
  second?: number;
  title: string;
  shortTitle: string;
  eraId: CosmicEraId;
  yearsAgoLabel: string;
  summary: string;
  detail: string;
  scientificNote: string;
}

export interface FeaturedPreset {
  label: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:mm
  caption: string;
}

export const TURKISH_MONTHS = [
  'Ocak',
  'Şubat',
  'Mart',
  'Nisan',
  'Mayıs',
  'Haziran',
  'Temmuz',
  'Ağustos',
  'Eylül',
  'Ekim',
  'Kasım',
  'Aralık',
] as const;

export const TURKISH_MONTHS_SHORT = [
  'Oca',
  'Şub',
  'Mar',
  'Nis',
  'May',
  'Haz',
  'Tem',
  'Ağu',
  'Eyl',
  'Eki',
  'Kas',
  'Ara',
] as const;

export const COSMIC_ERAS: Record<CosmicEraId, CosmicEra> = {
  'cosmic-dawn': {
    id: 'cosmic-dawn',
    name: 'Kozmik Şafak',
    subtitle: 'Büyük Patlama, İlk Işık ve İlkel Yıldızların Uyanışı',
    dateRangeLabel: '1 Ocak – 28 Şubat',
    ageRangeLabel: '0 – 2.25 Milyar Yıl',
    imageUrl: '/src/assets/images/era_cosmic_dawn_1798492348030.jpg',
    fallbackGradient: 'linear-gradient(135deg, #07090E 0%, #1C1610 50%, #0D1526 100%)',
    accentHex: '#E5B869',
    skyAtmosphere: 'Sıcak ilkel radyasyon ve hidrojen bulutları arasında yanan ilk dev mavi yıldızlar',
    elementalComposition: '%75 Hidrojen · %25 Helyum · Eser miktarda Lityum',
    postcardPoem: 'Henüz hiçbir gezegen yokken, karanlığın kalbinde ilk yıldızların ışığı yakılıyordu.',
  },
  'milky-way': {
    id: 'milky-way',
    name: 'Galaktik Dövme Çağı',
    subtitle: 'Samanyolu’nun Doğuşu ve Yıldızların Kalbinde Elementlerin Yaratılışı',
    dateRangeLabel: '1 Mart – 30 Haziran',
    ageRangeLabel: '2.25 – 6.85 Milyar Yıl',
    imageUrl: '/src/assets/images/era_milky_way_1798492347401.jpg',
    fallbackGradient: 'linear-gradient(135deg, #07090E 0%, #1A1824 55%, #231C14 100%)',
    accentHex: '#D8B16C',
    skyAtmosphere: 'Genç sarmal kollar boyunca patlayan süpernovalar ve yıldız tozu nehirleri',
    elementalComposition: 'Hidrojen · Helyum · İlk Karbon, Oksijen ve Demir bulutları',
    postcardPoem: 'Bugün bedenini oluşturan karbon ve oksijen atomları, tam bu çağın süpernovalarında dövülüyordu.',
  },
  'solar-nebula': {
    id: 'solar-nebula',
    name: 'Güneş Bulutsusu ve Genç Dünya',
    subtitle: 'Yıldızımızın Tutuşması, Gezegen Diski ve Ay’ın Doğuşu',
    dateRangeLabel: '1 Temmuz – 15 Eylül',
    ageRangeLabel: '6.85 – 9.75 Milyar Yıl',
    imageUrl: '/src/assets/images/era_solar_nebula_1798492349158.jpg',
    fallbackGradient: 'linear-gradient(135deg, #080A10 0%, #2B1D10 52%, #131218 100%)',
    accentHex: '#E0A458',
    skyAtmosphere: 'Altın toz diskleri içinde dönen kayaç embriyolar ve parlayan genç Güneş',
    elementalComposition: 'Silikat tozları · Demir çekirdek · İlk su buharı ve buz kuyrukluyıldızlar',
    postcardPoem: 'Samanyolu’nun sakin bir kolunda dönen toz bulutu, evimiz olacak mavi noktayı şekillendiriyordu.',
  },
  'living-ocean': {
    id: 'living-ocean',
    name: 'İlk Yaşam ve Oksijenin Nefesi',
    subtitle: 'Kadim Okyanuslar, Fotosentez ve Gezegenin Uyanışı',
    dateRangeLabel: '16 Eylül – 30 Kasım',
    ageRangeLabel: '9.75 – 12.65 Milyar Yıl',
    imageUrl: '/src/assets/images/era_living_ocean_1798492348502.jpg',
    fallbackGradient: 'linear-gradient(135deg, #070A10 0%, #0E1F2A 50%, #152424 100%)',
    accentHex: '#7FB7BE',
    skyAtmosphere: 'Sığ kıyılarda oksijen üreten siyanobakteriler ve yıldızlı geceye bakan sonsuz okyanuslar',
    elementalComposition: 'Sıvı su · Yükselen atmosferik Oksijen · İlk organik moleküller',
    postcardPoem: 'Evren, milyarlarca yıllık sessizliğin ardından ilk kez kendi kendini hisseden canlı hücreleri doğurdu.',
  },
  'ancient-earth': {
    id: 'ancient-earth',
    name: 'Karmaşık Yaşam ve Kadim Dünya',
    subtitle: 'Kambriyen Patlaması, İlk Ormanlar ve Dinozorların Çağı',
    dateRangeLabel: '1 Aralık – 30 Aralık',
    ageRangeLabel: '12.65 – 13.76 Milyar Yıl',
    imageUrl: '/src/assets/images/era_ancient_earth_1798492350124.jpg',
    fallbackGradient: 'linear-gradient(135deg, #070A0F 0%, #10211D 52%, #1C2331 100%)',
    accentHex: '#92B88C',
    skyAtmosphere: 'Zümrüt kıtalar, devasa eğrelti ormanları ve kıtaların üstünde süzülen kadim gökyüzü',
    elementalComposition: 'Zengin oksijenli atmosfer · Karmaşık biyosfer · Çiçekli bitkiler ve ormanlar',
    postcardPoem: 'Kıtalar yeşeriyor, denizler yaşamla taşıyor; dünya bugünkü nefesine kavuşuyordu.',
  },
  'human-moment': {
    id: 'human-moment',
    name: 'Gece Yarısına Kala',
    subtitle: 'İnsanlığın Şafağı, Medeniyet ve Bugünün Işıkları',
    dateRangeLabel: '31 Aralık',
    ageRangeLabel: '13.76 – 13.80 Milyar Yıl',
    imageUrl: '/src/assets/images/era_human_moment_1798492350950.jpg',
    fallbackGradient: 'linear-gradient(135deg, #07090E 0%, #0E182B 55%, #231D15 100%)',
    accentHex: '#E5BE73',
    skyAtmosphere: 'Şafak çizgisinde parlayan ince atmosfer yayı ve gökyüzüne bakıp kendini soran insanlık',
    elementalComposition: 'Bilinç · Sanat · Bilim ve evreni anlamlandırma yolculuğu',
    postcardPoem: 'Kozmik yılın son gününde evren gözlerini açtı ve yıldızlara bakıp kendi hikâyesini yazmaya başladı.',
  },
};

/**
 * 36 Scientifically grounded milestones across the 13.8-billion-year Cosmic Year
 * inspired by Globaia's Cosmic Year & Carl Sagan's Cosmic Calendar.
 */
export const COSMIC_MILESTONES: CosmicMilestone[] = [
  {
    id: 'big-bang',
    month: 1,
    day: 1,
    hour: 0,
    minute: 0,
    second: 0,
    title: 'Büyük Patlama (Big Bang)',
    shortTitle: 'Büyük Patlama',
    eraId: 'cosmic-dawn',
    yearsAgoLabel: '13.80 Milyar Yıl Önce',
    summary: 'Uzay, zaman, madde ve enerjinin doğduğu sıfır anı.',
    detail:
      'Kozmik takvimin ilk saniyesinin başında evren akıl almaz bir sıcaklık ve yoğunluktan genişlemeye başladı. Bildiğimiz tüm fizik yasaları, zamanın akışı ve uzayın dokusu bu eşsiz anda sahneye çıktı.',
    scientificNote: 'İlk 10⁻³² saniyede kozmik enflasyon evreni mikroskobik ölçekten astronomik boyutlara genişletti.',
  },
  {
    id: 'cmb-release',
    month: 1,
    day: 1,
    hour: 0,
    minute: 14,
    second: 30,
    title: 'Kozmik Mikrodalga Ardalan Işıması',
    shortTitle: 'İlk Serbest Işık',
    eraId: 'cosmic-dawn',
    yearsAgoLabel: '13.80 Milyar Yıl Önce',
    summary: 'İlk atomlar oluştu ve evren ilk kez şeffaf hale geldi.',
    detail:
      'Büyük Patlama’dan 380.000 yıl sonra—kozmik takvimde yalnızca 14 dakika geçmişti—elektronlar çekirdeklerle birleşerek ilk nötr hidrojen atomlarını oluşturdu. Fotonlar serbest kaldı ve evrenin en eski fotoğrafı uzaya yayıldı.',
    scientificNote: 'Bu anda evrenin sıcaklığı yaklaşık 3.000 Kelvin idi; bugün genişleme nedeniyle 2.725 Kelvin’e soğudu.',
  },
  {
    id: 'first-stars',
    month: 1,
    day: 6,
    hour: 12,
    minute: 0,
    title: 'İlk Yıldızların Tutuşması',
    shortTitle: 'İlk Yıldızlar',
    eraId: 'cosmic-dawn',
    yearsAgoLabel: '13.60 Milyar Yıl Önce',
    summary: 'Kozmik Karanlık Çağ sona erdi; dev Popülasyon III yıldızları parladı.',
    detail:
      'Yüz milyonlarca yıllık karanlığın ardından kütleçekimi hidrojen ve helyum bulutlarını sıkıştırdı. Güneş’ten yüzlerce kat büyük ilk dev yıldızlar tutuşarak evreni ilk kez yıldız ışığıyla aydınlattı.',
    scientificNote: 'Bu ilk yıldızlar çok kısa yaşadı ancak süpernova patlamalarıyla evrendeki ilk ağır elementleri üretti.',
  },
  {
    id: 'first-galaxies',
    month: 1,
    day: 14,
    hour: 18,
    minute: 0,
    title: 'İlk Galaksilerin Doğuşu',
    shortTitle: 'İlk Galaksiler',
    eraId: 'cosmic-dawn',
    yearsAgoLabel: '13.28 Milyar Yıl Önce',
    summary: 'Karanlık madde ağları boyunca ilkel galaksiler bir araya geldi.',
    detail:
      'Yıldız kümeleri devasa kozmik iplikçikler boyunca birleşmeye başladı. James Webb Uzay Teleskobu’nun bugün derin uzayda gördüğü en kadim galaksiler tam bu Ocak ortasında parlamaya başlamıştı.',
    scientificNote: 'Bu dönemde evrenin yeniden iyonlaşma çağı tamamlanmak üzereydi.',
  },
  {
    id: 'reionization-complete',
    month: 1,
    day: 27,
    hour: 6,
    minute: 0,
    title: 'Yeniden İyonlaşma Çağının Sonu',
    shortTitle: 'Berrak Evren',
    eraId: 'cosmic-dawn',
    yearsAgoLabel: '12.80 Milyar Yıl Önce',
    summary: 'Galaksiler arası hidrojen sisi dağıldı; evren berraklaştı.',
    detail:
      'Genç yıldızların ve ilk kuasarların morötesi ışınımı, galaksiler arasındaki nötr gaz sisini tamamen temizledi. Işık artık milyarlarca ışık yılı boyunca engelsiz yolculuk edebiliyordu.',
    scientificNote: 'Evren bu tarihte yaklaşık 1 milyar yaşındaydı.',
  },
  {
    id: 'cosmic-web-growth',
    month: 2,
    day: 14,
    hour: 12,
    minute: 0,
    title: 'Kozmik Ağ ve İlk Dev Kuasarlar',
    shortTitle: 'Dev Kuasarlar',
    eraId: 'cosmic-dawn',
    yearsAgoLabel: '12.12 Milyar Yıl Önce',
    summary: 'Süperkütleli kara delikler genç galaksilerin merkezinde parladı.',
    detail:
      'Evrenin büyük ölçekli mimarisi olan Kozmik Ağ belirginleşti. Galaksi merkezlerindeki dev kara delikler çevrelerindeki gazı yutarken bütün galaksilerden daha parlak kuasar fenerleri oluşturdu.',
    scientificNote: 'Büyük galaksi kümelerinin temelleri bu Şubat haftalarında atıldı.',
  },
  {
    id: 'milky-way-birth',
    month: 3,
    day: 13,
    hour: 9,
    minute: 0,
    title: 'Samanyolu Galaksisinin Doğuşu',
    shortTitle: 'Samanyolu’nun Doğuşu',
    eraId: 'milky-way',
    yearsAgoLabel: '11.08 Milyar Yıl Önce',
    summary: 'Bizim galaksimiz Samanyolu’nun ince diski ve çekirdeği oluştu.',
    detail:
      'Daha küçük cüce galaksilerin birleşmesiyle kendi kozmik şehrimiz olan Samanyolu şekillenmeye başladı. Milyarlarca yıl sonra Güneş’e ev sahipliği yapacak galaktik yuva artık dönüyordu.',
    scientificNote: 'Samanyolu’nun en yaşlı küresel yıldız kümeleri bu dönemin canlı tanıklarıdır.',
  },
  {
    id: 'cosmic-noon',
    month: 4,
    day: 12,
    hour: 15,
    minute: 0,
    title: 'Kozmik Öğle: Yıldız Doğumunun Zirvesi',
    shortTitle: 'Kozmik Öğle',
    eraId: 'milky-way',
    yearsAgoLabel: '9.94 Milyar Yıl Önce',
    summary: 'Evren tarihindeki en yoğun yıldız oluşum fırtınası yaşandı.',
    detail:
      'Nisan ayında evren bugün olduğundan on kat daha hızlı yeni yıldızlar doğuruyordu. Galaksiler genç mavi yıldızlarla ışıldıyor, dev bulutsular sürekli yeni güneşler yaratıyordu.',
    scientificNote: 'Evrendeki tüm yıldızların neredeyse yarısı Kozmik Öğle döneminde doğmuştur.',
  },
  {
    id: 'supernova-alchemy',
    month: 5,
    day: 15,
    hour: 12,
    minute: 0,
    title: 'Süpernova Simyası ve Ağır Elementler',
    shortTitle: 'Elementlerin Dövülmesi',
    eraId: 'milky-way',
    yearsAgoLabel: '8.70 Milyar Yıl Önce',
    summary: 'Yıldız nesilleri oksijen, karbon, demir ve altın üreterek uzaya saçtı.',
    detail:
      'Mayıs boyunca Samanyolu’nun kollarında art arda patlayan süpernovalar ve çarpışan nötron yıldızları, kayaç gezegenleri ve yaşamı mümkün kılacak kimyasal elementleri yıldızlararası gaza karıştırdı.',
    scientificNote: 'Kanımızdaki demir ve DNA’mızdaki fosfor, bu dönemde ölen yıldızların mirasıdır.',
  },
  {
    id: 'galactic-spiral-arms',
    month: 6,
    day: 18,
    hour: 6,
    minute: 0,
    title: 'Samanyolu’nun Sarmal Kollarının Olgunlaşması',
    shortTitle: 'Sarmal Kollar',
    eraId: 'milky-way',
    yearsAgoLabel: '7.41 Milyar Yıl Önce',
    summary: 'Galaksimiz dingin ve düzenli sarmal yapısına kavuştu.',
    detail:
      'Haziran’da Samanyolu çalkantılı çarpışma dönemlerini geride bırakıp zarif sarmal kollarına yerleşti. Karanlık enerji evrenin genişlemesinde yavaş yavaş söz sahibi olmaya başlıyordu.',
    scientificNote: 'Galaksimizin merkezindeki Sagittarius A* kara deliği etrafında düzenli yörüngeler kuruldu.',
  },
  {
    id: 'dark-energy-shift',
    month: 7,
    day: 24,
    hour: 12,
    minute: 0,
    title: 'Karanlık Enerjinin Hızlandırıcı Çağı',
    shortTitle: 'Karanlık Enerji Çağı',
    eraId: 'solar-nebula',
    yearsAgoLabel: '6.05 Milyar Yıl Önce',
    summary: 'Evrenin genişlemesi yavaşlamak yerine hızlanmaya başladı.',
    detail:
      'Temmuz sonuna gelindiğinde maddenin kütleçekimi zayıfladı ve uzayın dokusuna içkin karanlık enerji baskın hale geldi. Galaksiler birbirinden giderek artan bir hızla uzaklaşmaya başladı.',
    scientificNote: 'Bu kozmik dönüm noktası, evrenin uzak geleceğinin kaderini belirledi.',
  },
  {
    id: 'pre-solar-cloud',
    month: 8,
    day: 19,
    hour: 18,
    minute: 0,
    title: 'Güneş Öncesi Moleküler Bulutun Çöküşü',
    shortTitle: 'Güneş Bulutsusu',
    eraId: 'solar-nebula',
    yearsAgoLabel: '5.06 Milyar Yıl Önce',
    summary: 'Yakın bir süpernovanın şok dalgası bizim bulutumuza dokundu.',
    detail:
      'Ağustos’un ikinci yarısında Samanyolu’nun Avcı (Orion) kolunda zengin elementlerle dolu soğuk bir gaz ve toz bulutu, yakın bir yıldız patlamasının sarsıntısıyla kendi içine çökmeye hazırlanıyordu.',
    scientificNote: 'Güneş Sistemimiz, önceki en az iki nesil yıldızın küllerinden doğmuştur.',
  },
  {
    id: 'sun-birth',
    month: 9,
    day: 1,
    hour: 0,
    minute: 0,
    title: 'Güneş’in Doğuşu',
    shortTitle: 'Güneş’in Doğuşu',
    eraId: 'solar-nebula',
    yearsAgoLabel: '4.60 Milyar Yıl Önce',
    summary: 'Yıldızımız Güneş’in çekirdeğinde nükleer füzyon başladı.',
    detail:
      'Eylül’ün ilk gününde çöken gaz bulutunun merkezi milyonlarca dereceye ulaştı. Hidrojen helyuma dönüşmeye başladı ve Güneş ilk ışığını genç gezegen diskine gönderdi.',
    scientificNote: 'Güneş, toplam 10 milyar yıllık ana kol ömrünün bugün neredeyse tam ortasındadır.',
  },
  {
    id: 'earth-moon-birth',
    month: 9,
    day: 6,
    hour: 12,
    minute: 0,
    title: 'Dünya’nın ve Ay’ın Oluşumu',
    shortTitle: 'Dünya ve Ay',
    eraId: 'solar-nebula',
    yearsAgoLabel: '4.54 Milyar Yıl Önce',
    summary: 'Genç Dünya şekillendi; Theia çarpışmasıyla Ay gökyüzüne yerleşti.',
    detail:
      'Kayaç gökcisimlerinin birleşmesiyle Dünya doğdu. Kısa süre sonra Mars büyüklüğündeki Theia’nın çarpışması yörüngeye devasa enkaz fırlattı; bu enkaz birleşerek uydumuz Ay’ı oluşturdu ve Dünya’nın eksen eğikliğini belirledi.',
    scientificNote: 'Ay’ın varlığı Dünya’nın mevsimlerini dengeleyerek uzun vadeli yaşamın kapısını araladı.',
  },
  {
    id: 'first-oceans',
    month: 9,
    day: 14,
    hour: 6,
    minute: 0,
    title: 'İlk Okyanusların Doğuşu',
    shortTitle: 'İlk Okyanuslar',
    eraId: 'solar-nebula',
    yearsAgoLabel: '4.28 Milyar Yıl Önce',
    summary: 'Magma kabuğu soğudu; milyonlarca yıl süren yağmurlar denizleri doldurdu.',
    detail:
      'Eriyen kaya denizleri kabuk bağlayıp soğudukça atmosferdeki yoğun su buharı yağmura dönüştü. Buzlu kuyrukluyıldızların da katkısıyla Dünya ilk kez uçsuz bucaksız sıvı su okyanuslarıyla kaplandı.',
    scientificNote: 'Batı Avustralya’da bulunan zirkon kristalleri bu dönemde sıvı suyun varlığını kanıtlar.',
  },
  {
    id: 'first-life',
    month: 9,
    day: 21,
    hour: 18,
    minute: 0,
    title: 'Dünya’da İlk Yaşamın Ortaya Çıkışı',
    shortTitle: 'İlk Yaşam',
    eraId: 'living-ocean',
    yearsAgoLabel: '3.85 Milyar Yıl Önce',
    summary: 'Derin okyanus hidrotermal bacalarında ilk tek hücreli canlılar doğdu.',
    detail:
      'Eylül’ün üçüncü haftasında kozmik tarihin en sessiz ama en derin devrimi gerçekleşti: Kimya biyolojiye dönüştü. İlk prokaryot hücreler kendini kopyalamaya ve enerjiyi kullanmaya başladı.',
    scientificNote: 'Bugün yaşayan her organizma bu ilk ortak atanın (LUCA) doğrudan soyundan gelir.',
  },
  {
    id: 'photosynthesis',
    month: 10,
    day: 12,
    hour: 12,
    minute: 0,
    title: 'Fotosentezin İcadı',
    shortTitle: 'Fotosentez',
    eraId: 'living-ocean',
    yearsAgoLabel: '3.05 Milyar Yıl Önce',
    summary: 'Mikroorganizmalar Güneş ışığını doğrudan yaşam enerjisine çevirmeyi öğrendi.',
    detail:
      'Ekim ortasında okyanuslardaki öncü mikroplar yıldızımızın ışığını hasat etmenin yolunu buldu. Fotosentez, yaşamı derin deniz bacalarının dar sınırlarından kurtarıp tüm gezegene yaydı.',
    scientificNote: 'Sığ denizlerdeki stromatolit kayalıkları bu kadim bakterilerin fosilleşmiş şehirleridir.',
  },
  {
    id: 'great-oxidation',
    month: 10,
    day: 29,
    hour: 9,
    minute: 0,
    title: 'Büyük Oksijenlenme Olayı',
    shortTitle: 'Oksijenin Nefesi',
    eraId: 'living-ocean',
    yearsAgoLabel: '2.40 Milyar Yıl Önce',
    summary: 'Siyanobakteriler atmosferi oksijenle doldurarak gökyüzünü maviye boyadı.',
    detail:
      'Ekim’in son günlerinde fotosentezin yan ürünü olan oksijen atmosferde hızla birikti. Ozon tabakası oluşmaya başladı ve gökyüzü ilk kez bugünkü berrak mavi rengine kavuştu.',
    scientificNote: 'Oksijen aynı zamanda ileride karmaşık ve yüksek enerjili çok hücreli yaşamın yakıtı olacaktı.',
  },
  {
    id: 'eukaryotes',
    month: 11,
    day: 9,
    hour: 12,
    minute: 0,
    title: 'Çekirdekli Karmaşık Hücreler (Ökaryotlar)',
    shortTitle: 'Ökaryot Hücreler',
    eraId: 'living-ocean',
    yearsAgoLabel: '1.98 Milyar Yıl Önce',
    summary: 'İki farklı mikroskobik hücre birleşerek modern yaşamın temelini attı.',
    detail:
      'Kasım başında bir hücre başka bir hücreyi içine alarak onunla ortak yaşam kurdu—mitokondriler böyle doğdu. DNA’sını koruyan çekirdekli ökaryot hücreler evrimde yepyeni bir sayfa açtı.',
    scientificNote: 'Bitkiler, mantarlar, hayvanlar ve insanlar bu Kasım iş birliğinin ürünleridir.',
  },
  {
    id: 'sexual-reproduction',
    month: 11,
    day: 24,
    hour: 18,
    minute: 0,
    title: 'Eşeyli Üreme ve Genetik Çeşitlilik',
    shortTitle: 'Genetik Çeşitlilik',
    eraId: 'living-ocean',
    yearsAgoLabel: '1.40 Milyar Yıl Önce',
    summary: 'Canlılar genlerini paylaşmaya başlayınca evrimin hızı katlandı.',
    detail:
      'Kasım’ın son haftasında hücreler yalnızca kendilerinin kopyalarını çıkarmak yerine genetik bilgiyi harmanlamaya başladı. Bu yenilik, doğanın yaratıcılığını ve uyum yeteneğini benzersiz biçimde artırdı.',
    scientificNote: 'Çok hücreli algler bu dönemin hemen ardından sığ denizlerde filizlenmeye başladı.',
  },
  {
    id: 'snowball-earth',
    month: 12,
    day: 12,
    hour: 6,
    minute: 0,
    title: 'Kartopu Dünya ve Erime',
    shortTitle: 'Kartopu Dünya',
    eraId: 'ancient-earth',
    yearsAgoLabel: '720 Milyon Yıl Önce',
    summary: 'Gezegen ekvatora kadar buzla kaplandı; ardından volkanlar yaşamı yeniden ısıttı.',
    detail:
      'Aralık ayının ikinci haftasında küresel buzullar neredeyse tüm okyanusları örttü. Buzların altında hayatta kalmayı başaran canlılar, buzullar eridiğinde oksijen ve besinle zenginleşen denizlerde patlama yaşamaya hazırdı.',
    scientificNote: 'Ediyakara döneminin ilk yumuşak gövdeli çok hücreli canlıları bu erimenin ardından ortaya çıktı.',
  },
  {
    id: 'cambrian-explosion',
    month: 12,
    day: 17,
    hour: 12,
    minute: 0,
    title: 'Kambriyen Patlaması',
    shortTitle: 'Kambriyen Patlaması',
    eraId: 'ancient-earth',
    yearsAgoLabel: '540 Milyon Yıl Önce',
    summary: 'Gözler, kabuklar ve modern hayvan gruplarının neredeyse tamamı sahneye çıktı.',
    detail:
      'Aralık ortasında okyanuslar aniden olağanüstü bir canlı çeşitliliğiyle doldu. İlk kez ışık algılayan gözler evrimleşti; trilobitler ve ilk omurgalı atalar kadim denizlerde yüzmeye başladı.',
    scientificNote: 'Gözlerin evrimi, avcı ve av arasındaki etkileşimi dönüştürerek sinir sisteminin gelişimini hızlandırdı.',
  },
  {
    id: 'land-plants',
    month: 12,
    day: 20,
    hour: 6,
    minute: 0,
    title: 'Yaşamın Karaya Çıkışı ve İlk Ormanlar',
    shortTitle: 'Karaya Çıkış',
    eraId: 'ancient-earth',
    yearsAgoLabel: '435 Milyon Yıl Önce',
    summary: 'Çorak kayalık kıtalar ilk bitkilerle yeşermeye başladı.',
    detail:
      'Milyarlarca yıl boyunca yalnızca okyanuslarda süren yaşam, koruyucu ozon tabakasının altında ilk kez kıyıya adım attı. Yosunlar, eğrelti otları ve kısa süre sonra ilk dört ayaklı canlılar karaları keşfetti.',
    scientificNote: 'Dev eğrelti ormanları atmosferin dengesini değiştirerek bugünkü kömür yataklarının temelini attı.',
  },
  {
    id: 'first-dinosaurs',
    month: 12,
    day: 25,
    hour: 14,
    minute: 0,
    title: 'Dinozorların ve İlk Memelilerin Yükselişi',
    shortTitle: 'Dinozorlar Çağı',
    eraId: 'ancient-earth',
    yearsAgoLabel: '235 Milyon Yıl Önce',
    summary: 'Pangea süper kıtasında dinozorlar ve küçük gece memelileri ortaya çıktı.',
    detail:
      'Kozmik takvimin 25 Aralık öğleden sonrasında tek parça halindeki Pangea kıtasında ilk dinozorlar yürümeye başladı. Aynı günlerde gölgelerde yaşayan ilk küçük, sıcakkanlı memeli atalarımız da sahnedeydi.',
    scientificNote: 'Dinozorlar Dünya’da yaklaşık 165 milyon yıl—kozmik takvimde 4 günden fazla—hüküm sürdü.',
  },
  {
    id: 'first-flowers',
    month: 12,
    day: 28,
    hour: 10,
    minute: 0,
    title: 'İlk Çiçeklerin Açışı',
    shortTitle: 'İlk Çiçekler',
    eraId: 'ancient-earth',
    yearsAgoLabel: '130 Milyon Yıl Önce',
    summary: 'Kıtalar renklenmeye başladı; çiçekli bitkiler ve arılar birlikte evrimleşti.',
    detail:
      '28 Aralık sabahında Dünya’nın manzarası sonsuza dek güzelleşti. İlk çiçekli bitkiler açtı, polen taşıyan böceklerle eşsiz bir ortaklık kurdu ve gezegeni renklerle, kokularla donattı.',
    scientificNote: 'Aynı dönemde ilk tüylü dinozorlar ve erken kuşlar gökyüzünde süzülüyordu.',
  },
  {
    id: 'chicxulub-impact',
    month: 12,
    day: 30,
    hour: 6,
    minute: 24,
    title: 'Chicxulub Asteroiti ve Memelilerin Çağı',
    shortTitle: 'Dinozorlara Veda',
    eraId: 'ancient-earth',
    yearsAgoLabel: '66 Milyon Yıl Önce',
    summary: 'Yucatán’a çarpan dev asteroit dinozor çağını kapatıp memelilere yol açtı.',
    detail:
      '30 Aralık sabah saat 06:24’te yaklaşık 10 kilometre çapında bir göktaşı Dünya’ya çarptı. Kuşlar dışındaki tüm dinozorlar yok olurken, hayatta kalan küçük memeliler hızla çeşitlenerek kıtalara yayıldı.',
    scientificNote: 'Bu dramatik sabah yaşanmasaydı, primatların ve insanlığın evrimleşme şansı belki de hiç doğmayacaktı.',
  },
  {
    id: 'primates-dawn',
    month: 12,
    day: 30,
    hour: 15,
    minute: 0,
    title: 'İlk Primatların Ortaya Çıkışı',
    shortTitle: 'İlk Primatlar',
    eraId: 'ancient-earth',
    yearsAgoLabel: '55 Milyon Yıl Önce',
    summary: 'Tropikal ormanların ağaç tepelerinde ilk primatlar yaşamaya başladı.',
    detail:
      '30 Aralık öğleden sonra, sıcak ve yemyeşil ormanlarda kavrayıcı ellere ve derinlik algısına sahip ilk primatlar evrimleşti.',
    scientificNote: 'Görsel keskinlik ve sosyal bağlar bu dönemde temel özellikler haline geldi.',
  },
  {
    id: 'hominids-appear',
    month: 12,
    day: 31,
    hour: 20,
    minute: 15,
    title: 'İki Ayak Üzerinde İlk Adımlar',
    shortTitle: 'İlk İnsansılar',
    eraId: 'human-moment',
    yearsAgoLabel: '6 Milyon Yıl Önce',
    summary: 'Afrika savanlarında ilk insansı atalarımız doğrulup yürümeye başladı.',
    detail:
      'Kozmik yılın son akşamında saat 20:15’i gösterirken eller serbest kaldı, ufka bakış değişti. Afrika’nın değişen ikliminde iki ayak üzerinde yürüyen ilk atalarımız ortaya çıktı.',
    scientificNote: 'Australopithecus ve erken taş aletlerin hikâyesi yılın son 3 saatine sığar.',
  },
  {
    id: 'control-of-fire',
    month: 12,
    day: 31,
    hour: 23,
    minute: 22,
    title: 'Ateşin Kontrol Altına Alınması',
    shortTitle: 'Ateşin Keşfi',
    eraId: 'human-moment',
    yearsAgoLabel: '1 Milyon Yıl Önce',
    summary: 'Geceyi aydınlatan ilk kamp ateşleri etrafında topluluklar kuruldu.',
    detail:
      'Gece yarısına yalnızca 38 dakika kala atalarımız ateşi evcilleştirdi. Pişirilmiş yiyecekler beynin büyümesini destekledi; ateşin sıcak ışığı hikâyelerin ve paylaşımın ilk sahnesi oldu.',
    scientificNote: 'Ateş, insanın doğaya uyum sağlama biçimini kökten değiştiren ilk büyük teknolojidir.',
  },
  {
    id: 'homo-sapiens',
    month: 12,
    day: 31,
    hour: 23,
    minute: 52,
    title: 'Homo Sapiens’in Doğuşu',
    shortTitle: 'Modern İnsan',
    eraId: 'human-moment',
    yearsAgoLabel: '300 Bin Yıl Önce',
    summary: 'Yılın bitimine 8 dakika kala modern insan Afrika’da sahneye çıktı.',
    detail:
      'Saat 23:52. Koca bir kozmik yılın ardından anatomik olarak modern insanlar ortaya çıktı. Dil, sembolik düşünce, müzik ve yıldızlara bakıp merak etme duygusu bu son dakikalarda filizlendi.',
    scientificNote: 'Göbeklitepe’den Ay’a inişe kadar bildiğimiz her şey henüz başlamamıştı bile.',
  },
  {
    id: 'cave-art',
    month: 12,
    day: 31,
    hour: 23,
    minute: 58,
    second: 25,
    title: 'İlk Mağara Sanatı ve Müzik',
    shortTitle: 'İlk Sanat',
    eraId: 'human-moment',
    yearsAgoLabel: '42 Bin Yıl Önce',
    summary: 'İnsanlar mağara duvarlarına hayallerini çizdi ve kemik flütler çaldı.',
    detail:
      'Gece yarısına iki dakikadan az kala insanlık yalnızca hayatta kalmakla yetinmeyip güzelliği ve anlamı kaydetmeye başladı.',
    scientificNote: 'Bilinen en eski müzik aletleri ve el izi resimleri bu kozmik dakikaya aittir.',
  },
  {
    id: 'agriculture-gobeklitepe',
    month: 12,
    day: 31,
    hour: 23,
    minute: 59,
    second: 33,
    title: 'Tarım Devrimi ve Göbeklitepe',
    shortTitle: 'Tarım ve Medeniyet',
    eraId: 'human-moment',
    yearsAgoLabel: '12 Bin Yıl Önce',
    summary: 'Son 27 saniyede yerleşik yaşam, tarım ve ilk anıtsal yapılar doğdu.',
    detail:
      'Saat 23:59:33. Anadolu’da Göbeklitepe’nin taş sütunları yükseliyor, Bereketli Hilal’de ilk buğday taneleri toprağa ekiliyordu. İnsanlık göçebe çağdan yerleşik uygarlığa geçti.',
    scientificNote: 'Tüm tarım tarihi kozmik bir yılın yarım dakikasından bile kısadır.',
  },
  {
    id: 'invention-of-writing',
    month: 12,
    day: 31,
    hour: 23,
    minute: 59,
    second: 48,
    title: 'Yazının İcadı ve Kayıtlı Tarih',
    shortTitle: 'Yazının İcadı',
    eraId: 'human-moment',
    yearsAgoLabel: '5.200 Yıl Önce',
    summary: 'Gece yarısına 12 saniye kala insanlık hafızasını kil tabletlere işledi.',
    detail:
      'Saat 23:59:48. Sümer çivi yazısı ve Mısır hiyeroglifleriyle insan düşüncesi zamanı aşmayı başardı. Piramitler, antik filozoflar, imparatorluklar bu son on saniyede yaşandı.',
    scientificNote: 'Yazının icadından bugüne kadar geçen tüm tarih yalnızca 12 kozmik saniyedir.',
  },
  {
    id: 'modern-science',
    month: 12,
    day: 31,
    hour: 23,
    minute: 59,
    second: 59,
    title: 'Modern Bilim, Uzay Çağı ve Şimdiki An',
    shortTitle: 'Bugün',
    eraId: 'human-moment',
    yearsAgoLabel: 'Son 438 Yıl',
    summary: 'Kozmik yılın son tek saniyesi: Teleskop, elektrik, uzay yolculuğu ve biz.',
    detail:
      'Saat 23:59:59. Galileo’nun gökyüzüne çevirdiği ilk teleskoptan Voyager’ın yıldızlararası yolculuğuna, internetten senin doğum gününe kadar her şey bu son tek saniyenin içinde gerçekleşti.',
    scientificNote: 'Bir insan ömrü (~80 yıl), Kozmik Yıl’da yalnızca 0.18 saniye—bir göz kırpımı kadar sürer.',
  },
];

export const FEATURED_PRESETS: FeaturedPreset[] = [
  {
    label: '1 Ocak · 00:14',
    date: '1996-01-01',
    time: '00:14',
    caption: 'Evrenin ilk serbest ışığı',
  },
  {
    label: '13 Mart · 09:00',
    date: '1994-03-13',
    time: '09:00',
    caption: 'Samanyolu’nun doğuşu',
  },
  {
    label: '1 Eylül · 12:00',
    date: '1998-09-01',
    time: '12:00',
    caption: 'Güneş’in tutuştuğu gün',
  },
  {
    label: '29 Ekim · 09:00',
    date: '1992-10-29',
    time: '09:00',
    caption: 'Gökyüzünün maviye dönüşü',
  },
  {
    label: '30 Aralık · 06:24',
    date: '1999-12-30',
    time: '06:24',
    caption: 'Dinozorlara veda sabahı',
  },
  {
    label: '31 Aralık · 23:52',
    date: '2000-12-31',
    time: '23:52',
    caption: 'İnsanlığın şafağı',
  },
];
