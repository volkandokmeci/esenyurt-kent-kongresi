// Kurucu metindeki hesaplar. Her işlev dayandığı maddeyle birlikte yazılmıştır; tests/ klasöründe sınanır.

/** Madde 17: 1 taban sandalye + nüfus payı, kalanlar en büyük kesirden başlayarak. */
export function allocate(populations: number[], seats = 1050): number[] {
  const total = populations.reduce((a, b) => a + b, 0);
  const pool = seats - populations.length;
  // Tamsayı aritmetiği: kesir karşılaştırmasında yuvarlama hatası oluşmaz.
  const out = populations.map((p) => 1 + Math.floor((pool * p) / total));
  const rest = populations.map((p, i) => ({ i, r: (pool * p) % total })).sort((a, b) => b.r - a.r);
  const left = seats - out.reduce((a, b) => a + b, 0);
  for (let k = 0; k < left; k++) out[rest[k].i]++;
  return out;
}

export const moreThanHalf = (n: number) => Math.floor(n / 2) + 1;
export const atLeast = (n: number, num: number, den: number) => Math.ceil((n * num) / den);

export interface Verdict { quorumNeed: number; quorumOk: boolean; yesNeed: number; yesOk: boolean; ok: boolean }
export type Decision = 'olagan' | 'kurucu' | 'degisiklik';

/** Madde 26, 27 ve 76. */
export function decide(type: Decision, n: number, present: number, yes: number): Verdict {
  const quorumNeed = type === 'olagan' ? moreThanHalf(n) : type === 'kurucu' ? atLeast(n, 2, 3) : atLeast(n, 3, 4);
  const yesNeed = type === 'olagan' ? moreThanHalf(present) : type === 'kurucu' ? atLeast(n, 3, 5) : atLeast(n, 2, 3);
  const quorumOk = present >= quorumNeed;
  const yesOk = yes >= yesNeed;
  return { quorumNeed, quorumOk, yesNeed, yesOk, ok: quorumOk && yesOk };
}

/** Madde 52: katılım kesin listenin üçte ikisi, kazanan geçerli oyların yarısından fazlası. */
export function firstRound(n: number, signed: number, votes: { a: number; b: number; none: number }) {
  const valid = votes.a + votes.b + votes.none;
  const signNeed = atLeast(n, 2, 3);
  const need = moreThanHalf(valid);
  const signOk = signed >= signNeed;
  const result = !signOk ? 'katilim' : votes.a >= need ? 'a' : votes.b >= need ? 'b' : votes.none >= need ? 'hicbiri' : 'ikinci';
  return { valid, signNeed, signOk, need, result: result as 'katilim' | 'a' | 'b' | 'hicbiri' | 'ikinci' };
}

export const fmt = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
export const pct = (n: number) => '%' + n.toFixed(2).replace('.', ',');
export const lower = (s: string) => s.toLocaleLowerCase('tr');
