import { Icon } from "@/components/Doodle";
import type { IconName } from "@/lib/doodle";

const trustItems: { icon: IconName; color: string; title: string; desc: string }[] = [
  {
    icon: "home",
    color: "#2340f0",
    title: "MEB Ruhsatlı Kurum",
    desc: "Millî Eğitim Bakanlığı standartlarına uygun ve düzenli denetlenen okul.",
  },
  {
    icon: "check",
    color: "#ff7ab3",
    title: "İlk Yardım Sertifikalı Ekip",
    desc: "Tüm öğretmen ve personelimiz her yıl yenilenen ilk yardım eğitimli.",
  },
  {
    icon: "apple",
    color: "#1fbf63",
    title: "Diyetisyen Onaylı Mutfak",
    desc: "Kendi mutfağımızda pişen taze, şekersiz ve alerjiye duyarlı öğünler.",
  },
  {
    icon: "sun",
    color: "#ffb000",
    title: "Kartlı Güvenli Teslim",
    desc: "Tek kapılı kontrollü giriş ve yalnızca kayıtlı aile bireylerine teslim.",
  },
];

/** Kurumsal güven ve akreditasyon şeridi (Trust Bar). */
export function TrustBar() {
  return (
    <section className="band trustBand" aria-label="Güven ve akreditasyon standartlarımız">
      <div className="wrap">
        <div className="trustGrid">
          {trustItems.map((item, i) => (
            <div key={item.title} className="trustItem">
              <div className="trustIcon" aria-hidden="true">
                <Icon name={item.icon} color={item.color} seed={810 + i} />
              </div>
              <div>
                <h3>{item.title}</h3>
                <p className="mute">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
