// Timeline dari naskah: perkiraan (tanpa VO) atau timestamp VO asli (vo-words.json).
import type { CapWord } from "../ledger/components";
import { TIMING } from "../ledger/tokens";
import { SEGMENTS } from "./script";

export const FPS = 30;
const D = TIMING.dissolve;

import VO_JSON from "./vo-words.json";

type VoWord = { text: string; start: number; end: number };
// vo-words.json berisi [] sebelum VO dibuat -> timing perkiraan
const VO_WORDS: VoWord[] | null = (VO_JSON as VoWord[]).length ? (VO_JSON as VoWord[]) : null;
export const HAS_VO = !!VO_WORDS;

// Perkiraan bila belum ada VO
const WPS = 2.6; // kata per detik
const PILL_GAP = 0.22;
const SEG_GAP = 0.55;
const LEAD = 0.25;
const OUTRO = 3.0; // detik tahan di akhir

const tokens = (s: string) => s.trim().split(/\s+/);

type Span = { start: number; end: number };
const spans: Span[][] = [];
{
  let t = LEAD;
  let wi = 0;
  SEGMENTS.forEach((seg, si) => {
    if (si > 0 && !VO_WORDS) t += SEG_GAP;
    spans.push(
      seg.pills.map((p) => {
        const n = tokens(p.vo).length;
        let sp: Span;
        if (VO_WORDS) {
          const ws = VO_WORDS.slice(wi, wi + n);
          sp = { start: ws[0].start, end: ws[ws.length - 1].end };
        } else {
          sp = { start: t, end: t + n / WPS };
          t = sp.end + PILL_GAP;
        }
        wi += n;
        return sp;
      })
    );
  });
  if (VO_WORDS && wi !== VO_WORDS.length) {
    throw new Error(`vo-words.json punya ${VO_WORDS.length} kata, naskah ${wi} kata`);
  }
}

const fr = (s: number) => Math.round(s * FPS);

/** frame absolut mulai tiap segmen (segmen baru sudah penuh di frame ini) */
export const SEG_START: number[] = spans.map((sp, i) => (i === 0 ? 0 : fr(sp[0].start) - 6));
const lastEnd = spans[spans.length - 1].slice(-1)[0].end;
export const TOTAL = fr(lastEnd + OUTRO);
export const SEG_END: number[] = SEG_START.map((_, i) => (i < SEG_START.length - 1 ? SEG_START[i + 1] : TOTAL));
/** Sequence.from untuk segmen i (overlap D frame dengan segmen sebelumnya) */
export const seqFrom = (i: number) => (i === 0 ? 0 : SEG_START[i] - D);
export const seqDur = (i: number) => SEG_END[i] - seqFrom(i);

/** frame absolut di pill (fraksi 0..1 dari durasi ucapan pill) */
export const P = (seg: number, pill: number, frac = 0) => {
  const s = spans[seg][pill];
  return fr(s.start + (s.end - s.start) * frac);
};

export type PillTiming = { from: number; to: number; words: CapWord[] };
/** pill caption per segmen, dalam frame RELATIF terhadap Sequence segmen */
export const pillsFor = (seg: number): PillTiming[] => {
  const base = seqFrom(seg);
  return SEGMENTS[seg].pills.map((p, i) => {
    const s = spans[seg][i];
    const from = fr(s.start) - 3 - base;
    const next = i < spans[seg].length - 1 ? fr(spans[seg][i + 1].start) - 3 - base - 1 : SEG_END[seg] - base - D;
    const caps = tokens(p.cap);
    const totalChars = caps.reduce((a, w) => a + w.length + 1, 0);
    let acc = 0;
    const dur = (s.end - s.start) * FPS;
    const words = caps.map((w) => {
      const at = Math.round((acc / totalChars) * dur) + 3;
      acc += w.length + 1;
      return { w, at };
    });
    return { from, to: next, words };
  });
};
