import Link from "next/link";
import { SiteFooter, SubpageHero } from "@/components/SiteChrome";
import { fees, serviceAreas } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "2026–2027 Eğitim Yılı Ücretleri ve Kayıt",
  description:
    "Kestane Çocuk Evi Beylikdüzü 2026–2027 tam gün ve yarım gün anaokulu ücretleri, kardeş indirimi, kayıt materyali ve servis bilgisi.",
  path: "/ucretler",
  keywords: ["beylikdüzü anaokulu ücretleri 2026", "beylikdüzü kreş fiyatları", "kestane çocuk evi kayıt"],
});

export default function UcretlerPage() {
  return (
    <>
      <SubpageHero
        title="2026–2027 eğitim yılı ücretleri"
        lead="Tüm öğünler, kırtasiye malzemeleri ve İngilizce oyun saati aylık ücrete dahildir; yıl içinde sürpriz ek ücret çıkmaz."
        tag="Şeffaf fiyat"
        art="fees"
        breadcrumbs={[
          { name: "Ana Sayfa", path: "/" },
          { name: "Ücretler", path: "/ucretler" },
        ]}
      />

      <main>
        <section className="band">
          <div className="wrap twoGrid">
            <div className="pinkBox">
              <h2>Aylık ve yıllık kalemler</h2>
              <p className="mute" style={{ marginTop: 12 }}>
                2026–2027 dönemi geçerli ücretleridir.
              </p>
              <div>
                {fees.map(([a, b, p]) => (
                  <div className="fee" key={a}>
                    <b>{a}</b>
                    <span className="p">{p}</span>
                    <small>{b}</small>
                  </div>
                ))}
              </div>
              <p className="mute" style={{ fontSize: 15, margin: "16px 0 0" }}>
                Kardeş indirimi %10 uygulanır. Kayıtta bir aylık ücret depozito alınır ve son aydan düşülür.
              </p>
            </div>

            <div style={{ display: "grid", gap: 20, alignContent: "start" }}>
              <article className="card">
                <h3>Ücrete neler dahil?</h3>
                <ul style={{ margin: "10px 0 0", paddingLeft: 18 }}>
                  <li>Sabah kahvaltısı, öğle yemeği ve ikindi kahvaltısı</li>
                  <li>Atölye, sanat ve kırtasiye malzemeleri</li>
                  <li>Günlük İngilizce oyun saati</li>
                  <li>Veli iletişim uygulaması ve günlük fotoğraf paylaşımı</li>
                </ul>
              </article>
              <article className="card">
                <h3>Beylikdüzü servis ağı</h3>
                <p className="mute">
                  {serviceAreas.join(", ")} bölgelerine hostesli servis hizmetimiz vardır. Ücreti mesafeye göre aylık 3.500–5.000 ₺ arasındadır.
                </p>
                <Link className="moreLink" href="/sss">
                  Kayıt ve hastalık iadesi hakkında sorular →
                </Link>
              </article>
              <div>
                <Link className="btn b" href="/iletisim#gorusme">
                  Ön görüşme ve kayıt randevusu al
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
