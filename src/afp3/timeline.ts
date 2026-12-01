// Timeline Paper Mono: perkiraan (tanpa VO) atau timestamp VO asli (vo-words.json).
import { T } from "../design3/tokens";
import { OUTRO_FRAMES, OUTRO_VO, SCENES } from "./script";
import VO_JSON from "./vo-words.json";

export const FPS = 30;
type VoWord = { text: string; start: number; end: number };
const VO_WORDS: VoWord[] | null = (VO_JSON as VoWord[]).length ? (VO_JSON as VoWord[]) : null;
export const HAS_VO = !!VO_WORDS;

// Perkiraan: ±150 kata/menit (VO Indonesia sedikit lebih lambat dari referensi 160)
const WPS = 2.3;
const SCENE_GAP = 0.2; // jeda antar-kalimat
const LEAD = 0.2;

const tokens = (s: string) => s.trim().split(/\s+/);
const ALL = [...SCENES.map((s) => s.vo), OUTRO_VO];

/** waktu mulai (detik) tiap kata, per scene (scene terakhir = outro) */
const wordStarts: number[][] = [];
{
  let t = LEAD;
  let wi = 0;
  ALL.forEach((vo, si) => {
    const n = tokens(vo).length;
    if (VO_WORDS) {
      wordStarts.push(VO_WORDS.slice(wi, wi + n).map((w) => w.start));
    } else {
      if (si > 0) t += SCENE_GAP + (si === ALL.length - 1 ? 0.5 : 0);
      wordStarts.push(Array.from({ length: n }, (_, k) => t + k / WPS));
      t += n / WPS;
    }
    wi += n;
  });
  if (VO_WORDS && wi !== VO_WORDS.length) throw new Error(`vo-words.json ${VO_WORDS.length} kata, naskah ${wi} kata`);
}

const fr = (s: number) => Math.round(s * FPS);
/** frame absolut saat kata ke-k scene s diucapkan */
export const wAbs = (s: number, k: number) => fr(wordStarts[s][Math.min(k, wordStarts[s].length - 1)]);

const N = SCENES.length;
/** frame mulai tiap scene isi; scene 0 mulai di 0 */
export const SCENE_START: number[] = SCENES.map((_, i) => (i === 0 ? 0 : wAbs(i, 0) - 4));
/** outro mulai sedikit sebelum kata CTA pertama */
export const OUTRO_START = wAbs(N, 0) - 12;
export const SCENE_END: number[] = SCENES.map((_, i) => (i < N - 1 ? SCENE_START[i + 1] : OUTRO_START));
export const TOTAL = OUTRO_START + OUTRO_FRAMES;
/** durasi Sequence scene i dan frame mulai blur-out */
export const sceneDur = (i: number) => SCENE_END[i] - SCENE_START[i];
export const exitAt = (i: number) => sceneDur(i) - T.gap - T.wordOut;
/** frame relatif terhadap scene i untuk kata ke-k */
export const wRel = (i: number, k: number) => wAbs(i, k) - SCENE_START[i];
/** frame relatif outro untuk kata CTA ke-k */
export const outroRel = (k: number) => wAbs(N, k) - OUTRO_START;
