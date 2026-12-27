import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Search, X } from 'lucide-react';
import { Link, useRouter } from '../lib/router';
import { search } from '../lib/search';
import { SITE } from '../site.config';

const MODEL: [string, string, string][] = [
  ['/kurucu-metin', 'Kurucu metin', '78 madde ve gerekçeleri'], ['/kongre-salonu', 'Kongre salonu', '1.500 sandalyenin dağılımı'],
  ['/oylama', 'Oylama hesabı', 'Karar için kaç oy gerekir?'], ['/takvim', 'Takvim', '180 günlük kuruluş planı'], ['/butce', 'Bütçe', 'Üç seçenek, kalem kalem'],
];
const NAV: [string, string][] = [['/mahalleler', 'Mahalleler'], ['/kent-programi', 'Kent programı'], ['/konut-dosyasi', 'Konut dosyası'], ['/belgeler', 'Belgeler'], ['/hakkinda', 'Hakkında']];

export function Header() {
  const { path } = useRouter();
  const [menu, setMenu] = useState(false);
  const [model, setModel] = useState(false);
  const [find, setFind] = useState(false);
  const drop = useRef<HTMLDivElement>(null);
  useEffect(() => { setMenu(false); setModel(false); }, [path]);
  useEffect(() => {
    const out = (e: MouseEvent) => { if (!drop.current?.contains(e.target as Node)) setModel(false); };
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') { setModel(false); setMenu(false); } };
    addEventListener('click', out); addEventListener('keydown', key);
    return () => { removeEventListener('click', out); removeEventListener('keydown', key); };
  }, []);
  const at = (p: string) => path === p || path.startsWith(p + '/');
  const item = (on: boolean) => `inline-flex min-h-11 items-center gap-1 border-b-[3px] px-1 font-semibold whitespace-nowrap ${on ? 'border-amber text-ink' : 'border-transparent text-ink hover:border-line'}`;
  return (
    <>
      <aside aria-label="Statü" className="bg-ink px-5 py-2 text-center text-base leading-snug text-white">Müzakere taslağı v{SITE.version}. Belediye organı veya resmî kent konseyi değildir.</aside>
      <header className="sticky top-0 z-40 border-b border-line bg-white">
        <div className="wrap flex h-18 items-center gap-5 xl:max-w-7xl">
          <Link to="/" className="mr-auto shrink-0" aria-label="Esenyurt Kent Kongresi, ana sayfa"><img src="/assets/logo.svg" alt="" width={1719} height={491} className="h-11 w-auto" /></Link>
          <nav aria-label="Ana menü" className="hidden items-center gap-5 lg:flex">
            <div ref={drop} className="relative">
              <button className={item(MODEL.some(([p]) => at(p)))} aria-expanded={model} onClick={() => setModel(!model)}>Model <ChevronDown className={`size-4 transition-transform ${model ? 'rotate-180' : ''}`} aria-hidden /></button>
              {model && <div className="absolute left-0 top-full mt-2 w-80 rounded-md border border-line bg-white p-2 shadow-xl">
                {MODEL.map(([p, l, d]) => <Link key={p} to={p} onClick={() => setModel(false)} className="block rounded px-3 py-2.5 hover:bg-mist"><strong className="block text-ink">{l}</strong><span className="text-base">{d}</span></Link>)}
              </div>}
            </div>
            {NAV.map(([p, l]) => <Link key={p} to={p} className={item(at(p))} aria-current={at(p) ? 'page' : undefined}>{l}</Link>)}
          </nav>
          <button className="grid size-11 shrink-0 place-items-center rounded-md text-ink hover:bg-mist" onClick={() => setFind(true)} aria-label="Sitede ara"><Search className="size-5" aria-hidden /></button>
          <Link to="/katilim" className="btn btn-main hidden min-h-11 shrink-0 sm:inline-flex">Nasıl katılırım?</Link>
          <button className="grid size-11 shrink-0 place-items-center rounded-md text-ink hover:bg-mist lg:hidden" aria-expanded={menu} aria-label={menu ? 'Menüyü kapat' : 'Menüyü aç'} onClick={() => setMenu(!menu)}>{menu ? <X aria-hidden /> : <Menu aria-hidden />}</button>
        </div>
        {menu && <nav aria-label="Mobil menü" className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-line bg-white px-5 py-3 lg:hidden">
          {[['/katilim', 'Nasıl katılırım?'], ...MODEL, ...NAV].map(([p, l]) => <Link key={p} to={p} onClick={() => setMenu(false)} aria-current={at(p) ? 'page' : undefined} className={`flex min-h-12 items-center border-b border-line font-semibold ${at(p) ? 'text-teal' : 'text-ink'}`}>{l}</Link>)}
        </nav>}
      </header>
      {find && <Finder close={() => setFind(false)} />}
    </>
  );
}

function Finder({ close }: { close: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [q, setQ] = useState('');
  const { go } = useRouter();
  useEffect(() => { const d = ref.current; d?.showModal(); return () => d?.close(); }, []);
  const hits = search(q);
  return (
    <dialog ref={ref} onClose={close} onClick={(e) => e.target === ref.current && close()} aria-label="Sitede ara" className="mx-auto mt-[8vh] w-[min(42rem,calc(100vw-2rem))] rounded-lg p-0 shadow-2xl backdrop:bg-ink/60">
      <form className="flex items-center gap-3 border-b border-line p-4" onSubmit={(e) => { e.preventDefault(); if (hits[0]) { close(); go(hits[0].to); } }}>
        <Search className="size-5 shrink-0 text-teal" aria-hidden />
        <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} aria-label="Aranacak soru veya sözcük" placeholder="Örn. Pınar kaç delege çıkarıyor?" className="min-h-11 w-full min-w-0 text-lg text-ink outline-none placeholder:text-body/80" />
        <button type="button" onClick={close} aria-label="Aramayı kapat" className="grid size-11 shrink-0 place-items-center rounded-md hover:bg-mist"><X aria-hidden /></button>
      </form>
      <div className="max-h-[60vh] overflow-y-auto p-2" aria-live="polite">
        {!q && <p className="px-3 pt-2 text-base">Sık sorulanlar</p>}
        {hits.map((h) => <Link key={h.to} to={h.to} onClick={close} className="block rounded px-3 py-2.5 hover:bg-mist"><strong className="block text-ink">{h.title}</strong><span className="line-clamp-2 text-base">{h.text}</span></Link>)}
        {!hits.length && <p className="p-3">Sonuç bulunamadı. Mahalle adı, madde numarası veya “itiraz”, “kura” gibi tek bir sözcük deneyin.</p>}
      </div>
    </dialog>
  );
}

export function Footer() {
  const a = 'inline-flex min-h-9 items-center text-white hover:underline underline-offset-4';
  return (
    <footer className="bg-ink text-[#c5d0de]">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <img src="/assets/logo-beyaz.svg" alt="Esenyurt Kent Kongresi" width={1719} height={491} loading="lazy" className="h-14 w-auto" />
          <p className="mt-5 max-w-md">Bağımsız bir sivil katılım önerisidir. Herhangi bir kişi, kurum veya siyasi parti adına kabul edilmiş bir belge değildir.</p>
          {SITE.email && <p className="mt-4">Görüş ve düzeltme: <a className="font-semibold text-white underline" href={`mailto:${SITE.email}`}>{SITE.email}</a></p>}
        </div>
        <nav aria-label="Model sayfaları"><ul>{MODEL.map(([p, l]) => <li key={p}><Link to={p} className={a}>{l}</Link></li>)}</ul></nav>
        <nav aria-label="Diğer sayfalar"><ul>{[...NAV, ['/katilim', 'Nasıl katılırım?'], ['/gizlilik', 'Gizlilik']].map(([p, l]) => <li key={p}><Link to={p} className={a}>{l}</Link></li>)}</ul></nav>
      </div>
      <div className="border-t border-white/15"><p className="wrap py-5 text-base">Hazırlayan: {SITE.author}. Metin tarihi: {SITE.date}.</p></div>
    </footer>
  );
}
