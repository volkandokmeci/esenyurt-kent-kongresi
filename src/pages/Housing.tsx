import { useState } from 'react';
import { HOUSING } from '../data/housing';
import { lower } from '../lib/rules';
import { Facts, PageHead, Section } from '../components/ui';

export function Housing() {
  const [q, setQ] = useState('');
  const list = HOUSING.filter((h) => lower(h.name + ' ' + h.check).includes(lower(q.trim())));
  return (
    <>
      <PageHead title="Konut dosyası">Esenyurt’ta tamamlanma, teslim veya tapu durumu incelenecek 36 kayıt ve her biri için ilk bakılacak belge.</PageHead>
      <Section>
        <p className="note max-w-3xl">Bu bir inceleme listesidir. Listede yer almak, bir projede bugün mağduriyet veya kusur bulunduğu anlamına gelmez. Aynı projenin birden çok kaydı olabilir.</p>
        <div className="mb-5 mt-10 max-w-md"><input type="search" className="field" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Proje ara" aria-label="Proje ara" /></div>
        <ul className="grid border-t border-line md:grid-cols-2 md:gap-x-12" aria-live="polite">
          {list.map((h) => <li key={h.no} id={`kayit-${h.no}`} className="grid grid-cols-[2.5rem_1fr] border-b border-line py-3.5 target:bg-[#fff6dd]"><span className="num text-teal">{h.no}</span><span><strong className="block text-ink">{h.name}</strong>{h.check}</span></li>)}
        </ul>
        {!list.length && <p className="py-4">Eşleşen kayıt yok.</p>}
      </Section>
      <Section tint title="Örnek inceleme: Fi Side" intro={<p>1539 ada 2 parsel. Önce hangi sayıların karşılaştırılabileceği belirlenir.</p>}>
        <Facts items={[['bağımsız bölüm (yönetimin beyanı)', '3.296'], ['konut (TMSF yanıtına atfedilen)', '3.200'], ['ticari alan (TMSF yanıtına atfedilen)', '200']]} />
        <div className="prose mt-9 max-w-3xl"><p>Bu sayılar farklı tanımlara dayanır. Aralarındaki fark, kayıp daire veya hak sahibi sayısı olarak açıklanamaz.</p><p>Tapuda kayıtlı bölüm, satış sözleşmesi, iflas alacağı ve fiilî teslim ayrı ayrı kaydedilir. Kişi listeleri kamuya açık rapora girmez.</p></div>
      </Section>
      <Section title="Tamamlama için çalışma planı" intro={<p>İdari, teknik ve mali koşullar ayrı ayrı incelenir.</p>}>
        <ol className="grid gap-x-12 gap-y-8 md:grid-cols-2">
          {[['Dosya kimliği', 'İlk 30 günde her kaydın ada, parsel, etap ve eski adı belirlenir. Çözülemeyen kayıtlar toplamın dışında gösterilir.'], ['Teknik kapsam', 'Taşıyıcı sistem incelemesi ile eksik iş metrajı bağımsız uzmanlardan ayrı ayrı istenir. Ortak giderler daire içi işlerden ayrılır.'], ['Finansman karşılaştırması', 'Malik katkısı, tamamlama yüklenicisi ve kamu desteği; yetki, teminat ve maliyet aşımı riskiyle karşılaştırılır. Kesinleşmeyen gelirle söz verilmez.'], ['Doksanıncı gün hesabı', 'Sorumlu birimi ve son işlemi belgelenen dosyalar sayılır. Doğrulanamayan kayıt sayısı da açıklanır. Bu oran inşaatın ilerlemesini göstermez.']].map(([t, d], i) => <li key={t} className="grid grid-cols-[2.5rem_1fr]"><span className="num text-2xl text-teal">{i + 1}</span><div><h3>{t}</h3><p className="mt-1">{d}</p></div></li>)}
        </ol>
        <p className="mt-10 max-w-3xl text-base">Dosyayı hazırlayan, Fi Side yönetiminde ve YAKOMDER’de görevlidir. Bu nedenle kendi kurumunu ilgilendiren uygunluk ve kaynak kararlarına katılmaması önerilir.</p>
      </Section>
    </>
  );
}
