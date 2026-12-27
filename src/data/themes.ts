// Bu dosya, Uygulama Modeli belgesinden (27 Aralık 2026, v0.2) aktarılmıştır.
export const THEMES = [
 {
  "title": "Ulaşım ve yaya erişimi",
  "question": "Bir mahalleden hizmet merkezine erişim günün hangi saatinde zorlaşıyor?",
  "d30": "Sabah, öğle ve akşam aynı başlangıç noktasından iki güzergâhı yürüyün. Durakta bekleme ile araç içi süreyi ayırın.",
  "d60": "İBB, İETT ve ilgili yol idaresine durak veya geçiş bazlı dosya gönderin. Küçük işaretleme ile hat değişikliği önerilerini ayırın.",
  "d90": "Aynı rotadaki ortanca yolculuk süresi. Sadece en uzun yolculuğu sonuç diye sunmayın.",
  "limit": "Saha ulaşımı ve ölçüm zamanı. Hat düzenlemesi ayrıca işletme hesabı gerektirir."
 },
 {
  "title": "Eğitim ve etüt alanları",
  "question": "Hangi saatlerde çalışma alanına talep kapasiteyi geçiyor?",
  "d30": "Merkezlerden açık saat ve koltuk sayısı alın. İki hafta boyunca doluluk ile geri çevrilen talepleri kimlik toplamadan sayın.",
  "d60": "İlçe Millî Eğitim Müdürlüğü ve işletici birimlerle iki deneme akşamı planlayın. Mevcut alanın süresini uzatma maliyetini yeni mekânla karşılaştırın.",
  "d90": "Kullanılan koltuk-saat / sunulan koltuk-saat. Dolulukla birlikte karşılanamayan başvuru sayısını verin.",
  "limit": "Ek personel saati ve enerji. Çocuklara ait bireysel bilgi yayımlanmaz."
 },
 {
  "title": "Sağlık hizmetlerine erişim",
  "question": "İlk başvuru noktasını bulmak için kaç farklı birime danışılıyor?",
  "d30": "Yetkili birimlerden güncel hizmet rehberi alın. Örnek bir hizmeti anonim senaryo üzerinden bulun. Hastalık ve randevu kaydı toplamadan yönlendirme adımlarını ölçün.",
  "d60": "İlçe Sağlık Müdürlüğünden başvuru adreslerini teyit etmesini isteyin. Mahalle masasında yalnızca güncel kamu rehberini paylaşın.",
  "d90": "Doğru birime ilk seferde yönlendirilen senaryo sayısı / denenen senaryo sayısı.",
  "limit": "Rehber güncelleme ve erişilebilir basım. Tıbbi değerlendirme sağlık uzmanına aittir."
 },
 {
  "title": "Deprem hazırlığı ve yapı güvenliği",
  "question": "Toplanma noktasına giden yol hareket kısıtlılığı olan kişiler için kullanılabilir mi?",
  "d30": "Resmî olarak duyurulan noktaları tarihli listeye alın. Gündüz rotasında yönlendirme, fiziksel engel ve alternatif güzergâhı kaydedin.",
  "d60": "İlgili afet birimine saha gözlemi gönderin. Yapı güvenliği iddialarını yetkin uzman incelemesine ayırın. Gönüllüler riskli sahaya girmez.",
  "d90": "Yerinde erişimi kontrol edilmiş rota / incelenecek rota. Bu oran bina dayanımını ölçmez.",
  "limit": "Yerinde erişim denetimi ve yönlendirme. Performans incelemesi için ayrı teknik teklif gerekir."
 },
 {
  "title": "İmar ve karar şeffaflığı",
  "question": "Bir parselin plan, ruhsat ve dava aşamaları hangi kayda dayanıyor?",
  "d30": "Her kayda tarih, idare, işlem numarası, belge türü ve erişim bağlantısı ekleyin. Plan kararı ile ruhsat işlemini ayrı olay olarak tutun.",
  "d60": "İşlemi tesis eden idareden tarihli yazılı cevap isteyin. Yetki tartışmalıysa hukuk görüşünü dosyaya ekleyin. Belge yokluğunu ret saymayın.",
  "d90": "Birincil belgeyle eşleşen işlem sayısı / incelenen işlem sayısı.",
  "limit": "Arşiv ve teknik inceleme zamanı. Mahkeme sonucu için tarih taahhüdü verilemez."
 },
 {
  "title": "Altyapı ve yağmur suyu",
  "question": "Tekrarlanan bildirimler aynı arızaya mı ait?",
  "d30": "Sokak, saat aralığı ve olay türüyle kayıtları gruplayın. Kişiler yerine olay sayısı raporlayın. Güvenli noktadan alınan gözlemi kurum yanıtıyla karşılaştırın.",
  "d60": "İSKİ ve ilgili yol biriminden sorumluluk sınırını teyit edin. Bakım yapılmışsa sonraki benzer koşulda tekrar gözlem isteyin.",
  "d90": "Tekrar bildirim gelen konum / kapatılmış konum. Hava koşullarındaki farkı ekleyin.",
  "limit": "Saha kontrolü düşük maliyetli olabilir. Hat yenileme için mühendislik ve yatırım bütçesi ayrıdır."
 },
 {
  "title": "Yeşil alan ve açık spor",
  "question": "Mahalleli ücretsiz bir açık alana yürüyerek ulaşabiliyor mu?",
  "d30": "Üç farklı başlangıçtan girişe yürüyüşü, açık saatleri ve erişim engellerini kaydedin. Haritada görünen alanın fiilen açık olup olmadığını inceleyin.",
  "d60": "Park işletmecisine bakım ile yeni yatırım taleplerini ayrı gönderin. Mevcut alanı erişilebilir kılan küçük düzenlemeleri ilk gruba alın.",
  "d90": "On beş dakikada ulaşılabilen örnek başlangıç / tüm başlangıçlar. Örneklem tüm nüfusu temsil etmez.",
  "limit": "Gölgeleme, oturma ve bakım giderlerinin ilk yatırım ve yıllık işletme payları ayrılır."
 },
 {
  "title": "Sosyal destek ve bakım",
  "question": "Bir başvuru için aynı belge kaç kez isteniyor?",
  "d30": "Gönüllü katılımcıyla örnek başvuru adımlarını çıkarın. Gelir belgesi, kimlik veya yardım dosyasını kongrede tutmayın.",
  "d60": "İlgili sosyal hizmet birimlerinden güncel belge listesi isteyin. Basit dilde bir yönlendirme kartını iki farklı kullanıcı grubuyla deneyin.",
  "d90": "Eksik evrak nedeniyle tekrar gerektiren deneme / tüm denemeler.",
  "limit": "Danışma saati, çeviri ve baskı. Destek kararı yalnızca ilgili kurumca verilir."
 },
 {
  "title": "Yerel ekonomi ve istihdam",
  "question": "Eğitim ile ilan edilen işlerde aranan beceriler örtüşüyor mu?",
  "d30": "Gönüllü işletmelerden kişisel veri içermeyen beceri listesi alın. Açık eğitim içerikleriyle aynı adları ve eş anlamlıları karşılaştırın.",
  "d60": "İŞKUR, meslek kuruluşları ve eğitim sağlayıcılarını aynı masaya davet edin. Tek işverene özel erişim tanımadan pilot ders önerin.",
  "d90": "En az bir eğitimde karşılanan beceri / tekil talep edilen beceri. Bu oran işe yerleşme oranı değildir.",
  "limit": "Eğitmen, ekipman ve mekân gideri. Çıkar ilişkisi bulunan işletme seçim kararına katılmaz."
 },
 {
  "title": "Kültür, katılım ve erişilebilirlik",
  "question": "Açık toplantıya dijital hesabı olmayan kişi de ulaşabiliyor mu?",
  "d30": "Aynı ilanı basılı, sesli ve çevrimiçi biçimde deneyin. Tarih, yer ve itiraz kanalı bilgisini dışarıdan bir gözlemciye buldurun.",
  "d60": "Kültür merkezleri ve mahalle masalarıyla iki açık saat belirleyin. Dil desteğini talebe göre düzenleyin. Eşit içerik için sürüm numarası kullanın.",
  "d90": "Doğru toplantı bilgisini yardımsız bulan kişi / denemeye katılan kişi.",
  "limit": "İşaret dili, sade metin ve mekân desteği. Erişim talepleri siyasi görüşle ilişkilendirilmez."
 }
] as const;
