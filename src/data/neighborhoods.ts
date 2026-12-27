export interface Neighborhood {
  id: string;
  name: string;
  population: number;
  delegates: number;
  group: number;
  venue: string;
  question: string;
  /** Şematik haritadaki altıgen konumu: [yarım sütun, satır] */
  hex: [number, number];
}

// Nüfus: 2025 ADNKS. Delege: Madde 17 (1 taban + en büyük kalan yöntemi).
export const NEIGHBORHOODS: Neighborhood[] = [
  { id: "akcaburgaz", name: "Akçaburgaz", population: 27530, delegates: 29, group: 9, venue: "Yunus Emre Kültür Merkezi", question: "Vardiya çıkışında son toplu taşıma bağlantısı kaç dakika sürüyor?", hex: [0, 1] },
  { id: "akevler", name: "Akevler", population: 12761, delegates: 14, group: 1, venue: "Nazım Hikmet Kültür Merkezi", question: "Okul çıkışında güvenli bir yaya geçidine ulaşmak kaç dakika alıyor?", hex: [8, 7] },
  { id: "aksemseddin", name: "Akşemseddin", population: 8093, delegates: 9, group: 2, venue: "Sarıkamış Şehitleri Kültür Merkezi", question: "Yüz yüze belediye hizmetine ulaşmak için kaç araç değiştiriliyor?", hex: [13, 6] },
  { id: "ardicli", name: "Ardıçlı", population: 8322, delegates: 9, group: 10, venue: "Seyhan Kahraman Kültür Merkezi", question: "Küçük bir mahallede akşam toplantısına hangi saat daha uygun?", hex: [6, 3] },
  { id: "asik-veysel", name: "Aşık Veysel", population: 15543, delegates: 17, group: 11, venue: "Esenkent Kültür Merkezi", question: "Öğrencilerin ücretsiz çalışma alanına yürüme süresi ne kadar?", hex: [4, 1] },
  { id: "ataturk", name: "Atatürk", population: 15875, delegates: 17, group: 7, venue: "Erol Olçok Kültür Merkezi", question: "Ana durak ile konut arasında basamaksız güzergâh var mı?", hex: [0, 5] },
  { id: "balikyolu", name: "Balıkyolu", population: 29640, delegates: 31, group: 10, venue: "Seyhan Kahraman Kültür Merkezi", question: "Yağış sonrası geçişi zorlaşan noktalar hangi saatlerde bildiriliyor?", hex: [11, 4] },
  { id: "barbaros-hayrettin-pasa", name: "Barbaros Hayrettin Paşa", population: 28385, delegates: 29, group: 6, venue: "Yunus Balta Kültür Merkezi", question: "Site dışından gelenler açık toplantı ilanlarını nerede görebiliyor?", hex: [2, 7] },
  { id: "battalgazi", name: "Battalgazi", population: 17733, delegates: 19, group: 8, venue: "İstiklal Gençlik Merkezi", question: "Gündüz çalışanlar hangi saatlerde başvuru yapabiliyor?", hex: [2, 3] },
  { id: "cinar", name: "Çınar", population: 31971, delegates: 33, group: 4, venue: "Bağlarçeşme Kapalı Havuz", question: "Hizmet masasında en uzun bekleme hangi gün yaşanıyor?", hex: [5, 4] },
  { id: "cumhuriyet", name: "Cumhuriyet", population: 14447, delegates: 15, group: 6, venue: "Yunus Balta Kültür Merkezi", question: "Yakın parklara çocuk arabasıyla kesintisiz erişim mümkün mü?", hex: [3, 8] },
  { id: "esenkent", name: "Esenkent", population: 9351, delegates: 10, group: 11, venue: "Esenkent Kültür Merkezi", question: "Etkinlik mekânına akşam dönüşünde ulaşım seçeneği var mı?", hex: [5, 2] },
  { id: "fatih", name: "Fatih", population: 27695, delegates: 29, group: 1, venue: "Nazım Hikmet Kültür Merkezi", question: "Okul çevresinde araçların kapattığı kaldırımlar nerelerde?", hex: [6, 5] },
  { id: "gokevler", name: "Gökevler", population: 17691, delegates: 19, group: 7, venue: "Erol Olçok Kültür Merkezi", question: "Aktarma noktalarında yönlendirme levhaları kolay okunuyor mu?", hex: [1, 6] },
  { id: "guzelyurt", name: "Güzelyurt", population: 17956, delegates: 19, group: 5, venue: "Papatya Bilgi ve Etüt Evi", question: "Ana arterin iki yanında hizmete erişim süresi değişiyor mu?", hex: [9, 8] },
  { id: "hurriyet", name: "Hürriyet", population: 28342, delegates: 29, group: 7, venue: "Erol Olçok Kültür Merkezi", question: "Evde bakım verenler hangi koşullarda toplantıya katılabilir?", hex: [3, 6] },
  { id: "incirtepe", name: "İncirtepe", population: 28130, delegates: 29, group: 2, venue: "Sarıkamış Şehitleri Kültür Merkezi", question: "Yokuşlu güzergâhlarda dinlenme noktaları yeterli mi?", hex: [11, 6] },
  { id: "inonu", name: "İnönü", population: 26737, delegates: 28, group: 2, venue: "Sarıkamış Şehitleri Kültür Merkezi", question: "İlk başvuruda doğru hizmet birimine ulaşmak mümkün mü?", hex: [10, 5] },
  { id: "istiklal", name: "İstiklal", population: 18702, delegates: 20, group: 8, venue: "İstiklal Gençlik Merkezi", question: "Gençlik merkezine kayıt koşulları nasıl duyuruluyor?", hex: [1, 4] },
  { id: "koza", name: "Koza", population: 10025, delegates: 11, group: 11, venue: "Esenkent Kültür Merkezi", question: "Site girişinden en yakın kamusal meydana yürüyüş ne kadar?", hex: [2, 1] },
  { id: "mehmet-akif-ersoy", name: "Mehmet Akif Ersoy", population: 26809, delegates: 28, group: 5, venue: "Papatya Bilgi ve Etüt Evi", question: "Kütüphanede hafta sonu yer bulmak kaç dakika sürüyor?", hex: [7, 8] },
  { id: "mehtercesme", name: "Mehterçeşme", population: 37697, delegates: 39, group: 5, venue: "Papatya Bilgi ve Etüt Evi", question: "Konut dosyası hakkında yazılı bilgi almak kaç başvuru gerektiriyor?", hex: [6, 7] },
  { id: "merkez", name: "Merkez", population: 33174, delegates: 34, group: 4, venue: "Bağlarçeşme Kapalı Havuz", question: "Esnafın yükleme saatleri yaya geçişiyle nerede çakışıyor?", hex: [7, 4] },
  { id: "mevlana", name: "Mevlana", population: 14560, delegates: 16, group: 6, venue: "Yunus Balta Kültür Merkezi", question: "Ortak kullanım alanlarındaki aydınlatma talepleri nasıl izleniyor?", hex: [5, 8] },
  { id: "namik-kemal", name: "Namık Kemal", population: 23674, delegates: 25, group: 3, venue: "Saadetdere Gençlik Merkezi", question: "Duraklara giden yolda kesintisiz kaldırım uzunluğu ne kadar?", hex: [12, 7] },
  { id: "necip-fazil-kisakurek", name: "Necip Fazıl Kısakürek", population: 20015, delegates: 21, group: 7, venue: "Erol Olçok Kültür Merkezi", question: "Görme engelli bir ziyaretçi hizmet merkezini bulabiliyor mu?", hex: [4, 5] },
  { id: "orhan-gazi", name: "Orhan Gazi", population: 19205, delegates: 20, group: 11, venue: "Esenkent Kültür Merkezi", question: "İlçe merkezine sabah ve akşam ulaşım süresi ne kadar değişiyor?", hex: [1, 0] },
  { id: "ornek", name: "Örnek", population: 20518, delegates: 21, group: 4, venue: "Bağlarçeşme Kapalı Havuz", question: "Toplanma alanı yönlendirmesi hangi kavşaklarda eksik kalıyor?", hex: [4, 3] },
  { id: "osmangazi", name: "Osmangazi", population: 30709, delegates: 32, group: 8, venue: "İstiklal Gençlik Merkezi", question: "Başvuru yoğunluğu iki ayrı oturuma dağılınca bekleme azalıyor mu?", hex: [1, 2] },
  { id: "pinar", name: "Pınar", population: 42721, delegates: 44, group: 4, venue: "Bağlarçeşme Kapalı Havuz", question: "Dört küçük oturum ile tek büyük oturumun erişim farkı ne?", hex: [3, 4] },
  { id: "piri-reis", name: "Piri Reis", population: 17057, delegates: 18, group: 6, venue: "Yunus Balta Kültür Merkezi", question: "Spor tesislerinde halka açık saatler nereden öğreniliyor?", hex: [4, 7] },
  { id: "saadetdere", name: "Saadetdere", population: 24511, delegates: 26, group: 3, venue: "Saadetdere Gençlik Merkezi", question: "Üst geçit veya alt geçitlerde erişim kesintileri nasıl bildiriliyor?", hex: [11, 8] },
  { id: "sehitler", name: "Şehitler", population: 16868, delegates: 18, group: 8, venue: "İstiklal Gençlik Merkezi", question: "Yaşlı katılımcılar yüz yüze hangi hizmeti öncelikli görüyor?", hex: [2, 5] },
  { id: "selahaddin-eyyubi", name: "Selahaddin Eyyubi", population: 29837, delegates: 31, group: 9, venue: "Yunus Emre Kültür Merkezi", question: "Çalışma alanlarından konutlara güvenli geçiş rotası hangisi?", hex: [3, 2] },
  { id: "suleymaniye", name: "Süleymaniye", population: 34649, delegates: 36, group: 10, venue: "Seyhan Kahraman Kültür Merkezi", question: "Akşam çalışanlar için etüt desteğinin hangi saati uygun?", hex: [8, 3] },
  { id: "sultaniye", name: "Sultaniye", population: 23330, delegates: 24, group: 10, venue: "Seyhan Kahraman Kültür Merkezi", question: "Park bakım taleplerine geri dönüş hangi kanaldan geliyor?", hex: [8, 5] },
  { id: "talatpasa", name: "Talatpaşa", population: 29151, delegates: 30, group: 1, venue: "Nazım Hikmet Kültür Merkezi", question: "Okul başlangıcında durak yoğunluğu ne kadar sürüyor?", hex: [7, 6] },
  { id: "turgut-ozal", name: "Turgut Özal", population: 28564, delegates: 30, group: 3, venue: "Saadetdere Gençlik Merkezi", question: "İlçe sınırındaki bir hizmet talebi hangi idareye yönlendiriliyor?", hex: [12, 9] },
  { id: "ucevler", name: "Üçevler", population: 27861, delegates: 29, group: 1, venue: "Nazım Hikmet Kültür Merkezi", question: "Çocukların kullanabildiği açık spor alanları hangi saatlerde dolu?", hex: [9, 6] },
  { id: "yenikent", name: "Yenikent", population: 23452, delegates: 24, group: 10, venue: "Seyhan Kahraman Kültür Merkezi", question: "Kültür merkezine toplu ulaşım ile yaya erişimi nasıl farklılaşıyor?", hex: [9, 4] },
  { id: "yesilkent", name: "Yeşilkent", population: 37410, delegates: 38, group: 5, venue: "Papatya Bilgi ve Etüt Evi", question: "Çok sayıda katılımcıya eşit söz süresi nasıl sağlanabilir?", hex: [5, 6] },
  { id: "yunus-emre", name: "Yunus Emre", population: 22691, delegates: 24, group: 2, venue: "Sarıkamış Şehitleri Kültür Merkezi", question: "Kültür merkezinde işaretleme ve giriş desteği yeterli mi?", hex: [12, 5] },
  { id: "zafer", name: "Zafer", population: 24513, delegates: 26, group: 3, venue: "Saadetdere Gençlik Merkezi", question: "Konut ve iş alanları arasındaki yaya yolunun hangi kesimleri gölgeli?", hex: [10, 7] },
];

export const TOTAL_POPULATION = NEIGHBORHOODS.reduce((s, n) => s + n.population, 0);
export const RANKED = [...NEIGHBORHOODS].sort((a, b) => b.population - a.population);
