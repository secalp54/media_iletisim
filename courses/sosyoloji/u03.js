// Ünite 3 · Sosyolojik Araştırma Süreci. Kaynak: sosyoloji/pdf/mi105_unite3.pdf ("p" = PDF sayfası).

export const unit = {
  n: 3,
  title: 'Sosyolojik Araştırma Süreci',
  short: 'Araştırma yöntemleri',
  color: '#2E7D6B',
  e: '🔬',
  cards: [
    { id: '3-problem', e: '❓', t: '1. adım: Problemin tanımlanması', p: 3,
      s: ['Sosyolojik araştırmanın **ilk aşaması** problemin tanımlanmasıdır.',
          'Merak ettiğimiz konuları **test edilebilir** bilimsel sorulara çeviririz.',
          'Test edilemeyen konular bilimsel araştırmanın **dışında** kalır.',
          'Bazı yazarlar sosyolojik araştırma sorularını bir **bulmacaya** benzetir.'],
      x: ['❌ Test edilemez: Tanrı var mı?', '✅ Test edilebilir: İnsanlar neden toplu taşıma yerine özel aracı seçer?'],
      q: 'Sosyolojik araştırma sürecinin ilk aşaması nedir?', a: 'Problemin tanımlanması',
      h: 'Önce soru, sonra cevap. Soru test edilebilir olmalı.' },
    { id: '3-literatur', e: '📚', t: '2. adım: Literatür taraması', p: 3,
      s: ['**Literatür**, bir konuda daha önce yazılmış eserlerin bütünüdür.',
          'İyi araştırmacı, o alanın **otoritelerinin** ne yazdığını okur.',
          'Böylece gereksiz **tekrarlardan** kaçınır.',
          'Literatürü okumayan, **tekerleği yeniden keşfetmekle** eleştirilebilir.'],
      q: 'Literatür taraması yapılmazsa araştırmacı hangi eleştiriyle karşılaşabilir?', a: 'Tekerleği yeniden keşfetmiş olmakla',
      h: 'Önce kütüphane, sonra keşif.' },
    { id: '3-hipotez', e: '💡', t: '3. adım: Hipotez', p: 3,
      s: ['İki ya da daha fazla faktör arasında kurulan tahmine dayalı iddiaya **hipotez** denir.',
          'Hipotez bize araştırmada **ne aradığımızı** söyler.',
          'Başka değişkeni etkilediği varsayılan değişkene **bağımsız değişken** denir.',
          'Etkilenen değişkene **bağımlı değişken** denir.'],
      x: ['Hipotez örneği: Büyük ekonomik krizler intihar oranlarını artırır.', 'Ekonomik kriz: **bağımsız** değişken', 'İntihar oranındaki artış: **bağımlı** değişken'],
      q: '“Büyük ekonomik krizler intihar oranlarında artışa yol açar” hipotezinde bağımsız değişken hangisidir?', a: 'Ekonomik kriz',
      h: 'Bağımsız = neden. Bağımlı = sonuç.' },
    { id: '3-veri', e: '📥', t: '4. adım: Verilerin toplanması ve yorumlanması', p: 3,
      s: ['Araştırmacı verileri **nasıl toplayacağına** karar verir.',
          'Geniş kamuoyu araştırmaları için **survey** uygundur.',
          'Bazı konularda mülakat ya da **katılımcı gözlem** daha uygundur.',
          'Uygulamada sorun çıkabilir. Kişi ya da kurumlar anketi **reddedebilir**.',
          'Verileri analiz etmek iyi derecede **istatistik** bilgisi ister.'],
      x: ['Örnek: İş yerinde cinsel taciz araştırmasına birçok iş yeri hayır der.'],
      q: 'Geniş kapsamlı kamuoyu araştırmaları için hangi yöntem uygundur?', a: 'Survey yöntemi',
      h: 'Çok kişi = survey. Derin bilgi = mülakat, gözlem.' },
    { id: '3-rapor', e: '📝', t: '5. adım: Araştırma raporu', p: 4,
      s: ['Son aşama **araştırma raporunun** yazılmasıdır.',
          'Nicel araştırmacı, hipotezlerin **doğrulanıp doğrulanmadığını** tartışır.',
          'Hipotez yanlışlanırsa raporda belirtilir. Teori yeniden **tartışmaya** açılır.',
          'Yorumlayıcı araştırmacı bulguları **çok genellemeden** yazar.',
          'Raporlar makale ya da **kitap** olarak okura ulaşır.'],
      x: ['Araştırmanın 5 adımı:', '1. Problem', '2. Literatür', '3. Hipotez', '4. Veri', '5. Rapor'],
      q: 'Sosyolojik araştırma sürecinin son aşaması nedir?', a: 'Araştırma raporunun yazılması',
      h: 'PLHVR: Problem, Literatür, Hipotez, Veri, Rapor.' },
    { id: '3-nicel', e: '🔢', t: 'Nicel, yani kantitatif yöntem', p: 4,
      s: ['**Nicel yöntem** büyük ölçüde **istatistik** ve matematik tekniklerine dayanır.',
          'Son 50 yılda nicel yöntemler **öne geçti**. Sosyologlar bugün çoğunlukla bunu kullanır.',
          'Nicel yöntem **pozitivist** yaklaşıma dayanır.',
          '**Tümdengelim** ilkesiyle teori ve hipotezle başlar.',
          'Veriler kesin ölçümlerle toplanır ve hipotezler **sınanır**.'],
      x: ['Örnek iddia: “Ne kadar çok çalışırsan o kadar yüksek not alırsın.”', 'Öğrencilerin çalışma saatleri ve not ortalamaları ölçülür.'],
      q: 'Nicel araştırma yöntemleri hangi yaklaşıma dayanır?', a: 'Pozitivist yaklaşıma',
      h: 'Nicel = sayı. Ne kadar, kaç tane?' },
    { id: '3-survey', e: '📋', t: 'Survey, yani toplumsal anket', p: 5,
      s: ['**Survey**, sosyal bilimlerde **en çok kullanılan** bilgi toplama tekniğidir.',
          'Geniş insan gruplarının eğilimlerini ve düşüncelerini ölçmede **en iyi** araçtır.',
          'Survey için **iki şart** gerekir.',
          'Surveyin en önemli şartı **temsili örneklemdir**.'],
      x: ['1. Evrenden seçilmiş **temsili bir örneklem**', '2. Standart veri toplama aracı, yani soru kâğıdı', 'Örneklem: Araştırılan büyük grubu temsil eden küçük grup'],
      q: 'Surveyin en önemli şartı nedir?', a: 'Temsili örneklem',
      h: 'Survey = çorbadan bir kaşık. Kaşık tüm çorbayı temsil etmeli.' },
    { id: '3-surveyart', e: '⚖️', t: 'Surveyin artı ve eksileri', p: 5,
      s: ['Survey kısa sürede **çok geniş** bir kitleye ulaşır.',
          '**Mahremiyet** içeren konularda kullanılabilir.',
          'Toplanan veriler istatistikle kolayca kullanılır.',
          'Ama kurallara uyulmazsa sonuçlar **yanıltıcı** olabilir.',
          'Anketle **detaya inmek** zordur.'],
      x: ['✅ Kolay, hızlı, geniş, ön yargıdan uzak', '❌ Yanıltıcı olabilir, en çok istismar edilen araştırmalardandır, detay vermez'],
      q: 'Survey yönteminin dezavantajlarından biri hangisidir?', a: 'Detaya inmenin zor olması',
      h: 'Survey geniştir ama sığdır.' },
    { id: '3-deney', e: '🧪', t: 'Deney yöntemi', p: 6,
      s: ['**Deney**, doğa bilimlerinin geleneğini sosyal bilimlere taşır.',
          'Özellikle **neden-sonuç** ilişkisini test etmek için kullanılır.',
          'Kontrol ve deney grupları **rastlantısal** olarak seçilir.',
          'En büyük dezavantajı: İnsanlar deneyde **kendileri gibi davranmaz**.',
          'Sadece **belli büyüklükteki** gruplar laboratuvara alınabilir.'],
      q: 'Deney yöntemi özellikle hangi tür hipotezleri test etmek için kullanılır?', a: 'Neden-sonuç, yani nedensellik ilişkisi içeren hipotezleri',
      h: 'Deney = neden ve sonucu laboratuvarda yakalamak.' },
    { id: '3-zimbardo', e: '🔒', t: 'Zimbardo’nun hapishane deneyi', p: 6,
      s: ['**Philip Zimbardo** gönüllü öğrencilerle bir **hapishane** düzeni kurdu.',
          'Öğrencilerin bir kısmı **gardiyan**, bir kısmı **mahkûm** oldu.',
          'Gardiyanlar hızla otoriter oldu. Mahkûmlara düşmanca davrandı.',
          'Gerilim çok yükseldi. Deney **erken bitirildi**.',
          'Sonuç: Hapishanedeki davranışı bireyler değil, **hapishane ortamı** belirler.'],
      q: 'Zimbardo deneyinin sonucuna göre hapishanedeki davranışı ne belirler?', a: 'Hapishane ortamının yapısı',
      h: 'Kötü elma değil, kötü sepet.' },
    { id: '3-ikincil', e: '🗃️', t: 'Mevcut veriler, yani ikincil kaynaklar', p: 6,
      s: ['Araştırmacı bazen veriyi kendisi toplamaz. **Daha önce toplanmış** verileri kullanır.',
          'Bu veriler herkesin kullanımına **açıktır**.',
          'Bu verileri değerlendirmenin en önemli teknikleri yorumlama, **içerik analizi** ve cohort analizidir.',
          'İçerik analizi, **yazılı ve görsel medya** konularında en iyi yoldur.'],
      x: ['İkincil veri türleri: resmi veriler, şirket verileri, medya kaynakları, sözlü olmayan veriler, veri arşivleri', 'İçerik analizinin sorusu: Kim, kime, niçin, nasıl ve nasıl bir etkiyle ne söylüyor?'],
      q: 'Yazılı ve görsel medyayla ilgili konularda seçilecek en iyi teknik hangisidir?', a: 'İçerik analizi',
      h: 'İçerik analizi = gazeteyi, şarkıyı, mektubu inceleme.' },
    { id: '3-nitel', e: '🗣️', t: 'Nitel, yani kalitatif yöntem', p: 7,
      s: ['**Nitel yöntem**, **yorumlayıcı** yaklaşıma dayanır.',
          'Amaç, sosyal eylemlerin arkasındaki **nedenleri** ve aktörlerin bakış açısını anlamaktır.',
          '**Tümevarım** ilkesiyle çalışır. Önce veri toplanır.',
          'Araştırmacı örneklemdeki kişilerle **yakın etkileşime** girer.',
          'Veriler **sayıya çevrilmez**. Derinliğiyle ve çeşitliliğiyle sunulur.'],
      x: ['Nicel: pozitivist, tümdengelim, sayı, istatistik', 'Nitel: yorumlayıcı, tümevarım, derinlik, anlam'],
      q: 'Nitel araştırma yöntemi hangi yaklaşıma dayanır?', a: 'Yorumlayıcı yaklaşıma',
      h: 'Nicel = kaç? Nitel = neden, nasıl?' },
    { id: '3-nitelturler', e: '7️⃣', t: 'Nitel veri toplamanın yedi türü', p: 7,
      s: ['Nitel veri toplamanın **yedi** türü vardır.',
          'Ünitede gözlem, görüşme, örnek olay, etnografik araştırma ve tarihsel araştırma anlatılır.'],
      x: ['1. Görüşme', '2. Odak, yani focus grup', '3. Etnografik araştırma', '4. Sosyometri', '5. Histografya, yani tarihsel araştırma', '6. Örnek olay', '7. Doküman analizi'],
      q: 'Kaynakta nitel veri toplamanın kaç türünden bahsedilir?', a: 'Yedi',
      h: 'Nitel 7: Görüşme, Odak, Etnografi, Sosyometri, Tarih, Örnek olay, Doküman.' },
    { id: '3-gozlem', e: '👀', t: 'Gözlem tekniği', p: 7,
      s: ['**Gözlem**, olayları ortaya çıktıkları sırada sistematik ve amaçlı biçimde incelemektir.',
          'Bilgiler başkalarının raporlarından değil, **doğrudan** elde edilir.',
          '**Yapılandırılmış** gözlemde gözlem çizelgeleri kullanılır.',
          'Gözlem özellikle toplumun **fakir, güçsüz ve marjinal** kesimlerini çalışmada kullanılır.',
          'Gözlem çok **ucuzdur**. İhtiyaç duyulan tek şey **zamandır**.'],
      q: 'Gözlem tekniğini diğer tekniklerden ayıran en önemli özellik nedir?', a: 'Bilgilerin doğrudan elde edilmesi',
      h: 'Gözlem = kendi gözünle görmek. Ucuz ama zaman ister.' },
    { id: '3-gorusme', e: '🎙️', t: 'Yapılandırılmamış görüşme', p: 8,
      s: ['Bu tür görüşme **keşifsel** bir özelliğe sahiptir.',
          'Önceden belirlenmiş sorular **yoktur**.',
          'Araştırmacı ilginç bulduğu konulara **odaklanır**.',
          'Görüşmede bulduğu temaları yeni görüşmelerle **dener**.'],
      q: 'Yapılandırılmamış görüşmenin özelliği nedir?', a: 'Önceden belirlenmiş soruların olmaması',
      h: 'Hazır soru yok. Sohbet gibi, keşif gibi.' },
    { id: '3-ornekolay', e: '🔍', t: 'Örnek olay', p: 8,
      s: ['**Örnek olay**, belli kişi, grup ya da olayların **derinlemesine** incelenmesidir.',
          'Tek bir örnek ya da birkaç seçilmiş örnek incelenir.',
          'Örneklerin hangi **ölçütle** seçildiği çok önemlidir.'],
      x: ['İncelenebilecek örnekler: cemaatler, aileler, iş yeri takımları, yaşam öyküleri, olaylar'],
      q: 'Belirli kişi, grup veya olayların derinlemesine incelenmesine ne denir?', a: 'Örnek olay incelemesi',
      h: 'Örnek olay = büyüteçle tek bir vakaya bakmak.' },
    { id: '3-etnografi', e: '🏘️', t: 'Etnografik araştırma', p: 8,
      s: ['**Etnografik araştırma** çoğunlukla **katılımcı gözlemle** doğal ortamda yapılır.',
          'Araştırmacı ortama **etki etmemeye** özen gösterir.',
          'Alan araştırması ile **etnografi** aşağı yukarı aynı anlamdadır.',
          'Amaç, kişilerin gerçeği **kendi gözleriyle** nasıl gördüğünü ortaya koymaktır.'],
      x: ['Örnek: Erman’ın 1998’de Ankara’da bir **gecekonduda** yaptığı araştırma'],
      q: 'Erman’ın 1998’de Ankara’daki bir gecekonduda yaptığı araştırma hangi türe örnektir?', a: 'Etnografik araştırma',
      h: 'Etnografi = sahaya git, onların gözüyle bak.' },
    { id: '3-tarihsel', e: '🏺', t: 'Tarihsel-karşılaştırmalı araştırma', p: 9,
      s: ['Bu araştırmalar nitel ya da **hümanistik** araştırmalardır.',
          'Genellikle **Marksist** ya da sosyalist bilim insanları kullanır.',
          'Geçmiş dönemleri ya da **farklı kültürleri** karşılaştırır.',
          'Son zamanlarda tarihsel araştırmada **nicel analiz** kullanımı artıyor.'],
      x: ['Klasik örnek: Max Weber, **Protestan Ahlakı ve Kapitalizmin Ruhu**'],
      q: 'Tarihsel araştırmaya klasik örnek olarak hangi eser verilir?', a: 'Max Weber’in Protestan Ahlakı ve Kapitalizmin Ruhu',
      h: 'Tarihsel = dünü bugünle, bir kültürü ötekiyle kıyasla.' }
  ],
  pairs: [
    ['Hipotez', 'Faktörler arası tahmini iddia'], ['Bağımsız değişken', 'Etkileyen, neden'], ['Bağımlı değişken', 'Etkilenen, sonuç'], ['Nicel yöntem', 'Pozitivist, tümdengelim'],
    ['Nitel yöntem', 'Yorumlayıcı, tümevarım'], ['Survey', 'Temsili örneklem'], ['Zimbardo', 'Hapishane deneyi'], ['İçerik analizi', 'Yazılı ve görsel medya'],
    ['Etnografi', 'Katılımcı gözlem'], ['Weber', 'Protestan Ahlakı ve Kapitalizmin Ruhu']
  ]
};

export const rows = `
3|3|Süreç|Sosyolojik araştırma sürecinin ilk aşaması hangisidir?|Problemin tanımlanması|Literatür taraması|Rapor yazımı|Veri toplama|İlk aşama problemin tanımlanmasıdır.
3|3|Süreç|Aşağıdaki konulardan hangisi bilimsel yöntemlerle test edilemez?|Tanrının var olup olmadığı|Toplu taşıma tercihleri|Not ortalaması ile çalışma süresi|İşsizlik oranları|Test edilemeyen konular bilimsel araştırmanın dışında kalır.
3|3|Süreç|Bazı yazarlar sosyolojik araştırma sorularını neye benzetir?|Bulmacaya|Oyuna|Şarkıya|Haritaya|Bazı yazarlar araştırma sorularını bir bulmacaya, yani puzzle’a benzetir.
3|3|Literatür|Literatür taraması yapılmazsa araştırmacı hangi eleştiriyle karşılaşabilir?|Tekerleği yeniden keşfetmek|Hipotez kurmamak|Rapor yazmamak|Örneklem seçmemek|Literatürü okumayan araştırmacı tekerleği yeniden keşfetmekle eleştirilir.
3|3|Hipotez|İki veya daha fazla faktör arasında kurulan spekülatif iddiaya ne denir?|Hipotez|Teori|Literatür|Örneklem|Bu iddialar hipotez olarak adlandırılır.
3|3|Hipotez|Başka bir değişkeni etkilediği varsayılan değişkene ne denir?|Bağımsız değişken|Bağımlı değişken|Sabit değişken|Kontrol değişkeni|Etkileyen değişken bağımsız değişkendir.
3|3|Hipotez|“Ekonomik krizler intihar oranlarını artırır” hipotezinde bağımlı değişken hangisidir?|İntihar oranlarındaki artış|Ekonomik kriz|Nüfus|Eğitim|Etkilenen değişken intihar oranlarındaki artıştır.
3|3|Veri|Geniş kapsamlı kamuoyu araştırmaları için hangi yöntem uygundur?|Survey|Örnek olay|Etnografi|Yapılandırılmamış görüşme|Geniş kamuoyu araştırmaları için survey uygundur.
3|4|Veri|Verilerin nicel tekniklerle analizi sosyoloji bilgisinin yanında neyi gerektirir?|İstatistik bilgisini|Tarih bilgisini|Edebiyat bilgisini|Müzik bilgisini|Analiz iyi derecede istatistik bilgisi gerektirir.
3|4|Rapor|Sosyolojik araştırma sürecinin son aşaması hangisidir?|Araştırma raporunun yazılması|Problemin tanımlanması|Hipotez kurma|Literatür taraması|Son aşama araştırma raporunun yazılmasıdır.
3|4|Rapor|Hipotezler yanlışlanırsa ne olur?|Raporda belirtilir ve teori yeniden tartışmaya açılır|Araştırma gizlenir|Veriler silinir|Hipotez değiştirilip doğru gösterilir|Yanlışlanan hipotez raporda belirtilir, teori tartışmaya açılır.
3|4|Nicel|Nicel yöntem büyük ölçüde neye dayanır?|İstatistik ve matematik tekniklerine|Gözleme|Sohbete|Tarihsel belgelere|Nicel yöntem istatistik ve matematiksel tekniklere dayanır.
3|4|Nicel|Nicel araştırma yöntemleri hangi yaklaşıma dayanır?|Pozitivist|Yorumlayıcı|Hümanistik|Fenomenolojik|Nicel yöntem pozitivist yaklaşıma dayanır.
3|4|Nicel|Nicel araştırmalar hangi ilkeyle teori ve hipotezle başlar?|Tümdengelim|Tümevarım|Analoji|Sezgi|Nicel araştırma tümdengelim ilkesiyle başlar.
3|4|Nicel|Son 50 yılda hangi yöntemler öne geçmiştir?|Nicel yöntemler|Nitel yöntemler|Tarihsel yöntemler|Felsefi yöntemler|Son 50 yılda nicel yöntemler öne geçmiştir.
3|5|Survey|Sosyal bilim araştırmalarında en fazla kullanılan bilgi toplama tekniği hangisidir?|Survey|Deney|Etnografi|Örnek olay|Survey en çok kullanılan tekniktir.
3|5|Survey|Surveyin en önemli şartı nedir?|Temsili örneklem|Laboratuvar ortamı|Katılımcı gözlem|Tarihsel belge|Surveyin en önemli şartı temsili örneklemdir.
3|5|Survey|Aşağıdakilerden hangisi surveyin avantajlarından biridir?|Kısa sürede geniş bir kitleye ulaşmak|Az sayıda kişiyle yıllar boyunca ayrıntılı görüşmeyi sağlaması|Araştırmacıya tek bir yaşam öyküsünü derinlemesine izletmesi|Gözlenen kişilerin davranışlarını uzun süre doğal ortamında izlemesi|Survey kısa sürede geniş kitleye ulaşmayı sağlar.|Örneklem ve soru formu hazırlamadan otomatik sonuç vermesi
3|5|Survey|Aşağıdakilerden hangisi surveyin dezavantajıdır?|Detaya inmenin zor olması|Geniş kitleye ulaşması|İstatistiğe uygun olması|Mahrem konularda kullanılabilmesi|Anket yöntemiyle detaya inmek zordur.
3|6|Deney|Deney yöntemi özellikle hangi ilişkiyi test etmek için kullanılır?|Neden-sonuç ilişkisi|Akrabalık ilişkisi|Komşuluk ilişkisi|Ticari ilişki|Deney nedensellik ilişkisini test eder.
3|6|Deney|Deneyde kontrol ve deney grupları nasıl seçilir?|Tamamen rastlantısal|Araştırmacının arkadaşlarından|Sadece gönüllü kadınlardan|Sadece yaşlılardan|Gruplar tamamen rastlantısal olarak seçilir.
3|6|Deney|Deney yönteminin en büyük dezavantajı nedir?|Kişilerin deneyde kendileri gibi davranmaması|Çok ucuz olması|Neden-sonucu göstermesi|Kolay olması|En büyük dezavantaj, kişilerin kendileri gibi davranmamasıdır.
3|6|Deney|Gönüllü öğrencilere gardiyan ve mahkûm rolü veren deneyi kim yaptı?|Philip Zimbardo|Max Weber|Emile Durkheim|Auguste Comte|Hapishane deneyini Philip Zimbardo yürüttü.
3|6|Deney|Zimbardo’ya göre hapishanedeki davranışı ne belirler?|Hapishane ortamının yapısı|Bireylerin genleri|Ailelerin geliri|Hava durumu|Davranışı bireylerden çok hapishane ortamı belirler.
3|6|İkincil veri|Daha önce toplanmış ve herkesin kullanımına açık verilere ne denir?|Mevcut veriler, yani ikincil veri|Birincil veri|Deney verisi|Gözlem verisi|Bunlar ikincil veri kaynaklarıdır.
3|7|İkincil veri|Yazılı ve görsel medyayla ilgili konularda seçilecek en iyi teknik hangisidir?|İçerik analizi|Deney|Survey|Sosyometri|İçerik analizi medya konuları için en iyi yoldur.
3|7|İkincil veri|“Kim, kime, niçin, nasıl ve nasıl bir etkiyle ne söylüyor?” sorusu hangi teknikle ilgilidir?|İçerik analizi|Deney|Survey|Gözlem|İçerik analizi iletişim araştırmalarının bu klasik sorusuna cevap arar.
3|7|Nitel|Nitel araştırma yöntemi hangi yaklaşıma dayanır?|Yorumlayıcı|Pozitivist|Evrimci|Organizmacı|Nitel yöntem yorumlayıcı yaklaşıma dayanır.
3|7|Nitel|Nitel araştırmada araştırmacı hangi ilkeyle verilerini toplar?|Tümevarım|Tümdengelim|Rastlantı|Sezgi|Nitel araştırma tümevarım ilkesiyle çalışır.
3|7|Nitel|Nitel yöntemde toplanan veriler nasıl sunulur?|Sayıya çevrilmeden, derinliğiyle|Verileri yalnızca frekans tablolarında özetleyerek|Yanıtları yüzde dağılımına çevirerek|Açık uçlu anlatımları yalnız ortalama puanla vererek|Nitel veriler sayısallaştırılmaz, derinliğiyle sunulur.|Metinleri yalnız sayısal ölçüme dayalı grafikle sunarak
3|7|Nitel|Kaynağa göre nitel veri toplamanın kaç türü vardır?|Yedi|Üç|Beş|On|Nitel veri toplamanın yedi türü vardır.
3|7|Gözlem|Gözlem tekniğini diğerlerinden ayıran en önemli özellik nedir?|Bilgilerin doğrudan elde edilmesi|Bilgilerin raporlardan alınması|Çok pahalı olması|Laboratuvarda yapılması|Gözlemde bilgiler doğrudan elde edilir.
3|8|Gözlem|Gözlem çizelgelerinin kullanıldığı gözleme ne denir?|Yapılandırılmış gözlem|Serbest gözlem|Katılımcı gözlem|Gizli gözlem|Gözlem çizelgeleri yapılandırılmış, yani denetimli gözlemde kullanılır.
3|8|Gözlem|Gözlem tekniği özellikle hangi kesimlerin çalışılmasında kullanılır?|Fakir, güçsüz ve marjinal kesimler|Yalnızca üst gelir grubundaki seçilmiş yatırımcılar|Yalnızca resmî hiyerarşide karar alan yöneticiler|Yalnızca büyük kuruluşların kurumsal temsilcileri|Gözlem bu kesimlerin çalışılmasında kullanılır.|Yalnızca tabakalı anketle tanımlanmış ev sahipleri
3|8|Gözlem|Gözlem tekniğinde ihtiyaç duyulan tek unsur nedir?|Zaman|Para|Laboratuvar|Bilgisayar|Gözlem ucuzdur, ihtiyaç duyulan tek unsur zamandır.
3|8|Görüşme|Önceden belirlenmiş soruların yer almadığı, keşifsel görüşmeye ne denir?|Yapılandırılmamış görüşme|Yapılandırılmış görüşme|Survey|Deney|Yapılandırılmamış görüşmede hazır sorular yoktur.
3|8|Örnek olay|Belirli kişi, grup veya olayların derinlemesine incelenmesine ne denir?|Örnek olay incelemesi|Survey|Deney|İçerik analizi|Bu araştırma tasarımına örnek olay denir.
3|8|Etnografi|Çoğunlukla katılımcı gözlemle doğal ortamda yapılan araştırma hangisidir?|Etnografik araştırma|Deney|Survey|İçerik analizi|Etnografik araştırma katılımcı gözlemle doğal ortamda yapılır.
3|8|Etnografi|Erman’ın Ankara’daki gecekondu araştırması hangi türe örnektir?|Etnografik araştırma|Deney|Survey|Tarihsel araştırma|Bu bir etnografik araştırma örneğidir.
3|9|Tarihsel|Tarihsel-karşılaştırmalı araştırmaları genellikle kimler kullanır?|Marksist veya sosyalist bilim insanları|Pozitivistler|Biyologlar|Fizikçiler|Bu araştırmaları genellikle Marksist veya sosyalist bilim insanları kullanır.
3|9|Tarihsel|Tarihsel araştırmaya klasik örnek olan eser hangisidir?|Protestan Ahlakı ve Kapitalizmin Ruhu|Mukaddime|Kapital|İntihar|Weber’in bu eseri tarihsel araştırmanın klasik örneğidir.
`;
