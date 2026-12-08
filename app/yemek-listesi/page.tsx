import Link from "next/link";
import { Icon } from "@/components/Doodle";
import { SiteFooter, SubpageHero } from "@/components/SiteChrome";
import { WeeklyMenu } from "@/components/WeeklyMenu";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Haftalık Yemek Listesi ve Beslenme İlkeleri",
  description:
    "Kestane Çocuk Evi diyetisyen onaylı haftalık anaokulu menüsü. Kendi mutfağımızda pişen yemekler, alerji yönetimi ve şekersiz beslenme.",
  path: "/yemek-listesi",
  keywords: ["anaokulu yemek listesi", "diyetisyen onaylı kreş menüsü", "şekersiz anaokulu beslenmesi"],
});

export default function YemekListesiPage() {
  return (
    <>
      <SubpageHero
        title="Kendi mutfağımızda pişen yemekler"
        lead="Diyetisyen onaylı aylık beslenme planı uyguluyoruz. Hazır gıda, paketli atıştırmalık ve şekerli içecek yok."
        tag="Taze & Ev Yapımı"
        art="food"
        breadcrumbs={[
          { name: "Ana Sayfa", path: "/" },
          { name: "Yemek Listesi", path: "/yemek-listesi" },
        ]}
      />

      <main>
        <section className="band">
          <div className="wrap menuGrid">
            <div>
              <h2>Bu haftanın menüsü</h2>
              <p className="lead mute" style={{ marginTop: 16 }}>
                Günde 3 öğün (sabah kahvaltısı, öğle yemeği ve ikindi kahvaltısı) okul ücretine dahildir.
              </p>
              <p className="mute" style={{ fontSize: 15 }}>
                Alerjisi veya özel beslenme ihtiyacı olan çocuklara mutfağımızda ayrı tabak hazırlanır. Güncel menü her cuma velilere gönderilir.
              </p>
              <div className="menuSketch" aria-hidden="true">
                <div className="menuSketchIcons">
                  <Icon name="cup" color="#ffb000" seed={611} />
                  <Icon name="bowl" color="#2340f0" seed={612} />
                  <Icon name="apple" color="#1fbf63" seed={613} />
                </div>
                <span className="hand" style={{ fontSize: 17, color: "var(--ink)" }}>Şeker ve hazır gıda yok</span>
              </div>
              <Link className="moreLink" href="/ucretler">
                Ücretlere nelerin dahil olduğunu görün →
              </Link>
            </div>
            <WeeklyMenu />
          </div>
        </section>

        <section className="band" style={{ background: "var(--tint)" }}>
          <div className="wrap cardGrid">
            <article className="card">
              <h3>Alerji ve hassasiyet takibi</h3>
              <p className="mute">Kayıt sırasında alınan sağlık formuna göre süt, yumurta, kuruyemiş veya glüten hassasiyeti olan çocuklar için alternatif menü uygulanır.</p>
            </article>
            <article className="card">
              <h3>Mevsimsel malzeme</h3>
              <p className="mute">Sebze ve meyveler mevsiminde tedarik edilir; yemeklerde yalnızca zeytinyağı ve tereyağı kullanılır.</p>
            </article>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
