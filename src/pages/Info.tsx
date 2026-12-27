import { Download } from 'lucide-react';
import { Link } from '../lib/router';
import { SITE } from '../site.config';
import { Md, PageHead, Section } from '../components/ui';

const DOCS: [string, string, string, string][] = [
  ['Kurucu metin', '26 bölüm, 78 madde, gerekçeler ve dokuz ek. Örnek başvuru, tutanak ve itiraz formlarını içerir.', '37 sayfa, 0,3 MB', '/belgeler/esenyurt-kent-kongresi-kurucu-metin-v0-2.pdf'],
  ['Uygulama modeli', 'Kurucu metinle birlikte 43 mahalle dosyası, takvim, bütçe, risk senaryoları, kent programı ve konut dosyası.', '148 sayfa, 1,7 MB', '/belgeler/esenyurt-kent-kongresi-uygulama-modeli.pdf'],
];
export const Docs = () => (
  <>
    <PageHead title="Belgeler">Sitedeki bütün sayı ve kurallar bu iki belgeden gelir. İkisi de {SITE.date} tarihli müzakere nüshasıdır.</PageHead>
    <Section>
      <ul className="border-t border-line">{DOCS.map(([t, d, s, u]) => <li key={u} className="grid gap-5 border-b border-line py-8 md:grid-cols-[1fr_auto] md:items-center"><div className="max-w-2xl"><h2 className="!text-2xl">{t}</h2><p className="mt-2">{d}</p><p className="mt-1 text-base">PDF, {s}</p></div><a href={u} className="btn btn-main" aria-label={`${t} PDF indir`}><Download className="size-5" aria-hidden /> PDF indir</a></li>)}</ul>
      <p className="mt-8 max-w-3xl">Bir çelişki görürseniz kurucu metin esas alınır.{SITE.email && <> Düzeltme önerileri için: <a className="link" href={`mailto:${SITE.email}`}>{SITE.email}</a></>}</p>
    </Section>
  </>
);

const ORGANS: [string, string, string, number][] = [
  ['Çağrı heyeti', 'En az 7 gönüllü', 'Toplantıyı düzenler. Delege atayamaz, aday tavsiye edemez.', 7], ['Seçim Kurulu', '7 kişi, kurayla', 'Başvuruları, kontenjanları ve kesin listeyi yürütür.', 11], ['İtiraz Kurulu', '5 kişi, kurayla', 'İşlemlere yapılan itirazları karara bağlar.', 62], ['Denetim Kurulu', '3 kişi, kurayla', 'Kaynak kullanımını ve davranış ihlallerini inceler.', 65], ['Genel kurul', '1.500 delege', 'Kurucu metni, kent programını ve yürütmeyi oylar.', 26], ['Yürütme', '9 kişi, gizli oyla', 'Kararları uygular. Üyeleri dönem içinde aday olamaz.', 31],
];
export const About = () => (
  <>
    <PageHead title="Bu öneri hakkında">Esenyurt’ta yaşayanların ve kentle bağı olanların ortak sorunları tartışması, çözüm programı hazırlaması ve aday önerisi geliştirmesi için bağımsız bir model.</PageHead>
    <Section title="Ne değildir?">
      <div className="prose max-w-3xl"><p>Belediye organı veya resmî kent konseyi değildir. Tüzel kişiliği yoktur. Kamu adına karar veremez, aidat koyamaz (<Md n={2} />). Hiçbir sözcü, kongre kararını bütün Esenyurt seçmeninin iradesi gibi sunamaz (<Md n={3} />).</p><p>Kongre henüz kurulmadı. Bir çağrı heyeti, delege veya aday yoktur. Metin de hiçbir kişi, kurum veya siyasi parti adına kabul edilmedi.</p></div>
    </Section>
    <Section tint title="Yetki kimde, denetim kimde?" intro={<p>Karar alan organ, kendi kararına yapılan itirazı inceleyemez.</p>}>
      <ul className="border-t border-line">{ORGANS.map(([t, s, d, n]) => <li key={t} className="grid gap-x-8 gap-y-1 border-b border-line py-4 md:grid-cols-[13rem_13rem_1fr_auto]"><strong className="text-ink">{t}</strong><span>{s}</span><span>{d}</span><Md n={n} /></li>)}</ul>
    </Section>
    <Section title="Kaynak ve hazırlayan">
      <div className="prose max-w-3xl">
        <p>1.500 kişilik katılım ve yazılı kent programı fikri, Dr. Gürbüz Çapan’ın Damga Gazetesi’nde 27 Aralık 2026’da yayımlanan söyleşisinden alınmıştır. Buradaki model bu fikir üzerine hazırlanmış bağımsız bir çalışmadır.</p>
        <p>Çalışmayı {SITE.author} hazırladı. Yarım Kalan Konut Mağdurları Derneği (YAKOMDER) kurucu başkanı ve Fi Side İnşaatı Tamamlama Yönetimi başkanıdır. Hazırlayanın, kendi derneğini ilgilendiren uygunluk ve itiraz kararlarına katılmaması belgede ayrıca önerilir.</p>
        <p>Kontenjanlar, süreler ve oy eşikleri öneridir. Kabulden önce hukukçu incelemesinden geçmelidir.</p>
        <p><Link to="/belgeler" className="link">Kaynak belgeleri indirin</Link></p>
      </div>
    </Section>
  </>
);
export const Privacy = () => (
  <>
    <PageHead title="Gizlilik">Bu site bilgi vermek içindir. Üyelik, başvuru formu, çerez veya ziyaretçi izleme aracı içermez.</PageHead>
    <Section>
      <div className="max-w-3xl space-y-10">
        <div><h2>Yazdıklarınız cihazınızda kalır</h2><p className="mt-3">Arama kutusuna yazdıklarınız, katılım sorularına verdiğiniz yanıtlar ve hesaplama ekranlarındaki değerler tarayıcınızda işlenir. Kaydedilmez, bize veya başkasına gönderilmez. Sayfayı kapattığınızda silinir.</p></div>
        <div><h2>Sunucu kayıtları</h2><p className="mt-3">Her web sitesinde olduğu gibi, siteyi barındıran hizmet sağlayıcı güvenlik amacıyla IP adresi ve erişim zamanı gibi teknik kayıtlar tutabilir. Yazı tipleri ve görseller sitenin kendi sunucusundan yüklenir.</p></div>
        {SITE.email && <div><h2>E-posta gönderirseniz</h2><p className="mt-3"><a className="link" href={`mailto:${SITE.email}`}>{SITE.email}</a> adresine yazarsanız adresiniz ve mesajınız yalnızca size yanıt vermek için kullanılır. Kaydınızın silinmesini aynı adresten isteyebilirsiniz.</p></div>}
        <div><h2>Delege başvurusu açılırsa</h2><p className="mt-3">Kayıt başlamadan önce veri sorumlusu, işleme amacı, hukuki sebep, saklama süresi ve başvuru yolu ayrı bir aydınlatma metniyle açıklanacaktır (<Md n={70} />, <Md n={71} />, <Md n={72} />).</p></div>
      </div>
    </Section>
  </>
);
