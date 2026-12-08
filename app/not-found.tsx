import Link from "next/link";
import { SiteFooter, SubpageHero } from "@/components/SiteChrome";

export default function NotFound() {
  return (
    <>
      <SubpageHero
        title="Sayfa bulunamadı"
        lead="Aradığınız sayfa taşınmış ya da kaldırılmış olabilir. Aşağıdaki bağlantılardan okulumuzla ilgili bölümlere geçebilirsiniz."
        tag="404"
        art="privacy"
        breadcrumbs={[
          { name: "Ana Sayfa", path: "/" },
          { name: "Sayfa bulunamadı", path: "/404" },
        ]}
      />
      <main>
        <section className="band">
          <div className="wrap" style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
            <Link className="btn b" href="/">
              Ana sayfaya dön
            </Link>
            <Link className="btn y" href="/iletisim">
              İletişim ve randevu
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
