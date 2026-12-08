import Link from "next/link";
import { GalleryClient } from "@/components/GalleryClient";
import { SiteFooter, SubpageHero } from "@/components/SiteChrome";
import { galleryItems } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Okul Galerisi — Bahçe, Sınıflar ve Atölyeler",
  description:
    "Kestane Çocuk Evi Beylikdüzü'nün bahçesi, sınıfları, sanat atölyesi ve oyun alanlarından fotoğraflar.",
  path: "/galeri",
  keywords: ["beylikdüzü anaokulu fotoğrafları", "kestane çocuk evi galeri", "bahçeli kreş sınıfları"],
});

export default function GaleriPage() {
  return (
    <>
      <SubpageHero
        title="Okulumuzdan kareler"
        lead="Bahçemiz, gün ışığı alan ahşap sınıflarımız ve atölye köşelerimizden örnek görüntüler."
        tag="Sanal tur"
        art="gallery"
        breadcrumbs={[
          { name: "Ana Sayfa", path: "/" },
          { name: "Galeri", path: "/galeri" },
        ]}
      />

      <main>
        <section className="band">
          <div className="wrap">
            <GalleryClient items={galleryItems} />
            <p className="photoNote mute" style={{ marginTop: 20 }}>
              Not: Demo görsellerdir; okulun kendi fotoğraf ve kısa tanıtım videosu ile değiştirilir.
            </p>
          </div>
        </section>

        <section className="band" style={{ background: "var(--tint)" }}>
          <div className="wrap twoGrid" style={{ alignItems: "center" }}>
            <div>
              <h2>1 dakikalık okul tanıtım videosu</h2>
              <p className="lead mute" style={{ marginTop: 12 }}>
                Okulunuzun bahçe, sınıf ve mutfak turunu içeren kısa YouTube veya Instagram Reels videosu bu alana yerleştirilebilir.
              </p>
              <Link className="btn b" href="/iletisim#gorusme" style={{ marginTop: 12 }}>
                Okulu canlı görmek için randevu al
              </Link>
            </div>
            <div className="card" style={{ textAlign: "center", paddingBlock: 48 }}>
              <p style={{ fontSize: 18, fontWeight: 800, marginBottom: 6 }}>Tanıtım Videosu Alanı (Demo)</p>
              <p className="mute" style={{ margin: 0 }}>Okulun kendi tanıtım videosu buraya gömülür.</p>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
