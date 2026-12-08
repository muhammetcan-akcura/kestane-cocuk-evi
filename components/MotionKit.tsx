"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { schoolStats } from "@/lib/data";

/** Sayfadaki [data-reveal] elemanlarını ekrana girdikçe yumuşakça görünür yapar. */
export function ScrollAnimator() {
  const pathname = usePathname();

  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    }

    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!els.length) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    els.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        el.classList.add("is-in");
      } else {
        io.observe(el);
      }
    });

    return () => io.disconnect();
  }, [pathname]);

  return null;
}

/** Ekrana girince 0'dan hedef sayıya sayan kurumsal sayaç bandı. */
export function StatsCounterBand() {
  const ref = useRef<HTMLElement>(null);
  const [started, setStarted] = useState(false);
  const [counts, setCounts] = useState<number[]>(() => schoolStats.map(() => 0));

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      setCounts(schoolStats.map((s) => s.value));
      setStarted(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setStarted(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    const duration = 900;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setCounts(schoolStats.map((s) => Math.round(s.value * eased)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [started]);

  return (
    <section ref={ref} className="band statsBand" aria-label="Rakamlarla Kestane Çocuk Evi">
      <div className="wrap">
        <div className="statsHead">
          <p className="hand" style={{ color: "var(--yel)", fontSize: 20, margin: "0 0 4px" }}>
            Rakamlarla okulumuz
          </p>
          <h2 style={{ color: "#fff" }}>Küçük sayılar, büyük ilgi</h2>
        </div>
        <div className="statsGrid">
          {schoolStats.map((s, i) => (
            <div key={s.label} className="statCard">
              <div className="statNum" style={{ color: s.color }}>
                {s.prefix ?? ""}
                {counts[i]}
                {s.suffix ?? ""}
              </div>
              <h3>{s.label}</h3>
              <p>{s.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
