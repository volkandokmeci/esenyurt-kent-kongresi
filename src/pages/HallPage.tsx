import { useState } from 'react';
import { Hall, SEATS, COLOR, type Channel, type Seat } from '../components/Hall';
import { NEIGHBORHOODS } from '../data/neighborhoods';
import { fmt } from '../lib/rules';
import { Link } from '../lib/router';
import { Md, PageHead, Section } from '../components/ui';

const CH: [Channel, string, string][] = [['mahalle', 'Mahalle', 'Mahalle temsilcisi'], ['kurum', 'Kurum', 'Kurum temsilcisi'], ['bag', 'Kentle bağ', 'Kentle bağı olan kişi']];
const REACH: [string, number][] = [['Hemşehri dernekleri ve federasyonlar', 60], ['Site ve toplu konut yönetimleri', 40], ['Meslek kuruluşları', 35], ['Esnaf ve sanayi', 35], ['Sendikalar', 25], ['Kadın kuruluşları', 20], ['Gençlik ve spor', 20], ['Kültür, sanat ve çevre', 20], ['Eğitim ve akademi', 15], ['Engellilik ve sosyal dayanışma', 15], ['Konut ve hak arama', 15]];

export function HallPage() {
  const [ch, setCh] = useState<Channel>();
  const [hood, setHood] = useState('');
  const [seat, setSeat] = useState<Seat>();
  const count = SEATS.filter((s) => (!ch || s.channel === ch) && (!hood || s.hood === hood)).length;
  const n = seat?.hood && NEIGHBORHOODS.find((x) => x.id === seat.hood);
  const tab = (on: boolean) => `min-h-11 rounded-md border px-4 font-semibold ${on ? 'border-ink bg-ink text-white' : 'border-ink/30 text-ink hover:bg-mist'}`;
  return (
    <>
      <PageHead title="1.500 sandalyeli kongre salonu">Mahallenizi seçin, delegelerinin salonda kapladığı yeri görün. Koltuklar temsilîdir, hiçbiri bir kişiye ayrılmamıştır.</PageHead>
      <Section>
        <div className="flex flex-wrap items-center gap-3">
          <button className={tab(!ch && !hood)} aria-pressed={!ch && !hood} onClick={() => { setCh(undefined); setHood(''); }}>Tümü</button>
          {CH.map(([id, l]) => <button key={id} className={tab(ch === id)} aria-pressed={ch === id} onClick={() => { setCh(id); setHood(''); }}><span className="mr-2 inline-block size-3 rounded-full ring-1 ring-white" style={{ background: COLOR[id] }} />{l}</button>)}
          <select className="field !min-h-11 !w-auto" value={hood} aria-label="Mahalle seçin" onChange={(e) => { setHood(e.target.value); setCh(e.target.value ? 'mahalle' : undefined); }}><option value="">Mahalle seçin</option>{NEIGHBORHOODS.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}</select>
          <p aria-live="polite" className="text-ink sm:ml-auto"><strong className="num text-2xl">{fmt(count)}</strong> koltuk</p>
        </div>
        <div className="mx-auto mt-8 max-w-5xl"><Hall channel={ch} hood={hood || undefined} picked={seat?.no} onPick={setSeat} /></div>
        <p aria-live="polite" className="mt-4 min-h-14 text-center text-ink">{seat ? <><strong>Koltuk {seat.no}</strong>: {CH.find((c) => c[0] === seat.channel)![2]}{n && <>, <Link to={`/mahalleler/${n.id}`} className="link">{n.name} Mahallesi</Link></>}</> : 'Bir koltuğa dokunarak hangi kanala ait olduğunu görün.'}</p>
      </Section>
      <Section tint title="300 kurum sandalyesi için erişim hedefi" intro={<p>Bu sayılar yalnızca duyuru çalışmasını planlamak içindir. Hiçbir gruba ayrılmış sandalye yoktur. Kurumların hepsi aynı havuzdan, <Md n={14} /> koşullarıyla başvurur.</p>}>
        <ul className="grid gap-x-12 md:grid-cols-2">{REACH.map(([l, v]) => <li key={l} className="flex justify-between gap-4 border-b border-line py-2.5"><span>{l}</span><span className="num">{v}</span></li>)}</ul>
        <p className="note mt-8">Sendika ve üniversiteler Madde 14’te açıkça sayılmıyor. Kapsama alınıp alınmayacakları kurucu kabulden önce tartışılmalıdır.</p>
      </Section>
    </>
  );
}
