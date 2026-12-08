import { iconDrawing, type IconName } from "@/lib/doodle";

/** Elle çizilmiş küçük ikon. Çizim, tohumlu rastgele sayılarla üretilen SVG yollarıdır. */
export function Icon({ name, color, seed }: { name: IconName; color: string; seed: number }) {
  const v = name === "check" ? 36 : 56;
  return <svg viewBox={`0 0 ${v} ${v}`} aria-hidden="true" dangerouslySetInnerHTML={{ __html: iconDrawing(name, color, seed) }} />;
}
