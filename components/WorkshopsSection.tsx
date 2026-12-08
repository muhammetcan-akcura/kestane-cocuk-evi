import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/Doodle";
import { workshops } from "@/lib/data";

/** Düş Bilginleri tarzı atölye sistemini sitenin el çizimi diliyle sunan 6'lı vitrin. */
export function WorkshopsSection() {
  return (
    <section className="band" id="atolyeler" aria-labelledby="wsH" style={{ background: "var(--tint)" }}>
      <div className="wrap">
        <div className="wsHeader" data-reveal>
          <div>
            <p className="hand" style={{ color: "var(--time)", fontSize: 20, margin: "0 0 4px" }}>
              Keşfederek öğrenme
            </p>
            <h2 id="wsH">Atölyelerimiz</h2>
          </div>
          <p className="lead mute" style={{ margin: 0 }}>
            Tek tip sınıf sırası yerine çocukların dokunarak, deneyerek ve üreterek öğrendiği atölye alanları.
          </p>
        </div>

        <div className="workshopGrid">
          {workshops.map((w, i) => (
            <article
              key={w.title}
              className="workshopCard"
              data-reveal
              style={{ "--stagger": `${i * 70}ms` } as React.CSSProperties}
            >
              <div className="workshopPhoto">
                <Image
                  src={w.image}
                  alt={w.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 980px) 50vw, 33vw"
                />
                <span className="workshopTag hand">{w.tag}</span>
              </div>
              <div className="workshopBody">
                <div className="workshopIcon" aria-hidden="true">
                  <Icon name={w.icon} color={w.color} seed={910 + i} />
                </div>
                <div>
                  <h3>{w.title}</h3>
                  <p className="mute">{w.desc}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div style={{ marginTop: 28 }}>
          <Link className="moreLink" href="/galeri">
            Tüm atölye ve sınıf fotoğraflarını incele →
          </Link>
        </div>
      </div>
    </section>
  );
}
