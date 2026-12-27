import { useState } from 'react';
import { Link } from '../lib/router';
import { NEIGHBORHOODS } from '../data/neighborhoods';
import { Md, PageHead, Section } from '../components/ui';

type YN = 'evet' | 'hayir' | undefined;
const Q = ({ text, v, set }: { text: string; v: YN; set: (v: YN) => void }) => (
  <fieldset className="border-b border-line py-5 sm:flex sm:items-center sm:justify-between sm:gap-8">
    <legend className="contents"><span className="block font-semibold text-ink">{text}</span></legend>
    <div className="mt-3 flex gap-2 sm:mt-0">{(['evet', 'hayir'] as const).map((o) => <label key={o} className={`grid min-h-11 min-w-20 cursor-pointer place-items-center rounded-md border px-4 font-semibold has-focus-visible:outline-3 has-focus-visible:outline-amber ${v === o ? 'border-teal bg-teal text-white' : 'border-ink/40 text-ink hover:bg-mist'}`}><input type="radio" name={text} className="sr-only" checked={v === o} onChange={() => set(o)} />{o === 'evet' ? 'Evet' : 'Hayır'}</label>)}</div>
  </fieldset>
);

export function Join() {
  const [age, setAge] = useState<YN>(); const [live, setLive] = useState<YN>(); const [org, setOrg] = useState<YN>(); const [tie, setTie] = useState<YN>(); const [duty, setDuty] = useState<YN>();
  const [hood, setHood] = useState('');
  const n = NEIGHBORHOODS.find((x) => x.id === hood);
  const done = age === 'hayir' || duty === 'evet' || (age && duty && live && org && (live === 'evet' || tie));
  const ways = [live === 'evet' && 'mahalle', org === 'evet' && 'kurum', live === 'hayir' && tie === 'evet' && 'bag'].filter(Boolean) as string[];
  return (
    <>
      <PageHead title="Kongreye nasıl katılırım?">Delege başvurusu henüz açılmadı. Hangi kanaldan başvurabileceğinizi ve ne hazırlamanız gerektiğini şimdiden öğrenebilirsiniz.</PageHead>
      <Section title="Size uygun kanalı bulun" intro={<p>Yanıtlarınız kaydedilmez ve hiçbir yere gönderilmez.</p>}>
        <div className="grid gap-12 lg:grid-cols-[1.25fr_1fr]">
          <div className="border-t border-line">
            <Q text="18 yaşını doldurdunuz mu?" v={age} set={setAge} />
            <Q text="Çağrı heyetinde veya seçim, itiraz, denetim kurullarında görev alacak mısınız?" v={duty} set={setDuty} />
            <Q text="Esenyurt’ta mı oturuyorsunuz?" v={live} set={setLive} />
            {live === 'evet' && <label className="block border-b border-line py-5 font-semibold text-ink">Mahalleniz<select className="field mt-2 font-normal" value={hood} onChange={(e) => setHood(e.target.value)}><option value="">Seçin</option>{NEIGHBORHOODS.map((x) => <option key={x.id} value={x.id}>{x.name}</option>)}</select></label>}
            {live === 'hayir' && <Q text="Esenyurt’ta çalışıyor, okuyor, işyeri veya konut sahibi misiniz? Ya da tamamlanmamış bir projede hak sahibi misiniz?" v={tie} set={setTie} />}
            <Q text="Esenyurt’ta faaliyet gösteren bir dernek, vakıf, kooperatif, meslek kuruluşu veya site yönetimi sizi görevlendirebilir mi?" v={org} set={setOrg} />
          </div>
          <div aria-live="polite" className="self-start rounded-md bg-mist p-6 sm:p-8 lg:sticky lg:top-28">
            {!done ? <><h3>Sonuç burada görünecek</h3><p className="mt-2">Soldaki soruları yanıtlayın.</p></>
              : age === 'hayir' ? <><h3>Delege başvurusu için 18 yaş gerekir</h3><p className="mt-2">Yaş koşulu başvurunun kapandığı güne göre aranır (<Md n={13} />). Açık toplantılarda ve kamusal görüş döneminde görüş bildirmek için delege olmak gerekmez.</p></>
              : duty === 'evet' ? <><h3>Bu görevler kısıt getirir</h3><p className="mt-2">Bağımsız kurullarda görev alanlar o dönem delege ve aday olamaz (<Md n={10} />). Çağrı heyeti üyeleri ilk dönem aday olamaz (<Md n={7} />).</p></>
              : !ways.length ? <><h3>Şu an uygun bir kanal görünmüyor</h3><p className="mt-2">Açık toplantılara katılabilir ve taslağa görüş verebilirsiniz.</p></>
              : <><h3>{ways.length > 1 ? 'İki kanaldan birini seçebilirsiniz' : 'Size uygun kanal'}</h3>
                {ways.includes('mahalle') && <p className="mt-3"><strong className="text-ink">Mahalle.</strong> Güncel ikamet belgesi hazırlayın.{n && <> {n.name} Mahallesi {n.delegates} delege çıkarır.</>}</p>}
                {ways.includes('kurum') && <p className="mt-3"><strong className="text-ink">Kurum.</strong> Kurumun yetkili organ kararı ve son bir yıldaki Esenyurt faaliyetine ilişkin belge gerekir (<Md n={14} />).</p>}
                {ways.includes('bag') && <p className="mt-3"><strong className="text-ink">Kentle bağ.</strong> Çalışma, öğrencilik, işyeri, mülkiyet veya hak sahipliğini gösteren tarihli tek belge yeterlidir. Mali tutarları kapatın (<Md n={15} />).</p>}
                {ways.length > 1 && <p className="mt-3">Bir kişi yalnızca tek kanaldan başvurur ve tek sandalye kullanır.</p>}</>}
          </div>
        </div>
      </Section>
      <Section tint title="Başvuru neden henüz açık değil?">
        <div className="prose max-w-3xl"><p>Kurallar gereği önce kurucu toplantı yapılır ve Seçim Kurulu kurayla oluşur. Başvuru rehberini bu kurul yayımlar (<Md n={19} />). Kişisel verilerden kimin sorumlu olacağı da kayıt başlamadan belirlenir (<Md n={70} />).</p><p>Bugün “delege kaydı” adıyla kimlik, belge veya ücret isteyen bir başvuru bu öneriyle bağlantılı değildir.</p></div>
      </Section>
      <Section title="Başvuru açıldığında ne olacak?">
        <ol className="max-w-3xl">{[['Başvuru', 'En az 21 gün açık kalır. Çevrim içi ve yüz yüze aynı form kullanılır. Ücret veya referans istenmez.', 19], ['Doğrulama', 'İki görevli kimliğinizi ve bağ belgenizi görerek kontrol eder.', 20], ['Geçici liste', 'Beş gün içinde kodla ilan edilir. Eksik belge için üç gün süre verilir.', 21], ['Kura', 'Başvuru sandalye sayısını aşarsa açık kura çekilir. Diğerleri sıralı yedek olur.', 22]].map(([t, d, n], i) => <li key={t as string} className="grid grid-cols-[2.5rem_1fr] border-b border-line py-5"><span className="num text-2xl text-teal">{i + 1}</span><div><h3>{t}</h3><p className="mt-1">{d} (<Md n={n as number} />)</p></div></li>)}</ol>
        <p className="mt-6"><Link to="/takvim" className="link">180 günlük takvimi inceleyin</Link></p>
      </Section>
    </>
  );
}
