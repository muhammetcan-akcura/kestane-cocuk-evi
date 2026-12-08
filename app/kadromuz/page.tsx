import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Doodle";
import { SiteFooter, SubpageHero } from "@/components/SiteChrome";
import { VisitButton } from "@/components/Visit";
import { groups, team } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Öğretmen ve Eğitim Kadromuz",
  description:
    "Kestane Çocuk Evi Beylikdüzü kurucu müdürü, okul öncesi öğretmenleri ve çocuk gelişimi uzman kadrosu.",
  path: "/kadromuz",
  keywords: ["beylikdüzü anaokulu öğretmenleri", "kestane çocuk evi kadro", "okul öncesi eğitim kadrosu"],
});

export default function KadromuzPage() {
  return (
    <>
      <SubpageHero
        title="Çocuklara eşlik eden kadromuz"
        lead="Her sınıfta iki öğretmen bulunur. Tüm ekibimiz ilk yardım sertifikalı, çocuk odaklı iletişim eğitimli ve sabırlı bir ekipten oluşur."
        tag="2 öğretmen / sınıf"
        art="team"
        breadcrumbs={[
          { name: "Ana Sayfa", path: "/" },
          { name: "Kadromuz", path: "/kadromuz" },
        ]}
      />

      <main>
        <section className="band" style={{ background: "var(--tint)" }}>
          <div className="wrap">
            <div style={{ maxWidth: "62ch", marginBottom: 32 }}>
              <p className="hand" style={{ color: "var(--time)", fontSize: 20, margin: "0 0 6px" }}>
                Okulumuzun kalbi
              </p>
              <h2>Tanıdık yüzler, güvenli bağlar</h2>
              <p className="lead mute" style={{ marginTop: 12 }}>
                Her grubun sabit sınıf öğretmeni ve yardımcı öğretmeni vardır. Çocuklar gün boyu aynı yüzlerle kurdukları güven ilişkisi içinde büyür.
              </p>
            </div>

            <div className="teamGrid">
              {team.map((m) => (
                <article key={m.name} className="teamCard">
                  <div>
                    <div className="teamPhoto">
                      <Image
                        src={m.image}
                        alt={m.imageAlt}
                        fill
                        sizes="(max-width: 640px) 100vw, 50vw"
                      />
                      <span className="teamBadge hand">{m.badge}</span>
                    </div>

                    <div className="teamBody" style={{ marginTop: 16 }}>
                      <div className="teamHead">
                        <div>
                          <h3 style={{ fontSize: 24 }}>{m.name}</h3>
                          <p className="teamRole">{m.role}</p>
                        </div>
                        <span className="teamExp">{m.experience}</span>
                      </div>
                      <p className="mute" style={{ margin: 0, fontSize: 14 }}>
                        {m.education}
                      </p>
                      <p style={{ margin: 0 }}>{m.bio}</p>
                      <div className="teamTags">
                        {m.tags.map((t) => (
                          <span key={t} className="teamTag">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="teamFoot">
                    <Link className="moreLink" style={{ marginTop: 0 }} href={m.linkHref}>
                      {m.linkLabel}
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <p className="photoNote mute" style={{ marginTop: 22 }}>
              Not: Öğretmen isimleri ve fotoğraflar demo örnektir; okulun gerçek öğretmen portreleri ve özgeçmişleri ile güncellenir.
            </p>
          </div>
        </section>

        <section className="band">
          <div className="wrap twoGrid" style={{ alignItems: "center" }}>
            <div>
              <h2>Hangi öğretmen hangi grupta?</h2>
              <p className="lead mute" style={{ marginTop: 12 }}>
                Yaş gruplarımızın günlük ritmini, sınıf mevcutlarını ve eğitim hedeflerini detaylı inceleyebilirsiniz.
              </p>
              <ul className="checks">
                {groups.map((g, i) => (
                  <li key={g.name}>
                    <Icon name="check" color={["#2340f0", "#ff7ab3", "#1fbf63", "#ffb000"][i % 4]} seed={700 + i} />
                    <div>
                      <b>
                        {g.name} ({g.age}):
                      </b>{" "}
                      <span className="mute">{g.text}</span>
                    </div>
                  </li>
                ))}
              </ul>
              <Link className="moreLink" href="/gruplar">
                Tüm yaş gruplarını ve günlük akışı gör →
              </Link>
            </div>

            <div className="pinkBox">
              <h2>Öğretmenlerimizle tanışın</h2>
              <p style={{ marginTop: 12 }}>
                Ön görüşme sırasında çocuğunuzun yaşına uygun sınıfın öğretmenleriyle birebir tanışıp sınıf ortamını görebilirsiniz.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 18 }}>
                <VisitButton className="btn b">Ön görüşme randevusu al</VisitButton>
                <Link className="btn y" href="/hakkimizda">
                  Okul hakkında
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
