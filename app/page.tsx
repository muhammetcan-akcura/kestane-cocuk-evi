import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Doodle";
import { EducationPillars } from "@/components/EducationPillars";
import { StatsCounterBand } from "@/components/MotionKit";
import { PhotoMarquee } from "@/components/PhotoMarquee";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { TrustBar } from "@/components/TrustBar";
import { SlotPicker, VisitForm } from "@/components/Visit";
import { WeeklyMenu } from "@/components/WeeklyMenu";
import { WorkshopsSection } from "@/components/WorkshopsSection";
import { faq, fees, groups, iconColors, plan, reviews, safety } from "@/lib/data";
import { heroDrawing } from "@/lib/doodle";
import { getFaqSchema } from "@/lib/seo";

const heroSvg = heroDrawing();

function Photo({ src, alt, caption, className, style, priority, focus }: { src: string; alt: string; caption: string; className?: string; style?: React.CSSProperties; priority?: boolean; focus?: string }) {
  return (
    <figure className={`ph ${className ?? ""}`} style={style}>
      <Image src={src} alt={alt} fill sizes="(max-width: 760px) 50vw, 33vw" style={{ objectFit: "cover", objectPosition: focus }} priority={priority} />
      <figcaption className="hand">{caption}</figcaption>
    </figure>
  );
}

export default function Home() {
  const faqSchema = getFaqSchema(faq);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="hero">
        <SiteHeader isHome />
        <section className="band" id="top" aria-labelledby="h1">
          <div className="wrap">
            <div className="h1row">
              <h1 id="h1">Beylikdüzü&apos;nde bahçeli, küçük gruplu bir anaokulu</h1>
              <p className="tag hand" aria-hidden="true">18 ay – 6 yaş</p>
            </div>
            <div className="heroGrid">
              <div>
                <p className="lead">Her grupta en fazla 12 çocuk ve iki öğretmen var. Günün yarısı bahçede geçiyor, yemekler her sabah kendi mutfağımızda pişiyor.</p>
                <SlotPicker />
              </div>
              <div className="art">
                <svg
                  className="draw"
                  viewBox="0 0 640 520"
                  role="img"
                  aria-label="Bir çocuğun keçeli kalemle çizdiği okul resmi: güneş, pembe çatılı ev, ağaç ve el ele tutuşan üç çocuk"
                  dangerouslySetInnerHTML={{ __html: heroSvg }}
                />
              </div>
            </div>
          </div>
        </section>
      </div>

      <main>
        <section className="band" style={{ paddingBottom: 0 }} aria-label="Okuldan fotoğraflar">
          <div className="wrap">
            <div className="mosaic">
              <Photo className="tall" src="/img/masa.jpg" alt="Küçük masalarda oturan çocuklar, biri kameraya bakıyor" caption="Sabah çemberi" priority />
              <Photo src="/img/oyun.jpg" alt="Mor halıda bloklarla oynayan çocuklar ve öğretmenleri" caption="Serbest oyun" />
              <Photo className="tall" src="/img/bahce.jpg" alt="Bahçede mavi sulama kabıyla bitkileri sulayan bir kız çocuğu" caption="Bahçe saati" focus="60% 50%" />
              <Photo src="/img/resimler.jpg" alt="Duvara asılmış gökkuşağı, güneş ve kalp çizimleri" caption="Koridor duvarımız" />
            </div>
            <p className="photoNote mute">
              Fotoğraflar örnektir (Unsplash); gerçek sitede okulun kendi fotoğrafları kullanılır.{" "}
              <Link className="moreLink" style={{ marginTop: 0, marginLeft: 8 }} href="/galeri">Tüm galeriyi gör →</Link>
            </p>
          </div>
        </section>

        <TrustBar />

        <StatsCounterBand />

        <EducationPillars />

        <WorkshopsSection />

        <section className="band" id="gun" aria-labelledby="gunH">
          <div className="wrap dayGrid">
            <div className="sticky">
              <h2 id="gunH">Bir günümüz</h2>
              <p className="lead mute" style={{ marginTop: 16 }}>Her gün aynı ritimle ilerler. Çocuklar sırada ne olduğunu bildiği için kendini güvende hisseder.</p>
              <p className="mute" style={{ fontSize: 15 }}>Uyku saati 2–4 yaş grupları içindir. Büyükler bu sürede kitap ve sessiz oyunla dinlenir.</p>
              <Photo className="side" src="/img/boya.jpg" alt="Elleri boyalı bir çocuk kâğıda parmak boyası yapıyor" caption="Atölye, 10:15" />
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

        <section className="band yel" id="gruplar" aria-labelledby="grH">
          <div className="wrap">
            <h2 id="grH">Dört grup, dört boy</h2>
            <p className="lead" style={{ marginTop: 16 }}>Çocuklar yaşa göre değil, gelişimlerine göre yerleşir; yıl içinde grup değiştirebilirler.</p>
            <div className="chart bars" aria-hidden="true">
              {groups.map((g) => (
                <div key={g.name} className="col" style={{ height: (g.cm - 62) * 7, background: g.color }}>
                  <span className="hand" style={{ color: "#151845" }}>{g.cm} cm</span>
                </div>
              ))}
            </div>
            <div className="chart">
              {groups.map((g) => (
                <article key={g.name} className="grp">
                  <h3>{g.name}</h3>
                  <span className="age">{g.age}</span>
                  <p>{g.text}</p>
                  <ul>{g.items.map((x) => <li key={x}>{x}</li>)}</ul>
                </article>
              ))}
            </div>
            <p className="chartNote mute">Sütunlar her grubun ortalama boyunu gösterir (DSÖ büyüme eğrileri, yaklaşık).</p>
            <Link className="moreLink" style={{ color: "#151845" }} href="/gruplar">Tüm yaş gruplarını ve programı incele →</Link>
          </div>
        </section>

        <PhotoMarquee />

        <section className="band" id="menu" aria-labelledby="mH">
          <div className="wrap menuGrid">
            <div>
              <h2 id="mH">Bu haftanın menüsü</h2>
              <p className="lead mute" style={{ marginTop: 16 }}>Diyetisyen onaylı aylık plan. Hazır gıda ve şekerli içecek yok.</p>
              <p className="mute" style={{ fontSize: 15 }}>Alerjisi olan çocuklara ayrı tabak hazırlanır. Menü her cuma velilere gönderilir.</p>
              <div className="menuSketch" aria-hidden="true">
                <div className="menuSketchIcons">
                  <Icon name="cup" color="#ffb000" seed={601} />
                  <Icon name="bowl" color="#2340f0" seed={602} />
                  <Icon name="apple" color="#1fbf63" seed={603} />
                </div>
                <span className="hand" style={{ fontSize: 17, color: "var(--ink)" }}>Her sabah kendi mutfağımızda pişer</span>
              </div>
              <Link className="moreLink" href="/yemek-listesi">Beslenme ilkeleri ve detaylı menü →</Link>
            </div>
            <WeeklyMenu />
          </div>
        </section>

        <section className="band" id="ucret" style={{ paddingTop: 0 }} aria-label="Güvenlik ve ücretler">
          <div className="wrap twoGrid">
            <div>
              <h2>Güvenlik ve sağlık</h2>
              <ul className="checks">
                {safety.map(([a, b], i) => (
                  <li key={a}>
                    <Icon name="check" color={iconColors[i % 4]} seed={200 + i} />
                    <div><b>{a}.</b> <span className="mute">{b}</span></div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="pinkBox">
              <h2>Ücretler</h2>
              <p className="mute" style={{ marginTop: 12 }}>2026–2027 eğitim yılı, aylık. Yemek, kırtasiye ve İngilizce dahil.</p>
              <div>
                {fees.map(([a, b, p]) => (
                  <div className="fee" key={a}><b>{a}</b><span className="p">{p}</span><small>{b}</small></div>
                ))}
              </div>
              <p className="mute" style={{ fontSize: 15, margin: "16px 0 0" }}>Kardeş indirimi %10. Kayıtta bir aylık ücret depozito alınır, son aydan düşülür.</p>
              <Link className="moreLink" style={{ color: "#151845" }} href="/ucretler">Ücret ve servis detayları →</Link>
            </div>
          </div>
        </section>

        <section className="band reviewsBand" aria-labelledby="revH">
          <div className="wrap">
            <div style={{ display: "flex", flexWrap: "wrap", gap: 18, alignItems: "flex-end", justifyContent: "space-between" }}>
              <div>
                <p className="hand" style={{ color: "var(--time)", fontSize: 20, margin: "0 0 4px" }}>Beylikdüzü&apos;nden aileler</p>
                <h2 id="revH">Velilerimiz ne diyor?</h2>
              </div>
              <div className="ratingPill" aria-label="Google puanı 5 üzerinden 4.9">
                <span className="ratingScore">4.9</span>
                <div>
                  <div className="stars" aria-hidden="true">★★★★★</div>
                  <div className="mute" style={{ fontSize: 13, fontWeight: 700 }}>Google · 84 veli yorumu (demo)</div>
                </div>
              </div>
            </div>
            <div className="reviewGrid">
              {reviews.map((r, i) => (
                <article key={r.parent} className="reviewCard">
                  <div>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <span className="reviewQuote" aria-hidden="true">“</span>
                      <span className="stars" aria-label={`${r.rating} yıldız`}>{"★".repeat(r.rating)}</span>
                    </div>
                    <p className="reviewText">{r.text}</p>
                  </div>
                  <div className="reviewFoot">
                    <div className="reviewAvatar" style={{ background: iconColors[i % 3] }} aria-hidden="true">
                      {r.parent.slice(0, 1)}
                    </div>
                    <div>
                      <b style={{ display: "block", fontSize: 16, lineHeight: 1.2 }}>{r.parent}</b>
                      <span style={{ fontSize: 13, color: "#4b4f7a" }}>{r.neighborhood}</span>
                      <div>
                        <span className="reviewTag">{r.childGroup}</span>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 20, marginTop: 28 }}>
              <Link className="moreLink" style={{ marginTop: 0 }} href="/kadromuz">Öğretmen kadromuzla tanışın →</Link>
              <Link className="moreLink" style={{ marginTop: 0 }} href="/galeri">Sınıflar ve bahçe galerisi →</Link>
            </div>
          </div>
        </section>

        <section className="band" id="sss" aria-labelledby="sH">
          <div className="wrap twoGrid">
            <div>
              <h2 id="sH">Velilerin sorduğu</h2>
              <p className="lead mute" style={{ marginTop: 16 }}>Cevabını bulamadığınız her şeyi görüşmede konuşalım.</p>
              <Link className="moreLink" href="/sss">Tüm soruları gör →</Link>
              <Photo className="side" style={{ aspectRatio: "3/2" }} src="/img/sinif.jpg" alt="Ahşap masaları, renkli pufları ve okuma köşesi olan aydınlık bir sınıf" caption="Fidanlar sınıfı" />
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

        <section className="band hero2" id="gorusme" aria-labelledby="fH">
          <div className="wrap formGrid">
            <div>
              <h2 id="fH">Gelin, bahçeyi görün</h2>
              <p className="lead" style={{ marginTop: 16 }}>Görüşmeler hafta içi 10:00 ve 11:00&apos;de, çocuklar bahçedeyken yapılır.</p>
              <dl className="contact">
                <div><dt>Adres</dt><dd>Barış Mah. Eğitim Sk. No: 14, Beylikdüzü / İstanbul</dd></div>
                <div><dt>Telefon</dt><dd><a href="tel:+902125550142">0212 555 01 42</a></dd></div>
                <div><dt>WhatsApp</dt><dd><a href="https://wa.me/905555550142">0555 555 01 42</a></dd></div>
                <div><dt>E-posta</dt><dd>merhaba@kestanecocukevi.com</dd></div>
              </dl>
            </div>
            <VisitForm />
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
