// Ünite 7 · Kadın, Aile ve Toplum. Kaynak: sosyoloji/pdf/unite7.pdf ("p" = PDF sayfası).

export const unit = {
  n: 7,
  title: 'Kadın, Aile ve Toplum',
  short: 'Aile kuramları ve aile türleri',
  color: '#2E6E73',
  e: '👪',
  cards: [
    { id: '7-aile', e: '🏡', t: 'Aile nedir?', p: 3,
      s: ['**Aile**, iki cinsin yetişkinleri ve çocuklarından oluşan **en küçük toplumsal kurumdur**.',
          'Anne baba, çocuğun **okul öncesi** sosyalizasyonuna katkı yapar.',
          'Çocuk bu süreçte annelik ve babalık **rollerini içselleştirir**.',
          'Türkiye’de bireylerin **%55**’i yaşlılıkta çocuklarının yanında kalmayı tercih eder.'],
      x: ['TÜİK Yaşam Memnuniyeti Araştırması, 2004-2008:', 'Mutluluk kaynağı tüm aile: erkeklerin **%76,6**’sı, kadınların %63,9’u', 'Arkadaşların oranı çok düşük'],
      q: 'Türkiye’de bireylerin yüzde kaçı yaşlılıkta çocuklarının yanında kalmayı tercih eder?', a: '%55',
      h: 'Türkiye’de mutluluğun adresi: aile.' },
    { id: '7-evrensel', e: '🌍', t: 'Ailenin evrenselliği', p: 4,
      s: ['Ailenin **evrensel ve işlevsel** bir kurum olduğu görüşü çok etkili oldu.',
          'Bunun nedeni **yapısalcı-işlevselci** kuramın Amerikan sosyolojisinde uzun süre egemen olmasıdır.',
          '**G. P. Murdock**, “**Sosyal Yapı**” adlı çalışmasında ailenin evrensel olduğu sonucuna vardı.',
          'Bu görüşe göre aile **tüm toplumlarda** var olmuştur ve var olmaya devam eder.'],
      x: ['Murdock’a göre aile ekonomik olarak çalışır.', 'Kazancını ortak bir havuzda toplar.', 'Çocuklar öz ya da evlat edinilmiş olabilir.'],
      q: 'Sosyal Yapı adlı çalışmasında ailenin evrensel bir kurum olduğu sonucuna varan kimdir?', a: 'G. P. Murdock',
      h: 'Murdock: aile her yerde ve her zaman var.' },
    { id: '7-murdock', e: '4️⃣', t: 'Murdock: ailenin dört işlevi', p: 4,
      s: ['Murdock’a göre ailenin toplum için **dört** evrensel işlevi vardır.',
          'Cinsel ve yeniden üretim işlevi **yeni bireylerin** doğmasını sağlar.',
          '**Ekonomik** işlev olmadan aile yaşamını sürdüremez.',
          '**Eğitim** işlevi sosyalizasyon sürecini içerir.'],
      x: ['1. Cinsel işlev', '2. Yeniden üretim işlevi', '3. Ekonomik işlev', '4. Eğitim işlevi'],
      q: 'Murdock’a göre ailenin evrensel işlevlerinden hangisi sosyalizasyon sürecini içerir?', a: 'Eğitim işlevi',
      h: 'Murdock’un 4’ü: Cinsel, Üreme, Ekonomi, Eğitim.' },
    { id: '7-parsons', e: '🏛️', t: 'Parsons: işlevsel bakış', p: 4,
      s: ['Aileye işlevsel bakışın temelini **Talcott Parsons** oluşturur.',
          'Parsons’a göre aile toplumsallaşmanın **birincil aracısıdır**.',
          'Aile geleneksel değerleri yeni kuşaklara aktarır ve **toplumsal düzeni** korur.',
          'Parsons’un modeli modern sanayi toplumundaki **çekirdek ailedir**.',
          'En önemli eleştiri: **Ataerkil burjuva ailesini** norm olarak almasıdır.'],
      x: ['Parsons’a göre ailenin iki temel işlevi:', '1. Çocukların **birincil sosyalizasyonu**', '2. Yetişkin kişiliklerin sabitlenmesi'],
      q: 'Parsons’a göre ailenin indirgenemez iki temel işlevinden biri hangisidir?', a: 'Çocukların birincil sosyalizasyonu',
      h: 'Parsons: aile = değer aktaran ve kişiliği sabitleyen kurum.' },
    { id: '7-gunah', e: '🐐', t: 'Ailenin olumsuz işlevleri', p: 5,
      s: ['Ailenin olumlu işlevleri kadar **olumsuz** işlevleri de vardır.',
          '**E. Vogel ve N. Bell** bunu bir makalelerinde tartışır.',
          'Makalenin adı: “Ailenin **Günah Keçisi** Olarak Duygusal Olarak Zedelenmiş Çocuk”.',
          'Sordukları soru: “Aile **kimin için** ve ne için işlevseldir?”'],
      q: '“Aile kimin için ve ne için işlevseldir?” sorusunu soran yazarlar kimlerdir?', a: 'E. Vogel ve N. Bell',
      h: 'Vogel ve Bell: aile herkese iyi gelmeyebilir.' },
    { id: '7-leach', e: '🔒', t: 'Eleştirel bakış: Leach', p: 5,
      s: ['**E. Leach**, “**Kaçış Dünyası mı?**” adlı çalışmasında kötümser bir aile görüşü ortaya koyar.',
          'Sanayi öncesinde **akrabalık** sistemi bireye destek olurdu.',
          'Modern çekirdek aile ise akrabalardan ve toplumdan **yalıtılmıştır**.',
          'Ailede üretilen gerilim ve **düşmanlık** topluma yansır.',
          'Bireyler çekirdek ailenin **hapishanesinden** kurtulursa toplumun hastalıkları azalır.'],
      q: 'Kaçış Dünyası mı? adlı çalışmasında modern çekirdek aileyi eleştiren kimdir?', a: 'E. Leach',
      h: 'Leach: çekirdek aile = kapalı bir hapishane.' },
    { id: '7-engels', e: '⚒️', t: 'Marksist bakış: Engels', p: 5,
      s: ['Marksist görüş aileyi **toplumsal sınıf** bağlamında tartışır.',
          'Temel eser **Engels**’in “Ailenin, Özel Mülkiyetin ve Devletin Kökenleri” kitabıdır.',
          'Üretim güçleri ortakken **aile yoktu**.',
          '**Özel mülkiyetle** birlikte tek eşli çekirdek aile gelişti.',
          'Tek eşli aile, mülkün **mirasla** paylaşılması sorununu çözdü.'],
      x: ['1960-1970’lerin Marksist analizi:', 'Aile, karşılıksız bakım yaparak **emeğin maliyetini** en düşük tutar.', 'Bu işi yapan **kadının ev içi emeğidir**.'],
      q: 'Engels’e göre tek eşli çekirdek aile neyle birlikte gelişti?', a: 'Özel mülkiyetin ortaya çıkmasıyla',
      h: 'Engels: mülk geldi, aile ve devlet arkasından geldi.' },
    { id: '7-turler', e: '🌳', t: 'Aile türleri ve genişleme', p: 6,
      s: ['En küçük aile türü **çekirdek ailedir**. Anne, baba ve çocuklardan oluşur.',
          'Çekirdek aileden büyük ailelere **geniş aile** denir.',
          '**Yatay genişleme**, aynı kuşaktan birinin aileye katılmasıdır.',
          '**Dikey genişleme**, eşlerden birinin annesi gibi **üçüncü kuşaktan** birinin katılmasıdır.'],
      q: 'Eşlerden birinin annesinin aileye katılması nasıl bir genişlemedir?', a: 'Dikey genişleme',
      h: 'Yatay = aynı kuşak. Dikey = üst ya da alt kuşak.' },
    { id: '7-anaerkil', e: '👑', t: 'Anaerkil ve ataerkil aile', p: 6,
      s: ['Bazı yazarlara göre ilk aile formu **anaerkil** ailedir. Sonra yerini **ataerkil** aile aldı.',
          '**Anaerkil** ailede güç ve otorite **annededir**.',
          'Bu iddia bugün ne **arkeolojik** ne antropolojik olarak desteklenir.',
          '**Ataerkil** ailede güç **babadadır**. En yaygın aile sistemidir.',
          'Ataerkil ailenin birincil görevi **ocağı** söndürmeyecek bir erkek çocuğa sahip olmaktır.'],
      x: ['Anaerkil: İngilizce matriarchy', 'Ataerkil: pederşahi, İngilizce patriarchy', 'Ataerkil ailede soy babaya dayanır. Baba bütün malların sahibidir.'],
      q: 'Güç ve otoritenin babada olduğu en yaygın aile sistemi hangisidir?', a: 'Ataerkil aile',
      h: 'Ana = anne yönetir. Ata = baba yönetir.' },
    { id: '7-cekirdek', e: '⚛️', t: 'Çekirdek ve geniş aile', p: 6,
      s: ['**Çekirdek aileyi** bir arada tutan en önemli unsur eşlerin **karşılıklı bağlılığıdır**.',
          'Çekirdek aile **endüstriyel** toplumlarda yaygınlaştı.',
          'Artan **toplumsal mobilite**, yani hareketlilik bu geçişi kolaylaştırdı.',
          '**Geniş ailede** birkaç kuşak birlikte yaşar. Akrabalık bağları **güçlüdür**.',
          'Geniş ailede en yaşlı üye **aile reisidir**. Aile kişiden önce gelir.'],
      x: ['Geniş aile tarım toplumlarında görülür.', 'Modern topluma geçişte geniş aile gerilemiştir.'],
      q: 'Geniş ailede aile reisi kimdir?', a: 'Aile içindeki en yaşlı üye',
      h: 'Sanayi geldi, geniş aile küçüldü, çekirdek aile çoğaldı.' },
    { id: '7-sanayi', e: '🏭', t: 'Aile ve sanayileşme', p: 7,
      s: ['Sanayileşmeyle birlikte aile yapısı **değişti**.',
          'Sanayi toplumunda aile **ekonomik bir birim** olmaktan çıktı.',
          'Üretim **fabrikalara** taşındı.',
          'Coğrafi hareketlilik **akrabalık bağlarını** zayıflattı.',
          'Ailenin birçok işlevi **okullara** ve diğer kurumlara geçti.'],
      q: 'Sanayi toplumunda üretim aileden nereye geçti?', a: 'Fabrikalara',
      h: 'Eskiden ev = atölye. Sanayiyle iş fabrikaya gitti.' },
    { id: '7-roller', e: '⚖️', t: 'Ailede cinsiyet rolleri', p: 7,
      s: ['Kadına **annelik** ve ev kadınlığı rolü verilir.',
          'Erkeğe aile reisi, **eve gelir getiren** ve babalık rolü verilir.',
          '**Annelik ideolojisi** kadınların ekonomiye katılmasını sınırladı.',
          'Cinsiyete dayalı iş bölümü **doğal** bir sonuç gibi algılanır.',
          'Türkiye’de kadınlar çalışsa bile **önce ev kadınıdır**.'],
      q: 'Annelik ideolojisi kadınları nasıl etkilemiştir?', a: 'Kadınların ekonomiye katılma olanaklarını sınırlamıştır',
      h: 'Rol aileyi aşar, toplumsal statüyü de belirler.' },
    { id: '7-yeniden', e: '💍', t: 'Yeniden evlenme', p: 8,
      s: ['Eşlerin bekâr, boşanmış ya da dul olmasına göre **sekiz** olası birleşim vardır.',
          '35 yaşına kadar yeniden evlenenlerin çoğu **boşanmıştır**.',
          '55 yaşından sonra **dulların** yeniden evlenmesi daha yüksektir.',
          'Evlenme şansını artırmanın en iyi yolu **daha önce evlenmiş olmaktır**.'],
      x: ['Boşanmış her **dört kadından üçü** yeniden evlenir.', 'Boşanmış her **altı erkekten beşi** yeniden evlenir.'],
      q: 'Boşanmış erkeklerin ne kadarı yeniden evlenir?', a: 'Her altı erkekten beşi',
      h: 'Kadın: 4’te 3. Erkek: 6’da 5.' },
    { id: '7-uvey', e: '👨‍👧', t: 'Üvey aileler', p: 8,
      s: ['**Üvey aile**, yetişkinlerden en az birinin üvey anne ya da baba olduğu ailedir.',
          'Üvey ailelerin sayısı resmî istatistiklerden **daha yüksek** olabilir.',
          '**Brenda Maddox**’a göre ABD’deki evlat edinmelerin **üçte birinden fazlası** üvey çocuklardır.',
          'Evlat edinen ebeveynin **yasal** hak ve yükümlülükleri vardır. Diğer üvey ebeveynlerin yoktur.'],
      x: ['Üvey ailedeki zorluklar:', 'Başka yerde yaşayan biyolojik ebeveynin etkisi sürer.', 'Boşanmış eşler arasında işbirliği gerilimlidir.', 'Üvey çocuk **iki eve birden** aittir.'],
      q: 'ABD’deki evlat edinmelerin üçte birinden fazlasının üvey çocuklar olduğunu tahmin eden kimdir?', a: 'Brenda Maddox',
      h: 'Üvey çocuk iki eve ait, iki kurala tabi.' },
    { id: '7-bosanma', e: '📄', t: 'Boşanma ve yasal statü', p: 9,
      s: ['Boşanma evlilik kurumunun **sonu** olarak algılanmamalıdır.',
          'Boşanmaların artma nedenlerinden biri kadınların **hak arayışının** artmasıdır.',
          'TÜİK **2006** araştırmasına göre en önemli boşanma nedeni **aldatmadır**.',
          'Dayak ve kötü muamele sadece kadınlar için bir nedendir: **%17**.',
          '**4320** sayılı kanun, aynı çatı altındaki **her aile bireyinin** şiddetinden korur.'],
      x: ['Medeni Yasa değişikliğiyle **Aile Mahkemeleri** kuruldu.', '4320: Ailenin Korunmasına Dair Kanun'],
      q: 'TÜİK 2006 araştırmasına göre Türkiye’de en önemli boşanma nedeni nedir?', a: 'Aldatma ve aldatılma',
      h: '4320 = aileyi şiddetten koruyan kanun.' }
  ],
  pairs: [
    ['Murdock', 'Ailenin evrenselliği'], ['Parsons', 'Birincil sosyalizasyon'], ['E. Leach', 'Kaçış Dünyası mı?'], ['Engels', 'Özel mülkiyet ve aile'],
    ['Vogel ve Bell', 'Günah keçisi çocuk'], ['Brenda Maddox', 'Üvey çocuk evlat edinme'], ['Anaerkil', 'Matriarchy'], ['Ataerkil', 'Patriarchy'],
    ['4320', 'Ailenin Korunmasına Dair Kanun'], ['Dikey genişleme', 'Üçüncü kuşak katılır']
  ]
};

export const rows = `
7|3|Aile|İki cinsin yetişkinleri ve çocuklarından oluşan en küçük toplumsal kurum hangisidir?|Aile|Okul|Devlet|Köy|En küçük toplumsal kurum ailedir.
7|3|Aile|Türkiye’de bireylerin yüzde kaçı yaşlılıkta çocuklarının yanında kalmayı tercih eder?|%55|%15|%90|%30|Bireylerin %55’i bu tercihi yapar.
7|4|Aile|TÜİK araştırmasına göre erkeklerin yüzde kaçı için mutluluk kaynağı tüm ailedir?|%76,6|%63,9|%55|%17|Erkeklerin %76,6’sı için mutluluk kaynağı tüm ailedir.
7|4|Evrensel|Ailenin evrensel olduğu görüşünün yaygınlaşmasında hangi kuram etkili olmuştur?|Yapısalcı-işlevselci kuram|Marksist kuram|Feminist kuram|Çatışma kuramı|Yapısalcı-işlevselci kuramın egemenliği etkili oldu.
7|4|Evrensel|Sosyal Yapı adlı çalışmasında ailenin evrensel olduğu sonucuna varan kimdir?|G. P. Murdock|Engels|Leach|Parsons|Bu sonuca Murdock varmıştır.
7|4|Murdock|Murdock’a göre ailenin kaç temel evrensel işlevi vardır?|Dört|İki|Üç|Altı|Murdock’a göre dört işlev vardır.
7|4|Murdock|Aşağıdakilerden hangisi Murdock’un saydığı aile işlevlerinden biri değildir?|Siyasal işlev|Cinsel işlev|Ekonomik işlev|Eğitim işlevi|İşlevler cinsel, yeniden üretim, ekonomik ve eğitimdir.
7|4|Murdock|Murdock’a göre hangi işlev olmadan ailenin yaşamını sürdürmesi olanaksızdır?|Ekonomik işlev|Eğitim işlevi|Dinî işlev|Siyasal işlev|Ekonomik işlev olmadan aile yaşayamaz.
7|4|Parsons|Aileye işlevsel bakışın temelini oluşturan sosyolog kimdir?|Talcott Parsons|Engels|Leach|Murdock|İşlevsel bakışın temeli Parsons’tır.
7|4|Parsons|Parsons’a göre aile toplumsallaşmanın neyidir?|Birincil aracısı|Son aşaması|Engeli|Düşmanı|Aile toplumsallaşmanın birincil aracısıdır.
7|5|Parsons|Parsons’un kavramsallaştırdığı aile modeli hangisidir?|Modern sanayi toplumundaki çekirdek aile|Modern sanayi toplumundaki geniş aile|Tarım toplumundaki çok kuşaklı aile|Göçebe toplumdaki geniş akrabalık grubu|Parsons’un modeli çekirdek ailedir.|Geleneksel toplumdaki aşiret tipi hane
7|5|Parsons|Parsons’a yapılan en önemli eleştiri nedir?|Ataerkil burjuva ailesini norm alması|Aileyi önemsememesi|Sadece köyleri incelemesi|Marksist olması|En önemli eleştiri ataerkil burjuva ailesini norm almasıdır.
7|5|Olumsuz|“Aile kimin için ve ne için işlevseldir?” sorusunu soran yazarlar kimlerdir?|E. Vogel ve N. Bell|Engels ve Marx|Parsons ve Murdock|Leach ve Giddens|Bu soru Vogel ve Bell’e aittir.
7|5|Leach|Kaçış Dünyası mı? adlı çalışmanın yazarı kimdir?|E. Leach|Parsons|Murdock|Engels|Bu çalışma E. Leach’e aittir.
7|5|Leach|Leach’e göre modern çekirdek ailenin temel sorunu nedir?|Akrabalardan ve toplumdan yalıtılmış olması|Çok kalabalık olması|Çok zengin olması|Hiç çocuk olmaması|Çekirdek aile akrabalardan ve toplumdan yalıtılmıştır.
7|5|Engels|Ailenin, Özel Mülkiyetin ve Devletin Kökenleri kitabının yazarı kimdir?|Engels|Parsons|Leach|Murdock|Kitap Engels’e aittir.
7|5|Engels|Engels’e göre tek eşli çekirdek aile neyle birlikte gelişti?|Özel mülkiyetle|Dinle|Sanayiyle|Eğitimle|Özel mülkiyetle birlikte tek eşli çekirdek aile gelişti.
7|5|Engels|1960-1970’lerin Marksist analizine göre ailede yeniden üretimi gerçekleştiren nedir?|Kadının ev içi emeği|Devlet|Fabrika|Okul|Yeniden üretimi kadının ev içi emeği gerçekleştirir.
7|6|Tür|En küçük aile türü hangisidir?|Çekirdek aile|Geniş aile|Ataerkil aile|Üvey aile|En küçük aile türü çekirdek ailedir.
7|6|Tür|Aynı kuşaktan bir bireyin aileye katılmasına ne denir?|Yatay genişleme|Dikey genişleme|Daralma|Göç|Aynı kuşaktan katılım yatay genişlemedir.
7|6|Tür|Eşlerden birinin annesinin aileye katılması nasıl bir genişlemedir?|Dikey genişleme|Yatay genişleme|Çekirdekleşme|Boşanma|Üçüncü kuşaktan katılım dikey genişlemedir.
7|6|Anaerkil|Güç ve otoritenin anne tarafından kullanıldığı aile sistemi hangisidir?|Anaerkil aile|Ataerkil aile|Çekirdek aile|Geniş aile|Bu sistem anaerkil ailedir.
7|6|Anaerkil|Anaerkil ailenin ilk aile formu olduğu iddiası bugün nasıl değerlendirilir?|Arkeolojik ve antropolojik olarak desteklenmez|Kesin olarak kanıtlanmıştır|Tüm bilim insanlarınca kabul edilir|Hiç tartışılmamıştır|Bu iddia bugün desteklenmemektedir.
7|6|Ataerkil|En yaygın aile sistemi hangisidir?|Ataerkil aile|Anaerkil aile|Üvey aile|Geniş aile|En yaygın sistem ataerkil ailedir.
7|6|Ataerkil|Ataerkil ailenin birincil görevi nedir?|Ocağı söndürmeyecek bir erkek çocuğa sahip olmak|Mülkü bölmek|Anneyi reis yapmak|Göç etmek|Birincil görev ocağı sürdürecek bir erkek çocuktur.
7|6|Çekirdek|Çekirdek aileyi bir arada tutan en önemli unsur nedir?|Anne ve babanın karşılıklı bağlılığı|Büyükbabanın otoritesi|Mülkiyet|Akrabalar|En önemli unsur eşlerin karşılıklı bağlılığıdır.
7|6|Çekirdek|Büyük aileden çekirdek aileye geçişi ne kolaylaştırmıştır?|Toplumsal mobilite|Kırsal hane üyelerinin arsa ve toprağa daha sıkı bağlanması|Aile üyelerinin geçim için aynı mekânda zorunlu olarak birikmesi|Kuşaklar arası mülkiyet aktarımının aileyi daha fazla genişletmesi|Artan toplumsal mobilite bu geçişi kolaylaştırdı.|Akrabalık otoritesinin kırsal üretimde giderek yoğunlaşması
7|7|Geniş|Geniş ailede aile reisi kimdir?|En yaşlı üye|En genç üye|En zengin üye|Anne|Aile reisi en yaşlı üyedir.
7|7|Geniş|Geniş aile en çok hangi topluluklarda görülür?|Tarımla geçinen topluluklarda|Büyük sanayi kentlerinde|Sadece ABD’de|Sadece üniversitelerde|Geniş aile tarımla geçinen topluluklarda görülür.
7|7|Sanayi|Sanayi toplumunda üretim nereye transfer olmuştur?|Fabrikalara|Evlere|Tarlalara|Okullara|Üretim fabrikalara geçmiştir.
7|7|Sanayi|Sanayi toplumunda ailenin birçok işlevi nereye aktarılmıştır?|Okullara ve diğer kurumlara|Tarlalara|Akrabalara|Hiçbir yere|Ailenin işlevleri okullara ve diğer kurumlara aktarıldı.
7|7|Rol|Kadınların ekonomiye katılma olanaklarını ne sınırlamıştır?|Annelik ideolojisi|Okul|Teknoloji|Sanayi|Annelik ideolojisi bu olanakları sınırlamıştır.
7|8|Rol|Ünitede Türkiye’deki çalışan kadınlar için ne söylenir?|Önce ev kadınıdırlar|Hiç ev işi yapmazlar|Aile reisidirler|Rolleri yoktur|Türkiye’de kadınlar çalışsa bile önce ev kadınıdır.
7|8|Yeniden|Eşlerin medeni durumuna göre yeniden evlenmede kaç olası birleşim vardır?|Sekiz|Dört|İki|On iki|Toplam olası birleşim sayısı sekizdir.
7|8|Yeniden|55 yaşından sonra hangi tür yeniden evlenmeler daha yüksektir?|Dul kalmış olanların|Boşanmış olanların|Hiç evlenmemişlerin|Gençlerin|55 yaşından sonra dulların yeniden evlenme oranı daha yüksektir.
7|8|Yeniden|Boşanmış kadınların ne kadarı yeniden evlenir?|Her dört kadından üçü|Her on kadından biri|Hepsi|Hiçbiri|Boşanmış her dört kadından üçü yeniden evlenir.
7|8|Üvey|Yetişkinlerden en az birinin üvey ebeveyn olduğu aileye ne denir?|Üvey aile|Çekirdek aile|Geniş aile|Anaerkil aile|Bu aile üvey ailedir.
7|8|Üvey|ABD’deki evlat edinmelerin üçte birinden fazlasının üvey çocuk olduğunu tahmin eden kimdir?|Brenda Maddox|Giddens|Leach|Murdock|Bu tahmin Brenda Maddox’a aittir.
7|9|Üvey|Üvey ailedeki çocukların temel sorunu nedir?|İki eve birden ait olmaları|Hiç ebeveynlerinin olmaması|Okula gidememeleri|Zengin olmaları|Üvey çocuk iki eve birden ait olduğu için çatışma olasılığı yüksektir.
7|9|Boşanma|Boşanmaların artma nedenlerinden biri olarak ne gösterilir?|Kadınların hak arayışının artması|Okulların artması|Tarımın gelişmesi|Nüfusun azalması|Kadınların hak arayışının artması bir nedendir.
7|9|Boşanma|TÜİK 2006 araştırmasına göre en önemli boşanma nedeni nedir?|Aldatma ve aldatılma|Ekonomik sorunlar|Akraba müdahalesi|Göç|En önemli neden aldatma ve aldatılmadır.
7|9|Boşanma|Dayak ve kötü muamele kadınların yüzde kaçı için boşanma nedenidir?|%17|%55|%76|%5|Dayak ve kötü muamele kadınların %17’si için nedendir.
7|10|Boşanma|Medeni Yasa değişikliğiyle hangi mahkemeler kurulmuştur?|Aile Mahkemeleri|İş Mahkemeleri|Ticaret Mahkemeleri|Askeri Mahkemeler|Aile Mahkemeleri kurulmuştur.
7|10|Boşanma|Ailenin Korunmasına Dair Kanun’un numarası nedir?|4320|4857|5953|2821|Kanunun numarası 4320’dir.
`;
