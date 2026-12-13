// Ünite 13 · Örgüt İçi İlişkiler ve Hareketler. Kaynak: insan-kaynaklari/pdf/mip113_sunump_unite13.pdf (sunum, "p" = PDF sayfası).

export const unit = {
  n: 13,
  title: 'Örgüt İçi İlişkiler ve Hareketler',
  short: 'Disiplin kavramı, türleri ve süreci',
  color: '#5B4B8A',
  e: '📏',
  cards: [
    { id: '13-giris', e: '🏭', t: 'Disiplin neden önem kazandı?', p: 3,
      s: ['Sanayi devrimi sonrası **fiziksel faktörlerin** önemi azaldı.',
          'Örgütlerde çalışan **işgörenlerin önemi** arttı.',
          '50-60 yıl önce yönetici bir çalışanı **neden göstermeden** işten atabilirdi.',
          'Eğitim, **çalışma yasaları** ve **sendikacılık** disiplinin önemini artırdı.'],
      q: 'Sanayi devrimi sonrası örgütlerde neyin önemi arttı?', a: 'Çalışan işgörenlerin',
      h: 'Makine geri planda, insan ön planda.' },
    { id: '13-kavram', e: '📏', t: 'Disiplin kavramı', p: 5,
      s: ['Disiplin çoğu kişi tarafından **cezalandırma** olarak tanımlanır.',
          'Ama disiplin cezayla **sınırlı değildir**.',
          'Kelime anlamı: Topluluğun düşünce ve davranışlarına **uymayı sağlayan önlemler**.',
          'Bir tanıma göre disiplin, gönüllü yüksek performans için bir **eğitimdir**.'],
      x: ['Disiplin kavramının içindekiler:', 'Eğitim, boyun eğme, öz denetim', 'Danışmanlık, örgütsel davranış'],
      q: 'Disiplin kavramı sadece cezalandırma mıdır?', a: 'Hayır, cezayı içerir ama onunla sınırlı değildir',
      h: 'Disiplin ceza değil, düzen.' },
    { id: '13-amac', e: '🎯', t: 'Disiplinin amaçları', p: 7,
      s: ['**Birinci amaç**: İşgörenin **performans standartlarına** uygun davranmasını sağlamak.',
          '**İkinci amaç**: Yönetici ile işgören arasında **saygı ve güven** ortamı kurmak.',
          'Yanlış disiplin **düşük moral** ve kızgınlık yaratır.',
          'O zaman davranıştaki düzelme **kısa ömürlü** olur.'],
      q: 'Disiplinin ikinci amacı nedir?', a: 'Yönetici ile işgören arasında saygı ve güven ortamı kurmak',
      h: 'Önce standart, sonra güven.' },
    { id: '13-olumsuz', e: '🪵', t: 'Olumsuz disiplin', p: 9,
      s: ['**Olumsuz disiplin**, insanı **klasik yönetim** teorilerine göre ele alır.',
          'Baskı ve cezayla disiplin **1930**’lardan sonra **sendikalarla** sınırlandı.',
          'McGregor’un **X teorisi** insana **negatif** bir anlam yükler.',
          'X teorisine göre işgören **işten kaçar** ve cezayla korkutulmalıdır.',
          'Ceza en çok kullanılan ama **en az anlaşılan** öğreti şeklidir.'],
      q: 'Olumsuz disiplinle ilişkili olan McGregor teorisi hangisidir?', a: 'X teorisi',
      h: 'X teorisi: insan tembeldir, korkut.' },
    { id: '13-hata', e: '❌', t: 'Olumsuz disiplinin hatalı yönleri', p: 12,
      s: ['Olumsuz disiplin yöneticiyle işgöreni **ayrı kutuplara** çekti.',
          'İşgören **kin, nefret ve intikam** hisleriyle doldu.',
          'Yöneticiler bu **sevimsiz görevden** kaçmaya çalıştı.'],
      x: ['Davranışı değil kişiyi yargılama', 'Yanlış sorumluluk, olumsuz geri besleme', 'Yetersiz tanımlama, geç müdahale', 'Yanlış amaç, zaman, mantık, ilişki, tavır'],
      q: 'Olumsuz disiplinin hatalı yönlerinden biri hangisidir?', a: 'Davranışı değil kişiyi yargılama',
      h: 'Kişiyi değil davranışı yargıla.' },
    { id: '13-sakinca', e: '⚠️', t: 'Olumsuz disiplinin sakıncaları', p: 14,
      s: ['Olumsuz disiplin **çok sayıda kuralla** hareket alanını kısıtlar.',
          'İstenmeyen davranışı **ortadan kaldırmaz**, sadece **bastırır**.',
          'Davranıştaki azalma **geçicidir**, kin yüzünden davranış tekrarlanabilir.',
          'İşgören cezadan kaçacak **en az performansı** gösterir.',
          'Cezanın **gerekçesi açıklanmaz**, doğru davranış gösterilmez.'],
      q: 'Olumsuz disiplin istenmeyen davranışı ortadan kaldırır mı?', a: 'Hayır, sadece baskı altına alır',
      h: 'Ceza bastırır, çözmez.' },
    { id: '13-olumlu', e: '🌱', t: 'Olumlu disiplin', p: 17,
      s: ['Eğitim seviyesi yükseldi, **klasik disiplin** geçerliliğini büyük ölçüde yitirdi.',
          'Yönetim **otoriter** olandan **eğitici** olana doğru değişti.',
          '“**Havuç sopa**” yerine **öz disiplin** sağlayan olumlu disiplin öne çıktı.',
          'Olumlu disiplin olumsuz yaklaşımın **temel yanlışlarını** gidermeye yöneliktir.'],
      x: ['İşgöreni zorlamaz, tehdit etmez, teşvik eder', 'Geçmişle değil gelecekle ilgilenir', 'İşgöreni yetişkin olarak görür', 'Sorunlarda işgören ve yöneticiyi birlikte sorumlu tutar'],
      q: 'Olumlu disiplin hangi anlayışın yerine öne çıktı?', a: 'Havuç sopa anlayışının',
      h: 'Sopa yerine öz disiplin.' },
    { id: '13-etkin', e: '🧩', t: 'Etkin disiplin sisteminin ön şartları', p: 22,
      s: ['Etkin disiplinin **başlangıç noktası** işgören **seçimidir**.',
          'İşgörenler **duygusal olgunluk** ve sorumluluk bilincine göre seçilmelidir.',
          'Disiplinin yüksek olduğu yerlerde **olumlu teşvikler** kullanılır.',
          'Morali yüksek personel **uyumlu ve disiplinlidir**.',
          'Kişisel amaçlar ile örgütsel amaçlar **uyumlaştırılmalıdır**.'],
      x: ['Ön şartlar:', 'Sağlıklı işgören seçimi', 'Etkin isteklendirme', 'Gerekli kural ve düzenlemeler', 'İşgörenin bilinçlendirilmesi'],
      q: 'Etkin disiplin sisteminin başlangıç noktası nedir?', a: 'İşgören seçimi',
      h: 'Doğru kişi, az sorun.' },
    { id: '13-kural', e: '📜', t: 'Kurallar nasıl olmalı?', p: 26,
      s: ['**Yasalar toplum** içinse **kurallar örgüt** içindir.',
          'Kurallar çalışanların **gelişigüzel** davranmasını önler.',
          'Kurallar **güncel**, mantıklı, açık ve anlaşılır olmalıdır.',
          'Kurallar daha çok **yazılı** olmalı ve **olumlu ifadeler** kullanmalıdır.',
          'Kurallar hazırlanırken **işgörenin katılımı** sağlanmalıdır.'],
      q: 'Kuralların hazırlanmasında kimin katılımı sağlanmalıdır?', a: 'İşgörenin',
      h: 'Kuralı birlikte yaz, birlikte uy.' },
    { id: '13-engel', e: '🙅', t: 'Yöneticinin kişisel engelleri', p: 28,
      s: ['Disiplin uygulamak çoğu yönetici için **zevksiz** bir iştir.',
          'Yönetici **sinirine hâkim olamayacağını** düşünüp disiplini erteler.',
          'Çalışanla kurduğu **iyi ilişkiyi** tehlikeye atmak istemez.',
          'Kararının **üst yönetimce desteklenmeyeceğinden** endişe eder.',
          'Kendini **bilgi ve yetenek** bakımından yetersiz görebilir.'],
      q: 'Yöneticilerin disipline soğuk bakma nedenlerinden biri hangisidir?', a: 'Çalışanla iyi ilişkiyi tehlikeye atmak istememeleri',
      h: 'Sinir, ilişki, destek, bilgi.' },
    { id: '13-onleyici', e: '🛡️', t: 'Önleyici ve düzeltici disiplin', p: 30,
      s: ['Yönetimin temel amacı personelde **öz disiplini** sağlamaktır.',
          '**Önleyici disiplin**, kural ve düzenlemelerin **oluşturulmasına** önem verir.',
          'Personel kuralları **gerekli ve hakça** bulursa onlara uyar.',
          '**Düzeltici disiplin** cezaya dayanır ve davranışı **geçici** olarak düzeltir.'],
      q: 'Kural ve düzenlemelerin oluşturulmasına önem veren yaklaşım hangisidir?', a: 'Önleyici disiplin',
      h: 'Önleyici önce, düzeltici sonra.' },
    { id: '13-kademeli', e: '📶', t: 'Kademeli ve yapıcı disiplin', p: 33,
      s: ['**Kademeli disiplinde** ceza bir defada değil **aşamalı** uygulanır.',
          'İlk hatada hafif ceza verilir, hata **tekrarlandıkça** ceza artar.',
          'Kademeli disiplin **düzeltici disiplin** kapsamında düşünülür.',
          '**Yapıcı disiplin** cezasızdır. Hatayı suç değil, **çözülecek sorun** olarak görür.',
          'Yapıcı disiplin **insan kaynakları yönetimi** anlayışına geçişin göstergesidir.'],
      q: 'Hatayı suç değil çözülecek bir sorun olarak gören disiplin hangisidir?', a: 'Yapıcı, cezasız disiplin',
      h: 'Kademeli adım adım, yapıcı cezasız.' },
    { id: '13-surec', e: '🔁', t: 'Örgütsel disiplin süreci', p: 36,
      s: ['İlk adım **performans gereklerinin** ve kuralların belirlenip iletilmesidir.',
          'Performans standartları **iş analizleri** ve değerlendirmelerden oluşur.',
          'Kötü performans **yeteneksizlikten** ise seçim ya da eğitimde sorun vardır.',
          'Düzeltici uygulamalar **cezalı** ya da **cezasız** olabilir.'],
      x: ['Uygulamada dikkat edilecekler:', 'Ceza öncesi araştırmalar', 'Cezanın suça uygunluğu', 'Sıcak soba kuralı'],
      q: 'Örgütsel disiplin sürecinin ilk adımı nedir?', a: 'Performans gereklerinin ve kuralların belirlenip iletilmesi',
      h: 'Önce kural, sonra uygulama.' }
  ],
  pairs: [
    ['Olumsuz disiplin', 'Ceza ve tehdit'], ['X teorisi', 'McGregor'], ['Olumlu disiplin', 'Öz disiplin'], ['Havuç sopa', 'Eski anlayış'],
    ['Önleyici disiplin', 'Kuralların oluşturulması'], ['Düzeltici disiplin', 'Cezalı'], ['Kademeli disiplin', 'Aşamalı ceza'], ['Yapıcı disiplin', 'Cezasız'],
    ['İşgören seçimi', 'Etkin disiplinin başlangıcı'], ['Sıcak soba kuralı', 'Ceza uygulaması']
  ]
};

export const rows = `
13|3|Giriş|Sanayi devrimi sonrası örgütlerde hangi faktörlerin önemi azaldı?|Fiziksel faktörlerin|İnsan faktörünün|Eğitimin|İletişimin|Fiziksel faktörlerin önemi azaldı.
13|4|Giriş|50-60 yıl önce yönetici memnun olmadığı çalışanı nasıl işten çıkarabilirdi?|Hiç neden göstermeden|Mahkeme kararıyla|Sendika onayıyla|Sadece emeklilikte|Eskiden neden göstermeden atılabilirdi.
13|4|Giriş|Aşağıdakilerden hangisi disiplin işlevinin önemini artıran etkenlerdendir?|Sendikacılığın gelişmesi|Nüfusun azalması|Makinelerin bozulması|Vergilerin artması|Sendikacılık disiplinin önemini artırdı.
13|5|Kavram|Disiplin çoğu kişi tarafından nasıl tanımlanır?|Cezalandırma|Ödüllendirme|Eğlence|Terfi|Çoğu kişi disiplini ceza sanır.
13|5|Kavram|Aşağıdakilerden hangisi disiplin kavramının içinde yer alır?|Öz denetim|Reklam|Muhasebe|Satış|Öz denetim disiplinin içindedir.
13|6|Kavram|Kelime anlamıyla disiplin nedir?|Topluluğun düşünce ve davranışlarına uymayı sağlayan önlemler|Sadece ceza|Bir spor dalı|Bir ücret türü|Disiplin uyumu sağlayan önlemlerdir.
13|7|Amaç|Disiplinin temel amacı nedir?|İşgörenin performans standartlarına uygun davranması|İşgöreni korkutmak|Ücreti düşürmek|İşten çıkarmak|Temel amaç standartlara uygun davranıştır.
13|8|Amaç|Disiplinin ikinci amacı nedir?|Yönetici ile işgören arasında saygı ve güven ortamı|Daha çok ceza vermek|Mesaiyi uzatmak|Sendikayı kapatmak|İkinci amaç saygı ve güven ortamıdır.
13|8|Amaç|Yanlış uygulanan disiplin hangi sorunlara yol açar?|Düşük moral ve kızgınlık|Yüksek moral|Verim artışı|Daha çok güven|Yanlış disiplin morali düşürür.
13|9|Olumsuz|Olumsuz disiplin yaklaşımı insanı hangi teorilerin ışığında inceler?|Klasik yönetim teorileri|Modern yönetim teorileri|Sistem teorisi|Durumsallık teorisi|Olumsuz disiplin klasik teorilere dayanır.
13|9|Olumsuz|Baskı ve cezayla disiplin hangi yıllardan sonra sendikalarla denetim altına alındı?|1930’lardan sonra|1800’lerden sonra|1990’lardan sonra|2000’lerden sonra|1930’lardan sonra sendikalar güçlendi.
13|10|Olumsuz|İnsana negatif bir anlam yükleyen McGregor teorisi hangisidir?|X teorisi|Y teorisi|Z teorisi|A teorisi|X teorisi insana negatif bakar.
13|11|Olumsuz|En çok kullanılan ama en az anlaşılan öğreti şekli hangisidir?|Ceza|Ödül|Eğitim|Danışmanlık|Bu cezadır.
13|12|Hata|Olumsuz disiplin sonucunda işgören hangi hislerle dolar?|Kin, nefret ve intikam|Sevgi ve bağlılık|Mutluluk|Heyecan|İşgören kin ve nefretle dolar.
13|13|Hata|Aşağıdakilerden hangisi olumsuz disiplinin hatalı yönlerinden biridir?|Geç müdahale|Öz disiplin|Teşvik|Katılım|Geç müdahale hatalı yönlerdendir.
13|13|Hata|Olumsuz disiplinin hatalı yönlerinden biri hangisidir?|Davranışı değil kişiyi yargılama|Gelecekle ilgilenme|İşgöreni yetişkin görme|Teşvik etme|Kişiyi yargılamak bir hatadır.
13|14|Sakınca|Olumsuz disiplinin temel özelliği nedir?|Ceza ve tehditle korkutup doğru davranışa yöneltmek|Teşvik etmek|Katılım sağlamak|Eğitmek|Temel özellik ceza ve tehdittir.
13|14|Sakınca|Olumsuz disiplin istenmeyen davranışı ne yapar?|Ortadan kaldırmaz, baskı altına alır|Tamamen yok eder|Ödüllendirir|Görmezden gelir|Davranış sadece bastırılır.
13|15|Sakınca|Cezalandırmayla davranışta görülen azalma nasıldır?|Geçici|Kalıcı|Sonsuz|Hiç olmaz|Azalma geçicidir.
13|15|Sakınca|Olumsuz disiplin işgörenin nasıl performans göstermesine yol açar?|Cezadan sakınacak en az performans|En yüksek performans|Ortalama üstü performans|Hiç performans|İşgören en az performansı gösterir.
13|16|Sakınca|Olumsuz disiplin yaklaşımı hangi varsayıma dayanır?|Cezanın istenmeyen davranışı durduracağı|Ödülün her şeyi çözeceği|İnsanın doğuştan iyi olduğu|Kuralların gereksiz olduğu|Ceza davranışı durdurur varsayımına dayanır.
13|17|Olumlu|Klasik disiplin anlayışı neden geçerliliğini yitirdi?|Eğitim seviyesinin yükselmesi ve beklentilerin değişmesi|Nüfusun azalması|Fabrikaların kapanması|Sendikaların kapanması|Eğitim ve beklentiler değişti.
13|18|Olumlu|Olumlu disiplin hangi anlayışın yerine öne çıktı?|Havuç sopa|Öz disiplin|Katılım|Teşvik|Havuç sopanın yerine olumlu disiplin geldi.
13|18|Olumlu|Olumlu disiplin neyi sağlamaya yöneliktir?|Kişinin öz disiplinini|Kişiyi korkutmayı|Ücreti düşürmeyi|Kuralları artırmayı|Olumlu disiplin öz disiplini hedefler.
13|20|Olumlu|Olumlu disiplin hangi zamanla ilgilenir?|Gelecekle|Geçmişle|Sadece bugünle|Hiçbiriyle|Olumlu disiplin gelecekle ilgilenir.
13|20|Olumlu|Olumlu disiplin işgöreni nasıl görür?|Yetişkin olarak|Çocuk olarak|Makine olarak|Tehdit olarak|İşgören yetişkin olarak görülür.
13|20|Olumlu|Olumlu disiplinde sorunların çözümünden kim sorumludur?|İşgören ve yönetici birlikte|Yalnız disiplin kurulu, çalışan ve yöneticiden bağımsız olarak|Yalnız yönetici, işgöreni sürece katmadan|Yalnız işgören, yöneticiye danışmadan|İkisi birlikte sorumludur.|Yalnız işyeri temsilcisi, ilgili çalışanı dışarıda tutarak
13|22|Etkin|Etkin disiplin sisteminin başlangıç noktası nedir?|İşgören seçimi|Ceza|Terfi|Ücret|Başlangıç noktası işgören seçimidir.
13|23|Etkin|İşgörenler hangi özellikler göz önüne alınarak seçilmelidir?|Duygusal olgunluk ve sorumluluk bilinci|Yalnız kıdem, yaş ve mezuniyet derecesi|Temel teknik bilgi, görünüş ve ücret beklentisi|Fiziksel güç, önceki maaş ve görev süresi|Duygusal olgunluk ve sorumluluk önemlidir.|Ücret pazarlığı, terfi hızı ve eski iş unvanı
13|24|Etkin|Disiplinin yüksek olduğu örgütlerde ne kullanılır?|Olumlu teşvikler|Sık sık ceza|Tehdit|Gözetim kamerası|Olumlu teşvikler kullanılır.
13|24|Etkin|Personelin işletmeye karşı duygu ve davranışlarını ne belirler?|Moral|Ücret bordrosu|Kıdem|Unvan|Bunu moral belirler.
13|25|Etkin|Olumlu disiplinde gönüllü çalışma nasıl sağlanır?|Kişisel ve örgütsel amaçlar uyumlaştırılarak|Ceza artırılarak|Ücret kesilerek|Kurallar gizlenerek|Amaçlar uyumlaştırılmalıdır.
13|26|Kural|“Yasalar toplum içinse kurallar ... içindir.” Boşluğa ne gelir?|Örgüt|Aile|Devlet|Okul|Kurallar örgüt içindir.
13|26|Kural|Aşağıdakilerden hangisi kurallarda bulunması gereken özelliklerden biridir?|Güncel olması|Gizli olması|Sözlü olması|Değişmez olması|Kurallar güncel olmalıdır.
13|27|Kural|Kuralların daha çok nasıl olmasına özen gösterilmelidir?|Yazılı|Sözlü|Gizli|Şifreli|Kurallar yazılı olmalıdır.
13|27|Kural|Kurallar hazırlanırken kimin katılımı sağlanmalıdır?|İşgörenin|Yalnız müşteri ve tedarikçinin|Sadece üst yönetimin, işgörene başvurmadan|Yalnız işyeri dışındaki denetçilerin|İşgörenin katılımı sağlanmalıdır.|Yalnız rakip kurum yöneticilerinin
13|28|Engel|Disiplin uygulaması çoğu yönetici için nasıl bir iştir?|Zevksiz|Eğlenceli|Kolay|Kazançlı|Çoğu yönetici için zevksizdir.
13|28|Engel|Yöneticiler sinirlerine hâkim olamayacaklarını düşünürse ne yapar?|Disiplini ertelerler|Hemen ceza verirler|İstifa ederler|Sendikaya giderler|Disiplini ertelerler.
13|29|Engel|Aşağıdakilerden hangisi yöneticilerin disipline soğuk bakma nedenlerindendir?|Kararın üst yönetimce desteklenmeyeceği endişesi|Çok fazla boş zaman|Yüksek ücret|Az çalışan|Üst yönetim desteği endişesi bir nedendir.
13|30|Öz|Yönetimin temel amacı personelde neyi sağlamaktır?|Öz disiplini|Korkuyu|Rekabeti|Sessizliği|Temel amaç öz disiplindir.
13|31|Yaklaşım|Kural ve düzenlemelerin oluşturulmasına önem veren yaklaşım hangisidir?|Önleyici disiplin|Düzeltici disiplin|Kademeli disiplin|Olumsuz disiplin|Bu önleyici disiplindir.
13|32|Yaklaşım|Cezalandırıcı disiplin neden yaygın kullanılır?|Davranışı kısa sürede, geçici de olsa düzelttiği için|Kalıcı çözüm olduğu için|Ucuz olduğu için|Yasal zorunluluk olduğu için|Davranışı hızlı ama geçici düzeltir.
13|33|Yaklaşım|Cezanın bir defada değil aşamalı uygulandığı disiplin hangisidir?|Kademeli disiplin|Yapıcı disiplin|Önleyici disiplin|Olumlu disiplin|Bu kademeli disiplindir.
13|33|Yaklaşım|Kademeli disiplin hangi disiplin kapsamında düşünülür?|Düzeltici disiplin|Yapıcı disiplin|Önleyici disiplin|Öz disiplin|Kademeli disiplin düzeltici kapsamdadır.
13|34|Yaklaşım|Hatalı davranışı suç değil çözülecek sorun olarak gören disiplin hangisidir?|Yapıcı, cezasız disiplin|Kademeli disiplin|Olumsuz disiplin|Düzeltici disiplin|Bu yapıcı disiplindir.
13|34|Yaklaşım|Yapıcı disiplin neye geçişin göstergesidir?|İnsan kaynakları yönetimi anlayışına|Klasik yönetime|Feodal yönetime|Askerî yönetime|Yapıcı disiplin İKY anlayışının göstergesidir.
13|36|Süreç|Örgütsel disiplin sürecinde ilk adım nedir?|Performans gereklerinin ve kuralların belirlenip iletilmesi|Ceza verilmesi|İşten çıkarma|Terfi|İlk adım kuralların belirlenmesidir.
13|36|Süreç|Kötü performans yeteneksizlikten kaynaklanıyorsa hangi aşamada sorun vardır?|Personel seçimi ya da eğitimi|Ücret ödemesi|Reklam|Muhasebe|Sorun seçim ya da eğitimdedir.
13|37|Süreç|Ceza uygulamasında dikkat edilecek kurallardan biri hangisidir?|Sıcak soba kuralı|Havuç sopa kuralı|X kuralı|Altın oran kuralı|Sıcak soba kuralı uygulanır.
`;
