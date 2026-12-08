import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter, SubpageHero } from "@/components/SiteChrome";
import { groups, neighborhoods } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return neighborhoods.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = neighborhoods.find((n) => n.slug === slug);
  if (!item) return {};
  return buildMetadata({
    title: item.title,
    description: item.description,
    path: `/bolgeler/${item.slug}`,
    keywords: [
      `${item.name.toLowerCase()} anaokulu`,
      `${item.name.toLowerCase()} kreş`,
      "beylikdüzü bahçeli anaokulu",
      "hostesli servis anaokulu",
    ],
  });
}

export default async function MahallePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = neighborhoods.find((n) => n.slug === slug);
  if (!item) notFound();

  const others = neighborhoods.filter((n) => n.slug !== slug);

  return (
    <>
      <SubpageHero
        title={item.title}
        lead={item.description}
        tag={item.distance}
        art="region"
        breadcrumbs={[
          { name: "Ana Sayfa", path: "/" },
          { name: `${item.name} Anaokulu`, path: `/bolgeler/${item.slug}` },
        ]}
      />

      <main>
        <section className="band">
          <div className="wrap twoGrid">
            <div>
              <h2>{item.name} aileleri neden bizi seçiyor?</h2>
              <ul style={{ margin: "16px 0 0", paddingLeft: 20, display: "grid", gap: 10 }}>
                <li>
                  <strong>Hostesli kapıdan servis:</strong> {item.name} güzergahında sabah alış ve akşam bırakış.
                </li>
                <li>
                  <strong>Küçük sınıflar:</strong> Her grupta en fazla 12 çocuk ve iki öğretmen.
                </li>
                <li>
                  <strong>Doğayla iç içe bahçe:</strong> Her gün açık hava ve bahçe saati.
                </li>
                <li>
                  <strong>Kendi mutfağımız:</strong> Şekersiz, taze ve diyetisyen onaylı 3 öğün.
                </li>
              </ul>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 24 }}>
                <Link className="btn b" href="/iletisim#gorusme">
                  Ön görüşme randevusu al
                </Link>
                <Link className="btn y" href="/ucretler">
                  Ücretleri gör
                </Link>
              </div>
            </div>

            <div className="card">
              <h3>Yaş Gruplarımız</h3>
              <div style={{ display: "grid", gap: 12, marginTop: 12 }}>
                {groups.map((g) => (
                  <div key={g.name} style={{ borderBottom: "1px solid var(--line)", paddingBottom: 10 }}>
                    <b>{g.name}</b> <span className="mute">({g.age})</span>
                    <p className="mute" style={{ margin: "4px 0 0", fontSize: 15 }}>
                      {g.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="band" style={{ background: "var(--tint)" }}>
          <div className="wrap">
            <h2>Diğer Beylikdüzü servis bölgelerimiz</h2>
            <div className="chipList">
              {others.map((o) => (
                <Link key={o.slug} className="chip" href={`/bolgeler/${o.slug}`}>
                  {o.name} Anaokulu →
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
