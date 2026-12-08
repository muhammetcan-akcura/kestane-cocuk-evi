import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Doodle";
import { SiteFooter, SubpageHero } from "@/components/SiteChrome";
import { TrustBar } from "@/components/TrustBar";
import { iconColors, safety } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Hakkımızda — Beylikdüzü'nde Bahçeli Anaokulu",
  description:
    "Kestane Çocuk Evi'nin eğitim yaklaşımı, en fazla 12 kişilik sınıfları, doğayla iç içe bahçesi ve Beylikdüzü'ndeki güvenlik standartları hakkında bilgi alın.",
  path: "/hakkimizda",
  keywords: ["kestane çocuk evi hakkımızda", "beylikdüzü bahçeli anaokulu", "beylikdüzü küçük gruplu kreş"],
});

export default function HakkimizdaPage() {
  return (
    <>
      <SubpageHero
        title="Oyunla büyüyen, doğaya dokunan çocuklar"
        lead="Kestane Çocuk Evi, Beylikdüzü Barış Mahallesi'nde 18 ay – 6 yaş arası çocuklar için kurulmuş küçük gruplu bir anaokuludur."
        tag="2026–2027"
        art="about"
        breadcrumbs={[
          { name: "Ana Sayfa", path: "/" },
          { name: "Hakkımızda", path: "/hakkimizda" },
        ]}
      />

      <main>
        <TrustBar />
        <section className="band">
          <div className="wrap twoGrid">
            <div>
              <h2>Neden küçük gruplar?</h2>
              <p className="lead mute" style={{ marginTop: 16 }}>
                Her sınıfta en fazla 12 çocuk ve iki öğretmen bulunur. Bu sayede her çocuğun ritmi, merakı ve ihtiyacı yakından takip edilir.
              </p>
              <p>
                Kalabalık sınıflarda kaybolmayan, sözünü söyleyebilen ve kendi işini yapmayı deneyen çocuklar yetiştirmeyi hedefliyoruz. Öğretmenlerimiz yönlendiren değil, eşlik eden bir rol üstlenir.
              </p>
              <Link className="moreLink" href="/gruplar">
                Yaş gruplarımızı inceleyin →
              </Link>
            </div>
            <figure className="ph" style={{ aspectRatio: "4/3" }}>
              <Image
                src="/img/bahce.jpg"
                alt="Kestane Çocuk Evi bahçesinde bitkileri sulayan çocuk"
                fill
                sizes="(max-width: 760px) 100vw, 50vw"
                style={{ objectFit: "cover" }}
              />
              <figcaption className="hand">Bahçe saatimiz</figcaption>
            </figure>
          </div>
        </section>

        <section className="band" style={{ background: "var(--tint)" }}>
          <div className="wrap">
            <h2>Eğitim ilkelerimiz</h2>
            <div className="cardGrid" style={{ marginTop: 28 }}>
              <article className="card">
                <h3>Her gün açık hava</h3>
                <p className="mute">Yağmurda da dışarıdayız. Bahçe oyunları, toprakla uğraş ve serbest hareket günlük ritmin yarısını oluşturur.</p>
              </article>
              <article className="card">
                <h3>Kendi mutfağımız</h3>
                <p className="mute">Hazır gıda ve paketli ürün kullanmıyoruz. Yemekler her sabah taze malzemelerle okul mutfağında pişer.</p>
                <Link className="moreLink" href="/yemek-listesi">Haftalık menü →</Link>
              </article>
              <article className="card">
                <h3>Zorlamasız uyum süreci</h3>
                <p className="mute">İlk hafta veliyle birlikte kısa sürelerle başlanır; çocuk kendini güvende hissettikçe süre uzatılır.</p>
              </article>
              <article className="card">
                <h3>Şeffaf veli iletişimi</h3>
                <p className="mute">Günlük uyku, yemek ve etkinlik notları her akşam veli uygulamamız üzerinden paylaşılır.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="band">
          <div className="wrap twoGrid">
            <div>
              <h2>Güvenlik ve sağlık</h2>
              <p className="lead mute" style={{ marginTop: 12 }}>
                Çocukların güvenle keşfedebilmesi için bina ve bahçe standartlarımız düzenli denetlenir.
              </p>
              <ul className="checks">
                {safety.map(([a, b], i) => (
                  <li key={a}>
                    <Icon name="check" color={iconColors[i % 4]} seed={200 + i} />
                    <div>
                      <b>{a}.</b> <span className="mute">{b}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="pinkBox" style={{ alignSelf: "start" }}>
              <h2>Okulu yerinde görün</h2>
              <p style={{ marginTop: 14 }}>
                Hafta içi 10:00 ve 11:00 saatlerinde, çocuklar bahçedeyken 45 dakikalık ön görüşme yapıyoruz.
              </p>
              <Link className="btn b" href="/iletisim#gorusme" style={{ marginTop: 16 }}>
                Ön görüşme randevusu al
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
