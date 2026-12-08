"use client";

import Image from "next/image";
import { useState } from "react";
import type { GalleryItem } from "@/lib/data";

const categories: ("Tümü" | GalleryItem["category"])[] = ["Tümü", "Bahçe", "Sınıflar", "Atölye", "Ortak Alan"];

export function GalleryClient({ items }: { items: GalleryItem[] }) {
  const [active, setActive] = useState<(typeof categories)[number]>("Tümü");
  const filtered = active === "Tümü" ? items : items.filter((i) => i.category === active);

  return (
    <div>
      <div className="filterRow" role="group" aria-label="Fotoğraf kategorileri">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className="filterBtn"
            aria-pressed={active === cat}
            onClick={() => setActive(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="galGrid">
        {filtered.map((item) => (
          <figure key={item.caption} className="ph">
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw"
              style={{ objectFit: "cover" }}
            />
            <figcaption className="hand">{item.caption}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
