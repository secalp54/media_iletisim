// Ünite 5 · İnsan Kaynakları Planlaması. Kaynak: insan-kaynaklari/pdf/mip113_sunump_unite5.pdf (sunum, "p" = PDF sayfası).

export const unit = {
  n: 5,
  title: 'İnsan Kaynakları Planlaması',
  short: 'İKP ve öngörümleme',
  color: '#5B4B8A',
  e: '🗓️',
  cards: [
    { id: '5-kadro', e: '🧱', t: 'Kadrolama ve İKP', p: 2,
      s: ['**Kadrolama süreci**, örgütteki pozisyonlara insan akışını sağlayan olaylar bütünüdür.',
          '**İnsan kaynakları planlaması**, yani İKP, kadrolama sürecinin **ilk adımıdır**.',
          'İKP, şirketin **stratejik planlamasının** bir parçasıdır.',
          'İKP sayesinde işe alma **gerçek bir ihtiyaca** dayanır.'],
      x: ['Kadrolamanın alt süreçleri:', 'İKP, kadrolama yetkisi, tedarik kaynaklarını geliştirme', 'Başvuruları değerlendirme, istihdam kararları', 'İşe alma ve yönlendirme, terfi, nakil, işe son verme'],
      q: 'İnsan kaynakları planlaması kadrolama sürecinin kaçıncı adımıdır?', a: 'İlk adımı',
      h: 'Önce plan, sonra işe alım.' },
    { id: '5-tanim', e: '📐', t: 'İKP nedir?', p: 3,
      s: ['İKP, işgücünü **nitelik ve nicelik** yönünden düzenli biçimde sağlamaktır.',
          'Kaç kişiye ve hangi nitelikte personele gerek olacağını **öngörmeye** çalışır.',
          'Bu talebin ne kadar karşılanabileceğini de tahmin eder.'],
      x: ['Nitelik: kalite, yani beceri ve bilgi', 'Nicelik: sayı', 'İKP şunları öngörür:', 'Örgütteki beceri düzeyleri', 'Emeklilik, nakil, terfi, hastalık gibi ayrılmalar', 'Genişleme ya da daralmalar'],
      q: 'İKP işgücünü hangi iki yönden düzenli olarak sağlamayı amaçlar?', a: 'Nitelik ve nicelik',
      h: 'Kaç kişi? Hangi beceride? İKP ikisini de sorar.' },
    { id: '5-amac', e: '🎯', t: 'İKP’nin iki amacı', p: 4,
      s: ['İKP’nin **iki** amacı vardır.',
          '**1.** Optimum düzeyde eleman istihdam etmek.',
          '**2.** Çalışanlardan **azami** derecede yararlanmak.'],
      x: ['Optimum: en uygun, ne az ne fazla', 'Azami: en çok'],
      q: 'İKP’nin iki amacı nedir?', a: 'Optimum düzeyde eleman istihdam etmek ve çalışanlardan azami yararlanmak',
      h: 'Doğru sayıda al, en iyi şekilde kullan.' },
    { id: '5-neden', e: '❓', t: 'İKP neden yapılır?', p: 4,
      s: ['İnsan kaynaklarındaki **iç değişikliklere** uyum sağlamak için yapılır.',
          'Toplumda **hızlı değişen** koşullara uyum sağlamak için yapılır.',
          '**Teknolojik** yeniliklere ve piyasa koşullarına yanıt vermek için yapılır.',
          '**Yasal** düzenlemelere ve yargı kararlarına göre hareket etmek için yapılır.'],
      x: ['Diğer nedenler: personelin eğitimi, boş kadroların zamanında duyurulması, yeni işgörenlerin tedariki'],
      q: 'Aşağıdakilerden hangisi insan kaynakları planlamasının nedenlerinden biridir?', a: 'Teknolojik yeniliklere ve piyasa koşullarına yanıt vermek',
      h: 'Değişim var, o yüzden plan var.' },
    { id: '5-strateji', e: '🧭', t: 'Planlamada örgütsel amaçlar', p: 5,
      s: ['İKP’de ilk adım **şirket amaçlarını** ifade etmektir.',
          'Buradan **işgücü talebine** ulaşılır. Sonra talep **işgücü arzıyla** karşılaştırılır.',
          'İKP’nin **temel dayanak noktası** şirket stratejisidir.',
          'Stratejik amaçları dikkate almayan bir plan **geçerli değildir**.'],
      x: ['İKP’nin özü: doğru zamanda, doğru işte, doğru beceride, doğru sayıda işgören'],
      q: 'İKP’nin temel dayanak noktası nedir?', a: 'Şirket stratejisi',
      h: 'Strateji yoksa İK planı havada kalır.' },
    { id: '5-ongorum', e: '🔮', t: 'Öngörümleme', p: 6,
      s: ['**Planlama**, geleceğe ilişkin karar vermektir.',
          'Karar vermek de **tahmin** yapmayı gerektirir.',
          'Bu yüzden kısa, orta ve uzun vadeli ihtiyaç için **öngörümleme** yapılır.',
          'Öngörümleme, işgücü **talep ve arzını** tahmin etmektir.'],
      x: ['En yaygın dört yöntem:', '1. Yargısal ve öznel yöntemler', '2. Tabandan tavana öngörümleme', '3. **Delphi** tekniği', '4. **Nominal grup** tekniği'],
      q: 'Planlama, geleceğe ilişkin karar vermek olduğuna göre neyi gerektirir?', a: 'Tahminde bulunmayı, yani öngörümlemeyi',
      h: 'Öngörümleme = İK’nın hava durumu tahmini.' },
    { id: '5-yargisal', e: '🧠', t: 'Yönetsel yargı yöntemi', p: 7,
      s: ['Yöneticiler ve İK uzmanları **deneyim ve sezgilerine** dayanarak tahmin yapar.',
          'Tüm kademelerdeki yöneticilerin tahminleri **toplanarak** kullanılabilir.',
          'Gelecek geçmişe **benzemiyorsa** bu yöntem yetersiz kalır.',
          'Bu durumda doğru tahmin olasılığı **azdır**.'],
      q: 'Yönetsel yargı yöntemi hangi durumda yetersiz kalır?', a: 'Gelecekteki değişikliklerle geçmiş deneyimler arasında benzerlik yoksa',
      h: 'Deneyime dayanır. Yeni bir dünyada işe yaramaz.' },
    { id: '5-taban', e: '⬆️', t: 'Tabandan tavana öngörümleme', p: 8,
      s: ['Bu yaklaşımın İngilizce adı **bottom-up**’tır.',
          'Her birimin yöneticisinin kendi ihtiyacını **en iyi bildiği** varsayılır.',
          'Her kademenin ihtiyacı **sırayla** tahmin edilir.',
          'Sonunda işgücünün **tam** bir öngörümlemesi ortaya çıkar.'],
      q: 'Tabandan tavana öngörümleme hangi varsayıma dayanır?', a: 'Her birimdeki yöneticinin istihdam gerekleri hakkında daha bilgili olduğu varsayımına',
      h: 'Alttan yukarı: her şef kendi ekibini sayar.' },
    { id: '5-delphi', e: '✉️', t: 'Delphi tekniği', p: 9,
      s: ['**Delphi**, **uzun dönemli** planlamada etkili bir öznel yöntemdir.',
          'Uzmanlar soruları birbirinden **ayrı ve yazılı** olarak yanıtlar.',
          'Bir kişi cevapları toplar ve **özetler**.',
          'Görüşler çok farklıysa özet uzmanlara **geri gönderilir**.',
          'Uzmanlar farklılıkların nedenini belirterek görüşlerini **tekrar** bildirir.'],
      q: 'Uzmanların birbirinden ayrı ve yazılı olarak görüş bildirdiği öngörümleme tekniği hangisidir?', a: 'Delphi tekniği',
      h: 'Delphi = mektupla uzman turu. Yüz yüze gelmezler.' },
    { id: '5-nominal', e: '🗳️', t: 'Nominal grup tekniği', p: 9,
      s: ['**5-15 kişilik** bir uzman grubu **aynı odada** toplanır.',
          'Üyeler tartışmadan görüşlerini **kâğıda yazar**.',
          'Her uzman görüşünü sunar. Görüşler **tahtaya** özetlenir.',
          'Sonra **açık bir tartışma** yapılır.',
          'En sonunda her uzman en gerçekçi bulduğu **üç** görüşü seçer.'],
      q: 'Nominal grup tekniğinde uzman grubu kaç kişiden oluşur?', a: '5-15 kişi',
      h: 'Nominal = aynı oda, önce sessiz yaz, sonra konuş, sonra 3 seç.' },
    { id: '5-donem', e: '⏱️', t: 'Öngörümleme dönemleri', p: 10,
      s: ['**Kısa dönem**: Altı aydan bir yıla kadar. **En yaygın** kullanılan dönemdir.',
          '**Orta vade**: Genellikle **1-5 yıl**.',
          '**Uzun vade**: 5 yıldan fazla.'],
      q: 'En yaygın kullanılan planlama dönemi hangisidir?', a: 'Kısa dönem planlama, altı aydan bir yıla kadar',
      h: 'Kısa: 1 yıla kadar. Orta: 1-5. Uzun: 5+.' },
    { id: '5-surec', e: '🪜', t: 'Planlama sürecinin 7 aşaması', p: 10,
      s: ['Planlama şirketin **vizyonu, misyonu** ve stratejik amaçlarıyla başlar.',
          'Süreç **yedi** aşamadan oluşur.'],
      x: ['1. Bilgi toplama ve analiz', '2. İşgücü **talebini** öngörümleme', '3. İşgücü **arzını** öngörümleme', '4. Arz ve talebi dengeleme', '5. Bütçeye uyarlama', '6. Üst yönetimin onayı, nihai plan ve uygulama', '7. Kontrol ve değerlendirme'],
      q: 'İnsan kaynakları planlama süreci kaç aşamadan oluşur?', a: 'Yedi',
      h: 'Bilgi, Talep, Arz, Denge, Bütçe, Onay, Kontrol.' },
    { id: '5-bilgi', e: '📊', t: '1. Aşama: Bilgi toplama ve analiz', p: 11,
      s: ['İlk aşamada gerekli **veriler** geliştirilir.',
          'Geçmiş eğilimler **geleceğe yansıtılarak** arz ve talep tahmin edilir.',
          'Analiz, mevcut işgücü ve mevcut işlerin **envanteriyle** başlar.',
          '**İşgücü envanteri**, çalışanların bilgi, beceri, eğitim ve deneyimini gösterir.'],
      x: ['İş analizinde sorulan sorular:', 'Şu anda hangi işler var?', 'Her işi kaç kişi yapıyor?', 'Her iş ne kadar önemli?'],
      q: 'Çalışanların bilgi, beceri, yetenek, eğitim ve deneyimini ortaya koyan çalışmaya ne denir?', a: 'İşgücü envanteri',
      h: 'Envanter = elimizdeki insanların listesi.' },
    { id: '5-talep', e: '📈', t: '2. Aşama: İşgücü talebi', p: 13,
      s: ['Talep öngörümlemesi, gelecekte **kaç kişiye ve hangi nitelikte** ihtiyaç olacağını belirler.',
          'İşgücü talebi temelde firmanın üreteceği **mal ve hizmet miktarına** bağlıdır.',
          'Ekonomik, teknolojik, politik ve yasal gelişmeler de talebi etkiler.'],
      x: ['Talebi belirlemenin iki yolu:', '1. Örgüt çapında personel talebini hesaplamak', '2. Her birimin ihtiyacını ayrı ayrı belirlemek'],
      q: 'İşgücü talebi temelde neye bağlıdır?', a: 'Firmanın üreteceği mal ve hizmet miktarına',
      h: 'Ne kadar üretim, o kadar işçi.' },
    { id: '5-arz', e: '📥', t: '3. Aşama: İşgücü arzı', p: 14,
      s: ['Talebi bilmek **yetmez**. Talebi karşılayacak **arz** da belirlenmelidir.',
          '**İçsel arz**, mevcut çalışan envanterinden yola çıkar.',
          'İçsel arz yetmezse **dışsal arz** öngörülür.'],
      x: ['Dışsal arzı etkileyen faktörler:', 'Nüfus trendleri', 'Rakip işverenlerin eylemleri', 'Yerel konut ve ulaşım durumu', 'Okullardan mezun olacak kişi sayısı'],
      q: 'İçsel işgücü arzı yetersiz kaldığında hangisinin öngörümlemesine ihtiyaç duyulur?', a: 'Dışsal işgücü arzının',
      h: 'Önce içeriye bak, yetmezse dışarıya.' },
    { id: '5-denge', e: '⚖️', t: '4. Aşama: Arz ve talebi dengeleme', p: 16,
      s: ['Arz ve talep **karşılaştırılır**.',
          'Arz talepten **azsa** ya da içsel arz **fazlaysa** önlem alınır.',
          'Arz fazlalığında **son çözüm yolu** işgücünün bir kısmını işten çıkarmaktır.'],
      x: ['Arz eksikliğinde:', 'İnternet yoluyla tedarik gibi yeni yöntemler', 'Dört günlük çalışma haftası, **esnek çalışma**, kısmi süreli iş, çocuk bakım merkezi', 'Özel eğitim programları', 'Arz fazlalığında:', 'Maliyet hesabı, yeniden eğitim ve yeniden yerleştirme'],
      q: 'İçsel işgücü arz fazlalığında başvurulacak son çözüm yolu nedir?', a: 'İşgücünün bir kısmını işten çıkarmak',
      h: 'Eksikse çek. Fazlaysa önce yeniden yerleştir, en son çıkar.' },
    { id: '5-butce', e: '💰', t: '5-7. Aşamalar: Bütçe, onay, kontrol', p: 17,
      s: ['İK planı **bütçe olanaklarıyla** sınırlıdır.',
          'Maliyet bütçeyi aşarsa sayı düşürülür ya da **daha az nitelikli** kişi alınır.',
          'Plan **üst yönetim** onayından sonra birim yöneticilerine ve **sendikalara** iletilir.',
          'Son aşamada plan **kontrol edilir** ve değerlendirilir.'],
      x: ['Kontrol ölçütleri:', 'Kadro ihtiyacı ile fiili durum', 'Amaçlara karşı verimlilik', 'Bütçeye karşı işgücü maliyetleri'],
      q: 'Onaylanan İK planı kimlere iletilir?', a: 'Tüm birim yöneticilerine ve sendikalara ya da işçi temsilcilerine',
      h: 'Bütçeye sığdır, onay al, uygula, kontrol et.' },
    { id: '5-sorun', e: '🚧', t: 'İKP’nin sorunları', p: 19,
      s: ['İKP’yi örgütün **genel planlarıyla** bütünleştirmek zordur.',
          'Önemli bir sorun **üst yönetimin desteğinin** eksikliğidir.',
          'Yönetimde **muhalefet** ya da şüphecilik olabilir.',
          'Plandaki değişikliklere **direnç** gösterilebilir.',
          'Teknolojinin **hızlı** gelişmesi planlamayı zorlaştırır.'],
      x: ['Diğer sorunlar: yüksek işsizlikte değişimi doğru tahmin etmenin zorluğu, eksik personel kayıtları'],
      q: 'İKP’de önemli bir sorun olarak belirtilen eksiklik hangisidir?', a: 'Üst yönetimin desteğinin eksikliği',
      h: 'Patron desteklemezse plan kâğıtta kalır.' }
  ],
  pairs: [
    ['Delphi', 'Ayrı ve yazılı uzman görüşü'], ['Nominal grup', '5-15 kişi aynı odada'], ['Tabandan tavana', 'Bottom-up'], ['Kısa dönem', '6 ay - 1 yıl'],
    ['Orta vade', '1-5 yıl'], ['Uzun vade', '5 yıldan fazla'], ['İşgücü envanteri', 'Çalışanların beceri listesi'], ['İKP’nin dayanağı', 'Şirket stratejisi'],
    ['Arz fazlalığında son çare', 'İşten çıkarma']
  ]
};

export const rows = `
5|2|Giriş|İnsan kaynakları planlaması kadrolama sürecinin kaçıncı adımıdır?|İlk|Son|Üçüncü|Beşinci|İKP kadrolama sürecinin ilk adımıdır.
5|2|Giriş|Örgütün her kademesindeki pozisyonlara insan akışıyla sonuçlanan olaylar bütününe ne denir?|Kadrolama süreci|Bütçeleme|Denetim|Pazarlama|Bu süreç kadrolama sürecidir.
5|2|Giriş|İKP şirketin hangi planlama sürecinin bir parçasıdır?|Stratejik planlama|Tatil planlaması|Reklam planı|Üretim bandı|İKP stratejik planlama sürecinin bütünleşmiş bir parçasıdır.
5|3|Tanım|İKP işgücünü hangi yönlerden sağlamayı amaçlar?|Nitelik ve nicelik|Yalnız işgücü sayısı ve çalışma saatleri|Yalnız ücret düzeyi ve bordro maliyetleri|İşletmenin sermaye tutarı ve fiziki alanı|İKP işgücünü nitelik ve nicelik yönünden sağlar.|Yalnız kıdem dağılımı ve terfi bekleme süresi
5|4|Amaç|Aşağıdakilerden hangisi İKP’nin iki amacından biridir?|Optimum düzeyde eleman istihdam etmek|En pahalı elemanı almak|Hiç eleman almamak|Tüm çalışanları çıkarmak|İKP’nin amaçlarından biri optimum düzeyde istihdamdır.
5|4|Amaç|İKP’nin ikinci amacı nedir?|Çalışanlardan azami derecede yararlanmak|Bütçeyi artırmak|Rakipleri izlemek|Ürün satmak|İkinci amaç çalışanlardan azami yararlanmaktır.
5|4|Neden|Aşağıdakilerden hangisi İKP’nin nedenlerinden biridir?|Yasal düzenlemelere göre hareket etmek|Reklam yapmak|Fiyat belirlemek|Ürün tasarlamak|Yasal düzenlemelere göre hareket etmek İKP’nin nedenlerindendir.
5|5|Strateji|Şirketin İKP’deki ilk adımı nedir?|Şirket amaçlarını ifade etmek|İşten çıkarma|Maaş artışı|Reklam|İlk adım şirket amaçlarının ifade edilmesidir.
5|6|Strateji|İKP’nin temel dayanak noktası nedir?|Şirket stratejisi|Rakiplerin maaşları|Sendika talepleri|Hava durumu|İKP’nin temel dayanağı şirket stratejisidir.
5|6|Öngörümleme|Geleceğe ilişkin karar vermek olan planlama neyi gerektirir?|Tahminde bulunmayı|Geçmişi unutmayı|Hiç karar vermemeyi|Sadece bütçeyi|Karar vermek tahminde bulunmayı gerektirir.
5|7|Öngörümleme|Aşağıdakilerden hangisi en yaygın dört öngörümleme yönteminden biri değildir?|SWOT analizi|Delphi tekniği|Nominal grup tekniği|Tabandan tavana öngörümleme|Dört yöntem yargısal, tabandan tavana, Delphi ve nominal gruptur.
5|7|Yargısal|Yöneticilerin deneyim ve sezgilerine dayanarak tahmin yapmasına dayanan yöntem hangisidir?|Yönetsel yargı|Delphi tekniği|Nominal grup|Trend analizi|Bu yöntem yönetsel yargıdır.
5|8|Yargısal|Yönetsel yargı yöntemi hangi durumda yetersiz kalır?|Gelecek geçmişe benzemediğinde|Yönetici çok olduğunda|Bütçe fazla olduğunda|Hiçbir durumda|Gelecek geçmişe benzemiyorsa doğru tahmin olasılığı azdır.
5|8|Taban|Her birimdeki yöneticinin kendi ihtiyacını en iyi bildiği varsayımına dayanan yaklaşım hangisidir?|Tabandan tavana öngörümleme|Delphi tekniği|Nominal grup tekniği|Tepeden inme|Bu varsayım tabandan tavana yaklaşıma aittir.
5|8|Taban|Tabandan tavana öngörümlemenin İngilizce adı nedir?|Bottom-up|Top-down|Delphi|Benchmark|Tabandan tavana yaklaşım bottom-up olarak adlandırılır.
5|9|Delphi|Uzun dönemli planlamada etkili olarak kullanılan öznel yöntem hangisidir?|Delphi tekniği|Nominal grup|Tabandan tavana|Yönetsel yargı|Delphi tekniği uzun dönemli planlamada etkilidir.
5|9|Delphi|Delphi tekniğinde uzmanlar soruları nasıl yanıtlar?|Birbirinden ayrı ve yazılı olarak|Aynı odada sözlü olarak|Telefonla birlikte|Oy birliğiyle|Uzmanlar ayrı ve bağımsız olarak yazılı yanıt verir.
5|9|Delphi|Delphi tekniğinde görüşler arasında önemli farklılık varsa ne yapılır?|Özet görüşler uzmanlara geri gönderilir|Süreç durdurulur|En yaşlının görüşü alınır|Kura çekilir|Özet görüşler farklı bireylere geri gönderilir.
5|9|Nominal|Nominal grup tekniğinde uzman grubu kaç kişiden oluşur?|5-15|2-3|20-30|50-100|Grup 5-15 kişiden oluşur.
5|9|Nominal|Nominal grup tekniğinde her uzman sonunda kaç görüş seçer?|Üç|Bir|Beş|On|Her uzman en gerçekçi bulduğu üç görüşü seçer.
5|9|Nominal|Nominal grup tekniğinde görüşler nereye özetlenir?|Tahtaya|E-postaya|Gazeteye|Bütçeye|Görüşler bir tahtaya özetlenerek yazılır.
5|10|Dönem|En yaygın kullanılan planlama dönemi hangisidir?|Kısa dönem|Orta vade|Uzun vade|On yıllık|En yaygın kullanılan kısa dönem planlamadır.
5|10|Dönem|Kısa dönem planlama hangi süreyi kapsar?|Altı aydan bir yıla kadar|1-5 yıl|5 yıldan fazla|Bir hafta|Kısa dönem altı aydan bir yıla kadardır.
5|10|Dönem|Orta vadeli planlama genellikle kaç yıllık dönemi kapsar?|1-5|5-10|0-1|10-20|Orta vade genellikle 1-5 yıldır.
5|10|Dönem|5 yıldan fazla dönemi kapsayan planlama hangisidir?|Uzun vadeli planlama|Kısa dönem|Orta vade|Günlük plan|5 yıldan fazlası uzun vadelidir.
5|10|Süreç|İnsan kaynakları planlama süreci kaç aşamadan oluşur?|7|4|5|10|Süreç yedi aşamadan oluşur.
5|11|Süreç|İK planlama sürecinin ilk aşaması hangisidir?|Bilgi toplama ve analiz|Bütçeye uyarlama|Kontrol ve değerlendirme|Üst yönetimin onayı|İlk aşama bilgi toplama ve analizdir.
5|11|Bilgi|İnsan kaynakları analizine ilk olarak neyle başlanır?|Mevcut işgücü ve işlerin envanteriyle|İşten çıkarmayla|Bütçeyle|Reklamla|Analiz mevcut işgücü ve işlerin envanteriyle başlar.
5|13|Bilgi|Çalışanların bilgi, beceri, eğitim ve deneyimini gösteren çalışma hangisidir?|İşgücü envanteri|Bütçe|Bilanço|Reklam planı|Bu çalışma işgücü envanteridir.
5|14|Talep|İşgücü talebi temelde neye bağlıdır?|Üretilecek mal ve hizmet miktarına|Çalışanların yaşına|Hava durumuna|Reklam sayısına|İşgücü talebi temelde üretilecek mal ve hizmet miktarına bağlıdır.
5|13|Talep|İnsan kaynakları talebini belirlemek için kaç temel yaklaşım kullanılır?|İki|Bir|Dört|Yedi|Örgüt çapında ve birim bazında olmak üzere iki yaklaşım vardır.
5|15|Arz|Mevcut işgören envanterinden yola çıkan arz türü hangisidir?|İçsel işgücü arzı|Dışsal işgücü arzı|Talep|Bütçe|İçsel arz mevcut envanterden yola çıkar.
5|15|Arz|Aşağıdakilerden hangisi dışsal işgücü arzını etkileyen faktörlerden biridir?|Nüfus trendleri|Çalışanın ayakkabı numarası|Ofisin rengi|Şirket logosu|Nüfus trendleri dışsal arzı etkiler.
5|16|Denge|İşgücü arz eksikliğinde alınabilecek önlem hangisidir?|Esnek çalışma saatleri sunmak|İşçi çıkarmak|Ücretleri düşürmek|İlanları kaldırmak|Esnek çalışma gibi çekici önlemler arzı artırabilir.
5|17|Denge|İçsel işgücü arz fazlalığında son çözüm yolu nedir?|İşgücünün bir kısmını işten çıkarmak|Yeni işçi almak|Maaşları artırmak|Reklam yapmak|Son çözüm yolu işgücünün bir kısmını işten çıkarmaktır.
5|17|Bütçe|İşgücü maliyeti bütçeyi aşarsa ne yapılır?|Sayı düşürülür ya da daha az nitelikli kişi alınır|Bütçe yok sayılır|Plan iptal edilir|Herkes terfi ettirilir|Talep durumu bütçeye uyarlanır.
5|18|Onay|Üst yönetimce onaylanan İK planı kimlere iletilir?|Birim yöneticilerine ve sendikalara|Satış müşterilerine ve taşeron dağıtıcılara|Basın temsilcilerine ve tüketici derneklerine|Yalnızca işe çağrılan adaylara ve aracı firmalara|Plan birim yöneticilerine ve sendikalara ya da işçi temsilcilerine iletilir.|Rakip işletmelerin yöneticilerine ve iş ortaklarına
5|19|Kontrol|Aşağıdakilerden hangisi planlamayı değerlendirmenin ölçüm kriterlerinden biridir?|Bütçelere karşı işgücü maliyetleri|Ofis dekorasyonu|Logo rengi|Reklam sayısı|Bütçeye karşı maliyetler bir ölçüm kriteridir.
5|19|Sorun|İKP’de önemli bir sorun olarak belirtilen durum hangisidir?|Üst yönetimin desteğinin eksikliği|Çok fazla destek|Fazla bütçe|Az teknoloji|Üst yönetimin desteğinin eksikliği önemli bir sorundur.
5|20|Sorun|Aşağıdakilerden hangisi İKP’yi sınırlayan faktörlerden biridir?|Geriye yönelik doğru personel kayıtlarının olmaması|Tam kayıt tutmak|Üst yönetim desteği|Yavaş teknoloji|Eksik personel kayıtları planlamayı sınırlar.
`;
