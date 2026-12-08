import Link from "next/link";
import { AnnouncementBar } from "@/components/AnnouncementBar";
import { VisitButton } from "@/components/Visit";
import { neighborhoods } from "@/lib/data";
import { logoDrawing, subpageDrawing, type SubpageArtKind } from "@/lib/doodle";
import { getBreadcrumbSchema, SCHOOL_INFO } from "@/lib/seo";

const logoSvg = logoDrawing();

export function SiteHeader({ isHome = false }: { isHome?: boolean }) {
  return (
    <header>
      <AnnouncementBar />
      <div className="bar">
        <Link className="logo" href="/" aria-label="Kestane Çocuk Evi, ana sayfa">
          <svg viewBox="0 0 40 40" aria-hidden="true" dangerouslySetInnerHTML={{ __html: logoSvg }} />
          Kestane
        </Link>
        <nav aria-label="Ana menü">
          <Link href="/hakkimizda">Hakkımızda</Link>
          <Link href="/gruplar">Gruplar</Link>
          <Link href="/kadromuz">Kadromuz</Link>
          <Link href="/galeri">Galeri</Link>
          <Link href="/yemek-listesi">Yemek</Link>
          <Link href="/ucretler">Ücretler</Link>
          <Link href="/sss">Sorular</Link>
          <Link href="/iletisim">İletişim</Link>
        </nav>
        <VisitButton />
      </div>
    </header>
  );
}

export function SubpageHero({
  title,
  lead,
  tag,
  art = "about",
  breadcrumbs,
}: {
  title: string;
  lead: string;
  tag?: string;
  art?: SubpageArtKind;
  breadcrumbs: { name: string; path: string }[];
}) {
  const schema = getBreadcrumbSchema(breadcrumbs);
  const svg = subpageDrawing(art);
  return (
    <div className="hero">
      <SiteHeader />
      <section className="band" aria-labelledby="page-h1">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <div className="wrap">
          <nav className="crumbs" aria-label="Sayfa yolu">
            {breadcrumbs.map((b, i) => (
              <span key={b.path}>
                {i > 0 && <span aria-hidden="true"> / </span>}
                {i < breadcrumbs.length - 1 ? <Link href={b.path}>{b.name}</Link> : <span aria-current="page">{b.name}</span>}
              </span>
            ))}
          </nav>
          <div className="subHeroGrid">
            <div>
              <div className="h1row">
                <h1 id="page-h1">{title}</h1>
                {tag && (
                  <p className="tag hand" aria-hidden="true">
                    {tag}
                  </p>
                )}
              </div>
              <p className="lead" style={{ color: "#dfe4ff", marginTop: 20 }}>
                {lead}
              </p>
            </div>
            <div className="art" aria-hidden="true">
              <svg className="draw" viewBox="0 0 420 280" dangerouslySetInnerHTML={{ __html: svg }} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="siteFooter">
      <div className="footerAccent" aria-hidden="true" />
      <div className="wrap footerIn">
        <div className="footerCols">
          <div className="footerBrand">
            <Link className="logo" href="/" aria-label="Kestane Çocuk Evi, ana sayfa">
              <svg viewBox="0 0 40 40" aria-hidden="true" dangerouslySetInnerHTML={{ __html: logoSvg }} />
              Kestane
            </Link>
            <p className="hand footerTag">Beylikdüzü&apos;nde bahçeli, küçük gruplu anaokulu</p>
            <p className="footerMeta">
              {SCHOOL_INFO.streetAddress}, {SCHOOL_INFO.addressLocality} / {SCHOOL_INFO.addressRegion}
            </p>
            <p className="footerMeta">
              Hafta içi 07:30–18:30 ·{" "}
              <a href={`tel:${SCHOOL_INFO.phone}`}>{SCHOOL_INFO.phoneDisplay}</a>
            </p>
            <div style={{ marginTop: 14 }}>
              <VisitButton className="btn y footerBtn">Ön görüşme al</VisitButton>
            </div>
          </div>

          <div className="footerCol">
            <h3>Okulumuz</h3>
            <ul>
              <li><Link href="/hakkimizda">Hakkımızda</Link></li>
              <li><Link href="/gruplar">Yaş Grupları</Link></li>
              <li><Link href="/kadromuz">Öğretmen Kadromuz</Link></li>
              <li><Link href="/galeri">Okul Galerisi</Link></li>
              <li><Link href="/yemek-listesi">Yemek Listesi</Link></li>
              <li><Link href="/ucretler">Ücretler &amp; Kayıt</Link></li>
            </ul>
          </div>

          <div className="footerCol">
            <h3>Veli Rehberi</h3>
            <ul>
              <li><Link href="/">Ana Sayfa</Link></li>
              <li><Link href="/sss">Sıkça Sorulan Sorular</Link></li>
              <li><Link href="/iletisim">İletişim &amp; Harita</Link></li>
              <li><Link href="/gizlilik-politikasi">Gizlilik Politikası</Link></li>
            </ul>
          </div>

          <div className="footerCol">
            <h3>Servis Bölgeleri</h3>
            <div className="footerChips">
              {neighborhoods.map((n) => (
                <Link key={n.slug} className="footerChip" href={`/bolgeler/${n.slug}`}>
                  {n.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="footerBottom">
          <span>© 2026 {SCHOOL_INFO.name} · Beylikdüzü, İstanbul</span>
          <span className="footerNote">
            Demo site: okul adı, iletişim bilgileri, fiyatlar ve menü örnektir. Fotoğraflar: Unsplash.
          </span>
        </div>
      </div>
    </footer>
  );
}
