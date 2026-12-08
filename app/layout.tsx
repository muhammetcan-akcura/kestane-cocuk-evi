import type { Metadata } from "next";
import { Fredoka, Nunito, Shantell_Sans } from "next/font/google";
import { FloatingActions } from "@/components/FloatingActions";
import { ScrollAnimator } from "@/components/MotionKit";
import { VisitProvider } from "@/components/Visit";
import { getSchoolSchema, SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/seo";
import "./globals.css";

const display = Fredoka({ subsets: ["latin", "latin-ext"], weight: ["600", "700"], display: "swap", variable: "--font-display" });
const text = Nunito({ subsets: ["latin", "latin-ext"], weight: ["400", "600", "700"], display: "swap", variable: "--font-text" });
const hand = Shantell_Sans({ subsets: ["latin", "latin-ext"], weight: ["600"], display: "swap", variable: "--font-hand" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | ${SITE_TAGLINE}`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "kestane çocuk evi",
    "beylikdüzü anaokulu",
    "beylikdüzü kreş",
    "bahçeli anaokulu beylikdüzü",
    "adnan kahveci anaokulu",
    "yakuplu kreş",
    "beykent anaokulu",
    "18 ay kreş beylikdüzü",
    "küçük gruplu anaokulu istanbul",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "tr_TR",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} | ${SITE_TAGLINE}`,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/img/bahce.jpg",
        width: 1200,
        height: 800,
        alt: "Kestane Çocuk Evi Beylikdüzü bahçesi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | ${SITE_TAGLINE}`,
    description: SITE_DESCRIPTION,
    images: ["/img/bahce.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const schema = getSchoolSchema();
  return (
    <html lang="tr" className={`${display.variable} ${text.variable} ${hand.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <ScrollAnimator />
        <VisitProvider>
          {children}
          <FloatingActions />
        </VisitProvider>
      </body>
    </html>
  );
}
