import { SiteFooter, SubpageHero } from "@/components/SiteChrome";
import { SlotPicker, VisitForm } from "@/components/Visit";
import { serviceAreas } from "@/lib/data";
import { buildMetadata, SCHOOL_INFO } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "İletişim ve Ön Görüşme Randevusu",
  description:
    "Kestane Çocuk Evi Beylikdüzü adres, telefon, WhatsApp bilgileri ve hafta içi ön görüşme randevu formu.",
  path: "/iletisim",
  keywords: ["kestane çocuk evi iletişim", "beylikdüzü anaokulu adres", "beylikdüzü kreş randevu"],
});

export default function IletisimPage() {
  return (
    <>
      <SubpageHero
        title="Gelin, bahçeyi birlikte gezelim"
        lead="Ön görüşmeler hafta içi 10:00 ve 11:00 saatlerinde, çocuklar bahçedeyken yapılır. 45 dakika sürer, çocuğunuzu da getirebilirsiniz."
        tag="Beylikdüzü, İstanbul"
        art="contact"
        breadcrumbs={[
          { name: "Ana Sayfa", path: "/" },
          { name: "İletişim", path: "/iletisim" },
        ]}
      />

      <main>
        <section className="band">
          <div className="wrap twoGrid" style={{ alignItems: "start" }}>
            <div>
              <h2>Okulumuza ulaşın</h2>
              <p className="lead mute" style={{ marginTop: 12 }}>
                Beylikdüzü Metrobüs durağına ve Yaşam Vadisi&apos;ne 5 dakika mesafedeyiz.
              </p>
              <p className="mute" style={{ fontSize: 15 }}>
                Servis bölgelerimiz: {serviceAreas.join(", ")}.
              </p>
              <dl className="contact" style={{ color: "var(--ink)" }}>
                <div>
                  <dt style={{ color: "var(--mute)" }}>Adres</dt>
                  <dd>
                    {SCHOOL_INFO.streetAddress}, {SCHOOL_INFO.addressLocality} / {SCHOOL_INFO.addressRegion}
                  </dd>
                </div>
                <div>
                  <dt style={{ color: "var(--mute)" }}>Telefon</dt>
                  <dd>
                    <a href={`tel:${SCHOOL_INFO.phone}`}>{SCHOOL_INFO.phoneDisplay}</a>
                  </dd>
                </div>
                <div>
                  <dt style={{ color: "var(--mute)" }}>WhatsApp</dt>
                  <dd>
                    <a href={SCHOOL_INFO.whatsapp}>{SCHOOL_INFO.whatsappDisplay}</a>
                  </dd>
                </div>
                <div>
                  <dt style={{ color: "var(--mute)" }}>E-posta</dt>
                  <dd>
                    <a href={`mailto:${SCHOOL_INFO.email}`}>{SCHOOL_INFO.email}</a>
                  </dd>
                </div>
                <div>
                  <dt style={{ color: "var(--mute)" }}>Saatler</dt>
                  <dd>Hafta içi 07:30–18:30</dd>
                </div>
              </dl>
            </div>
            <SlotPicker />
          </div>
        </section>

        <section className="band" style={{ paddingTop: 0 }} aria-label="Konum ve harita">
          <div className="wrap">
            <div className="mapBox">
              <iframe
                title="Kestane Çocuk Evi Beylikdüzü Harita"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps?q=${SCHOOL_INFO.geo.latitude},${SCHOOL_INFO.geo.longitude}&z=15&output=embed`}
              />
            </div>
            <p className="photoNote mute" style={{ marginTop: 12 }}>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${SCHOOL_INFO.geo.latitude},${SCHOOL_INFO.geo.longitude}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Google Haritalar&apos;da yol tarifi al →
              </a>
            </p>
          </div>
        </section>

        <section className="band hero2" id="gorusme" aria-labelledby="formH">
          <div className="wrap formGrid">
            <div>
              <h2 id="formH">Ön görüşme formu</h2>
              <p className="lead" style={{ marginTop: 16 }}>
                Yukarıdan uygun saati seçebilir veya doğrudan formdan talep bırakabilirsiniz. Aynı gün içinde dönüş yapıyoruz.
              </p>
            </div>
            <VisitForm />
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
