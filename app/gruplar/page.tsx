import Link from "next/link";
import { Icon } from "@/components/Doodle";
import { SiteFooter, SubpageHero } from "@/components/SiteChrome";
import { groups, iconColors, plan } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Yaş Grupları ve Günlük Program (18 Ay – 6 Yaş)",
  description:
    "Tomurcuklar, Filizler, Fidanlar ve Kestaneler gruplarımızla 18 ay – 6 yaş arası çocukların gelişimine uygun eğitim ve günlük akış.",
  path: "/gruplar",
  keywords: ["18 ay kreş grubu", "anaokulu yaş grupları", "beylikdüzü okul öncesi eğitim programı"],
});

export default function GruplarPage() {
  return (
    <>
      <SubpageHero
        title="Dört grup, dört gelişim adımı"
        lead="Çocuklar yalnızca takvim yaşına göre değil, sosyal ve motor gelişimlerine göre yerleştirilir; yıl içinde grup geçişi yapılabilir."
        tag="Maks. 12 çocuk"
        art="groups"
        breadcrumbs={[
          { name: "Ana Sayfa", path: "/" },
          { name: "Yaş Grupları", path: "/gruplar" },
        ]}
      />

      <main>
        <section className="band yel">
          <div className="wrap">
            <h2>Sınıflarımız</h2>
            <div className="chart">
              {groups.map((g) => (
                <article key={g.name} className="grp">
                  <h3>{g.name}</h3>
                  <span className="age">{g.age}</span>
                  <p>{g.text}</p>
                  <ul>
                    {g.items.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="band">
          <div className="wrap dayGrid">
            <div className="sticky">
              <h2>Bir günümüz nasıl geçer?</h2>
              <p className="lead mute" style={{ marginTop: 16 }}>
                Her gün aynı ritimle ilerler. Çocuklar sırada ne olduğunu bildiği için kendini güvende hisseder.
              </p>
              <p className="mute" style={{ fontSize: 15 }}>
                Uyku saati 2–4 yaş grupları içindir. Büyük yaş grupları bu sürede kitap ve sessiz oyunlarla dinlenir.
              </p>
              <Link className="btn b" href="/iletisim#gorusme" style={{ marginTop: 16 }}>
                Görüşme talep et
              </Link>
            </div>
            <ol className="tl">
              {plan.map(([t, k, a, b], i) => (
                <li key={t}>
                  <Icon name={k} color={iconColors[i % 4]} seed={100 + i} />
                  <time>{t}</time>
                  <div>
                    <b>{a}</b>
                    {b && <span>{b}</span>}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
