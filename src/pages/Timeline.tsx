import { useState } from 'react';
import { Md, PageHead, Section } from '../components/ui';

const PHASES: { t: string; r: [number, number]; d: string; steps: [number, number, string][]; pass: string }[] = [
  { t: 'Kurucu çağrı', r: [1, 45], d: 'Kurallar ilan edilir ve yetki açık kurayla devredilir.', steps: [[1, 1, 'En az yedi gönüllü çağrı yapar'], [2, 31, 'Taslak görüşe açık kalır'], [12, 12, 'Birinci açık toplantı'], [26, 26, 'İkinci açık toplantı, farklı mahallede'], [33, 33, 'Değişiklik gerekçeleri ve son metin yayımlanır'], [41, 41, 'Kurucu toplantı ve kurulların kurası']], pass: 'En az on mahalleden 100 katılımcı ve üçte iki kabul gerekir.' },
  { t: 'Delege listesi', r: [46, 110], d: 'Başvurular alınır, doğrulanır ve kesin liste oluşur.', steps: [[46, 66, 'Delege başvurusu'], [67, 71, 'İnceleme'], [72, 74, 'Eksik belge tamamlama'], [95, 95, 'Kesin liste hedefi'], [110, 110, 'İlk genel kurul ve kurucu onay']], pass: 'En az 1.200 kesin kayıt gerekir: mahallede 700, kurumda 200, kentle bağda 100.' },
  { t: 'Kent programı', r: [111, 180], d: 'Yürütme seçilir, program tartışılır ve oylanır.', steps: [[111, 117, 'Yürütme başvuruları'], [132, 132, 'Dokuz kişilik yürütmenin gizli oyla seçimi'], [133, 143, 'Önerilerin yetki ve maliyet incelemesi'], [144, 164, 'Kamusal görüş dönemi'], [179, 179, 'Programın madde madde oylanması'], [180, 180, 'Sonuç özetinin yayımlanması']], pass: 'Son metin yayımlanmadan adaylık başvurusu açılmaz.' },
];
const M = ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'];
export function Timeline() {
  const [start, setStart] = useState('');
  const [y, m, d] = start.split('-').map(Number);
  const ok = !!d && y > 2000;
  const day = (n: number) => { const x = new Date(Date.UTC(y, m - 1, d + n - 1)); return `${x.getUTCDate()} ${M[x.getUTCMonth()]} ${x.getUTCFullYear()}`; };
  const span = (a: number, b: number) => (a === b ? `${a}. gün` : `${a}–${b}. gün`);
  return (
    <>
      <PageHead title="180 günlük kuruluş takvimi">Başlangıç günü henüz ilan edilmedi. Bir aşamanın koşulu tamamlanmadan sonrakine geçilmez, bu yüzden tarihler hedeftir.</PageHead>
      <Section>
        <div className="flex flex-wrap items-end gap-4"><label className="font-semibold text-ink">Örnek bir başlangıç günü seçin<input type="date" value={start} onChange={(e) => setStart(e.target.value)} className="field mt-2 font-normal" /></label>{ok && <button className="btn btn-line" onClick={() => setStart('')}>Temizle</button>}</div>
        {ok && <p className="mt-4 text-ink" aria-live="polite">Bu varsayımda 180. gün <strong>{day(180)}</strong>. Resmî bir tarih ilanı değildir.</p>}
        <div className="mt-12 space-y-14">
          {PHASES.map((p) => (
            <section key={p.t} className="grid gap-6 lg:grid-cols-[18rem_1fr] lg:gap-12">
              <div><h2>{p.t}</h2><p className="num mt-1 text-xl !text-teal">{span(...p.r)}</p><p className="mt-3">{p.d}</p></div>
              <div>
                <ul className="border-t-2 border-ink">{p.steps.map(([a, b, t]) => <li key={t} className="border-b border-line py-3.5">
                  <div className="grid gap-x-6 sm:grid-cols-[1fr_auto]"><strong className="text-ink">{t}</strong><span className="tabular-nums">{span(a, b)}{ok && <span className="text-ink">, {day(a)}{a !== b && ` – ${day(b)}`}</span>}</span></div>
                  <div aria-hidden className="relative mt-2 h-1.5 rounded-full bg-mist"><span className="absolute inset-y-0 min-w-1.5 rounded-full bg-teal" style={{ left: `${((a - 1) / 180) * 100}%`, width: `${((b - a + 1) / 180) * 100}%` }} /></div>
                </li>)}</ul>
                <p className="mt-4"><strong className="text-ink">Geçiş koşulu:</strong> {p.pass}</p>
              </div>
            </section>
          ))}
        </div>
      </Section>
      <Section tint title="Aday başvurusu ne zaman?"><p className="max-w-3xl">180 günlük çalışma kent programının kabulüyle biter. Belediye başkanlığı ve meclis için ayrı 14 günlük başvuru süreci bundan sonra başlar (<Md n={43} />).</p></Section>
    </>
  );
}
