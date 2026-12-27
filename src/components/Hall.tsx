import { NEIGHBORHOODS } from '../data/neighborhoods';

// 1.500 koltuk, 22 sıralı yarım daire. Koltuklar açıya göre dağıtılır; böylece her mahalle kendi diliminde oturur.
const ROWS = 22, R0 = 150, DR = 15.5;
const radii = Array.from({ length: ROWS }, (_, i) => R0 + i * DR);
const sum = radii.reduce((a, b) => a + b, 0);
const counts = radii.map((r) => Math.floor((1500 * r) / sum));
for (let i = ROWS - 1, left = 1500 - counts.reduce((a, b) => a + b, 0); left > 0; i--, left--) counts[i]++;
const slots = radii.flatMap((r, i) => Array.from({ length: counts[i] }, (_, k) => {
  const t = (k + 0.5) / counts[i];
  return { t, x: +(500 - Math.cos(t * Math.PI) * r).toFixed(1), y: +(492 - Math.sin(t * Math.PI) * r).toFixed(1) };
})).sort((a, b) => a.t - b.t);

export type Channel = 'mahalle' | 'kurum' | 'bag';
export interface Seat { no: number; x: number; y: number; channel: Channel; hood?: string }
const owners = NEIGHBORHOODS.flatMap((n) => Array<string>(n.delegates).fill(n.id));
export const SEATS: Seat[] = slots.map((s, i) => ({ no: i + 1, x: s.x, y: s.y, channel: i < 1050 ? 'mahalle' : i < 1350 ? 'kurum' : 'bag', hood: owners[i] }));
export const COLOR: Record<Channel, string> = { mahalle: '#026762', kurum: '#011e44', bag: '#feb405' };

export function Hall({ channel, hood, picked, onPick }: { channel?: Channel; hood?: string; picked?: number; onPick?: (s: Seat) => void }) {
  return (
    <svg viewBox="0 0 1000 505" className="w-full" role="img" aria-label="1.500 koltuğun üç temsil kanalına dağılımı: 1.050 mahalle, 300 kurum, 150 kentle bağ">
      <g onClick={(e) => { const i = (e.target as SVGElement).dataset.i; if (i) onPick?.(SEATS[+i]); }}>
        {SEATS.map((s, i) => {
          const on = (!channel || s.channel === channel) && (!hood || s.hood === hood);
          return <circle key={i} data-i={i} cx={s.x} cy={s.y} r={picked === s.no ? 8 : 5.4} fill={COLOR[s.channel]} opacity={on ? 1 : 0.13} stroke={picked === s.no ? '#011e44' : 'none'} strokeWidth="3" className={onPick ? 'cursor-pointer' : ''} />;
        })}
      </g>
      <text x="500" y="452" textAnchor="middle" fontSize="58" fontWeight="800" fill="#011e44" style={{ fontFamily: 'var(--font-display)' }}>1.500</text>
      <text x="500" y="484" textAnchor="middle" fontSize="23" fill="#3a4c63">delege</text>
    </svg>
  );
}
