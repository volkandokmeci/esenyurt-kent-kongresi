import { useState } from 'react';
import { decide, firstRound, fmt, type Decision } from '../lib/rules';
import { Md, PageHead, Range, Section } from '../components/ui';

const TYPES: [Decision | 'baskan', string, number][] = [['olagan', 'Olağan karar', 26], ['kurucu', 'Kurucu onay', 27], ['degisiklik', 'Kural değişikliği', 76], ['baskan', 'Başkan adayı', 52]];
const RULE = { olagan: 'Kayıtlı delegelerin yarısından fazlası salonda olmalı. Hazır bulunanların yarısından fazlası kabul etmeli. Eşitlikte öneri kabul edilmez.', kurucu: 'Kayıtlı delegelerin en az üçte ikisi salonda olmalı. En az beşte üçü kabul etmeli.', degisiklik: 'Kayıtlı delegelerin en az dörtte üçü salonda olmalı. En az üçte ikisi kabul etmeli. Değişiklik sonraki dönemde uygulanır.', baskan: 'Kayıtlı delegelerin en az üçte ikisi oy kullanmalı. Kazanan, geçerli oyların yarısından fazlasını almalı. “Hiçbiri” her turda pusuladadır.' };
const Line = ({ ok, children }: { ok: boolean; children: React.ReactNode }) => <li className="flex gap-3 border-t border-ink/15 py-3 text-ink"><strong className={`w-20 shrink-0 ${ok ? 'text-teal' : 'text-[#a3341c]'}`}>{ok ? 'Tamam' : 'Eksik'}</strong><span>{children}</span></li>;

export function Voting() {
  const [type, setType] = useState<Decision | 'baskan'>('olagan');
  const [n0, setN] = useState(1500); const [p0, setP] = useState(1100); const [y0, setY] = useState(620); const [no0, setNo] = useState(380);
  const [a0, setA] = useState(460); const [b0, setB] = useState(310); const [h0, setH] = useState(90);
  // Üst sınırlar birbirine bağlıdır: salondan fazla oy, listeden fazla katılımcı olamaz.
  const minN = type === 'olagan' ? 300 : 1200;
  const n = Math.max(n0, minN);
  const p = Math.min(p0, n), y = Math.min(y0, p), no = Math.min(no0, p - y);
  const a = Math.min(a0, p), b = Math.min(b0, p - a), h = Math.min(h0, p - a - b);
  const rule = TYPES.find((t) => t[0] === type)!;
  const pres = type === 'baskan';
  const v = pres ? null : decide(type, n, p, y);
  const r = firstRound(n, p, { a, b, none: h });
  const good = pres ? r.result === 'a' || r.result === 'b' : v!.ok;
  const head = pres ? { katilim: 'Katılım yetersiz', a: 'A adayı önerilir', b: 'B adayı önerilir', hicbiri: 'Yarış sonuçsuz kapanır', ikinci: 'Çoğunluk çıkmadı' }[r.result] : v!.ok ? 'Karar geçer' : v!.quorumOk ? 'Karar geçmez' : 'Toplantı yapılamaz';
  const sub = pres ? { katilim: 'Tur yedi gün sonra bir kez tekrarlanır.', a: 'İlk turda çoğunluk sağlandı.', b: 'İlk turda çoğunluk sağlandı.', hicbiri: '“Hiçbiri” çoğunluğa ulaştı.', ikinci: 'İlk turda bu sonuç çıkarsa en çok oy alan iki isim ve “Hiçbiri” yedi gün sonra yeniden oylanır.' }[r.result] : v!.ok ? 'Her iki koşul da sağlandı.' : v!.quorumOk ? 'Yeterli kabul oyu yok.' : 'Salonda yeterli delege yok.';
  return (
    <>
      <PageHead title="Karar için kaç oy gerekir?">Oylama türünü seçin, katılımı ve oyları değiştirin. Eşikler kurucu metinden hesaplanır.</PageHead>
      <Section>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Oylama türü">{TYPES.map(([id, l]) => <button key={id} aria-pressed={type === id} onClick={() => setType(id)} className={`min-h-12 rounded-md border px-5 font-semibold ${type === id ? 'border-ink bg-ink text-white' : 'border-ink/30 text-ink hover:bg-mist'}`}>{l}</button>)}</div>
        <p className="mt-6 max-w-3xl">{RULE[type]} (<Md n={rule[2]} />)</p>
        <div className="mt-10 grid gap-12 lg:grid-cols-2">
          <div className="space-y-5">
            <Range label="Kesin kayıtlı delege" value={n} min={minN} max={1500} onChange={setN} show={fmt(n)} />
            <Range label={pres ? 'Oy kullanan' : 'Salonda bulunan'} value={p} min={0} max={n} onChange={setP} show={fmt(p)} />
            {pres ? <>
              <Range label="A adayı" value={a} min={0} max={p} onChange={setA} show={fmt(a)} />
              <Range label="B adayı" value={b} min={0} max={p - a} onChange={setB} show={fmt(b)} />
              <Range label="Hiçbiri" value={h} min={0} max={p - a - b} onChange={setH} show={fmt(h)} />
              <p>Boş ve geçersiz: <strong className="text-ink">{fmt(p - a - b - h)}</strong>. Çoğunluk hesabına girmez.</p>
            </> : <>
              <Range label="Kabul" value={y} min={0} max={p} onChange={setY} show={fmt(y)} />
              <Range label="Ret" value={no} min={0} max={p - y} onChange={setNo} show={fmt(no)} />
              <p>Çekimser: <strong className="text-ink">{fmt(p - y - no)}</strong>. Katılım sayısına dahildir.</p>
            </>}
          </div>
          <div aria-live="polite" className={`self-start rounded-md p-6 sm:p-8 ${good ? 'bg-[#dff0ed]' : 'bg-[#fdeee3]'}`}>
            <h2>{head}</h2><p className="mt-2 text-ink">{sub}</p>
            <ul className="mt-6">
              {pres ? <><Line ok={r.signOk}>En az {fmt(r.signNeed)} katılım gerekir, {fmt(p)} var.</Line><Line ok={good}>{fmt(r.valid)} geçerli oyda en az {fmt(r.need)} oy gerekir, en yüksek oy {fmt(Math.max(a, b, h))}.</Line></>
                : <><Line ok={v!.quorumOk}>Salonda en az {fmt(v!.quorumNeed)} delege gerekir, {fmt(p)} var.</Line><Line ok={v!.yesOk}>En az {fmt(v!.yesNeed)} kabul gerekir, {fmt(y)} var.</Line></>}
            </ul>
          </div>
        </div>
        <p className="mt-10 max-w-3xl">Program ve aday kararları için önce en az 1.200 delege kaydı kesinleşmelidir. Her kanal da hedefinin en az üçte ikisine ulaşmalıdır (<Md n={25} />).</p>
      </Section>
    </>
  );
}
