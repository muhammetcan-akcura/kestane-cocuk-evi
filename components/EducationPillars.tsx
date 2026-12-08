import { Icon } from "@/components/Doodle";
import { educationPillars } from "@/lib/data";

/** 4 temel gelişim alanı kartları. */
export function EducationPillars() {
  return (
    <section className="band" aria-labelledby="pilH">
      <div className="wrap">
        <div style={{ maxWidth: "62ch" }} data-reveal>
          <p className="hand" style={{ color: "var(--time)", fontSize: 20, margin: "0 0 4px" }}>
            Eğitim modelimiz
          </p>
          <h2 id="pilH">Merak, oyun ve doğa odaklı dört temel</h2>
          <p className="lead mute" style={{ marginTop: 12 }}>
            Çocukları yarışa sokmadan, her birinin kendi hızında gelişmesini destekleyen bütüncül bir okul öncesi yaklaşım.
          </p>
        </div>

        <div className="pillarGrid">
          {educationPillars.map((p, i) => (
            <article
              key={p.title}
              className="pillarCard"
              data-reveal
              style={{ "--stagger": `${i * 75}ms`, "--p-accent": p.color } as React.CSSProperties}
            >
              <div className="pillarIcon" aria-hidden="true">
                <Icon name={p.icon} color={p.color} seed={960 + i} />
              </div>
              <h3>{p.title}</h3>
              <p className="mute">{p.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
