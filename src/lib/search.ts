import { CHAPTERS } from '../data/charter';
import { NEIGHBORHOODS } from '../data/neighborhoods';
import { THEMES } from '../data/themes';
import { HOUSING } from '../data/housing';
import { META } from '../routes';
import { fmt, lower } from './rules';

export interface Hit { to: string; title: string; text: string }
const FAQ: (Hit & { keys: string })[] = [
  { keys: 'nasıl başvuru başvurabilirim katılım delege olmak kayıt', to: '/katilim', title: 'Nasıl delege olurum?', text: 'Başvurular henüz açılmadı. Size uygun kanalı ve gereken belgeyi şimdiden öğrenebilirsiniz.' },
  { keys: 'sandalye dağılım 1500 kontenjan kaç delege toplam', to: '/kongre-salonu', title: '1.500 sandalye nasıl dağılıyor?', text: '1.050 mahalle, 300 kurum, 150 kentle bağ.' },
  { keys: 'bütçe maliyet para gider aidat bağış', to: '/butce', title: 'Kongrenin maliyeti ne kadar?', text: 'Bir yıl için 572.550 TL ile 3.711.950 TL arasında üç seçenek var. Aidat alınmaz.' },
  { keys: 'ne zaman takvim tarih süre', to: '/takvim', title: 'Ne zaman başlıyor?', text: 'Başlangıç günü henüz ilan edilmedi. Çalışma takvimi 180 gündür.' },
  { keys: 'belediye resmi resmî kent konseyi parti statü kim hazırladı', to: '/hakkinda', title: 'Bu resmî bir kurum mu?', text: 'Hayır. Belediye organı, resmî kent konseyi veya bir partinin kuruluşu değildir.' },
  { keys: 'yeter sayı oylama çoğunluk karar eşik', to: '/oylama', title: 'Kararlar kaç oyla alınır?', text: 'Dört oylama türünün eşiklerini kendi sayılarınızla deneyin.' },
  { keys: 'itiraz süresi kaç saat gün', to: '/kurucu-metin#madde-61', title: 'İtiraz süresi ne kadar?', text: 'Özel süre belirtilmedikçe bildirimden itibaren 48 saat. İtiraz ücretsizdir.' },
  { keys: 'kongreye kimler katılabilir katılım şartları koşul yaş', to: '/katilim', title: 'Kimler katılabilir?', text: 'Mahalle sakinleri, kurum temsilcileri ve kentle bağı olanlar. Delege olmak için 18 yaş gerekir.' },
  { keys: 'kvkk kişisel veri çerez gizlilik', to: '/gizlilik', title: 'Bu site veri topluyor mu?', text: 'Form, üyelik, çerez veya ziyaretçi izleme aracı yoktur.' },
];
const INDEX: (Hit & { k: string; w: number })[] = [
  ...FAQ.map((f) => ({ ...f, k: lower(f.title + ' ' + f.keys), w: 4 })),
  ...NEIGHBORHOODS.map((n) => ({ to: `/mahalleler/${n.id}`, title: `${n.name} Mahallesi`, text: `${n.delegates} delege, ${fmt(n.population)} kişi`, k: lower(n.name + ' mahallesi'), w: 6 })),
  ...Object.entries(META).map(([to, [t, d]]) => ({ to, title: t, text: d, k: lower(t + ' ' + d), w: 2 })),
  ...CHAPTERS.flatMap((c) => c.articles.map((a) => ({ to: `/kurucu-metin#madde-${a.no}`, title: `Madde ${a.no}: ${a.title}`, text: a.text, k: lower(`madde ${a.no} ${a.title} ${c.title} ${a.text}`), w: 1 }))),
  ...THEMES.map((t, i) => ({ to: `/kent-programi#konu-${i + 1}`, title: t.title, text: t.question, k: lower(t.title + ' ' + t.question), w: 3 })),
  ...HOUSING.map((h) => ({ to: `/konut-dosyasi#kayit-${h.no}`, title: h.name, text: `Konut dosyası, kayıt ${h.no}`, k: lower(h.name + ' konut'), w: 3 })),
];
const STOP = new Set(['kaç', 'nedir', 'nasıl', 'mı', 'mi', 'mu', 'mü', 've', 'ile', 'için', 'bir', 'bu', 'ne', 'var', 'çıkarıyor', 'olur', 'oluyor']);
const POPULAR = [FAQ[0], FAQ[1], FAQ[3], FAQ[4]];

export function search(q: string): Hit[] {
  const s = lower(q.trim()).replace(/[?.,!'’"]/g, ' ');
  if (!s) return POPULAR;
  const m = s.match(/^(?:madde|md)?\s*(\d{1,2})$/);
  if (m) { const x = INDEX.find((i) => i.to === `/kurucu-metin#madde-${m[1]}`); if (x) return [x]; }
  let w = s.split(/\s+/).filter((x) => x && !STOP.has(x));
  if (!w.length) w = s.split(/\s+/);
  // Türkçe ekleri tolere etmek için uzun sözcüklerin kökü de denenir.
  const has = (k: string, x: string) => (k.includes(x) ? 1 : x.length > 6 && k.includes(x.slice(0, x.length - 2)) ? 0.7 : 0);
  return INDEX.map((i) => {
    const t = lower(i.title);
    const score = w.reduce((a, x) => a + (has(t, x) ? 3 * has(t, x) : has(i.k, x)) + (t.split(/[^\p{L}\d]+/u).includes(x) ? 2 : 0), 0) / w.length;
    const all = w.filter((x) => has(i.k, x)).length / w.length;
    return { i, s: all < 0.5 ? 0 : score * all * (1 + i.w / 6) };
  }).filter((x) => x.s > 0).sort((a, b) => b.s - a.s).slice(0, 8).map((x) => x.i);
}
