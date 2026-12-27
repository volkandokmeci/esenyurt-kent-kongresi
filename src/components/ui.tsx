import type { ReactNode } from 'react';
import { Link } from '../lib/router';

export function PageHead({ title, children, aside }: { title: string; children: ReactNode; aside?: ReactNode }) {
  return (
    <div className="border-b border-line bg-mist">
      <div className="wrap grid gap-8 py-12 sm:py-16 lg:grid-cols-[1fr_auto] lg:items-end">
        <div className="max-w-3xl"><h1>{title}</h1><div className="mt-5 text-xl leading-relaxed">{children}</div></div>
        {aside}
      </div>
    </div>
  );
}
export function Section({ title, intro, children, tint, id }: { title?: string; intro?: ReactNode; children: ReactNode; tint?: boolean; id?: string }) {
  return (
    <section id={id} className={tint ? 'bg-mist' : ''}>
      <div className="wrap py-14 sm:py-20">
        {title && <h2 className="max-w-3xl">{title}</h2>}
        {intro && <div className="mt-4 max-w-3xl">{intro}</div>}
        <div className={title ? 'mt-9' : ''}>{children}</div>
      </div>
    </section>
  );
}
/** Madde atıfı: kurucu metindeki ilgili maddeye götürür. */
export const Md = ({ n }: { n: number }) => <Link to={`/kurucu-metin#madde-${n}`} className="link whitespace-nowrap">Madde {n}</Link>;

export function Facts({ items }: { items: [string, ReactNode][] }) {
  return (
    <dl className="grid grid-cols-2 gap-x-8 gap-y-6 md:grid-cols-4">
      {items.map(([k, v]) => <div key={k} className="flex flex-col-reverse justify-end border-t-2 border-ink pt-3"><dt>{k}</dt><dd className="num text-3xl sm:text-4xl">{v}</dd></div>)}
    </dl>
  );
}
export function Range({ label, value, min, max, step = 1, onChange, show }: { label: string; value: number; min: number; max: number; step?: number; onChange: (n: number) => void; show: string }) {
  return (
    <label className="block">
      <span className="flex items-baseline justify-between gap-4 text-ink"><span className="font-semibold">{label}</span><span className="num text-xl">{show}</span></span>
      <input type="range" min={min} max={max} step={step} value={value} aria-valuetext={show} onChange={(e) => onChange(Number(e.target.value))} />
    </label>
  );
}
