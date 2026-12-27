import { NEIGHBORHOODS } from './data/neighborhoods';
import { fmt } from './lib/rules';

export const META: Record<string, [string, string]> = {
  '/': ['Esenyurt Kent Kongresi', '43 mahalle ve 1.500 delege için kuralları baştan yazılmış bağımsız sivil katılım önerisi.'],
  '/mahalleler': ['Mahalleler', 'Esenyurt’un 43 mahallesinin 2025 nüfusu, delege sayısı ve hesabı.'],
  '/kongre-salonu': ['Kongre salonu', '1.500 sandalyenin mahalle, kurum ve kentle bağ kanallarına dağılımı.'],
  '/kurucu-metin': ['Kurucu metin', 'Kuruluş ve işleyiş modelinin 78 maddesi ve gerekçeleri. Müzakere taslağı v0.2.'],
  '/katilim': ['Katılım', 'Kimler delege olabilir, hangi kanaldan başvurulur ve hangi belge gerekir?'],
  '/kent-programi': ['Kent programı', 'Ulaşımdan deprem hazırlığına on konu başlığında 90 günlük çalışma önerisi.'],
  '/konut-dosyasi': ['Konut dosyası', 'Esenyurt’ta incelenecek 36 konut kaydı ve tamamlama için çalışma planı.'],
  '/oylama': ['Oylama hesabı', 'Olağan karar, kurucu onay, kural değişikliği ve başkan adayı oylamalarının eşiklerini deneyin.'],
  '/butce': ['Bütçe', 'Bir yıllık kaynak ihtiyacı için üç seçenek, kalem kalem tutarlar ve fiyat artışı hesabı.'],
  '/takvim': ['Takvim', 'Kurucu çağrıdan kent programına 180 günlük çalışma takvimi.'],
  '/belgeler': ['Belgeler', 'Kurucu metin ve uygulama modeli belgelerini indirin.'],
  '/hakkinda': ['Hakkında', 'Kongre önerisinin statüsü, kurulları, kaynakları ve hazırlayanı.'],
  '/gizlilik': ['Gizlilik', 'Bu site hangi verileri toplar, hangilerini toplamaz?'],
};

export const ROUTES = [...Object.keys(META), ...NEIGHBORHOODS.map((n) => `/mahalleler/${n.id}`)];

export function metaFor(path: string): { title: string; desc: string; found: boolean } {
  const n = path.startsWith('/mahalleler/') && NEIGHBORHOODS.find((x) => path === `/mahalleler/${x.id}`);
  if (n) return { title: `${n.name} Mahallesi | Esenyurt Kent Kongresi`, desc: `${n.name} Mahallesi: 2025 nüfusu ${fmt(n.population)}, kongrede ${n.delegates} delege.`, found: true };
  const m = META[path];
  if (!m) return { title: 'Sayfa bulunamadı | Esenyurt Kent Kongresi', desc: '', found: false };
  return { title: path === '/' ? 'Esenyurt Kent Kongresi | Önce kural, sonra isim' : `${m[0]} | Esenyurt Kent Kongresi`, desc: m[1], found: true };
}
