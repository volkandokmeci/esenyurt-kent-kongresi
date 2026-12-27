import { useState } from 'react';
import { BUDGETS } from '../data/budget';
import { fmt } from '../lib/rules';
import { Md, PageHead, Range, Section } from '../components/ui';

const total = (b: (typeof BUDGETS)[number]) => b.items.reduce((s: number, i) => s + i.qty * i.unit, 0);
export function Budget() {
  const [id, setId] = useState<string>('standart');
  const [up, setUp] = useState(0);
  const b = BUDGETS.find((x) => x.id === id)!;
  const base = total(b), limit = Math.round(base * 1.1), need = Math.round(base * (1 + up / 100)), left = limit - need;
  return (
    <>
      <PageHead title="Kongrenin bir yıllık bütçesi">Üç seçenek için kalem kalem planlama. Tutarlar varsayımdır; fiyat teklifi veya onaylanmış gider değildir.</PageHead>
      <Section>
        <div className="grid gap-4 md:grid-cols-3" role="group" aria-label="Bütçe seçeneği">
          {BUDGETS.map((x) => <button key={x.id} aria-pressed={id === x.id} onClick={() => setId(x.id)} className={`rounded-md border-2 p-6 text-left ${id === x.id ? 'border-teal bg-mist' : 'border-line hover:border-teal/50'}`}><strong className="block text-ink">{x.name}</strong><span className="num mt-1 block text-3xl">{fmt(total(x) * 1.1)} TL</span><span className="mt-2 block">{x.desc}</span></button>)}
        </div>
        <div className="mt-14 grid gap-14 lg:grid-cols-[1.4fr_1fr]">
          <div className="min-w-0">
            <h2>{b.name} seçeneğin kalemleri</h2>
            <div className="mt-5 overflow-x-auto" tabIndex={0} role="region" aria-label="Bütçe kalemleri tablosu"><table className="w-full min-w-md text-left">
              <thead><tr className="border-b-2 border-ink text-ink"><th className="py-2">Kalem</th><th className="py-2 text-right">Adet</th><th className="py-2 text-right">Birim (TL)</th><th className="py-2 text-right">Yıllık (TL)</th></tr></thead>
              <tbody className="tabular-nums">{b.items.map((i) => <tr key={i.name} className="border-b border-line"><td className="py-2.5">{i.name}</td><td className="py-2.5 text-right">{fmt(i.qty)}</td><td className="py-2.5 text-right">{fmt(i.unit)}</td><td className="py-2.5 text-right text-ink">{fmt(i.qty * i.unit)}</td></tr>)}</tbody>
              <tfoot className="text-ink">{[['Ara toplam', base], ['%10 ihtiyat', limit - base], ['Planlama sınırı', limit]].map(([l, v], i) => <tr key={l} className={i === 2 ? 'border-t-2 border-ink font-bold' : ''}><td colSpan={3} className="py-2.5">{l}</td><td className="py-2.5 text-right tabular-nums">{fmt(v as number)}</td></tr>)}</tfoot>
            </table></div>
          </div>
          <div className="self-start rounded-md bg-mist p-6 sm:p-8 lg:sticky lg:top-28">
            <h2 className="!text-2xl">Fiyatlar artarsa?</h2>
            <div className="mt-5"><Range label="Fiyat artışı" value={up} min={0} max={60} onChange={setUp} show={`%${up}`} /></div>
            <dl className="mt-5" aria-live="polite">{[['Yeni ihtiyaç', `${fmt(need)} TL`], ['Planlama sınırı', `${fmt(limit)} TL`], [left >= 0 ? 'Kalan ihtiyat' : 'Karşılanamayan tutar', `${fmt(Math.abs(left))} TL`]].map(([k, v], i) => <div key={k} className={`flex justify-between gap-4 border-t border-ink/15 py-3 ${i === 2 && left < 0 ? 'text-[#a3341c]' : 'text-ink'}`}><dt>{k}</dt><dd className="font-bold tabular-nums">{v}</dd></div>)}</dl>
            <p className="mt-3 text-base">{left < 0 ? 'İhtiyat yetmez. Kapsamı değiştirmek için genel kurula dönülür.' : 'Artış ihtiyat payı içinde karşılanır.'}</p>
          </div>
        </div>
      </Section>
      <Section tint title="Para nasıl yönetilir?">
        <ul className="max-w-3xl space-y-4">
          <li>Kongre adına kişisel hesapta para toplanamaz. Adaylardan katkı kabul edilmez (<Md n={67} />).</li>
          <li>Bütçenin yüzde beşini aşan alımda en az üç teklif aranır. Alım bölünemez (<Md n={68} />).</li>
          <li>Talep eden, teslimi doğrulayan ve ödemeyi onaylayan kişiler ayrıdır. Aylık özet yayımlanır (<Md n={69} />).</li>
          <li>Tam kapasitede delege başına yaklaşık {fmt(limit / 1500)} TL kaynak gerekir. Bu tutar aidat değildir.</li>
        </ul>
        <p className="note mt-8 max-w-3xl">Şu anda bu öneri adına bağış veya ödeme toplanmıyor.</p>
      </Section>
    </>
  );
}
