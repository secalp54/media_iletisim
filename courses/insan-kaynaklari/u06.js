// Ünite 6 · İşgören Tedariki. Kaynak: insan-kaynaklari/pdf/mip113_sunump_unite6.pdf (sunum, "p" = PDF sayfası).

export const unit = {
  n: 6,
  title: 'İşgören Tedariki',
  short: 'Aday bulma ve tedarik kaynakları',
  color: '#5B4B8A',
  e: '🧲',
  cards: [
    { id: '6-tanim', e: '🧲', t: 'İşgören tedariki nedir?', p: 3,
      s: ['**İşgören tedariki**, yeterli sayıda ve nitelikli adayı **araştırıp bulmaktır**.',
          'Adayların başvurmasını sağlar ve bir **aday havuzu** oluşturur.',
          'Tedarik, yüksek performanslı işgücünü örgüte **çekme** sürecidir.',
          'İKY’nin stratejik hedeflerinin **başlangıç noktasıdır**.'],
      x: ['İKY’nin stratejik hedefleri: bağlılık, esneklik, kalite, çekicilik', 'İşgören: çalışan, personel'],
      q: 'Nitelikli adayları bulup başvurmalarını sağlama ve aday havuzu oluşturma sürecine ne denir?', a: 'İşgören tedariki',
      h: 'Tedarik = havuzu doldurmak. Seçim = havuzdan almak.' },
    { id: '6-amac', e: '🎯', t: 'Tedarikin amaçları', p: 6,
      s: ['Örgütün şimdiki ve gelecekteki **tedarik ihtiyaçlarını** belirlemek.',
          'Niteliği olmayan başvuruları azaltarak **seçimin başarısını** artırmak.',
          'Nitelikli aday havuzunu **en az maliyetle** genişletmek.',
          'Yeni çalışanların **kısa sürede ayrılma** olasılığını azaltmak.'],
      q: 'Aşağıdakilerden hangisi işgören tedarikinin amaçlarından biridir?', a: 'Nitelikli aday havuzunu en az maliyetle genişletmek',
      h: 'Doğru aday, düşük maliyet, uzun kalış.' },
    { id: '6-form', e: '📝', t: 'Gelişigüzel değil: işgören istek formu', p: 7,
      s: ['Tedarik gelişigüzel ve **günü kurtaran** bir eylem değildir.',
          'Bir politika çerçevesinde ve **İK planlamasına göre** yapılır.',
          'Pozisyon boşalınca birim amiri **işgören istek formu** doldurur.',
          'Form, üst yöneticinin **onayından** sonra İK birimine gönderilir.'],
      x: ['Formda olanlar:', 'Başlama tarihi ve ücret', 'İşin sürekli ya da geçici olması', 'Tam gün ya da yarım gün olması', 'Boşluğun iç nakille doldurulup doldurulamayacağı'],
      q: 'Bir pozisyon boşaldığında birim amirinin doldurduğu forma ne denir?', a: 'İşgören istek formu',
      h: 'Boşluk → form → onay → İK.' },
    { id: '6-cevre', e: '🌍', t: 'İki tedarik çevresi', p: 9,
      s: ['İşgören ihtiyacını karşılamak için **iki** ana tedarik çevresi vardır.',
          '**1.** Dış tedarik çevresi.',
          '**2.** İç tedarik çevresi.'],
      x: ['Dış çevre faktörleri: işgücü piyasası, yasal düzenlemeler, şirket imajı', 'İç çevre faktörleri: İK planlaması, terfi politikaları, adam kayırma'],
      q: 'İşgören ihtiyacını karşılamak için başvurulan iki ana tedarik çevresi hangileridir?', a: 'Dış tedarik çevresi ve iç tedarik çevresi',
      h: 'Dışarıda piyasa, içeride politika.' },
    { id: '6-dis', e: '🏙️', t: 'Dış çevre faktörleri', p: 10,
      s: ['**İşgücü piyasası**: Beceri kıtlığı varsa ya da işsizlik düşükse **yaratıcı** yöntemler gerekir.',
          '**Yasal düzenlemeler**: Firma ırk, din, dil ve **cinsiyet** ayrımı yapamaz.',
          '**Şirket imajı**: “Çalışılacak iyi bir iş yeri” inancı varsa tedarik **kolaylaşır**.'],
      q: 'Toplumda “çalışılacak iyi bir iş yeri” olarak bilinen bir firmanın tedariki nasıl etkilenir?', a: 'Olumlu etkilenir, tedarikte zorluk çekmez',
      h: 'İyi imaj = adaylar kendiliğinden gelir.' },
    { id: '6-ic', e: '🏠', t: 'İç çevre faktörleri', p: 13,
      s: ['**İK planları** tedarik işlevinde yol göstericidir.',
          'Yaygın **terfi politikası**: Boş kadroları önce **içeriden** doldurmak.',
          'Uygun nitelikli kişi yoksa **dışarıya** başvurulur.',
          '**Kayırmacılık**, beceriye bakmadan yakınlık yüzünden işe almak ya da terfi ettirmektir.'],
      x: ['**Nepotizm**: aynı örgütte **akrabaların** istihdamı', '**Kronizm**: işe alımda ya da terfide **eş dost ve arkadaşların** kollanması'],
      q: 'Aynı örgütte akrabaların istihdam edilmesine ne denir?', a: 'Nepotizm',
      h: 'Nepotizm = akraba. Kronizm = arkadaş.' },
    { id: '6-icarti', e: '✅', t: 'İç kaynakların avantajları', p: 16,
      s: ['Örgüt adayların **güçlü ve zayıf** yönlerini bilir.',
          'Adaylar örgütü **önceden tanır**.',
          'Çalışanların **moral ve motivasyonu** artar.',
          'Eğitime yapılan harcama örgüte **yatırım** olarak geri döner.',
          'Terfilerle bir **kariyer yolu** oluşur.'],
      q: 'Aşağıdakilerden hangisi iç kaynaklardan tedarikin avantajıdır?', a: 'Çalışanların moral ve motivasyonunun artması',
      h: 'İçeriden almak = tanıdık yüz, yüksek moral.' },
    { id: '6-iceksi', e: '⚠️', t: 'İç kaynakların dezavantajları', p: 17,
      s: ['Çalışanlar **yeteneklerinin üzerinde** terfi alabilir.',
          'Terfi yarışı **morali** bozabilir.',
          'İçten beslenme **yaratıcılığı ve yeniliği** engelleyebilir.',
          'Sistem **bürokratik** hâle gelebilir.',
          'Mükemmel **eğitim programları** gerektirir.'],
      q: 'İçten beslenmenin olası bir dezavantajı nedir?', a: 'Yaratıcılık ve yeniliği engelleyebilmesi',
      h: 'Hep içeriden = taze fikir gelmez.' },
    { id: '6-dis-arti', e: '🌟', t: 'Dış kaynakların artı ve eksileri', p: 18,
      s: ['Dış kaynaklarda **yetenek havuzu büyüktür**.',
          'Dışarıdan gelen kişi **yeni görüş** ve beceri getirir.',
          'Dışarıdan gelen kişi mevcut **hiziplerin**, yani gizli grupların üyesi değildir.',
          'Ama yeni kişinin **oryantasyonu**, yani işe alışması uzun sürer.',
          'Atlanan mevcut çalışanların **morali** bozulabilir.'],
      q: 'Dış kaynaklardan tedarikin bir avantajı nedir?', a: 'Yetenek havuzunun büyük olması ve yeni görüşler getirmesi',
      h: 'Dışarıdan = taze kan, ama alışması uzun.' },
    { id: '6-surec', e: '🪜', t: 'Tedarik süreci', p: 20,
      s: ['İlk adımda birim yöneticisi **işgören istek formu** doldurur.',
          'İkinci adımda adayların **içeride mi** dışarıda mı bulunacağı belirlenir.',
          '**Tedarik kaynakları**, nitelikli kişilerin bulunduğu **yerlerdir**.',
          '**Tedarik yöntemleri**, adayları firmaya çekmenin **araçlarıdır**.'],
      q: 'Potansiyel işgörenleri firmaya çekmenin özel araçlarına ne denir?', a: 'Tedarik yöntemleri',
      h: 'Kaynak = nerede? Yöntem = nasıl?' },
    { id: '6-ickaynak', e: '🔁', t: 'İç tedarik kaynakları', p: 23,
      s: ['**Terfi ve nakiller**: Yönetim adayı bir süre **gözlemleyebilir**.',
          'Terfi, çalışanları performanslarını iyileştirmeye **motive eder**.',
          '**Eski işgörenler**: Gönül bağı süren ve geri dönmek isteyenler.',
          '**Çalışanların tavsiyesi**: İş yerinde **olumlu bir iklim** varsa kullanılır.',
          '**Mektupla ya da bizzat** başvuranlar: İşsizliğin yüksek olduğu dönemlerde artar.'],
      q: 'Mektupla ya da bizzat gelerek yapılan başvurular hangi dönemlerde artar?', a: 'Ekonomik durgunluk ve yüksek işsizlik dönemlerinde',
      h: 'İç kaynaklar: Terfi, Eski çalışan, Tavsiye, Kapıya gelen.' },
    { id: '6-icyontem', e: '📌', t: 'İç tedarik yöntemleri', p: 27,
      s: ['**1. yöntem**: İşgören kayıtları, işgücü envanteri ve değerlendirme formları incelenir.',
          'Bu yöntemde seçim **resmî olarak bildirilene kadar** açıklama yapılmaz.',
          '**2. yöntem**: Boş işler bültenlerde ya da **duyuru panolarında** ilan edilir.',
          'Panoda ilan yöntemi **şikâyetleri** en aza indirir.'],
      x: ['Duyuruda yazanlar: işin unvanı, ücreti, gerektirdiği nitelikler'],
      q: 'Açık işlerin duyuru panolarında ilan edilmesinin yararı nedir?', a: 'Şikâyetlerin en aza inmesine yardımcı olması',
      h: 'Panoya as, herkes görsün, kimse küsmesin.' },
    { id: '6-diskaynak', e: '🎓', t: 'Dış tedarik kaynakları', p: 29,
      s: ['Her boşluğu iç kaynaklardan doldurmak **olanaksızdır**.',
          '**Meslek liseleri**: Teknik meslekler için kullanılır.',
          '**Üniversiteler**: Birçok örgüt için **ana** tedarik kaynağıdır.',
          '**Rakip firmalar**: Yüksek nitelikli pozisyonlar için en önemli kaynaktır.',
          '**İşsizler** ve **serbest çalışanlar** da birer kaynaktır.'],
      x: ['Rakipten eleman almanın **ahlaki** olup olmadığı tartışmalıdır.'],
      q: 'Potansiyel profesyoneller, teknik elemanlar ve yöneticilerin bulunduğu ana tedarik kaynağı hangisidir?', a: 'Üniversiteler',
      h: 'Dış kaynaklar: okul, üniversite, rakip, işsiz, serbest.' },
    { id: '6-disyontem', e: '📢', t: 'Dış tedarik yöntemleri', p: 34,
      s: ['**Duyurular**: Alt kademe için gazete, **üst düzey** için mesleki yayınlar kullanılır.',
          '**Elektronik tedarik**: İnternet kolay ve etkili bir yöntemdir.',
          '**Kamu iş kurumu** niteliksiz, yarı nitelikli ve teknik elemanlarda önemlidir.',
          '**İstihdam fuarları** kısa sürede **çok sayıda** adayla buluşturur.',
          '**Stajyerlik** özellikle son sınıf öğrencilerini tedarik etmek için kullanılır.'],
      x: ['Diğerleri: özel istihdam büroları, danışmanlık firmaları, sendikalar', '**Sendikalar** genelde **bedensel çaba** gerektiren işlerle sınırlıdır.'],
      q: 'İstihdam fuarlarının başlıca üstünlüğü nedir?', a: 'Kısa zamanda çok sayıda adayla karşılaşma fırsatı yaratması',
      h: 'İlan, internet, kurum, fuar, staj, sendika.' },
    { id: '6-degerlendir', e: '📏', t: 'Tedarikin değerlendirilmesi', p: 41,
      s: ['Tedarik **her firmanın ihtiyacına** göre uyarlanmalıdır.',
          'Kaynak ve yöntem **pozisyonun niteliğine** göre değişir.',
          'Başarılı personel hangi kaynaktan geldiyse o kaynağa **daha çok** yatırım yapılır.',
          'Şirket **imajı**, çekeceği adayların kalitesiyle yakından ilişkilidir.'],
      x: ['Etkinlik ölçütleri:', '1. Başvuran sayısı', '2. Önerilen aday sayısı', '3. İşe alınan sayısı', '4. İşe alınanlardan **başarılı** olanların sayısı'],
      q: 'Tedarikin etkinliğini ölçmede kullanılan ölçütlerden biri hangisidir?', a: 'İşe alınanlardan başarılı olanların sayısı',
      h: 'Başvuran → önerilen → alınan → başarılı.' }
  ],
  pairs: [
    ['Nepotizm', 'Akrabaların istihdamı'], ['Kronizm', 'Arkadaşların kollanması'], ['Tedarik kaynağı', 'Adayın bulunduğu yer'], ['Tedarik yöntemi', 'Adayı çekme aracı'],
    ['İstihdam fuarı', 'Kısa sürede çok aday'], ['Duyuru panosu', 'Şikâyeti azaltır'], ['Üniversite', 'Ana tedarik kaynağı'], ['Sendika', 'Bedensel işler'],
    ['İşgören istek formu', 'Birim amiri doldurur']
  ]
};

export const rows = `
6|3|Tanım|Nitelikli adayları araştırıp bulma ve aday havuzu oluşturma sürecine ne denir?|İşgören tedariki|İşgören seçimi|Performans değerlendirme|Kariyer planlama|Bu süreç işgören tedarikidir.
6|4|Tanım|İKY’nin stratejik hedeflerini gerçekleştirmesinin başlangıç noktası hangi süreçtir?|Tedarik süreci|Emeklilik|İşten çıkarma|Ücret yönetimi|Başlangıç noktası tedarik sürecidir.
6|4|Tanım|Aşağıdakilerden hangisi İKY’nin stratejik hedeflerinden biridir?|Esneklik|Kayırmacılık|Bürokrasi|Gizlilik|Stratejik hedefler bağlılık, esneklik, kalite ve çekiciliktir.
6|6|Amaç|Aşağıdakilerden hangisi işgören tedarikinin amaçlarından biridir?|Yeni çalışanların kısa sürede ayrılma olasılığını azaltmak|Başvuru sayısını sıfıra indirmek|Maliyeti artırmak|Tüm adayları reddetmek|Amaçlardan biri kısa sürede ayrılma olasılığını azaltmaktır.
6|7|Politika|İşgören tedariki hangi doğrultuda yapılmalıdır?|İK planlaması doğrultusunda|Gelişigüzel|Sadece tavsiyeyle|Kura ile|Tedarik bir politika çerçevesinde ve İK planlamasına göre yapılır.
6|8|Form|Bir pozisyon boşaldığında birim amirinin doldurduğu form hangisidir?|İşgören istek formu|Performans formu|Ücret bordrosu|İzin formu|Birim amiri işgören istek formu doldurur.
6|8|Form|İşgören istek formu İK birimine gönderilmeden önce kimin onayını alır?|Bir üst kademe yöneticinin|Sendikanın|Rakip firmanın|Adayın|Form genellikle bir üst kademe yöneticinin onayından sonra gönderilir.
6|9|Çevre|İşgören ihtiyacını karşılamak için kaç ana tedarik çevresi vardır?|İki|Üç|Dört|Bir|Dış ve iç olmak üzere iki tedarik çevresi vardır.
6|10|Dış|Aşağıdakilerden hangisi dış çevresel faktörlerden biridir?|Şirket imajı|Terfi politikaları|Nepotizm|İK planlaması|Şirket imajı dış çevresel faktördür.
6|11|Dış|Beceri kıtlığı varsa ya da işsizlik düşükse tedarikte ne kullanılabilir?|Yaratıcı yaklaşımlar|Yalnızca kurum içi panoya duyuru asmak|Aday tedarikini işsizlik yükselene kadar durdurmak|İşe alımı yalnızca mevcut yönetici tavsiyesiyle sınırlamak|Bu durumda yaratıcı yaklaşımlar kullanılabilir.|İlanların yayımını durdurup yalnızca geçmiş başvuruları beklemek
6|11|Dış|Yasal düzenlemelere göre firma işe alımda neyi yapamaz?|Irk, din, dil ve cinsiyet ayrımı|İlan vermek|Mülakat yapmak|Test uygulamak|Firma ırk, din, dil ve cinsiyet ayrımı yapamaz.
6|13|İç|Aşağıdakilerden hangisi iç çevre faktörlerinden biridir?|Terfi politikaları|İşgücü piyasası|Yasal düzenlemeler|Şirket imajı|Terfi politikaları iç çevre faktörüdür.
6|14|İç|Genel kabul gören terfi politikası nedir?|Boş kadroları önce iç kaynaklardan doldurmak|Hep dışarıdan almak|Kimseyi terfi ettirmemek|Kurayla seçmek|Boş kadroların çoğunluğu iç kaynaklardan doldurulur.
6|15|İç|Aynı örgütte akrabaların istihdamına ne denir?|Nepotizm|Kronizm|Oryantasyon|Rotasyon|Akrabaların istihdamı nepotizmdir.
6|15|İç|İşe alımda ya da terfide eş dost ve arkadaşların kollanmasına ne denir?|Kronizm|Nepotizm|Mobbing|Kariyer|Arkadaşların kollanması kronizmdir.
6|16|İç arti|Aşağıdakilerden hangisi iç kaynaklardan tedarikin avantajıdır?|Adaylar örgütü önceden tanır|Yetenek havuzu çok büyüktür|Yeni görüşler gelir|Hizip yoktur|İç kaynaklarda adaylar örgütü önceden tanır.
6|16|İç arti|İç kaynaklardan tedarikte eğitim harcamaları nasıl değerlendirilir?|Örgüte yatırım olarak geri döner|Tamamen boşa gider|Rakibe yarar|Vergiyi artırır|Eğitimdeki artış örgüte yatırım olarak geri döner.
6|17|İç eksi|Aşağıdakilerden hangisi iç kaynakların dezavantajıdır?|Sistem bürokratik hâle gelebilir|Moral artar|Kariyer yolu oluşur|Adaylar tanınır|İç kaynaklarda sistem bürokratik hâle gelebilir.
6|17|İç eksi|İç kaynaklardan tedarikte çalışanlar hangi riskle karşılaşabilir?|Yeteneklerinin üzerinde terfi almak|Hiç terfi almamak|İşten çıkarılmak|Maaş kaybetmek|Çalışanlar yeteneklerinin üzerinde terfi alabilir.
6|18|Dış arti|Aşağıdakilerden hangisi dış kaynakların avantajıdır?|Yetenek havuzunun büyük olması|Oryantasyonun kısa olması|Moralin hiç bozulmaması|Adayın örgütü tanıması|Dış kaynaklarda yetenek havuzu büyüktür.
6|19|Dış eksi|Aşağıdakilerden hangisi dış kaynakların dezavantajıdır?|Yeni çalışanın oryantasyonunun uzun sürmesi|Yeni görüş getirmesi|Hizip üyesi olmaması|Yetenek havuzunun büyük olması|Dışarıdan gelenin oryantasyonu uzun zaman alır.
6|21|Süreç|Tedarik sürecinin ilk aşamasında ne yapılır?|Birim yöneticisi işgören istek formu doldurur|Mülakat yapılır|Sözleşme imzalanır|Maaş ödenir|İlk aşamada işgören istek formu doldurulur.
6|21|Süreç|Nitelikli kişilerin temin edilebileceği yerlere ne denir?|Tedarik kaynakları|Tedarik yöntemleri|Seçim testleri|Ücret skalası|Bunlar tedarik kaynaklarıdır.
6|21|Süreç|Potansiyel işgörenleri firmaya çekmenin özel araçlarına ne denir?|Tedarik yöntemleri|Tedarik kaynakları|İş analizi|Bütçe|Bunlar tedarik yöntemleridir.
6|23|İç kaynak|Terfi ve nakil yoluyla tedarikin yönetime sağladığı fırsat nedir?|Adayı belli bir süre gözlemleyebilmek|Hiç gözlem yapmamak|Maliyeti artırmak|Rakibi izlemek|Terfi ve nakil, yönetime adayı gözlemleme imkânı verir.
6|24|İç kaynak|Gönül bağı süren ve geri dönmek isteyen eski çalışanlar hangi tür kaynaktır?|İç tedarik kaynağı|Dış tedarik kaynağı|Rakip firma|Sendika|Eski işgörenler iç tedarik kaynağı kabul edilir.
6|25|İç kaynak|Çalışanların tavsiyesi yöntemi en çok hangi durumda kullanılır?|İş yerinde olumlu bir iklim varsa|Çatışma varsa|İşletme kapanırken|Hiç kullanılmaz|Olumlu iklim varsa çalışanlardan tavsiye istenir.
6|26|İç kaynak|Mektupla ya da bizzat gelerek yapılan başvurular ne zaman yoğunlaşır?|Ekonomik durgunluk ve yüksek işsizlik dönemlerinde|Ekonomik patlama dönemlerinde|Bayramlarda|Hiçbir zaman|Bu başvurular işsizlik yüksekken yoğunlaşır.
6|28|İç yöntem|Boş işlerin duyuru panolarında ilan edilmesinin yararı nedir?|Şikâyetleri en aza indirmesi|Maliyeti artırması|Gizliliği artırması|Rakibi çekmesi|Pano yöntemi şikâyetleri en aza indirir.
6|29|Dış kaynak|Firmalar neden dış kaynaklara başvurmak zorunda kalır?|Her boşluğu iç kaynaklardan doldurmak olanaksız olduğu için|İç kaynak çok olduğu için|Yasa zorunlu tuttuğu için|Hiç zorunda kalmazlar|Her boşluğu iç kaynaklardan doldurmak olanaksızdır.
6|30|Dış kaynak|Potansiyel profesyoneller ve yöneticilerin bulunduğu ana tedarik kaynağı hangisidir?|Üniversiteler|Meslek liseleri|Sendikalar|Eski çalışanlar|Üniversiteler birçok örgüt için ana tedarik kaynağıdır.
6|31|Dış kaynak|Yüksek nitelikli pozisyonlar için en önemli tedarik kaynağı olarak hangisi gösterilir?|Rakipler ve diğer firmalar|İşsizler|Meslek liseleri|Stajyerler|Rakip ve diğer firmalar en önemli kaynaktır.
6|34|Dış yöntem|Mühendis ya da mimar gibi üst düzey işgören arandığında ilan nereye verilir?|Mesleki yayınlara|Genel izleyiciye yönelik radyo kuşağına|Kurum içi personele ayrılmış kapalı panoya|Kamu ilanları için kullanılan resmî karar dergisine|Üst düzey pozisyonlar için mesleki yayınlara ilan verilir.|Meslek alanıyla ilgisiz genel tanıtım broşürlerine
6|35|Dış yöntem|İnternetin iş duyurusu ve başvuru için kanal olarak kullanılmasına ne denir?|Elektronik işgören tedariki|Nepotizm|Oryantasyon|İş analizi|Bu, elektronik işgören tedarikidir.
6|36|Dış yöntem|Niteliksiz ve yarı nitelikli eleman bulmada önemli rol oynayan kurum hangisidir?|Devlete ait iş bulma kurumu|Üniversite|Danışmanlık firması|Rakip firma|Kamu iş kurumu bu tür elemanlarda önemli rol oynar.
6|38|Dış yöntem|Kısa zamanda çok sayıda adayla karşılaşma fırsatı sağlayan yöntem hangisidir?|İstihdam fuarları|Eski çalışanlar|Duyuru panosu|Nepotizm|İstihdam fuarlarının başlıca üstünlüğü budur.
6|39|Dış yöntem|Bir öğrenciyi geçici olarak bir işe yerleştirmeyi içeren tedarik şekli hangisidir?|Stajyerlik|Terfi|Nakil|Kronizm|Bu tedarik şekli stajyerliktir.
6|40|Dış yöntem|Sendikalar aracılığıyla tedarik genellikle hangi işlerle sınırlıdır?|Bedensel çaba gerektiren işler|Üst yönetim işleri|Akademik işler|Hukuk işleri|Sendikalardan yararlanma genellikle bedensel işlerle sınırlıdır.
6|44|Değerlendirme|Tedarik etkinliğinin ölçütlerinden biri hangisidir?|İşe alınanlardan başarılı olanların sayısı|Ofisin büyüklüğü|Logo rengi|Rakibin cirosu|Ölçütlerden biri işe alınanlardan başarılı olanların sayısıdır.
6|41|Değerlendirme|Tedarik kaynakları ve yöntemleri neye göre değişiklik gösterir?|Doldurulacak pozisyonun niteliğine|Havaya|Yöneticinin yaşına|Rastgele|Kaynak ve yöntem pozisyonun niteliğine göre değişir.
`;
