// Keçeli kalem çizim kiti: titrek çizgiler, halkalar ve zikzak boyamalar üretir.
// Tohumlu rastgele sayı kullanır; sunucu ve tarayıcı aynı çizimi üretir.

type Pt = [number, number];

export function createKit(seed = 20260) {
  let s = seed;
  const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const J = (a: number) => (R() - 0.5) * 2 * a;
  const F = (p: Pt) => p[0].toFixed(1) + " " + p[1].toFixed(1);

  const smooth = (pts: Pt[]) => {
    let d = "M" + F(pts[0]);
    for (let i = 1; i < pts.length - 1; i++) {
      const m: Pt = [(pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2];
      d += "Q" + F(pts[i]) + " " + F(m);
    }
    return d + "L" + F(pts[pts.length - 1]);
  };

  const seg = (pts: Pt[], a = 2) => {
    const out: Pt[] = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const [x1, y1] = pts[i];
      const [x2, y2] = pts[i + 1];
      const n = Math.max(2, Math.round(Math.hypot(x2 - x1, y2 - y1) / 34));
      for (let k = 0; k < n; k++) {
        const t = k / n;
        out.push([x1 + (x2 - x1) * t + J(a), y1 + (y2 - y1) * t + J(a)]);
      }
    }
    const l = pts[pts.length - 1];
    out.push([l[0] + J(a * 0.6), l[1] + J(a * 0.6)]);
    return smooth(out);
  };

  const ring = (cx: number, cy: number, rx: number, ry: number, a = 0.06, turn = 1.1) => {
    const pts: Pt[] = [];
    const a0 = R() * 6.28;
    const n = 22;
    for (let i = 0; i <= n * turn; i++) {
      const t = a0 + (i / n) * 6.283;
      const k = 1 + J(a);
      pts.push([cx + Math.cos(t) * rx * k, cy + Math.sin(t) * ry * k]);
    }
    return smooth(pts);
  };

  const zig = (x: number, y: number, w: number, h: number, step = 11, a = 3) => {
    const pts: Pt[] = [];
    for (let i = 0; i * step <= w; i++) pts.push([x + i * step + J(a), (i % 2 ? y + h : y) + J(a)]);
    return "M" + pts.map(F).join("L");
  };

  let dly = 0;
  const resetDelay = () => {
    dly = 0;
  };
  const P = (d: string, c: string, w = 6, step = 0.07) => {
    dly += step;
    return `<path class="ink" d="${d}" stroke="${c}" stroke-width="${w}" pathLength="1" style="--d:${dly.toFixed(2)}s"/>`;
  };

  const kid = (x: number, y: number, sz: number, c: string, skirt: boolean) => {
    let o =
      P(ring(x, y - sz * 1.55, sz * 0.36, sz * 0.4), c, 5) +
      P(seg([[x - sz * 0.14, y - sz * 1.5], [x, y - sz * 1.42], [x + sz * 0.14, y - sz * 1.5]], 1), c, 4, 0.02) +
      P(seg([[x, y - sz * 1.15], [x, y - sz * 0.45]], 1.5), c, 5);
    if (skirt) o += P(seg([[x, y - sz * 0.95], [x - sz * 0.38, y - sz * 0.4], [x + sz * 0.38, y - sz * 0.4], [x, y - sz * 0.95]], 1.5), c, 5);
    o +=
      P(seg([[x - sz * 0.55, y - sz * 0.82], [x, y - sz * 0.98], [x + sz * 0.55, y - sz * 0.82]], 2), c, 5) +
      P(seg([[x - sz * 0.25, y], [x, y - sz * 0.45], [x + sz * 0.25, y]], 1.5), c, 5);
    return o;
  };

  return { J, seg, ring, zig, P, kid, resetDelay };
}

/** Açılıştaki okul resmi: güneş, ev, ağaç, çimen ve el ele üç çocuk. */
export function heroDrawing() {
  const { J, seg, ring, zig, P, kid } = createKit();
  const W = "#ffffff", Y = "#ffd21f", K = "#ff7ab3", G = "#3ee68a";
  let h = "";
  h += P(ring(540, 92, 46, 46), Y, 7);
  for (let i = 0; i < 10; i++) {
    const t = (i / 10) * 6.283 + 0.2;
    h += P(seg([[540 + Math.cos(t) * 64, 92 + Math.sin(t) * 64], [540 + Math.cos(t) * 92, 92 + Math.sin(t) * 92]], 2), Y, 6, 0.03);
  }
  h += P(ring(110, 80, 52, 22, 0.12), W, 5) + P(ring(150, 66, 36, 22, 0.12), W, 5);
  h += P(zig(214, 170, 226, 92, 12, 4), K, 8, 0.02);
  h += P(seg([[196, 262], [328, 150], [460, 262], [196, 262]], 2.5), W, 7);
  h += P(seg([[214, 262], [214, 430], [444, 430], [444, 262]], 2.5), W, 7);
  h += P(seg([[300, 430], [300, 346], [358, 346], [358, 430]], 2), Y, 7) + P(ring(345, 392, 4, 4, 0.2), Y, 5, 0.02);
  h +=
    P(seg([[232, 288], [282, 288], [282, 330], [232, 330], [232, 288]], 1.5), W, 5) +
    P(seg([[257, 288], [257, 330]], 1), W, 4, 0.02) +
    P(seg([[376, 288], [426, 288], [426, 330], [376, 330], [376, 288]], 1.5), W, 5) +
    P(seg([[401, 288], [401, 330]], 1), W, 4, 0.02);
  h += P(seg([[92, 432], [98, 300], [90, 250]], 2), W, 8) + P(seg([[112, 432], [110, 300], [118, 250]], 2), W, 8);
  h += P(zig(40, 160, 140, 96, 13, 6), G, 9, 0.02);
  h += P(ring(104, 196, 82, 68, 0.1), G, 7);
  for (let i = 0; i < 4; i++) h += P(ring(70 + i * 22 + J(6), 190 + J(28), 6, 6, 0.2), K, 6, 0.02);
  h += P(seg([[10, 444], [620, 444]], 5), G, 6);
  for (let i = 0; i < 22; i++) {
    const x = 20 + i * 28 + J(6);
    h += P(seg([[x, 446], [x + J(5) + 4, 428 + J(5)]], 1), G, 4, 0.01);
  }
  h += kid(486, 500, 66, K, true) + kid(560, 500, 58, Y, false) + kid(414, 500, 54, W, true);
  h += P(seg([[450, 447], [468, 440]], 1), W, 5, 0.02) + P(seg([[506, 447], [526, 442]], 1), K, 5, 0.02);
  h += `<text x="636" y="516" text-anchor="end" class="hand" font-size="22" fill="#ffffff" opacity=".85">Defne, 5 yaş</text>`;
  return h;
}

export function logoDrawing() {
  const { seg, ring, P } = createKit(31);
  return (
    P(ring(20, 23, 13, 12, 0.08), "#ffd21f", 4, 0) +
    P(seg([[20, 11], [23, 4], [29, 2]], 1), "#3ee68a", 4, 0) +
    P(ring(15, 25, 2, 2, 0.2), "#ffd21f", 3, 0)
  );
}

export type IconName =
  | "sun" | "cup" | "circle" | "brush" | "ball" | "bowl" | "moon" | "apple" | "bubble" | "book" | "home" | "check" | "phone" | "whatsapp" | "calendar";

/** Program ve güvenlik listesi için küçük elle çizilmiş ikonlar. */
export function iconDrawing(k: IconName, c: string, seed: number) {
  const { seg, ring, zig, P } = createKit(seed);
  let o = "";
  if (k === "sun") {
    o = P(ring(28, 28, 10, 10), c, 4, 0);
    for (let i = 0; i < 8; i++) {
      const t = (i / 8) * 6.283;
      o += P(seg([[28 + Math.cos(t) * 16, 28 + Math.sin(t) * 16], [28 + Math.cos(t) * 24, 28 + Math.sin(t) * 24]], 1), c, 4, 0);
    }
  }
  if (k === "cup") o = P(seg([[12, 22], [16, 46], [38, 46], [42, 22], [12, 22]], 1.5), c, 4, 0) + P(ring(46, 32, 6, 7, 0.1, 0.6), c, 4, 0) + P(seg([[22, 16], [24, 8]], 1), c, 3, 0) + P(seg([[30, 16], [32, 8]], 1), c, 3, 0);
  if (k === "circle") {
    o = P(ring(28, 28, 20, 20, 0.05), c, 4, 0);
    for (let i = 0; i < 6; i++) {
      const t = (i / 6) * 6.283;
      o += P(ring(28 + Math.cos(t) * 20, 28 + Math.sin(t) * 20, 3.5, 3.5, 0.2), c, 4, 0);
    }
  }
  if (k === "brush") o = P(seg([[12, 46], [38, 14]], 1.5), c, 5, 0) + P(ring(42, 12, 6, 5, 0.2), c, 5, 0) + P(zig(8, 44, 14, 8, 5, 1), c, 3, 0);
  if (k === "ball") o = P(ring(28, 30, 19, 19), c, 4, 0) + P(seg([[10, 26], [28, 34], [46, 26]], 1.5), c, 4, 0) + P(seg([[28, 11], [24, 30], [28, 49]], 1.5), c, 4, 0);
  if (k === "bowl") o = P(seg([[6, 28], [50, 28]], 1), c, 4, 0) + P(seg([[8, 28], [18, 44], [38, 44], [48, 28]], 1.5), c, 4, 0) + P(seg([[36, 26], [46, 6]], 1), c, 4, 0);
  if (k === "moon") o = P(seg([[34, 8], [18, 14], [14, 32], [26, 46], [44, 42], [30, 36], [26, 22], [34, 8]], 1.2), c, 4, 0) + P(seg([[44, 14], [48, 18]], 1), c, 3, 0);
  if (k === "apple") o = P(ring(28, 32, 17, 15), c, 4, 0) + P(seg([[28, 18], [30, 8]], 1), c, 4, 0) + P(ring(36, 11, 5, 3, 0.2), c, 3, 0);
  if (k === "bubble") o = P(seg([[8, 12], [48, 12], [48, 36], [24, 36], [14, 46], [16, 36], [8, 36], [8, 12]], 1.2), c, 4, 0) + `<text x="28" y="30" text-anchor="middle" class="hand" font-size="15" fill="${c}">Hi!</text>`;
  if (k === "book") o = P(seg([[28, 14], [8, 10], [8, 42], [28, 46], [48, 42], [48, 10], [28, 14], [28, 46]], 1.2), c, 4, 0);
  if (k === "home") o = P(seg([[8, 28], [28, 10], [48, 28]], 1.5), c, 4, 0) + P(seg([[14, 24], [14, 46], [42, 46], [42, 24]], 1.5), c, 4, 0) + P(seg([[24, 46], [24, 34], [32, 34], [32, 46]], 1), c, 4, 0);
  if (k === "check") o = P(ring(18, 18, 15, 15, 0.06), c, 4, 0) + P(seg([[10, 18], [16, 25], [27, 10]], 1), c, 4, 0);
  if (k === "phone") {
    o =
      P(seg([[14, 12], [10, 18], [16, 32], [32, 46], [42, 44], [46, 36], [36, 32], [32, 36], [22, 26], [26, 20], [20, 10], [14, 12]], 1.2), c, 4, 0);
  }
  if (k === "whatsapp") {
    o =
      P(ring(28, 26, 18, 17, 0.06, 0.92), c, 4, 0) +
      P(seg([[15, 38], [10, 48], [21, 43]], 1), c, 4, 0) +
      P(seg([[22, 22], [26, 30], [34, 32]], 1), c, 3.5, 0);
  }
  if (k === "calendar") {
    o =
      P(seg([[10, 16], [46, 16], [46, 46], [10, 46], [10, 16]], 1.2), c, 4, 0) +
      P(seg([[10, 25], [46, 25]], 1), c, 3.5, 0) +
      P(seg([[19, 10], [19, 20]], 1), c, 4, 0) +
      P(seg([[37, 10], [37, 20]], 1), c, 4, 0) +
      P(ring(28, 35, 4, 4, 0.15), c, 4, 0);
  }
  return o;
}

export type SubpageArtKind =
  | "about"
  | "groups"
  | "food"
  | "fees"
  | "faq"
  | "contact"
  | "team"
  | "gallery"
  | "region"
  | "privacy";

/** Alt sayfa hero alanları için konuya özel keçeli kalem çizimleri (viewBox 0 0 420 280). */
export function subpageDrawing(kind: SubpageArtKind): string {
  const seedMap: Record<SubpageArtKind, number> = {
    about: 3011,
    groups: 3022,
    food: 3033,
    fees: 3044,
    faq: 3055,
    contact: 3066,
    team: 3077,
    gallery: 3088,
    region: 3099,
    privacy: 3110,
  };
  const { J, seg, ring, zig, P, kid } = createKit(seedMap[kind]);
  const W = "#ffffff", Y = "#ffd21f", K = "#ff7ab3", G = "#3ee68a";
  let h = "";

  if (kind === "about") {
    // Güneş, bahçe ağacı, çimen ve el ele iki çocuk
    h += P(ring(340, 56, 28, 28), Y, 6);
    for (let i = 0; i < 8; i++) {
      const t = (i / 8) * 6.283;
      h += P(seg([[340 + Math.cos(t) * 38, 56 + Math.sin(t) * 38], [340 + Math.cos(t) * 52, 56 + Math.sin(t) * 52]], 1.5), Y, 4, 0.03);
    }
    h += P(seg([[104, 240], [108, 155]], 2), W, 7) + P(seg([[118, 240], [116, 155]], 2), W, 7);
    h += P(zig(60, 82, 102, 68, 12, 5), G, 8, 0.02) + P(ring(110, 112, 62, 50, 0.09), G, 6);
    h += P(ring(88, 106, 5, 5, 0.2), K, 5) + P(ring(132, 120, 5, 5, 0.2), K, 5);
    h += P(seg([[20, 242], [400, 242]], 4), G, 5);
    h += kid(230, 240, 52, K, true) + kid(298, 240, 56, Y, false);
    h += P(seg([[258, 198], [270, 194]], 1), W, 4);
  } else if (kind === "groups") {
    // 4 farklı boyda çocuk + boy çizgisi
    h += P(seg([[24, 244], [396, 244]], 3), G, 5);
    h += kid(78, 242, 34, W, false);
    h += kid(162, 242, 44, K, true);
    h += kid(250, 242, 54, Y, false);
    h += kid(340, 242, 64, G, true);
    h += P(seg([[64, 150], [356, 62]], 2), Y, 4, 0.04);
    h += P(ring(356, 62, 12, 12, 0.1), Y, 5);
  } else if (kind === "food") {
    // Sıcak kâse, buhar, elma ve fincan
    h += P(seg([[92, 160], [238, 160]], 2), W, 6);
    h += P(seg([[100, 160], [126, 224], [204, 224], [230, 160]], 2), W, 6);
    h += P(zig(118, 174, 92, 34, 12, 2), K, 6, 0.02);
    h += P(seg([[140, 140], [134, 114], [144, 92]], 2), Y, 4) + P(seg([[176, 140], [170, 110], [180, 86]], 2), Y, 4);
    h += P(ring(316, 182, 42, 38, 0.08), G, 6) + P(seg([[316, 146], [322, 118]], 1.5), Y, 5) + P(ring(338, 128, 14, 7, 0.15), G, 4);
    h += P(seg([[36, 236], [384, 236]], 3), Y, 5);
  } else if (kind === "fees") {
    // Defter, kalem ve yıldız rozeti
    h += P(seg([[86, 56], [236, 56], [236, 238], [86, 238], [86, 56]], 2), W, 6);
    h += P(seg([[116, 98], [204, 98]], 1.5), Y, 5) + P(seg([[116, 132], [194, 132]], 1.5), K, 5) + P(seg([[116, 166], [184, 166]], 1.5), G, 5);
    h += P(seg([[116, 200], [156, 200]], 1.5), W, 5);
    h += P(ring(312, 140, 56, 56, 0.06), Y, 6);
    h += P(seg([[290, 142], [306, 158], [336, 122]], 1.5), G, 6);
    h += P(seg([[262, 230], [344, 72]], 2), K, 6);
  } else if (kind === "faq") {
    // Büyük konuşma balonu ve soru işareti + küçük balonlar
    h += P(seg([[76, 56], [268, 56], [268, 186], [146, 186], [104, 224], [116, 186], [76, 186], [76, 56]], 2), W, 6);
    h += P(ring(172, 102, 24, 22, 0.08, 0.75), Y, 6) + P(seg([[172, 124], [172, 146]], 1.5), Y, 6) + P(ring(172, 164, 4, 4, 0.2), Y, 5);
    h += P(seg([[262, 138], [372, 138], [372, 218], [336, 218], [348, 244], [316, 218], [262, 218], [262, 138]], 2), K, 5);
    h += P(seg([[290, 178], [310, 194], [344, 160]], 1.5), G, 5);
  } else if (kind === "contact") {
    // Konum pini, kıvrımlı yol ve okul evi
    h += P(ring(140, 108, 40, 40, 0.07), Y, 6) + P(seg([[104, 126], [140, 204], [176, 126]], 1.5), Y, 6) + P(ring(140, 106, 14, 14, 0.1), K, 5);
    h += P(seg([[36, 238], [136, 216], [244, 238], [386, 214]], 3), G, 5);
    h += P(seg([[248, 130], [312, 82], [376, 130], [248, 130]], 2), K, 6);
    h += P(seg([[260, 130], [260, 216], [364, 216], [364, 130]], 2), W, 6);
    h += P(seg([[298, 216], [298, 168], [326, 168], [326, 216]], 1.5), Y, 5);
  } else if (kind === "team") {
    // Öğretmen figürü ve iki çocuk + yıldızlar
    h += kid(196, 244, 86, W, true);
    h += kid(102, 244, 52, K, false);
    h += kid(298, 244, 54, Y, true);
    h += P(ring(88, 66, 14, 14, 0.1), Y, 5) + P(ring(326, 74, 16, 16, 0.1), G, 5) + P(ring(210, 44, 10, 10, 0.1), K, 5);
    h += P(seg([[28, 246], [392, 246]], 3), G, 5);
  } else if (kind === "gallery") {
    // Fotoğraf makinesi + asılı resim çerçevesi
    h += P(seg([[68, 96], [134, 96], [148, 72], [204, 72], [218, 96], [266, 96], [266, 224], [68, 224], [68, 96]], 2), W, 6);
    h += P(ring(168, 160, 38, 38, 0.06), Y, 6) + P(ring(168, 160, 18, 18, 0.08), K, 5) + P(ring(236, 122, 7, 7, 0.2), G, 5);
    h += P(seg([[294, 78], [382, 78], [382, 190], [294, 190], [294, 78]], 2), K, 5);
    h += P(seg([[306, 166], [332, 134], [352, 152], [372, 124]], 1.5), G, 5) + P(ring(326, 108, 10, 10, 0.1), Y, 4);
  } else if (kind === "region") {
    // Okul servisi (sarı otobüs), güneş ve yol
    h += P(ring(344, 56, 24, 24), Y, 5);
    h += P(seg([[66, 114], [278, 114], [296, 154], [296, 206], [66, 206], [66, 114]], 2), Y, 7);
    h += P(seg([[92, 132], [132, 132], [132, 162], [92, 162], [92, 132]], 1), W, 4);
    h += P(seg([[152, 132], [192, 132], [192, 162], [152, 162], [152, 132]], 1), W, 4);
    h += P(seg([[212, 132], [260, 132], [272, 162], [212, 162], [212, 132]], 1), W, 4);
    h += P(ring(116, 214, 20, 20, 0.08), W, 6) + P(ring(244, 214, 20, 20, 0.08), W, 6);
    h += P(seg([[20, 238], [400, 238]], 3), G, 5);
    for (let i = 0; i < 6; i++) h += P(seg([[42 + i * 62 + J(2), 252], [72 + i * 62 + J(2), 252]], 1), W, 4, 0.02);
  } else {
    // privacy / 404: kalkan ve tik
    h += P(seg([[210, 44], [306, 78], [292, 178], [210, 242], [128, 178], [114, 78], [210, 44]], 2), W, 6);
    h += P(seg([[168, 144], [198, 174], [256, 112]], 2), G, 7);
    h += P(ring(342, 86, 14, 14, 0.1), Y, 4) + P(ring(78, 120, 12, 12, 0.1), K, 4);
  }

  return h;
}
