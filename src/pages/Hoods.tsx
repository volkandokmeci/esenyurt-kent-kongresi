import { useState } from 'react';
import { Link } from '../lib/router';
import { NEIGHBORHOODS, RANKED, TOTAL_POPULATION, type Neighborhood } from '../data/neighborhoods';
import { fmt, lower, pct } from '../lib/rules';
import { HexMap } from '../components/HexMap';
import { Hall } from '../components/Hall';
import { Facts, Md, PageHead, Section } from '../components/ui';

export function Hoods() {
  const [q, setQ] = useState('');
  const [sort, setSort] = useState<'ad' | 'nufus'>('ad');
  const list = (sort === 'ad' ? NEIGHBORHOODS : RANKED).filter((n) => lower(n.name).includes(lower(q.trim())));
  return (
    <>
      <PageHead title="43 mahalle, 1.050 delege">Her mahalle önce bir sandalye alır. Kalan 1.007 sandalye 2025 nüfusuna göre dağıtılır. Yöntem kurucu metinde yazılıdır (<Md n={17} />).</PageHead>
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div className="lg:sticky lg:top-28 lg:self-start"><HexMap /></div>
          <div>
            <div className="mb-4 flex flex-wrap gap-3">
              <input className="field flex-1" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Mahalle ara" aria-label="Mahalle ara" />
              <select className="field !w-auto" value={sort} onChange={(e) => setSort(e.target.value as 'ad')} aria-label="Sıralama"><option value="ad">Ada göre</option><option value="nufus">Nüfusa göre</option></select>
            </div>
            <table className="w-full text-left">
              <thead><tr className="border-b-2 border-ink text-ink"><th className="py-2">Mahalle</th><th className="py-2 text-right">Nüfus</th><th className="py-2 text-right">Delege</th></tr></thead>
              <tbody>{list.map((n) => <tr key={n.id} className="border-b border-line hover:bg-mist"><td className="py-2"><Link to={`/mahalleler/${n.id}`} className="link">{n.name}</Link></td><td className="py-2 text-right tabular-nums">{fmt(n.population)}</td><td className="num py-2 text-right">{n.delegates}</td></tr>)}</tbody>
              {!q && <tfoot><tr className="text-ink"><th className="py-3">Toplam</th><td className="num py-3 text-right">{fmt(TOTAL_POPULATION)}</td><td className="num py-3 text-right">1.050</td></tr></tfoot>}
            </table>
            {!list.length && <p className="py-4">“{q}” ile eşleşen mahalle yok. Adın ilk birkaç harfini yazmayı deneyin.</p>}
            <p className="mt-5 text-base">Nüfus: TÜİK ADNKS 2025 mahalle verileri, Nufusune.com üzerinden derlenmiştir. Kesin dağılım başvuru öncesinde yeniden kontrol edilir.</p>
          </div>
        </div>
      </Section>
    </>
  );
}

export function Hood({ n }: { n: Neighborhood }) {
  const raw = 1007 * n.population, whole = Math.floor(raw / TOTAL_POPULATION);
  const extra = n.delegates - 1 - whole;
  const same = NEIGHBORHOODS.filter((x) => x.group === n.group);
  return (
    <>
      <PageHead title={`${n.name} Mahallesi`}><Link to="/mahalleler" className="link">Tüm mahalleler</Link></PageHead>
      <Section>
        <Facts items={[['Nüfus (2025)', fmt(n.population)], ['Delege', n.delegates], ['Nüfus sırası', `${RANKED.indexOf(n) + 1} / 43`], ['İlçe nüfusundaki payı', pct((100 * n.population) / TOTAL_POPULATION)]]} />
        <div className="mt-14 grid gap-12 lg:grid-cols-2">
          <div className="space-y-10">
            <div>
              <h2>{n.delegates} delege nasıl hesaplandı?</h2>
              <table className="mt-5 w-full"><tbody>
                {[['Her mahalleye verilen taban sandalye', 1], [`Nüfus payı: 1.007 × ${fmt(n.population)} ÷ ${fmt(TOTAL_POPULATION)} = ${(raw / TOTAL_POPULATION).toFixed(4).replace('.', ',')}`, whole], ['En büyük kesirden gelen sandalye', extra]].map(([a, b]) => <tr key={a} className="border-b border-line"><td className="py-2.5 pr-4">{a}</td><td className="num py-2.5 text-right text-xl">{b}</td></tr>)}
                <tr className="text-ink"><th className="py-2.5 text-left">Toplam</th><td className="num py-2.5 text-right text-xl">{n.delegates}</td></tr>
              </tbody></table>
              <p className="mt-3">Yaklaşık {fmt(n.population / n.delegates)} kişiye bir delege düşer.</p>
            </div>
            <div>
              <h2>Sahada sorulacak ilk soru</h2>
              <p className="mt-4 font-display text-2xl font-semibold leading-snug text-ink">{n.question}</p>
              <p className="mt-3">Bu bir araştırma sorusudur, doğrulanmış bir sorun değildir.</p>
            </div>
            <div>
              <h2>Önerilen toplantı yeri</h2>
              <p className="mt-4">{n.venue}. {same.length > 1 && <>Aynı gruptaki mahalleler: {same.filter((x) => x !== n).map((x, i, a) => <span key={x.id}><Link to={`/mahalleler/${x.id}`} className="link">{x.name}</Link>{i < a.length - 1 ? ', ' : '.'}</span>)}</>}</p>
              <p className="mt-3">Yerin uygunluğu ve tahsisi henüz doğrulanmadı.</p>
            </div>
          </div>
          <div className="space-y-12"><HexMap active={n.id} /><div><h3 className="mb-3">{n.name} salonda nerede oturur?</h3><Hall hood={n.id} /></div></div>
        </div>
      </Section>
    </>
  );
}
