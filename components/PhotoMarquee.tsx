import Image from "next/image";
import { galleryItems } from "@/lib/data";

/** Yatayda yavaşça kayan, üzerine gelince duran okul fotoğrafları şeridi. */
export function PhotoMarquee() {
  const loopItems = [...galleryItems, ...galleryItems];

  return (
    <section className="band marqueeBand" aria-label="Okuldan canlı kareler">
      <div className="wrap" style={{ marginBottom: 24 }}>
        <p className="hand" style={{ color: "var(--time)", fontSize: 20, margin: "0 0 4px" }}>
          Gün içinden anlar
        </p>
        <h2>Bahçeden atölyelere yaşam alanlarımız</h2>
      </div>
      <div className="marqueeWrap">
        <div className="marqueeTrack">
          {loopItems.map((item, idx) => (
            <figure key={`${item.caption}-${idx}`} className="ph marqueeItem" aria-hidden={idx >= galleryItems.length}>
              <Image
                src={item.src}
                alt={idx >= galleryItems.length ? "" : item.alt}
                fill
                sizes="320px"
                style={{ objectFit: "cover" }}
              />
              <figcaption className="hand">{item.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
