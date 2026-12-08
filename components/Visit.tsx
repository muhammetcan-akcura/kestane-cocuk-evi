"use client";

import { useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useRef, useState, type FormEvent } from "react";
import { dayDate, dayName, fullSlots, nextWeekdays, slotLabel, slotTimes } from "@/lib/data";

type Ctx = {
  days: Date[];
  slot: string;
  setSlot: (v: string) => void;
  modalOpen: boolean;
  openForm: (preferredSlot?: string) => void;
  closeModal: () => void;
};

const VisitCtx = createContext<Ctx | null>(null);
const useVisit = () => {
  const c = useContext(VisitCtx);
  if (!c) throw new Error("VisitProvider eksik");
  return c;
};

/** Açılıştaki saat seçici, header butonu ve form aynı seçili saati ve modal durumunu paylaşır. */
export function VisitProvider({ children }: { children: React.ReactNode }) {
  const [days, setDays] = useState<Date[]>([]);
  const [slot, setSlot] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const router = useRouter();

  useEffect(() => setDays(nextWeekdays(5)), []);

  const closeModal = () => setModalOpen(false);

  const openForm = (preferredSlot?: string) => {
    if (preferredSlot) setSlot(preferredSlot);
    const isDesktop = window.matchMedia("(min-width: 768px)").matches;
    if (isDesktop) {
      setModalOpen(true);
      setTimeout(() => document.getElementById("modal-ad")?.focus(), 40);
      return;
    }
    const target = document.getElementById("gorusme");
    if (target) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
      setTimeout(() => document.getElementById("ad")?.focus({ preventScroll: true }), 500);
    } else {
      router.push("/iletisim#gorusme");
    }
  };

  return (
    <VisitCtx.Provider value={{ days, slot, setSlot, modalOpen, openForm, closeModal }}>
      {children}
      <VisitModal />
    </VisitCtx.Provider>
  );
}

/** Header veya herhangi bir CTA'dan ön görüşme formunu masaüstünde kutucukta açar. */
export function VisitButton({ className = "btn y", children = "Ön görüşme" }: { className?: string; children?: React.ReactNode }) {
  const { openForm } = useVisit();
  return (
    <button type="button" className={className} onClick={() => openForm()}>
      {children}
    </button>
  );
}

function VisitModal() {
  const { modalOpen, closeModal } = useVisit();

  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modalOpen, closeModal]);

  if (!modalOpen) return null;

  return (
    <div
      className="modalBackdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Ön görüşme talebi"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeModal();
      }}
    >
      <div className="modalCard">
        <button type="button" className="modalClose" aria-label="Kapat" onClick={closeModal}>
          ×
        </button>
        <VisitForm inModal />
      </div>
    </div>
  );
}

export function SlotPicker() {
  const { days, slot, openForm } = useVisit();
  const [picked, setPicked] = useState("");
  const label = (v: string) => {
    const [i, t] = v.split("-");
    const d = days[Number(i)];
    return d ? slotLabel(d, t) : "";
  };

  return (
    <div className="slots" aria-labelledby="slotsH">
      <h3 id="slotsH">Okulu gelip görün</h3>
      <p style={{ color: "#4b4f7a", margin: "4px 0 0", fontSize: 15 }}>
        Bu haftaki ön görüşme saatleri. 45 dakika sürer, çocuğunuzu da getirebilirsiniz.
      </p>
      <div className="days">
        {days.map((d, i) => (
          <div className="day" key={i}>
            <b>{dayName(d)}</b>
            <small>{dayDate(d)}</small>
            {slotTimes.map((t) => {
              const v = `${i}-${t}`;
              const full = fullSlots.has(v);
              return (
                <button
                  key={t}
                  className="slot"
                  type="button"
                  disabled={full}
                  aria-pressed={picked === v}
                  aria-label={slotLabel(d, t) + (full ? " dolu" : "")}
                  onClick={() => setPicked(v)}
                >
                  {t}
                </button>
              );
            })}
          </div>
        ))}
      </div>
      <div className="pick">
        <button className="btn b" type="button" disabled={!picked} onClick={() => openForm(picked)}>
          {picked ? "Bu saati ayır" : "Saat seçin"}
        </button>
        <span>{picked ? label(picked) : slot ? label(slot) : "Dolu saatlerin üstü çizili."}</span>
      </div>
    </div>
  );
}

const groupFor = (mo: number) => (mo < 30 ? "Tomurcuklar" : mo < 42 ? "Filizler" : mo < 54 ? "Fidanlar" : "Kestaneler");

export function VisitForm({ inModal = false }: { inModal?: boolean }) {
  const { days, slot, setSlot } = useVisit();
  const [err, setErr] = useState("");
  const [done, setDone] = useState<{ name: string; slot: string; text: string } | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const options = days.flatMap((d, i) => slotTimes.filter((t) => !fullSlots.has(`${i}-${t}`)).map((t) => ({ v: `${i}-${t}`, l: slotLabel(d, t) })));
  const idPrefix = inModal ? "modal-" : "";

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = e.currentTarget;
    const get = (n: string) => f.elements.namedItem(n) as HTMLInputElement;
    const fail = (m: string, el: HTMLElement) => {
      setErr(m);
      el.focus();
    };
    const ad = get("ad").value.trim();
    const tel = get("tel").value.replace(/\D/g, "");
    const dg = get("dogum").value;
    if (!slot) return fail("Bir görüşme saati seçin.", get("slot"));
    if (!ad) return fail("Adınızı yazın.", get("ad"));
    if (tel.length < 10) return fail("Telefon numarası en az 10 haneli olmalı.", get("tel"));
    if (!dg) return fail("Çocuğun doğum ayını seçin.", get("dogum"));
    setErr("");
    const [y, m] = dg.split("-").map(Number);
    const now = new Date();
    const mo = (now.getFullYear() - y) * 12 + (now.getMonth() + 1 - m);
    const label = options.find((o) => o.v === slot)?.l ?? "";
    setDone({
      name: ad.split(" ")[0],
      slot: label,
      text: `${label} için sizi bekliyoruz. Çocuğunuz ${Math.floor(mo / 12)} yaş ${mo % 12} aylık; büyük olasılıkla ${groupFor(mo)} grubuna uygun.`,
    });
  };

  const reset = () => {
    setDone(null);
    setSlot("");
    setTimeout(() => {
      formRef.current?.reset();
      document.getElementById(`${idPrefix}ad`)?.focus();
    }, 0);
  };

  const inner = done ? (
    <div className="ok" role="status">
      <h3>Görüşmeniz ayrıldı, {done.name}</h3>
      <p>{done.text}</p>
      <p style={{ fontSize: 14, color: "#4b4f7a" }}>
        Demo mod: Gerçek kurulumda bu talep anında okul müdürünün WhatsApp ve e-posta adresine bildirim olarak iletilir.
      </p>
      <button className="btn b" type="button" onClick={reset}>Yeni talep</button>
    </div>
  ) : (
    <form ref={formRef} onSubmit={submit} noValidate>
      <h3>Ön görüşme talebi</h3>
      <label htmlFor={`${idPrefix}slotSel`}>
        Görüşme saati
        <select id={`${idPrefix}slotSel`} name="slot" value={slot} onChange={(e) => setSlot(e.target.value)}>
          <option value="">Saat seçin</option>
          {options.map((o) => (
            <option key={o.v} value={o.v}>{o.l}</option>
          ))}
        </select>
      </label>
      <div className="row">
        <label htmlFor={`${idPrefix}ad`}>Adınız soyadınız<input id={`${idPrefix}ad`} name="ad" autoComplete="name" /></label>
        <label htmlFor={`${idPrefix}tel`}>Telefon<input id={`${idPrefix}tel`} name="tel" type="tel" autoComplete="tel" inputMode="tel" placeholder="05xx xxx xx xx" /></label>
      </div>
      <label htmlFor={`${idPrefix}dogum`}>Çocuğun doğum ayı<input id={`${idPrefix}dogum`} name="dogum" type="month" /></label>
      <label htmlFor={`${idPrefix}not`}>Bilmemizi istediğiniz bir şey<textarea id={`${idPrefix}not`} name="not" placeholder="Alerji, uyum süreci, başlamak istediğiniz tarih…" /></label>
      <p className="err" role="alert">{err}</p>
      <button className="btn b" type="submit">Görüşmeyi ayır</button>
      <p style={{ margin: 0, fontSize: 14, color: "#4b4f7a" }}>Bu bir demo formdur; talepler bir yere gönderilmez.</p>
    </form>
  );

  if (inModal) return inner;
  return (
    <div className="paper" id="formbox">
      {inner}
    </div>
  );
}
