import { useState } from 'react';
import { Download } from 'lucide-react';
import { CHAPTERS } from '../data/charter';
import { lower } from '../lib/rules';
import { PageHead, Section } from '../components/ui';

export function Charter() {
  const [q, setQ] = useState('');
  const s = lower(q.trim());
  const no = s.match(/^(?:madde|md\.?)?\s*(\d{1,2})$/)?.[1];
  const list = CHAPTERS.map((c) => ({ ...c, articles: c.articles.filter((a) => !s || (no ? a.no === +no : lower(`${a.title} ${a.text} ${c.title}`).includes(s))) })).filter((c) => c.articles.length);
  const found = list.reduce((n, c) => n + c.articles.length, 0);
  return (
    <>
      <PageHead title="Kurucu metin" aside={<a className="btn btn-line" href="/belgeler/esenyurt-kent-kongresi-kurucu-metin-v0-2.pdf"><Download className="size-5" aria-hidden /> PDF indir</a>}>26 bölüm, 78 madde ve gerekçeleri. Bu bir müzakere taslağıdır ve henüz hiçbir kurul tarafından kabul edilmedi.</PageHead>
      <Section>
        <div className="grid gap-12 lg:grid-cols-[17rem_1fr]">
          <nav aria-label="Bölümler" className="no-print lg:sticky lg:top-28 lg:max-h-[calc(100vh-8rem)] lg:self-start lg:overflow-y-auto">
            <details className="lg:hidden"><summary className="btn btn-line w-full">Bölümlere git</summary><Toc /></details>
            <div className="hidden lg:block"><Toc /></div>
          </nav>
          <div className="max-w-3xl">
            <input type="search" className="field no-print" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Maddelerde ara: kura, itiraz, 52" aria-label="Maddelerde ara" />
            <p className="mt-3 text-base" aria-live="polite">{s ? (found ? `${found} madde bulundu.` : 'Eşleşen madde yok. Daha kısa bir sözcük deneyin.') : ' '}</p>
            {list.map((c) => (
              <section key={c.no} id={`bolum-${c.no}`} className="mb-14 mt-6">
                <p className="font-semibold text-teal">Bölüm {c.no}</p>
                <h2>{c.title}</h2>
                {c.articles.map((a) => <article key={a.no} id={`madde-${a.no}`} className="mt-7 target:bg-[#fff6dd] target:outline-8 target:outline-[#fff6dd]"><h3>Madde {a.no}: {a.title}</h3><p className="mt-2">{a.text}</p></article>)}
                {!s && <div className="mt-7 border-l-4 border-teal pl-5"><h4 className="font-bold">Bölümün gerekçesi</h4><p className="mt-1">{c.why}</p></div>}
              </section>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
const Toc = () => <ol className="mt-3 lg:mt-0">{CHAPTERS.map((c) => <li key={c.no}><a href={`#bolum-${c.no}`} className="flex gap-3 py-1.5 text-base leading-snug hover:text-teal hover:underline"><span className="num w-6 shrink-0 text-right">{c.no}</span>{c.title}</a></li>)}</ol>;
