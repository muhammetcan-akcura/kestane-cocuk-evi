import type { Metadata } from "next";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://kestanecocukevi.com").replace(/\/$/, "");
export const SITE_NAME = "Kestane Çocuk Evi";
export const SITE_TAGLINE = "Beylikdüzü'nde bahçeli, küçük gruplu bir anaokulu";
export const SITE_DESCRIPTION =
  "Beylikdüzü'nde 18 ay – 6 yaş arası çocuklar için bahçeli, küçük gruplu anaokulu ve kreş. En fazla 12 kişilik sınıflar, kendi mutfağımızda pişen yemekler.";

export const SCHOOL_INFO = {
  name: SITE_NAME,
  legalName: "Kestane Çocuk Evi Anaokulu",
  phone: "+902125550142",
  phoneDisplay: "0212 555 01 42",
  whatsapp: "https://wa.me/905555550142",
  whatsappDisplay: "0555 555 01 42",
  email: "merhaba@kestanecocukevi.com",
  streetAddress: "Barış Mah. Eğitim Sk. No: 14",
  addressLocality: "Beylikdüzü",
  addressRegion: "İstanbul",
  postalCode: "34520",
  addressCountry: "TR",
  openingHours: "Mo-Fr 07:30-18:30",
  geo: {
    latitude: 41.0018,
    longitude: 28.6419,
  },
};

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
};

/** Tüm sayfalar için tutarlı canonical, OpenGraph ve Twitter metadata üretir. */
export function buildMetadata({ title, description, path, keywords, noIndex }: PageMetaInput): Metadata {
  const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;
  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "website",
      locale: "tr_TR",
      url,
      siteName: SITE_NAME,
      title,
      description,
      images: [
        {
          url: "/img/bahce.jpg",
          width: 1200,
          height: 800,
          alt: `${SITE_NAME} — ${title}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/img/bahce.jpg"],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
  };
}

export function getSchoolSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Preschool", "ChildCare", "LocalBusiness"],
    "@id": `${SITE_URL}/#school`,
    name: SCHOOL_INFO.name,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    telephone: SCHOOL_INFO.phone,
    email: SCHOOL_INFO.email,
    image: `${SITE_URL}/img/bahce.jpg`,
    priceRange: "₺₺₺",
    address: {
      "@type": "PostalAddress",
      streetAddress: SCHOOL_INFO.streetAddress,
      addressLocality: SCHOOL_INFO.addressLocality,
      addressRegion: SCHOOL_INFO.addressRegion,
      postalCode: SCHOOL_INFO.postalCode,
      addressCountry: SCHOOL_INFO.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SCHOOL_INFO.geo.latitude,
      longitude: SCHOOL_INFO.geo.longitude,
    },
    areaServed: [
      "Beylikdüzü",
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
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "07:30",
        closes: "18:30",
      },
    ],
  };
}

export function getFaqSchema(items: readonly [string, string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    })),
  };
}

export function getBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.path === "/" ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}
