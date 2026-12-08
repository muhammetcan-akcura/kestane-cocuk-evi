import { SiteFooter, SubpageHero } from "@/components/SiteChrome";
import { buildMetadata, SCHOOL_INFO } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Gizlilik Politikası ve KVKK Aydınlatma Metni",
  description: "Kestane Çocuk Evi web sitesi gizlilik politikası ve 6698 sayılı KVKK kapsamında kişisel verilerin işlenmesi hakkında bilgilendirme.",
  path: "/gizlilik-politikasi",
});

export default function GizlilikPolitikasiPage() {
  return (
    <>
      <SubpageHero
        title="Gizlilik Politikası"
        lead="6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında velilerimizin ve ziyaretçilerimizin verilerinin korunmasına önem veriyoruz."
        art="privacy"
        breadcrumbs={[
          { name: "Ana Sayfa", path: "/" },
          { name: "Gizlilik Politikası", path: "/gizlilik-politikasi" },
        ]}
      />

      <main>
        <section className="band">
          <div className="wrap" style={{ maxWidth: "72ch" }}>
            <h2>1. Veri Sorumlusu</h2>
            <p className="mute" style={{ marginTop: 12 }}>
              Bu web sitesi üzerinden paylaşılan iletişim ve ön görüşme talebi bilgileri {SCHOOL_INFO.legalName} ({SCHOOL_INFO.streetAddress}, {SCHOOL_INFO.addressLocality} / {SCHOOL_INFO.addressRegion}) tarafından değerlendirilir.
            </p>

            <h2 style={{ marginTop: 36 }}>2. İşlenen Veriler ve Amaç</h2>
            <p className="mute" style={{ marginTop: 12 }}>
              Ön görüşme formunda paylaşılan veli adı, telefon numarası, çocuğun doğum ayı ve isteğe bağlı notlar yalnızca okul tanıtım randevusu planlamak ve çocuğa uygun yaş grubunu belirlemek amacıyla kullanılır.
            </p>

            <h2 style={{ marginTop: 36 }}>3. Haklarınız</h2>
            <p className="mute" style={{ marginTop: 12 }}>
              KVKK&apos;nın 11. maddesi uyarınca verilerinizin silinmesini, düzeltilmesini veya bilgi verilmesini{" "}
              <a href={`mailto:${SCHOOL_INFO.email}`}>{SCHOOL_INFO.email}</a> adresi üzerinden her zaman talep edebilirsiniz.
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
