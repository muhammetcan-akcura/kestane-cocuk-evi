import Image from "next/image";
import Link from "next/link";
import { SiteFooter, SubpageHero } from "@/components/SiteChrome";
import { faq } from "@/lib/data";
import { buildMetadata, getFaqSchema } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Sıkça Sorulan Sorular — Veli Rehberi",
  description:
    "Kestane Çocuk Evi hakkında velilerin en sık sorduğu sorular: uyum süreci, tuvalet eğitimi, servis, yaz okulu ve ücret iadesi.",
  path: "/sss",
  keywords: ["anaokulu uyum süreci", "tuvalet eğitimi kreş", "beylikdüzü yaz okulu anaokulu"],
});

export default function SssPage() {
  const faqSchema = getFaqSchema(faq);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <SubpageHero
        title="Velilerin en sık sorduğu sorular"
        lead="Uyum haftasından yaz okuluna kadar merak ettiğiniz tüm detayları aşağıda bulabilirsiniz."
        art="faq"
        breadcrumbs={[
          { name: "Ana Sayfa", path: "/" },
          { name: "Sıkça Sorulan Sorular", path: "/sss" },
        ]}
      />

      <main>
        <section className="band">
          <div className="wrap twoGrid">
            <div>
              <h2>Aklınızdaki her şeyi sorun</h2>
              <p className="lead mute" style={{ marginTop: 16 }}>
                Burada cevabını bulamadığınız sorular için hafta içi 10:00 ve 11:00 saatlerinde okulumuzu ziyaret edebilirsiniz.
              </p>
              <figure className="ph side" style={{ aspectRatio: "3/2" }}>
                <Image
                  src="/img/sinif.jpg"
                  alt="Ahşap masaları, renkli pufları ve okuma köşesi olan aydınlık Fidanlar sınıfı"
                  fill
                  sizes="(max-width: 760px) 100vw, 420px"
                  style={{ objectFit: "cover" }}
                />
                <figcaption className="hand">Fidanlar sınıfı</figcaption>
              </figure>
              <Link className="btn b" href="/iletisim#gorusme" style={{ marginTop: 24 }}>
                Ön görüşme randevusu al
              </Link>
            </div>
            <div>
              {faq.map(([q, a], i) => (
                <details key={q} open={i === 0}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
