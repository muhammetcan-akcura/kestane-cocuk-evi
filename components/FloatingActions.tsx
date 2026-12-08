import { Icon } from "@/components/Doodle";
import { VisitButton } from "@/components/Visit";
import { SCHOOL_INFO } from "@/lib/seo";

export function FloatingActions() {
  const waHref = `${SCHOOL_INFO.whatsapp}?text=${encodeURIComponent("Merhaba, Kestane Çocuk Evi ön görüşme ve kayıt hakkında bilgi almak istiyorum.")}`;

  return (
    <>
      {/* Masaüstü: sağ alt köşede el çizimi ikonlu hızlı iletişim */}
      <div className="fab" aria-label="Hızlı iletişim">
        <a
          className="fabBtn fabTel"
          href={`tel:${SCHOOL_INFO.phone}`}
          aria-label={`Hemen ara: ${SCHOOL_INFO.phoneDisplay}`}
        >
          <span className="fabIcon" aria-hidden="true">
            <Icon name="phone" color="#ffffff" seed={711} />
          </span>
          <span className="fabText">Hemen Ara</span>
        </a>
        <a
          className="fabBtn fabWa"
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp ile bilgi al"
        >
          <span className="fabIcon" aria-hidden="true">
            <Icon name="whatsapp" color="#ffffff" seed={712} />
          </span>
          <span className="fabText">WhatsApp</span>
        </a>
      </div>

      {/* Mobil: ekranın altında site tasarımına uyumlu sabit bar */}
      <nav className="mobileBar" aria-label="Mobil hızlı iletişim">
        <a className="mbBtn mbTel" href={`tel:${SCHOOL_INFO.phone}`}>
          <span className="mbIcon" aria-hidden="true">
            <Icon name="phone" color="#ffffff" seed={721} />
          </span>
          <span>Ara</span>
        </a>
        <a className="mbBtn mbWa" href={waHref} target="_blank" rel="noopener noreferrer">
          <span className="mbIcon" aria-hidden="true">
            <Icon name="whatsapp" color="#ffffff" seed={722} />
          </span>
          <span>WhatsApp</span>
        </a>
        <VisitButton className="mbBtn mbVisit">
          <span className="mbIcon" aria-hidden="true">
            <Icon name="calendar" color="#151845" seed={723} />
          </span>
          <span>Görüşme</span>
        </VisitButton>
      </nav>
    </>
  );
}
