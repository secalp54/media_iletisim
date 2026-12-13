// Ünite 8 · Eğitim ve Geliştirme. Kaynak: insan-kaynaklari/pdf/mip113_sunump_unite8.pdf (sunum, "p" = PDF sayfası).

export const unit = {
  n: 8,
  title: 'Eğitim ve Geliştirme',
  short: 'Oryantasyon, eğitim yöntemleri, yönetim geliştirme',
  color: '#5B4B8A',
  e: '🎓',
  cards: [
    { id: '8-giris', e: '🚀', t: 'Eğitim neden önemli?', p: 3,
      s: ['Rekabette başarı basit işçilikle değil, **iyi eğitilmiş** bir işgücüyle mümkündür.',
          'Nitelikli işgören **sürdürülebilir rekabet üstünlüğünün** anahtarıdır.',
          'Ekonomi, teknoloji ve yasalardaki değişiklikler eğitim ihtiyacını **artırır**.',
          'Seçilen en iyi aday bile işini **tam bilmeyebilir**.'],
      q: 'Sürdürülebilir rekabet üstünlüğünün önemli anahtarı nedir?', a: 'Nitelikli işgören',
      h: 'İyi aday seçmek başlangıç, eğitmek devamı.' },
    { id: '8-oryantasyon', e: '🤝', t: 'İşe alıştırma, yani oryantasyon', p: 5,
      s: ['**İşe alıştırma**, yeni çalışanın işine, arkadaşlarına ve örgüte tanıtılma ve **uyum** sürecidir.',
          'Ana amaç yeni çalışanın **iş çevresini** öğrenmesine yardım etmektir.',
          'Başlangıçta **olumlu bir izlenim** yaratılır.',
          'Şirketin tarihi, amaçları, ürünleri ve **çalışma kuralları** anlatılır.',
          'Çalışana **hakları ve sorumlulukları** bildirilir.'],
      x: ['Kullanılan yöntemler:', 'İşletmeyi tanıtan yayınlar', 'Konferans ve grup toplantıları', 'Görsel teknikler ve işletme içi geziler', 'İlk amir ya da kıdemli çalışanın rehberliği'],
      q: 'Yeni işgörenlerin işlerine, arkadaşlarına ve örgüte tanıtılma ve uyum sürecine ne denir?', a: 'İşe alıştırma, yani oryantasyon',
      h: 'Oryantasyon = yeni gelene “hoş geldin” turu.' },
    { id: '8-oryansurec', e: '📋', t: 'İşe alıştırma program süreci', p: 8,
      s: ['İşe alıştırma programı **sekiz** adımdan oluşur.',
          'Süreç yeni çalışanı **karşılamaya hazırlanmakla** başlar.',
          'Süreç yeni çalışana **işini açıklamakla** biter.'],
      x: ['1. Karşılamaya hazırlanmak', '2. Karşılamak', '3. Birimin işlevlerini anlatmak', '4. İş arkadaşlarıyla tanıştırmak', '5. İşyerinin özelliklerini açıklamak', '6. İşletme hakkında genel bilgi vermek', '7. Sağlanan hizmetleri anlatmak', '8. İşini açıklamak'],
      q: 'İşe alıştırma program sürecinin ilk adımı nedir?', a: 'Yeni işgöreni karşılamaya hazırlamak',
      h: 'Hazırlan, karşıla, tanıt, açıkla.' },
    { id: '8-tanim', e: '📈', t: 'Eğitim ve geliştirme nedir?', p: 10,
      s: ['**Eğitim ve geliştirme**, kişinin şimdiki ve **gelecekteki** performansını iyileştirme girişimidir.',
          'Birinci amaç: Kişinin **rollerini ve sorumluluklarını** anlamasını iyileştirmek.',
          'İkinci amaç: Kişinin uzmanlık alanındaki **becerilerini** artırmak.',
          'Üçüncü amaç: Kişinin işini iyi yapma **motivasyonunu** artırmak.'],
      x: ['Eğitim ve geliştirme güçlü bir araçtır:', 'Yeni politikayı yürürlüğe sokmada', 'Stratejiyi uygulamada', 'Örgüt kültürünü değiştirmede', 'Sorunları çözmede'],
      q: 'Eğitim ve geliştirmenin üç amacından biri hangisidir?', a: 'Kişinin işini iyi yapma motivasyonunu artırmak',
      h: 'Anla, beceri kazan, isteklen.' },
    { id: '8-faktor', e: '⚙️', t: 'Eğitimi etkileyen faktörler', p: 12,
      s: ['**Üst yönetimin desteği** en temel eğitim gereğidir.',
          'Destek yoksa eğitim **nehirde küreksiz giden bir sandala** benzer.',
          '**Teknoloji**, eğitimi en çok etkileyen faktördür.',
          '**Örgütsel karmaşıklık**: Yatay örgütlerde görevler genişledi ve karmaşıklaştı.',
          '**Diğer İK işlevleri**: Düşük ücret politikası az eğitimli işgücü çeker.'],
      q: 'Üst yönetim desteği olmayan eğitim programı neye benzetilir?', a: 'Nehirde küreksiz giden bir sandala',
      h: 'Kürek = üst yönetim desteği.' },
    { id: '8-yarar', e: '🎁', t: 'Eğitimden beklenen yararlar', p: 15,
      s: ['Eğitim **sistemli bir program** çerçevesinde yapılmalıdır.',
          'Önce çalışanların zihnine şirketin **misyonu** ve felsefesi yerleştirilir.',
          'Eğitim **öğrenme süresini** kısaltır.',
          'Eğitim **gözetimin azalmasını** sağlar.'],
      x: ['Diğer yararlar:', 'İş verimliliğini artırır', 'İşletmeye karşı olumlu tutum yaratır', 'Çalışma sorunlarının çözümüne yardım eder', 'Örgütte süreklilik ve esneklik sağlar'],
      q: 'Aşağıdakilerden hangisi eğitimden beklenen yararlardan biridir?', a: 'Öğrenme süresini kısaltması',
      h: 'Eğitilen çalışan daha az gözetim ister.' },
    { id: '8-surec', e: '🔁', t: 'Eğitim ve geliştirme süreci', p: 17,
      s: ['Eğitimin başarısı **şansa bırakılamaz**.',
          'Önce eğitim **ihtiyacının** olup olmadığı belirlenir.',
          'Eğitim **tüm örgütsel hastalıklar** için bir ilaç değildir.',
          'Eğitim ihtiyacı **örgütsel ihtiyaçlar analizi** ve **eğitim açığı analizi** ile belirlenir.',
          '**Eğitim politikası**, eğitimde tutarlı bir yol çizer. Zaman ve para israfını önler.'],
      x: ['Süreç adımları:', 'İhtiyaçları belirleme', 'Politika ve amaç geliştirme', 'Yöntem seçme', 'Programı düzenleme ve uygulama', 'Programı değerlendirme'],
      q: 'Eğitim ihtiyacı hangi analizlerle belirlenir?', a: 'Örgütsel ihtiyaçlar analizi ve eğitim açığı analizi',
      h: 'Önce teşhis, sonra tedavi.' },
    { id: '8-ilke', e: '🧠', t: 'Öğrenmenin psikolojik ilkeleri', p: 23,
      s: ['Öğrenmenin **altı** psikolojik ilkesi vardır.',
          '**Transfer**, öğrenileni işe aktarmaktır.',
          'Eğitimci öğreticilikten **zevk almalı**, sabırlı ve nazik olmalıdır.',
          'Eğitilecekler seçilirken **eğitim ihtiyacı** esas alınır.'],
      x: ['1. Motive etme ve etkin katılım', '2. Bireysel farklılıklar', '3. Materyalin düzenlenmesi', '4. Uygulama ve tekrar', '5. Geribildirim', '6. Transfer'],
      q: 'Eğitime katılacak kişiler seçilirken ne esas alınmalıdır?', a: 'Eğitim ihtiyacı',
      h: 'Motive et, tekrar et, geri bildir, aktar.' },
    { id: '8-isbasi', e: '🔧', t: 'İş başında eğitim', p: 27,
      s: ['**İş başında eğitim**, çalışanı işinden ayırmadan eğitmektir.',
          'Eğitimi **en yakın amir** ya da deneyimli bir çalışan verir.',
          'Avantaj: Çalışan eğitilirken **üretmeye devam eder**. Maliyet düşüktür.',
          'Dezavantaj: Deneyimsiz çalışan **pahalı makinelere** zarar verebilir.',
          'Dezavantaj: Deneyimsiz çalışanlarda **kaza** olasılığı yüksektir.'],
      x: ['Yöntemler:', '**Dört safha** yöntemi: amir gözetiminde yaparak öğrenme', 'Çıraklık, stajyerlik, iş rotasyonu', 'Rehberlik, eylem öğrenimi, kilit işler'],
      q: 'Çalışanı işinden ayırmadan, çalışırken eğitmeye ne denir?', a: 'İş başında eğitim',
      h: 'İş başında = yaparak öğren.' },
    { id: '8-koc', e: '🏅', t: 'Koçluk ve davranış modelleme', p: 31,
      s: ['**Koçluk**, iş başında **bire bir** eğitimdir.',
          'Koç, çalışanı motive eden bir yönetici ya da **aynı kademedeki** arkadaştır.',
          'Koç örnek olur, soruları yanıtlar, eleştirir ve **tavsiye** verir.',
          '**Davranış modelleme** gözleme dayalı bir yöntemdir.',
          'Çalışan başkalarının davranışını izler ve **aynen tekrar** etmeye çalışır.'],
      q: 'Çalışanın başkalarını gözlemleyip davranışlarını tekrar ettiği yöntem hangisidir?', a: 'Davranış modelleme',
      h: 'Koç anlatır, model gösterir.' },
    { id: '8-isdisi', e: '🏫', t: 'İş dışında eğitim', p: 33,
      s: ['**İş dışında eğitim** genellikle **sınıf ortamında** yapılır.',
          'Kursları üniversite hocaları ya da **danışmanlık firmaları** da verebilir.',
          'Avantaj: Katılımcılar derse **yoğun dikkat** verir.',
          'Dezavantaj: Öğrenilenleri iş ortamına **aktarmak** zordur.'],
      x: ['Yöntemler:', 'Konferans ve sınıf eğitimi', 'Rol oynama ve vaka çalışması', 'Simülasyon ve duyarlılık eğitimi', 'Özel okuma parçaları'],
      q: 'İş dışında eğitimin temel dezavantajı nedir?', a: 'Öğrenilenlerin iş ortamına aktarılmasındaki yetersizlik',
      h: 'Sınıfta öğrenmek kolay, işe taşımak zor.' },
    { id: '8-teknik', e: '💻', t: 'Eğitim teknikleri', p: 36,
      s: ['**Programlanmış öğretim**: Konu küçük parçalara bölünür. Her parça öğrenilmeden geçilmez.',
          'Bu teknikte herkes **kendi hızında** öğrenir.',
          '**Elektronik öğrenme**: Bilgisayar temelli, **etkileşimli** bir eğitimdir.',
          '**Multimedya eğitim**: Bilgisayar temelli eğitimi görsel-işitsel eğitimle birleştirir.',
          '**Web temelli eğitim**: İnternet ya da **intranet** üzerinden verilir.'],
      x: ['Görsel-işitsel eğitim araçları:', 'Video ve film', 'Kapalı devre televizyon', 'Fotoğraf ve yansılar'],
      q: 'Konunun küçük parçalara bölündüğü ve herkesin kendi hızında öğrendiği teknik hangisidir?', a: 'Programlanmış öğretim',
      h: 'Adım adım, kendi hızında.' },
    { id: '8-surdurme', e: '🔒', t: 'Eğitimden sonra performansı sürdürme', p: 40,
      s: ['Eğitimle kazanılan davranışlar **iş ortamına** yansıtılmalıdır.',
          'Aksi hâlde yapılan yatırım **boşa gider**.',
          'Bunun için **öğrenme noktaları** geliştirilir.',
          'Ayrıca **pekiştirme**, yani güçlendirme yapılır.'],
      q: 'Eğitimden sonra performansı korumak için hangi iki adım önemlidir?', a: 'Öğrenme noktalarının geliştirilmesi ve pekiştirme',
      h: 'Öğrendiğini pekiştirmezsen unutursun.' },
    { id: '8-yonetim', e: '👔', t: 'Yönetim geliştirme', p: 41,
      s: ['**Yönetim geliştirme**, yönetsel pozisyonlar için beceri ve bilgiyi artıran **tüm öğrenme deneyimleridir**.',
          'Yönetici olmayan personelin eğitiminden **daha uzun** bir dönemi kapsar.',
          'Amaç yöneticiyi **daha büyük sorumluluklara** ve gelecek görevlere hazırlamaktır.',
          'Yönetici örgütün yapısına ve **toplumdaki rolüne** duyarlı hâle gelir.'],
      q: 'Yönetim geliştirme programları süre bakımından nasıldır?', a: 'Yönetici olmayan personelinkinden daha uzun dönemi kapsar',
      h: 'Yönetici eğitimi = uzun soluklu yolculuk.' },
    { id: '8-degerlendirme', e: '📊', t: 'Eğitim programını değerlendirme', p: 44,
      s: ['Eğitim salonu ve eğitimci olması öğrenmenin **gerçekleştiğini** göstermez.',
          'Eğitimin etkinliği mutlaka **değerlendirilmelidir**.',
          'Değerleme araştırmasında **deneysel denetimler** kullanılması esastır.'],
      x: ['Değerlendirme yaklaşımları:', '1. Katılımcıların görüşleri', '2. Öğrenmenin derecesi', '3. Davranışsal değişiklik', '4. Eğitim amaçlarının gerçekleşmesi'],
      q: 'Aşağıdakilerden hangisi eğitim programının değerini belirleme yaklaşımlarından biridir?', a: 'Davranışsal değişiklik',
      h: 'Sınıf var diye öğrenme var sanma.' }
  ],
  pairs: [
    ['Oryantasyon', 'İşe alıştırma'], ['Üst yönetim desteği', 'Sandalın küreği'], ['Dört safha yöntemi', 'Amir gözetiminde yaparak öğrenme'], ['Koçluk', 'Bire bir eğitim'],
    ['Davranış modelleme', 'Gözle ve tekrar et'], ['Programlanmış öğretim', 'Kendi hızında öğrenme'], ['Multimedya eğitim', 'Bilgisayar ve görsel-işitsel'], ['Web temelli eğitim', 'İnternet ve intranet'],
    ['Pekiştirme', 'Güçlendirme'], ['Transfer', 'Öğrenileni işe aktarma']
  ]
};

export const rows = `
8|3|Giriş|Rekabette başarı neyle mümkündür?|İyi eğitilmiş bir işgücüyle|Yalnız donanımı yenileyip becerileri geliştirmemekle|Eğitimi masraf sayıp çalışan devir hızını artırmakla|Müşteriye yönelik reklamı çoğaltıp personel becerisini aynı tutmakla|Başarı iyi eğitilmiş, sürekliliği olan bir işgücüyle mümkündür.|Yalnız başlangıçta ucuz işgücü sağlayıp sonraki gelişimi izlememekle
8|4|Giriş|Sürdürülebilir rekabet üstünlüğünün anahtarı nedir?|Nitelikli işgören|Büyük bina|Çok sayıda şube|Düşük ücret|Nitelikli işgören rekabet üstünlüğünün anahtarıdır.
8|5|Oryantasyon|Yeni işgörenlerin işlerine, arkadaşlarına ve örgüte tanıtılma ve uyum sürecine ne denir?|İşe alıştırma|Seçim|Tedarik|Değerlendirme|Bu süreç işe alıştırmadır.
8|6|Oryantasyon|İşe alıştırmanın ana amacı nedir?|Yeni çalışanın iş çevresini öğrenmesine yardım etmek|Çalışanı işten çıkarmak|Maaş belirlemek|Terfi vermek|Ana amaç iş çevresini öğrenmeye yardım etmektir.
8|6|Oryantasyon|Aşağıdakilerden hangisi işe alıştırmanın amaçlarındandır?|Başlangıçta olumlu bir izlenim yaratmak|Çalışanı korkutmak|Ücreti düşürmek|Rakip firmayı tanıtmak|Olumlu izlenim yaratmak bir amaçtır.
8|8|Oryantasyon|İşe alıştırma program sürecinin son adımı nedir?|Yeni işgörene işini açıklamak|Karşılamaya hazırlanmak|Karşılamak|Ücret ödemek|Son adım yeni işgörene işini açıklamaktır.
8|9|Oryantasyon|Aşağıdakilerden hangisi işe alıştırmada kullanılan yöntemlerdendir?|İşletme içi geziler|Baskılı görüşme|Genetik test|Referans kontrolü|İşletme içi geziler bir işe alıştırma yöntemidir.
8|10|Tanım|Kişinin şimdiki ve gelecekteki performansını iyileştirme girişimine ne denir?|Eğitim ve geliştirme|Seçim|Tedarik|Ücretlendirme|Bu tanım eğitim ve geliştirmeye aittir.
8|10|Tanım|Aşağıdakilerden hangisi eğitim ve geliştirmenin amaçlarından biridir?|Uzmanlık alanındaki becerileri artırmak|Çalışan sayısını azaltmak|Maaşları düşürmek|Mesaiyi uzatmak|Becerileri artırmak bir amaçtır.
8|11|Tanım|İK eğitimi hangi konuda güçlü bir araçtır?|Örgüt kültürünü değiştirmede|Vergi ödemede|Bina inşasında|Hammadde almada|Eğitim örgüt kültürünü değiştirmede güçlü bir araçtır.
8|12|Faktör|En temel eğitim ve geliştirme gereği nedir?|Üst yönetimin desteği|Pahalı salon|Çok sayıda kitap|Uzun mesai|En temel gerek üst yönetimin desteğidir.
8|12|Faktör|Üst yönetim desteği olmayan eğitim programı neye benzetilir?|Nehirde küreksiz giden bir sandala|Rüzgârsız bir yelkenliye|Tekerleksiz bir arabaya|Kanatsız bir kuşa|Küreksiz sandala benzetilir.
8|13|Faktör|Çağımızda eğitim ve geliştirmeyi en çok etkileyen faktör hangisidir?|Teknoloji|Hava durumu|Moda|Spor|Teknoloji eğitimi en çok etkileyen faktördür.
8|13|Faktör|Yatay örgüt yapılarına geçişle görevler nasıl değişti?|Genişledi ve karmaşıklaştı|Azaldı|Basitleşti|Ortadan kalktı|Görevler genişledi ve karmaşıklaştı.
8|14|Faktör|Düşük ücret politikası benimseyen firmalarda ne olur?|Yoğun eğitim ihtiyacı doğar|Eğitime hiç gerek kalmaz|Herkes uzman olur|Çalışan sayısı azalır|Düşük ücret az eğitimli işgücü çeker ve eğitim ihtiyacı doğar.
8|16|Yarar|Aşağıdakilerden hangisi eğitimden beklenen yararlardandır?|Gözetimin azalmasını sağlar|Gözetimi artırır|Verimliliği düşürür|Öğrenme süresini uzatır|Eğitim gözetimin azalmasını sağlar.
8|16|Yarar|Eğitim öğrenme süresini nasıl etkiler?|Kısaltır|Uzatır|Değiştirmez|Durdurur|Eğitim öğrenme süresini kısaltır.
8|18|Süreç|Eğitim programının başarısı için ilk yapılması gereken nedir?|Eğitim ihtiyacının olup olmadığını belirlemek|Salon kiralamak|Eğitimci almak|Sertifika basmak|Önce ihtiyaç planlı şekilde belirlenmelidir.
8|19|Süreç|Planlı eğitim için hangi varsayım doğrudur?|Tüm örgütsel hastalıklar için bir ilaç değildir|Her sorunu çözer|Gereksizdir|Sadece yöneticiler içindir|Eğitim tüm örgütsel hastalıkların ilacı değildir.
8|20|Süreç|Eğitim ihtiyaçlarını belirlemede kullanılan analizlerden biri hangisidir?|Eğitim açığı analizi|Pazar analizi|Rakip analizi|Vergi analizi|Eğitim açığı analizi kullanılır.
8|22|Politika|Eğitimde zaman ve para israfını önleyen, tutarlı bir yol çizen nedir?|Eğitim politikası|Ücret politikası|Satış politikası|Reklam politikası|Eğitim politikası tutarlı bir yol çizer.
8|23|İlke|Aşağıdakilerden hangisi öğrenmenin psikolojik ilkelerindendir?|Uygulama ve tekrar|Ceza|Rekabet|Gizlilik|Uygulama ve tekrar bir öğrenme ilkesidir.
8|23|İlke|Öğrenileni iş ortamına aktarma ilkesine ne denir?|Transfer|Geribildirim|Motivasyon|Tekrar|Bu ilke transferdir.
8|24|Eğitimci|Eğitimi verecek kişide hangi özellik bulunmalıdır?|Sabırlı ve nazik olmak|Sert ve kızgın olmak|Sessiz olmak|Acele etmek|Eğitimci sabırlı ve nazik olmalıdır.
8|24|Eğitimci|Eğitilecekler seçilirken ne esas alınmalıdır?|Eğitim ihtiyacı|Yaş|Boy|Memleket|Eğitim ihtiyacı esas alınmalıdır.
8|25|Yöntem|Eğitim yöntemi seçilirken hangi faktör dikkate alınır?|Eğitime katılacakların sayısı|Hava durumu|Binanın rengi|Logo|Katılımcı sayısı dikkate alınan faktörlerdendir.
8|27|İş başında|Çalışanı işinden ayırmadan çalışırken eğitmeye ne denir?|İş başında eğitim|İş dışında eğitim|Simülasyon|Konferans|Bu, iş başında eğitimdir.
8|28|İş başında|Aşağıdakilerden hangisi iş başında eğitimin avantajıdır?|Çalışan eğitilirken üretmeye devam eder|Kaza olasılığı yüksektir|Makineler zarar görebilir|Zaman yetersizdir|Eğitim sırasında üretim devam eder.
8|29|İş başında|Aşağıdakilerden hangisi iş başında eğitimin dezavantajıdır?|Deneyimsiz çalışanlarda kaza olasılığı yüksektir|Maliyeti düşüktür|Üretim devam eder|Transfer sorunu yoktur|Kaza olasılığının yüksek olması bir dezavantajdır.
8|30|İş başında|Çalışanın işini amir gözetiminde yaparak öğrendiği yöntem hangisidir?|Dört safha yöntemi|Rol oynama|Vaka çalışması|Konferans|Bu yöntem dört safha yöntemidir.
8|31|Koçluk|İş başında bire bir eğitim olarak planlanan yöntem hangisidir?|Koçluk|Konferans|Sınıf eğitimi|Simülasyon|Koçluk bire bir eğitimdir.
8|31|Modelleme|Çalışanın başkalarını gözleyip davranışlarını aynen tekrar ettiği yöntem hangisidir?|Davranış modelleme|Koçluk|Rotasyon|Stajyerlik|Bu, davranış modellemedir.
8|33|İş dışında|İş dışında eğitim genellikle nerede yapılır?|Sınıf ortamında|Makine başında|Tezgâh başında|Müşterinin evinde|İş dışında eğitim genellikle sınıfta yapılır.
8|34|İş dışında|İş dışında eğitimin avantajı nedir?|Katılımcıların derse yoğun dikkat vermesi|Öğrenilenin kolay aktarılması|Üretimin sürmesi|Maliyetin sıfır olması|Katılımcılar yoğun dikkat verir.
8|34|İş dışında|İş dışında eğitimin dezavantajı nedir?|Öğrenilenlerin iş ortamına aktarılmasının yetersizliği|Kaza riski|Makinelere zarar|Üretimin durmaması|Temel sorun öğrenilenin işe aktarılmasıdır.
8|35|İş dışında|Aşağıdakilerden hangisi iş dışında eğitim yöntemlerindendir?|Rol oynama|Çıraklık|Stajyerlik|İş rotasyonu|Rol oynama iş dışında eğitim yöntemidir.
8|36|Teknik|Konunun küçük bölümlere ayrıldığı ve her bölüm öğrenilmeden geçilmediği teknik hangisidir?|Programlanmış öğretim|Web temelli eğitim|Rol oynama|Konferans|Bu, programlanmış öğretimdir.
8|37|Teknik|Programlanmış öğretimde katılımcılar nasıl öğrenir?|Kendi öğrenme hızlarında|Eğitmen gruba devam etmeden herkesin aynı basamağı bitirmesini bekleyerek|Tek bir sınıf temposunda, tüm içeriği aynı anda işleyerek|Yalnız eğitmenin ilerleme hızına göre sıradaki adıma geçerek|Katılımcılar kendi hızında öğrenir.|Kişisel geri bildirime bakılmadan eşit süre sonunda yeni aşamaya geçerek
8|38|Teknik|Bilgisayar temelli, etkileşimli eğitime ne denir?|Elektronik öğrenme|Görsel-işitsel eğitim|Rol oynama|Koçluk|Bu, elektronik öğrenmedir.
8|39|Teknik|Bilgisayar temelli eğitimi görsel-işitsel eğitimle birleştiren teknik hangisidir?|Multimedya eğitim|Web temelli eğitim|Programlanmış öğretim|Konferans|Bu, multimedya eğitimdir.
8|39|Teknik|İnternet ya da intranet aracılığıyla verilen eğitim hangisidir?|Web temelli eğitim|Sınıf eğitimi|Rol oynama|Dört safha yöntemi|Bu, web temelli eğitimdir.
8|40|Sürdürme|Eğitimden sonra performansı korumak için hangisi yapılmalıdır?|Pekiştirme|Unutma|Ceza|Eğitimi durdurma|Pekiştirme, yani güçlendirme yapılmalıdır.
8|42|Yönetim|Yönetsel pozisyonlar için beceri ve bilgiyi artıran tüm öğrenme deneyimlerine ne denir?|Yönetim geliştirme|Oryantasyon|Seçim|Tedarik|Bu, yönetim geliştirmedir.
8|43|Yönetim|Yönetim geliştirmenin amacı nedir?|Yöneticileri daha büyük sorumluluklara hazırlamak|Yöneticileri işten çıkarmak|Maaşları düşürmek|Örgütü küçültmek|Amaç yöneticileri gelecek görevlere hazırlamaktır.
8|44|Değerlendirme|Eğitim salonu ve eğitimci olması neyi göstermez?|Öğrenmenin gerçekleştiğini|Binanın varlığını|Bütçenin varlığını|Kursun varlığını|Bunların olması öğrenmenin gerçekleştiğini göstermez.
8|45|Değerlendirme|Aşağıdakilerden hangisi eğitim programının değerini belirleme yaklaşımlarındandır?|Katılımcıların görüşleri|Hava durumu|Şirket logosu|Bina büyüklüğü|Katılımcı görüşleri bir değerlendirme yaklaşımıdır.
`;
