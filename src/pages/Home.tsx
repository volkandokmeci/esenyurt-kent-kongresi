import { ArrowRight } from 'lucide-react';
import { Link, useRouter } from '../lib/router';
import { NEIGHBORHOODS } from '../data/neighborhoods';
import { HexMap } from '../components/HexMap';
import { Hall } from '../components/Hall';
import { Section, Md } from '../components/ui';

const RULES: [string, string, number][] = [
  ['Önce kural, sonra isim', 'Başvuru, oy ve itiraz kuralları adaylar belli olmadan ilan edilir. Kesin sonuca kadar değiştirilemez.', 5],
  ['Herkese tek sandalye', 'Unvan, bağış veya kurum büyüklüğü ek oy getirmez.', 4],
  ['Kuran, aday olamaz', 'Çağrı heyetindekiler ilk dönem aday olamaz, seçim ve itiraz kurullarında yer alamaz.', 7],
  ['Karar veren, itiraza bakmaz', 'Seçim, itiraz ve denetim kurulları ayrı ayrı kurayla oluşur. Bir kişi tek görev alır.', 11],
  ['Gizli oy, açık sayım', 'Her turda “Hiçbiri” seçeneği vardır. Tek aday varsa bile kendiliğinden seçilmez.', 52],
];

function Pick() {
  const { go } = useRouter();
  return <select className="field mb-4 sm:hidden" aria-label="Mahallenizi seçin" value="" onChange={(e) => go(`/mahalleler/${e.target.value}`)}><option value="" disabled>Mahallenizi seçin</option>{NEIGHBORHOODS.map((n) => <option key={n.id} value={n.id}>{n.name}</option>)}</select>;
}

export const Home = () => (
  <>
    <section className="border-b border-line">
      <div className="wrap grid items-center gap-10 py-10 sm:py-14 lg:max-w-7xl lg:grid-cols-[1fr_1.02fr] lg:gap-14">
        <div>
          <h1 className="!text-[clamp(2.4rem,5.4vw,4.1rem)]">Esenyurt’un geleceğine birlikte karar verelim.</h1>
          <p className="mt-6 max-w-xl text-xl leading-relaxed">43 mahalleden, kurumlardan ve kentle bağı olanlardan 1.500 delege. Kimin aday olacağı bilinmeden kabul edilen kurallar, adaylar belli olduğunda da aynen uygulanır.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/katilim" className="btn btn-main">Nasıl katılırım? <ArrowRight className="size-5" aria-hidden /></Link>
            <Link to="/kurucu-metin" className="btn btn-line">Kuralları oku</Link>
          </div>
          <p className="mt-6 max-w-xl text-base">Kongre henüz kurulmadı ve delege başvurusu açılmadı. Bu site, tartışmaya açılan öneriyi anlatır.</p>
        </div>
        <div><h2 className="mb-3 !text-xl">Mahalleniz kaç delege çıkarıyor?</h2><Pick /><HexMap /></div>
      </div>
    </section>

    <Section tint title="1.500 sandalye, üç ayrı kapı" intro={<p>Her on delegeden yedisi mahallelerden gelir. Kanallar arasında sandalye aktarılamaz (<Md n={16} />, <Md n={18} />).</p>}>
      <div className="grid items-end gap-10 lg:grid-cols-[1.35fr_1fr]">
        <Hall />
        <div className="space-y-6">
          {[['1.050', 'mahalle sakini', 'Nüfusa göre 43 mahalleye dağıtılır.', '#026762'], ['300', 'kurum temsilcisi', 'Dernek, vakıf, kooperatif, meslek kuruluşu ve site yönetimi. Her kurum bir temsilci bildirir.', '#011e44'], ['150', 'kentle bağı olan', 'İlçede oturmayan çalışan, öğrenci, işyeri sahibi, malik ve konut hak sahibi.', '#feb405']].map(([n, t, d, c]) => (
            <div key={t} className="border-l-[6px] pl-4" style={{ borderColor: c }}><p className="text-ink"><span className="num text-3xl">{n}</span> <strong className="text-xl">{t}</strong></p><p>{d}</p></div>
          ))}
          <Link to="/kongre-salonu" className="link inline-block">Salonu ayrıntılı inceleyin</Link>
        </div>
      </div>
    </Section>

    <Section title="Güveni kuran beş kural">
      <ul className="border-t border-line">
        {RULES.map(([t, d, n]) => <li key={t} className="grid gap-x-8 gap-y-1 border-b border-line py-5 md:grid-cols-[19rem_1fr_auto] md:items-baseline"><h3>{t}</h3><p>{d}</p><Md n={n} /></li>)}
      </ul>
    </Section>

    <Section tint title="Kendi sayılarınızla deneyin">
      <div className="grid gap-x-12 gap-y-9 md:grid-cols-2">
        {[['/oylama', 'Karar için kaç oy gerekir?', 'Katılımı ve oyları değiştirin, kararın geçip geçmediğini görün.'], ['/butce', 'Kongrenin maliyeti ne kadar?', 'Üç bütçe seçeneğini kalem kalem karşılaştırın.'], ['/takvim', 'Ne kadar sürer?', 'Bir başlangıç günü seçin, 180 günlük planın tarihlerini çıkarın.'], ['/konut-dosyasi', 'Yarım kalan konutlar için ne öneriliyor?', '36 kayıtta önce hangi belgenin inceleneceğine bakın.']].map(([p, t, d]) => (
          <div key={p}><h3><Link to={p} className="link !font-bold">{t}</Link></h3><p className="mt-1.5">{d}</p></div>
        ))}
      </div>
    </Section>
  </>
);
