import type { IconName } from "./doodle";

// Örnek içerik: okul adı, iletişim, fiyat ve menü gerçek bir kreşe göre değiştirilmeli.

export const iconColors = ["#2340f0", "#ff7ab3", "#1fbf63", "#ffb000"];

export const plan: [string, IconName, string, string][] = [
  ["07:30", "sun", "Karşılama ve serbest oyun", "Çocuk, sınıf kapısında kendi öğretmenine teslim edilir."],
  ["09:00", "cup", "Kahvaltı", "Herkes kendi tabağını hazırlamayı öğrenir."],
  ["09:45", "circle", "Sabah çemberi", "Sohbet, takvim, hava durumu ve günün planı."],
  ["10:15", "brush", "Atölye", "Güne göre resim, müzik, drama, mutfak ya da bilim."],
  ["11:15", "ball", "Bahçe saati", "Yağmurda da dışarıdayız; yedek kıyafet okulda durur."],
  ["12:15", "bowl", "Öğle yemeği", ""],
  ["13:00", "moon", "Uyku ve dinlenme", "Her çocuğun kendi yatağı ve nevresimi var."],
  ["15:00", "apple", "İkindi kahvaltısı", ""],
  ["15:30", "bubble", "İngilizce oyun saati", "Şarkı ve oyunla, ders gibi değil."],
  ["16:30", "book", "Kitap köşesi ve bahçe", ""],
  ["17:30", "home", "Teslim", "18:30'a kadar, kartlı teslimle."],
];

export type Group = { name: string; age: string; cm: number; color: string; text: string; items: string[] };

export const groups: Group[] = [
  { name: "Tomurcuklar", age: "18–30 ay", cm: 86, color: "#ffffff", text: "Evden ilk kez ayrılan çocuklar için. Uyum haftası veliyle birlikte geçer.", items: ["Tuvalet eğitimine destek", "Sabah ve öğle uykusu", "Duyusal oyun köşesi"] },
  { name: "Filizler", age: "2,5–3,5 yaş", cm: 95, color: "#ff7ab3", text: "Konuşmanın hızlandığı yaş: şarkılar, parmak oyunları, ilk arkadaşlıklar.", items: ["Kendi kendine yemek", "Müzik ve ritim", "Kum ve su oyunu"] },
  { name: "Fidanlar", age: "3,5–4,5 yaş", cm: 103, color: "#2340f0", text: "Sorusu bitmeyenler. Merak edileni küçük projelerle birlikte araştırıyoruz.", items: ["Haftalık proje", "Mutfak atölyesi", "Bahçede ekim ve hasat"] },
  { name: "Kestaneler", age: "4,5–6 yaş", cm: 110, color: "#151845", text: "İlkokula hazırlık: dikkat, sıra bekleme, kalem tutma, derdini anlatma.", items: ["Okula hazırlık programı", "Müze ve kütüphane gezileri", "Satranç ve drama"] },
];

export const menuLabels = ["Gün", "Kahvaltı", "Öğle", "İkindi"];
export const food: string[][] = [
  ["Pazartesi", "Haşlanmış yumurta, beyaz peynir, domates, tam buğday ekmek", "Mercimek çorbası, tavuklu sebze sote, bulgur pilavı", "Elmalı kek, süt"],
  ["Salı", "Menemen, zeytin, salatalık", "Kıymalı ıspanak, yoğurt, makarna", "Mevsim meyvesi, galeta"],
  ["Çarşamba", "Yulaf lapası, muz, tarçın", "Ezogelin çorbası, fırında köfte, patates püresi", "Ayran, peynirli poğaça"],
  ["Perşembe", "Kaşarlı tost, havuç dilimleri", "Zeytinyağlı taze fasulye, pirinç pilavı, cacık", "Sütlaç"],
  ["Cuma", "Peynir, ceviz, pekmez, ekmek", "Fırında balık, mevsim salatası, bulgur", "Ev yapımı kurabiye, ıhlamur"],
];

export const safety: [string, string][] = [
  ["Kartlı teslim", "Çocuk yalnızca listede kayıtlı ve kartı olan kişiye teslim edilir."],
  ["Tek kapılı giriş", "Bina girişi görevli kontrolünde, bahçenin dört yanı çitli."],
  ["İlk yardım", "Tüm personel ilk yardım eğitimli; sertifikalar her yıl yenilenir."],
  ["Günlük bildirim", "Yemek, uyku ve günden fotoğraflar her akşam veli uygulamasında."],
  ["Ateş takibi", "38 °C üstünde veli aranır, çocuk revirde dinlenir."],
];

export const fees: [string, string, string][] = [
  ["Tam gün", "07:30–18:30, tüm öğünler", "24.500 ₺"],
  ["Yarım gün", "08:30–13:00, kahvaltı ve öğle", "16.000 ₺"],
  ["Kayıt ve materyal", "Yılda bir kez", "6.500 ₺"],
];

export const faq: [string, string][] = [
  ["Uyum süreci nasıl ilerliyor?", "İlk hafta veliyle birlikte kısa sürelerle gelinir, süre her gün biraz uzar. Çoğu çocuk iki haftada tam güne geçer; acele etmiyoruz."],
  ["Tuvalet eğitimi tamamlanmamış çocuk alıyor musunuz?", "Evet. Tomurcuklar ve Filizler gruplarında tuvalet eğitimini ailenin yöntemiyle birlikte sürdürüyoruz."],
  ["Servis var mı?", "Adnan Kahveci, Barış, Büyükşehir, Cumhuriyet, Gürpınar, Kavaklı, Yakuplu ve Beykent mahallelerine hostesli servisimiz var. Ücreti mesafeye göre aylık 3.500–5.000 ₺."],
  ["Yazın açık mısınız?", "Temmuz ve ağustosta yaz okulu var: daha çok bahçe, su oyunu ve gezi. Ağustosun son iki haftası kapalıyız."],
  ["Çocuğum hastalanırsa ücret düşüyor mu?", "Aylık ücret sabit. Bir ayın tamamı raporla gelinmezse yemek ücreti iade edilir."],
];

export const serviceAreas = [
  "Adnan Kahveci",
  "Barış Mahallesi",
  "Büyükşehir",
  "Cumhuriyet",
  "Dereağzı",
  "Gürpınar",
  "Kavaklı",
  "Marmara",
  "Yakuplu",
  "Beykent",
];

export type Review = {
  parent: string;
  neighborhood: string;
  childGroup: string;
  rating: number;
  text: string;
};

export const reviews: Review[] = [
  {
    parent: "Selin Y.",
    neighborhood: "Adnan Kahveci",
    childGroup: "Filizler Grubu Velisi",
    rating: 5,
    text: "Oğlum ilk haftadan itibaren okula koşarak gidiyor. Küçük sınıf mevcudu ve her gün bahçede olmaları bizim için en büyük tercih sebebi oldu.",
  },
  {
    parent: "Mert & Deniz K.",
    neighborhood: "Barış Mahallesi",
    childGroup: "Tomurcuklar Grubu Velisi",
    rating: 5,
    text: "18 aylık kızımızı verirken çok tedirgindik ama uyum haftasındaki sabırları bizi çok rahatlattı. Mutfakta paketli hiçbir ürün kullanılmaması harika.",
  },
  {
    parent: "Ayşe T.",
    neighborhood: "Yakuplu",
    childGroup: "Kestaneler Grubu Velisi",
    rating: 5,
    text: "Hostesli servis kapıdan alıp bırakıyor, akşamları gelen günlük notlar ve fotoğraflarla gününün nasıl geçtiğini anında görebiliyoruz.",
  },
];

export type TeamMember = {
  name: string;
  role: string;
  experience: string;
  education: string;
  bio: string;
  color: string;
  image: string;
  imageAlt: string;
  badge: string;
  tags: string[];
  linkLabel: string;
  linkHref: string;
};

export const team: TeamMember[] = [
  {
    name: "Zeynep Demir (Demo)",
    role: "Kurucu & Okul Müdürü",
    experience: "14 yıl deneyim",
    education: "İstanbul Üni. Okul Öncesi Öğretmenliği",
    bio: "Çocukların kendini güvende ve özgür hissettiği, doğayla temas eden bir erken çocukluk ortamı kurma hedefiyle okulumuzu yönetiyor.",
    color: "#2340f0",
    image: "/img/bahce.jpg",
    imageAlt: "Okul bahçesinde doğayla iç içe etkinlik alanı",
    badge: "Kurucu Müdür",
    tags: ["Eğitim Liderliği", "Veli İletişimi", "İlk Yardım"],
    linkLabel: "Eğitim yaklaşımımız →",
    linkHref: "/hakkimizda",
  },
  {
    name: "Elif Kaya (Demo)",
    role: "Tomurcuklar & Filizler Öğretmeni",
    experience: "8 yıl deneyim",
    education: "Marmara Üni. Çocuk Gelişimi",
    bio: "18–36 ay dönemindeki güvenli bağlanma, duyusal oyun ve zorlamasız tuvalet eğitimi süreçlerinde ailelerle birebir çalışıyor.",
    color: "#ff7ab3",
    image: "/img/oyun.jpg",
    imageAlt: "Sınıfta çocuklarla blok oyunu oynayan öğretmen",
    badge: "Tomurcuklar · 18–30 ay",
    tags: ["Güvenli Bağlanma", "Duyusal Oyun", "Tuvalet Desteği"],
    linkLabel: "Tomurcuklar & Filizler grubu →",
    linkHref: "/gruplar",
  },
  {
    name: "Canan Yılmaz (Demo)",
    role: "Fidanlar & Kestaneler Öğretmeni",
    experience: "10 yıl deneyim",
    education: "Gazi Üni. Okul Öncesi Eğitimi",
    bio: "Proje tabanlı öğrenme, bahçede ekim-hasat atölyeleri ve ilkokula hazırlık programlarını yürütüyor.",
    color: "#1fbf63",
    image: "/img/sinif.jpg",
    imageAlt: "Fidanlar sınıfı ahşap masa ve okuma köşesi",
    badge: "Fidanlar · 3,5–6 yaş",
    tags: ["Proje Tabanlı Eğitim", "Okula Hazırlık", "Doğa Atölyesi"],
    linkLabel: "Sınıf galerisini gör →",
    linkHref: "/galeri",
  },
  {
    name: "Uzm. Psk. Emre Aksoy (Demo)",
    role: "Okul Psikoloğu & Veli Danışmanı",
    experience: "7 yıl deneyim",
    education: "Boğaziçi Üni. Psikoloji",
    bio: "Uyum süreci gözlemleri, gelişim takibi ve aylık bireysel veli görüşmelerine rehberlik ediyor.",
    color: "#ffd21f",
    image: "/img/boya.jpg",
    imageAlt: "Atölyede parmak boyası yapan çocuk",
    badge: "Rehberlik & Uyum",
    tags: ["Uyum Süreci", "Gelişim Takibi", "Veli Danışmanlığı"],
    linkLabel: "Uyum süreci hakkında SSS →",
    linkHref: "/sss",
  },
];

export type GalleryItem = {
  src: string;
  alt: string;
  caption: string;
  category: "Bahçe" | "Sınıflar" | "Atölye" | "Ortak Alan";
};

export const galleryItems: GalleryItem[] = [
  {
    src: "/img/bahce.jpg",
    alt: "Bahçede mavi sulama kabıyla bitkileri sulayan bir kız çocuğu",
    caption: "Bahçe saati & bitki bakımı",
    category: "Bahçe",
  },
  {
    src: "/img/sinif.jpg",
    alt: "Ahşap masaları, renkli pufları ve okuma köşesi olan aydınlık bir sınıf",
    caption: "Fidanlar sınıfı",
    category: "Sınıflar",
  },
  {
    src: "/img/masa.jpg",
    alt: "Küçük masalarda oturan çocuklar, sabah çemberi",
    caption: "Sabah çemberi & kahvaltı",
    category: "Sınıflar",
  },
  {
    src: "/img/oyun.jpg",
    alt: "Mor halıda bloklarla oynayan çocuklar ve öğretmenleri",
    caption: "Serbest oyun alanı",
    category: "Ortak Alan",
  },
  {
    src: "/img/boya.jpg",
    alt: "Elleri boyalı bir çocuk kâğıda parmak boyası yapıyor",
    caption: "Sanat ve parmak boyası atölyesi",
    category: "Atölye",
  },
  {
    src: "/img/resimler.jpg",
    alt: "Duvara asılmış gökkuşağı, güneş ve kalp çizimleri",
    caption: "Koridor sergi duvarımız",
    category: "Ortak Alan",
  },
];

export type NeighborhoodPage = {
  slug: string;
  name: string;
  title: string;
  distance: string;
  description: string;
};

export const neighborhoods: NeighborhoodPage[] = [
  {
    slug: "adnan-kahveci-anaokulu",
    name: "Adnan Kahveci",
    title: "Adnan Kahveci Mahallesi Anaokulu ve Kreş",
    distance: "Araçla 6 dk · Hostesli servis güzergahı",
    description:
      "Adnan Kahveci Mahallesi'nden Kestane Çocuk Evi'ne dakikalar içinde ulaşın. 18 ay – 6 yaş küçük gruplu sınıflar, bahçe ve hostesli servis.",
  },
  {
    slug: "baris-mahallesi-anaokulu",
    name: "Barış Mahallesi",
    title: "Barış Mahallesi Bahçeli Anaokulu ve Kreş",
    distance: "Okul lokasyonu · Yürüme mesafesi",
    description:
      "Beylikdüzü Barış Mahallesi'nde, Yaşam Vadisi'ne komşu bahçeli anaokulumuzda en fazla 12 kişilik gruplarla güvenli eğitim.",
  },
  {
    slug: "yakuplu-kres",
    name: "Yakuplu",
    title: "Yakuplu Yakını Anaokulu ve Kreş",
    distance: "Araçla 8 dk · Hostesli servis güzergahı",
    description:
      "Yakuplu'dan her sabah hostesli servisle ulaşım imkanı. Kendi mutfağında pişen yemekler ve doğayla iç içe bahçe.",
  },
  {
    slug: "beykent-anaokulu",
    name: "Beykent",
    title: "Beykent Anaokulu ve Kreş Seçeneği",
    distance: "Araçla 7 dk · Hostesli servis güzergahı",
    description:
      "Beykent bölgesindeki aileler için küçük gruplu, iki öğretmenli sınıflar ve şeffaf veli iletişimi sunan anaokulu.",
  },
  {
    slug: "gurpinar-anaokulu",
    name: "Gürpınar",
    title: "Gürpınar Yakını Bahçeli Anaokulu",
    distance: "Araçla 9 dk · Hostesli servis güzergahı",
    description:
      "Gürpınar'dan kolay ulaşım ve servis imkanı ile 18 ay – 6 yaş arası çocuklar için oyun temelli okul öncesi eğitim.",
  },
  {
    slug: "kavakli-kres",
    name: "Kavaklı",
    title: "Kavaklı Mahallesi Anaokulu ve Kreş",
    distance: "Araçla 8 dk · Hostesli servis güzergahı",
    description:
      "Kavaklı bölgesinden ön görüşmeye bekleriz. Zorlamasız uyum süreci, İngilizce oyun saati ve ev yapımı öğünler.",
  },
  {
    slug: "buyuksehir-anaokulu",
    name: "Büyükşehir",
    title: "Büyükşehir Mahallesi Anaokulu ve Kreş",
    distance: "Araçla 5 dk · Metrobüs & Yaşam Vadisi yanı",
    description:
      "Beylikdüzü Büyükşehir Mahallesi'ne 5 dakika mesafede, bahçeli ve küçük gruplu Kestane Çocuk Evi.",
  },
  {
    slug: "cumhuriyet-anaokulu",
    name: "Cumhuriyet",
    title: "Cumhuriyet Mahallesi Anaokulu ve Kreş",
    distance: "Araçla 5 dk · Hostesli servis güzergahı",
    description:
      "Cumhuriyet Mahallesi'ndeki aileler için 07:30–18:30 saatleri arasında güvenli ve sıcak bir çocuk evi.",
  },
];

export type WorkshopItem = {
  title: string;
  tag: string;
  desc: string;
  icon: IconName;
  color: string;
  image: string;
  alt: string;
};

export const workshops: WorkshopItem[] = [
  {
    title: "Doğa & Bahçe Atölyesi",
    tag: "Her gün açık hava",
    desc: "Tohum ekimi, sulama, mevsim gözlemi ve toprakla serbest oyun.",
    icon: "ball",
    color: "#1fbf63",
    image: "/img/bahce.jpg",
    alt: "Bahçede bitkileri sulayan çocuk",
  },
  {
    title: "Sanat & Tasarım",
    tag: "Yaratıcı ifade",
    desc: "Parmak boyası, kil, kolaj ve geri dönüşüm malzemeleriyle özgün üretim.",
    icon: "brush",
    color: "#ff7ab3",
    image: "/img/boya.jpg",
    alt: "Parmak boyası yapan çocuk",
  },
  {
    title: "Duyusal & Blok Oyunları",
    tag: "El-göz koordinasyonu",
    desc: "Ahşap bloklar, denge ve parça-bütün ilişkisiyle problem çözme.",
    icon: "circle",
    color: "#2340f0",
    image: "/img/oyun.jpg",
    alt: "Halıda bloklarla oynayan çocuklar",
  },
  {
    title: "Kitap & Hikâye Saati",
    tag: "Erken okuryazarlık",
    desc: "Sessiz okuma köşesi, resimli kitap sohbetleri ve drama canlandırmaları.",
    icon: "book",
    color: "#ffb000",
    image: "/img/sinif.jpg",
    alt: "Aydınlık sınıf ve okuma köşesi",
  },
  {
    title: "Mutfak & Tat Keşfi",
    tag: "Kendi tabağım",
    desc: "Haftalık basit tariflerle ölçme, karıştırma ve sağlıklı tatları tanıma.",
    icon: "apple",
    color: "#1fbf63",
    image: "/img/masa.jpg",
    alt: "Masalarda oturan çocuklar",
  },
  {
    title: "İngilizce & Ritim",
    tag: "Oyunla dil",
    desc: "Şarkılar, Orff çalgıları ve günlük rutinlerle doğal İngilizce teması.",
    icon: "bubble",
    color: "#2340f0",
    image: "/img/resimler.jpg",
    alt: "Çocukların çizdiği renkli resimler",
  },
];

export type SchoolStat = {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  sub: string;
  color: string;
};

export const schoolStats: SchoolStat[] = [
  { value: 12, label: "Maks. Sınıf Mevcudu", sub: "Küçük ve sakin gruplar", color: "#ffd21f" },
  { value: 2, label: "Öğretmen / Sınıf", sub: "Her grupta ikili eşlik", color: "#ff7ab3" },
  { value: 3, label: "Ev Yapımı Öğün", sub: "Kendi mutfağımızda taze", color: "#3ee68a" },
  { value: 50, prefix: "%", label: "Bahçe & Açık Hava", sub: "Yağmurda da dışarıdayız", color: "#ffffff" },
];

export type EducationPillar = {
  title: string;
  desc: string;
  icon: IconName;
  color: string;
};

export const educationPillars: EducationPillar[] = [
  {
    title: "Oyun & Merak",
    desc: "Hazır çalışma kağıtları yerine çocuğun sorusundan doğan küçük projeler.",
    icon: "sun",
    color: "#ffb000",
  },
  {
    title: "Doğa & Hareket",
    desc: "Bahçede tırmanma, koşma, ekim yapma ve mevsimleri yaşayarak öğrenme.",
    icon: "ball",
    color: "#1fbf63",
  },
  {
    title: "İletişim & Drama",
    desc: "Duygusunu tanıma, sıra bekleme ve kendini zorlamadan ifade etme.",
    icon: "circle",
    color: "#ff7ab3",
  },
  {
    title: "Doğal İngilizce",
    desc: "Ezber yerine şarkı, oyun ve günlük sohbetlerle kulak dolgunluğu.",
    icon: "bubble",
    color: "#2340f0",
  },
];

/** Görüşme saatleri: bugünden sonraki 5 iş günü, günde iki saat. */
export const slotTimes = ["10:00", "11:00"];
export const fullSlots = new Set(["0-10:00", "2-11:00", "3-10:00"]);
const dn = ["Paz", "Pzt", "Sal", "Çar", "Per", "Cum", "Cmt"];
const mn = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];
export const dayName = (d: Date) => dn[d.getDay()];
export const dayDate = (d: Date) => `${d.getDate()} ${mn[d.getMonth()]}`;
export const slotLabel = (d: Date, t: string) => `${dayName(d)} ${dayDate(d)}, ${t}`;
export function nextWeekdays(count = 5) {
  const days: Date[] = [];
  const d0 = new Date();
  d0.setHours(12, 0, 0, 0);
  for (let i = 1; days.length < count; i++) {
    const d = new Date(d0);
    d.setDate(d0.getDate() + i);
    if (d.getDay() % 6) days.push(d);
  }
  return days;
}
