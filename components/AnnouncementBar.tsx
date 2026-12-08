"use client";

import Link from "next/link";
import { useState } from "react";

export function AnnouncementBar() {
  const [closed, setClosed] = useState(false);
  if (closed) return null;

  return (
    <div className="announce" role="region" aria-label="Kayıt duyurusu">
      <div className="announceIn">
        <span>
          <strong>2026–2027 Erken Kayıtları Başladı</strong> · Tomurcuklar grubunda son 3 kontenjan{" "}
          <Link href="/iletisim#gorusme">Ön görüşme al →</Link>
        </span>
        <button
          type="button"
          className="announceClose"
          aria-label="Duyuruyu kapat"
          onClick={() => setClosed(true)}
        >
          ×
        </button>
      </div>
    </div>
  );
}
