import { useState } from 'react';
import { NEIGHBORHOODS, type Neighborhood } from '../data/neighborhoods';
import { fmt } from '../lib/rules';
import { useRouter, href } from '../lib/router';

const R = 40, W = Math.sqrt(3) * R;
const pts = Array.from({ length: 6 }, (_, i) => { const a = Math.PI / 6 + (i * Math.PI) / 3; return `${(Math.cos(a) * (R - 2)).toFixed(1)},${(Math.sin(a) * (R - 2)).toFixed(1)}`; }).join(' ');
export const BANDS: [number, string, string, string][] = [[14, '9–14', '#d5ebe8', '#011e44'], [19, '15–19', '#a3d3cd', '#011e44'], [29, '20–29', '#4b9f99', '#011e44'], [34, '30–34', '#026762', '#fff'], [99, '35–44', '#011e44', '#fff']];
const band = (d: number) => BANDS.find((b) => d <= b[0])!;
const SHORT: Record<string, string[]> = { 'Barbaros Hayrettin Paşa': ['Barbaros', 'H. Paşa'], 'Necip Fazıl Kısakürek': ['N. Fazıl', 'Kısakürek'], 'Mehmet Akif Ersoy': ['M. Akif', 'Ersoy'], 'Selahaddin Eyyubi': ['Selahaddin', 'Eyyubi'] };
const words = (n: string) => SHORT[n] ?? n.split(' ');

export function HexMap({ active }: { active?: string }) {
  const { go } = useRouter();
  const [hover, setHover] = useState<Neighborhood | null>(null);
  return (
    <figure>
      <svg viewBox={`-40 -42 ${(W * 7.5 + 10).toFixed(1)} ${R * 1.5 * 9 + 84}`} className="w-full" role="group" aria-label="Esenyurt'un 43 mahallesinin şematik haritası">
        {NEIGHBORHOODS.map((n) => {
          const [, , fill, text] = band(n.delegates);
          const on = active === n.id || hover?.id === n.id;
          const w = words(n.name);
          return (
            <g key={n.id} transform={`translate(${((n.hex[0] * W) / 2).toFixed(1)} ${n.hex[1] * R * 1.5})`}><a href={href(`/mahalleler/${n.id}`)}
              onMouseEnter={() => setHover(n)} onMouseLeave={() => setHover(null)} onFocus={() => setHover(n)} onBlur={() => setHover(null)}
              onClick={(e) => { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); go(`/mahalleler/${n.id}`); }}>
              <polygon points={pts} fill={on ? '#feb405' : fill} />
              <g fill={on ? '#011e44' : text} textAnchor="middle" style={{ fontFamily: 'var(--font-display)' }}>
                {w.map((x, i) => <text key={x} y={-9 + i * 11.5 - (w.length - 1) * 5} fontSize="10.4" fontWeight="650">{x}</text>)}
                <text y={w.length > 1 ? 22 : 17} fontSize="18" fontWeight="800">{n.delegates}</text>
              </g>
            </a></g>
          );
        })}
      </svg>
      <figcaption className="mt-3 text-base">
        <span className="flex flex-wrap gap-x-4 gap-y-1">{BANDS.map(([, l, c]) => <span key={l} className="inline-flex items-center gap-1.5"><span className="size-3.5 rounded-sm" style={{ background: c }} />{l}</span>)}<span>delege</span></span>
        <span className="mt-1 block min-h-7 text-ink">{hover ? <><strong>{hover.name}</strong>: {fmt(hover.population)} kişi, {hover.delegates} delege</> : 'Şematik gösterimdir, mahalle sınırı değildir.'}</span>
      </figcaption>
    </figure>
  );
}
