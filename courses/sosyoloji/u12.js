// Ünite 12 · Din ve Toplum 2. Kaynak: sosyoloji/pdf/unite12.pdf ("p" = PDF sayfası).

export const unit = {
  n: 12,
  title: 'Din ve Toplum 2',
  short: 'Laiklik, din ve kurumlar, ahlak',
  color: '#2E6E73',
  e: '⚖️',
  cards: [
    { id: '12-laik', e: '⚖️', t: 'Laiklik ve laisizm', p: 3,
      s: ['**Laikleştirme** terimi kilisede **halksallaştırma** anlamında kullanılır.',
          '**Laisizm** kelimesi **Fransızcada** icat edildi.',
          'Laisizm resmî dini olmayan ve dinlere **eşit mesafeli** devlet öngörür.',
          'Laiklik için din ve devletin ayrılması **yetmez**.',
          'Dinin siyaset alanından **tamamen çekilmiş** olması gerekir.'],
      q: 'Laikleştirme terimi kilise tarafından hangi anlamda kullanılır?', a: 'Halksallaştırma',
      h: 'Laisizm = devlet bütün dinlere eşit uzaklıkta.' },
    { id: '12-sekuler', e: '🔬', t: 'Sekülerleşme', p: 3,
      s: ['**Seküler**, “**din etkisinden kurtulmuş**” diye karşılanabilir.',
          '“Çağdaşlaşma” kelimesi seküler kavramını **tam karşılamaz**.',
          '**Sekülerleşme**, dinin yaşam alanlarından çekilip **küçülme sürecidir**.',
          'Bilimin ortaya çıktığı toplumda sekülerleşme **önü alınamaz** bir süreçtir.',
          'Laiklik ise süreç değil, **tarih dışı** bir politik ilkedir.'],
      x: ['Laikliğin esasları:', 'Vicdan, düşünce ve din özgürlüğü', 'Bütün vatandaşların eşit hakları', 'Devletin ve dinlerin özerkliği'],
      q: 'Sekülerleşme hangi toplumlarda önü alınamaz bir süreç olarak gelişir?', a: 'Bilimin ortaya çıktığı toplumlarda',
      h: 'Bilim gelir, sekülerleşme başlar.' },
    { id: '12-weber', e: '💰', t: 'Weber: din ve kapitalizm', p: 4,
      s: ['**Weber**’in sorusu: Kapitalizm neden **Batı’da** doğdu?',
          'Weber **Kalvinizm** ile kapitalizm arasında doğrudan sebep-sonuç kurmadı.',
          'Dinsel etik niyet etmeden **kapitalizmin ruhuna** hizmet etti.',
          '**Çilecilik**, yani dünya zevklerinden uzak durmak, **sermaye birikimi** yarattı.',
          'Kapitalizm kurumlaşınca dinin desteğine **ihtiyaç duymadı**.'],
      x: ['Weber’e göre kapitalizmin etiği:', 'Dürüstlük, dakiklik, çalışkanlık', 'Tutumluluk ve sınırlama'],
      q: 'Weber’e göre kurumlaşan kapitalizm dinin desteğine ihtiyaç duyar mı?', a: 'Hayır, artık ihtiyaç duymaz',
      h: 'Çilecilik biriktirdi, kapitalizm büyüdü.' },
    { id: '12-marx', e: '⚒️', t: 'Marx: din ve kapitalizm', p: 4,
      s: ['Marx’ın yolu Weber’in izlediği yolun **tam tersidir**.',
          'Weber **dinsel etikten**, Marx ise **kapitalizmin kendisinden** yola çıkar.',
          'Marx “**Kapital**” adlı eserinde piyasa sistemini dinsel bir sistem gibi anlatır.',
          'Marx’a göre Hristiyanlık **meta üretimi** için en uygun din formudur.'],
      q: 'Marx’a göre meta üretimi sistemi için en uygun din formu hangisidir?', a: 'Hristiyanlık',
      h: 'Weber dinden ekonomiye, Marx ekonomiden dine.' },
    { id: '12-kurum', e: '🔁', t: 'Din ve kurumların yakınlaşması', p: 4,
      s: ['Sekülerleşme kurumların **din etkisinden kurtulması** demekti.',
          'Bugün ise bir **geri dönüş** söz konusudur.',
          'Dinin ekonomi ve **siyaset** gibi kurumlarla yakınlaşması **yeni bir durumdur**.',
          'Bu durum kabaca **kapitalist dönüşümle** açıklanabilir.'],
      q: 'Dinin ekonomi ve siyasetle yakınlaşması kabaca neyle açıklanabilir?', a: 'Kapitalist dönüşümle',
      h: 'Her şeyin pazarı var, dinin de.' },
    { id: '12-karizma', e: '👑', t: 'Din ve siyaset', p: 4,
      s: ['Modern toplum din ve siyaseti ayıran **laisist** görüşe dayanır.',
          'Weber’in **karizmatik otorite** kavramı din ve siyaset için merkezîdir.',
          '**Karizma**, birinin **olağanüstü yeteneğidir**.',
          'Bu yetenek gerçek, **yakıştırma** ya da sadece bir iddia olabilir.'],
      q: 'Weber’e göre karizma nedir?', a: 'Herhangi bir kimsenin olağanüstü yeteneği',
      h: 'Karizma = olağanüstü sayılan yetenek.' },
    { id: '12-islam', e: '🕌', t: 'İslam ve sekülerleşme', p: 5,
      s: ['“**Sezar’ın hakkı Sezar’a**” sözü kilise-devlet ayrımına işaret eder.',
          'Kilise gibi bir kurum Musevilikte ve **İslam’da** yoktur.',
          '**Berger**, sekülerleşme teorisinin **İslam’ı kapsamadığını** belirtti.',
          'İslam ile seküler devletin ilk örneği **Türkiye’deki modeldir**.',
          '**Halifeliğin** kaldırılması egemenliğin dinî temelinden vazgeçmektir.'],
      q: 'İslam dininin seküler devletle yaşadığı ilk örnek hangisidir?', a: 'Türkiye’deki model',
      h: 'Türkiye modeli ilk ve öncü.' },
    { id: '12-aile', e: '👪', t: 'Din ve aile', p: 5,
      s: ['Aile, dini öğrendiğimiz **ilk toplumsallaşma** kurumudur.',
          '**Kehrer** din ve aile ilişkisi için **dört** başlık önerdi.',
          'Hristiyanlık din bakımından **endogam**, akrabalık bakımından **egzogam** evlilik önerir.',
          'Akdeniz toplumlarının çoğunda **kuzen evlilikleri** yaygındır.',
          'Farklı dinlerden evliliklerin artması din normlarının **gücünün azaldığını** gösterir.'],
      x: ['Endogami: aynı toplum içinden evlenmek', 'Egzogami: başka gruptan eş seçmek', 'Diğer başlıklar: çocuk sayısı ve eğitim değerleri'],
      q: 'Kehrer’e göre farklı dinlerden evliliklerin artması neyi gösterir?', a: 'Din normlarının gücünün azaldığını',
      h: 'Kehrer: içeriden, dışarıdan, çocuk, eğitim.' },
    { id: '12-cocuk', e: '👶', t: 'Boşanma ve çocuk sayısı', p: 6,
      s: ['Katoliklerde hukuki **boşanma** pek görülmez, **terk** daha fazladır.',
          'Katoliklerde **çocuk sayısı** her zaman Protestanlardan fazladır.',
          'Bunda mezheplerin **doğum kontrolüne** tutumu etkili olabilir.',
          'İslam toplumlarında **tek eşlilik** yüceltilen bir değerdir.',
          'Bazı yorumlar **24 güne** kadar kürtaja izin verir ama kültürel kabul görmez.'],
      q: 'Katoliklerde hukuki boşanma yerine hangi durum daha sık görülür?', a: 'Terk',
      h: 'Katolik: boşanma az, çocuk çok.' },
    { id: '12-degisme', e: '🔄', t: 'Din ve toplumsal değişme', p: 6,
      s: ['Din değişmeye **uyum, çatışma** ya da yenilenme ile tepki verir.',
          'Yüzyılımızda **İran**’da bir İslam devrimi yaşandı.',
          'Bu devrim Şii İslam’ın **Ayetullah** kavramıyla da ilgilidir.',
          'Dinî devrim daha yüksek **sekülerleşme vaadi** taşır.',
          '**Lambert** modernliğin etkilerini **küçülme**, uyum ve yenilik olarak görür.'],
      q: 'Din sosyolojisine göre dinî devrim hareketi neyin vaadini taşır?', a: 'Daha yüksek sekülerleşmenin',
      h: 'Beklenti boşa çıkınca sekülerleşme artar.' },
    { id: '12-ahlak', e: '🧭', t: 'Ahlak gelişir mi?', p: 7,
      s: ['**Hobhouse** ve **Westermarck**’a göre ahlak gelişmektedir.',
          'Hobhouse’a göre ahlak **rasyonel** bir yönde ilerler.',
          'Westermarck farklı toplumların ahlak kuralları arasında **benzerlik** gördü.',
          'Westermarck’a göre gelecekte **aklın** ahlak üzerindeki etkisi artacaktır.'],
      q: 'Ahlakın rasyonel bir yönde ilerlediğini belirten düşünür kimdir?', a: 'Hobhouse',
      h: 'Hobhouse ve Westermarck: ahlak ilerler.' },
    { id: '12-protestan', e: '👔', t: 'Protestan ahlakından toplumsal ahlaka', p: 7,
      s: ['Son araştırmalar **Protestan ahlakında gerileme** olduğunu gösterdi.',
          '**Riesman**’ın eseri “**Yalnız Kalabalık**” adını taşır.',
          '**Whyte**’ın eseri “**Örgüt İçinde İnsan**” adını taşır.',
          'Bu eserler kendine güvenen insandan **toplumla uyumlu** insana geçişi anlatır.',
          'Whyte’a göre yeni ahlakta bireyin en üst ihtiyacı **aidiyettir**.'],
      q: 'Whyte’a göre yeni toplumsal ahlakta bireyin en üst gereksinimi nedir?', a: 'Aidiyet',
      h: 'Eskiden ben, şimdi biz.' },
    { id: '12-ayrilik', e: '✂️', t: 'Ahlak ve dinin ayrılması', p: 7,
      s: ['**19. yüzyıl** kültür değişiminin bir özelliği ahlak ve dinin **ayrılmasıdır**.',
          'Din **bireysel ve özel** bir nitelik kazandı.',
          'Ahlak ise **toplumsal adalete** öncelik veren toplumsal bir içerik kazandı.',
          'Hindistan’da ahlak ve din hâlâ **sıkı sıkıya bağlıdır**.'],
      x: ['Ahlakın toplumsallaşmasının iki sonucu:', '1. Görüş ayrılıklarına karşı daha büyük hoşgörü', '2. Ahlak görüşleri siyasal ideolojilerle kaynaştı'],
      q: 'Ahlak ve dinin birbirinden ayrılması hangi yüzyılın kültür değişimidir?', a: '19. yüzyıl',
      h: 'Din özele, ahlak topluma.' }
  ],
  pairs: [
    ['Laisizm', 'Fransızca kökenli'], ['Seküler', 'Din etkisinden kurtulmuş'], ['Weber', 'Kapitalizmin ruhu'], ['Marx', 'Kapital'],
    ['Berger', 'İslam istisnası'], ['Kehrer', 'Din ve aile'], ['Lambert', 'Küçülme, uyum, yenilik'], ['Hobhouse', 'Rasyonel ahlak'],
    ['Riesman', 'Yalnız Kalabalık'], ['Whyte', 'Örgüt İçinde İnsan']
  ]
};

export const rows = `
12|3|Laiklik|Din sosyolojisi laiklik ve sekülerlik kavramlarını nasıl kullanır?|Birbirinin yerine kullanmaz|Aynı anlamda kullanır|Hiç kullanmaz|Sadece laikliği kullanır|İki kavram birbirinin yerine kullanılmaz.
12|3|Laiklik|Laikleştirme terimi kilise tarafından hangi anlamda kullanılır?|Halksallaştırma|Kutsallaştırma|Modernleşme|Kentleşme|Kilisede halksallaştırma anlamındadır.
12|3|Laiklik|Laisizm kelimesi hangi dilde icat edildi?|Fransızca|İngilizce|Almanca|Latince|Laisizm Fransızcada icat edildi.
12|3|Laiklik|Laiklik için yeterli kıstas nedir?|Dinin siyaset alanından tamamen çekilmesi|Sadece din ve devletin ayrılması|Resmî bir din olması|Din adamlarının yönetmesi|Din siyasetten tamamen çekilmelidir.
12|3|Seküler|Seküler kavramının en uygun Türkçe karşılığı hangisidir?|Din etkisinden kurtulmuş|Tanrı inancını tamamen reddeden|Bir dinî geleneğe sıkı sıkıya bağlı|Yalnız ibadet için ayrılan ve kutsal sayılan|Seküler din etkisinden kurtulmuş demektir.|Yalnız geçmişteki geleneklerin belirlediği
12|3|Seküler|Dinin yaşam alanlarından çekilip küçülme sürecine ne denir?|Sekülerleşme|Laikleştirme|Rasyonelleşme|Kentleşme|Bu sekülerleşmedir.
12|3|Seküler|Sekülerleşme hangi toplumlarda önü alınamaz bir süreçtir?|Bilimin ortaya çıktığı toplumlarda|Tarım toplumlarında|Kabile toplumlarında|Göçebe toplumlarda|Bilimin olduğu toplumda sekülerleşme önlenemez.
12|3|Seküler|Laiklik nasıl bir kavramdır?|Tarih dışı politik bir ilke|Tarihsel bir süreç|Dinsel bir kural|Ekonomik bir model|Laiklik tarih dışı politik bir ilkedir.
12|4|Ekonomi|Weber’in temel sorusu neydi?|Kapitalizm neden Batı’da ortaya çıktı?|Din nasıl doğdu?|Ahlak nasıl gelişti?|Suç neden artar?|Weber kapitalizmin Batı’da doğuşunu sordu.
12|4|Ekonomi|Weber hangi mezhep ile kapitalizm arasında doğrudan sebep-sonuç ilişkisi kurmadı?|Kalvinizm|Katoliklik|Ortodoksluk|Şiilik|Weber Kalvinizm ile doğrudan ilişki kurmadı.
12|4|Ekonomi|Weber kapitalizmin ruhunun nereden doğmasını paradoksal bulur?|Hristiyan çileciliğinden|Feodalizmden|Rönesans’tan|Sanayi devriminden|Çilecilikten doğması paradoksaldır.
12|4|Ekonomi|Weber’e göre kurumlaşan kapitalizm dinin desteğine ihtiyaç duyar mı?|Duymaz|Her zaman duyar|Sadece başta duyar|Sadece krizde duyar|Kurumlaşan kapitalizm dine ihtiyaç duymaz.
12|4|Ekonomi|Marx’ın din ve kapitalizm ilişkisinde yola çıktığı nokta nedir?|Kapitalizmin kendisi|Dinsel etik|Aile|Ahlak|Marx kapitalizmin kendisinden yola çıkar.
12|4|Ekonomi|Marx hangi eserinde piyasa sistemini dinsel bir sistem gibi anlatır?|Kapital|Yalnız Kalabalık|Toplumsal İş Bölümü|Protestan Ahlakı|Bu eser Kapital’dir.
12|4|Ekonomi|Marx’a göre meta üretimi için en uygun din formu hangisidir?|Hristiyanlık|İslam|Budizm|Hinduizm|Marx’a göre bu Hristiyanlıktır.
12|4|Kurum|Dinin ekonomi ve siyasetle yakınlaşması kabaca neyle açıklanabilir?|Kapitalist dönüşümle|Yalnız coğrafi nüfus hareketleriyle|Kurumların ekonomik ilişkilerden bütünüyle uzaklaşmasıyla|Dinin siyaset ve ekonomi alanlarından tamamen ayrı kalmasıyla|Bu kapitalist dönüşümle açıklanır.|Tek başına ibadet biçimlerinin aynılaşmasıyla
12|4|Siyaset|Modern toplum hangi görüş üzerine kuruludur?|Laisist görüş|Teokratik görüş|Feodal görüş|Mutlakiyetçi görüş|Modern toplum laisist görüşe dayanır.
12|5|Siyaset|Din ile politik egemenlik ilişkisinde merkezî olan Weber kavramı hangisidir?|Karizmatik otorite|Teodise|Anomi|Hierophany|Bu karizmatik otoritedir.
12|5|Siyaset|Weber’e göre karizma nedir?|Herhangi bir kimsenin olağanüstü yeteneği|Bir din kurumu|Bir ekonomik sistem|Bir yasa|Karizma olağanüstü yetenektir.
12|5|Siyaset|“Sezar’ın hakkı Sezar’a” sözü neye işaret eder?|Kilise-devlet ayrımına|Dinin devleti yönetmesine|Sınıf mücadelesine|Kapitalizme|Bu söz kilise-devlet ayrımını gösterir.
12|5|Siyaset|Sekülerleşme teorisinin İslam’ı kapsamadığını belirten kimdir?|Berger|Weber|Lambert|Whyte|Bunu Berger belirtmiştir.
12|5|Siyaset|İslam ile seküler devletin ilk ve öncü örneği hangisidir?|Türkiye’deki model|İran modeli|Mısır modeli|Endonezya modeli|İlk örnek Türkiye modelidir.
12|5|Siyaset|Halifeliğin kaldırılması ne anlama gelir?|Egemenliğin dinî temelinden vazgeçme|Dinin güçlenmesi|Osmanlı’nın kuruluşu|Kilisenin kurulması|Halifelik kaldırılınca egemenliğin dinî temeli bırakıldı.
12|5|Aile|Din ve dinsel yaşantıyı öğrendiğimiz ilk kurum hangisidir?|Aile|Okul|Devlet|Ordu|İlk kurum ailedir.
12|5|Aile|Din ve aile ilişkisi için dört başlık öneren kimdir?|Kehrer|Berger|Hobhouse|Riesman|Dört başlığı Kehrer önerdi.
12|5|Aile|Başka bir gruptan eş seçmeye ne denir?|Egzogami|Endogami|Monogami|Poligami|Bu egzogamidir.
12|6|Aile|Akdeniz toplumlarının çoğunda hangi evlilik yaygındır?|Kuzen evliliği|Çok eşlilik|Görücü usulü yasak|Geç evlilik|Akdeniz’de kuzen evliliği yaygındır.
12|6|Aile|Kehrer’e göre farklı dinlerden evliliklerin artması neyi gösterir?|Din normlarının gücünün azaldığını|Dinin güçlendiğini|Nüfusun azaldığını|Göçün durduğunu|Bu din normlarının zayıfladığını gösterir.
12|6|Aile|Katoliklerde hukuki boşanma yerine hangisi daha sık görülür?|Terk|Çok eşlilik|Kuzen evliliği|Evlat edinme|Katoliklerde terk daha sık görülür.
12|6|Aile|Katoliklerde çocuk sayısı kimlere göre her zaman fazladır?|Protestanlara|Müslümanlara|Ortodokslara|Budistlere|Katoliklerin çocuk sayısı Protestanlardan fazladır.
12|6|Aile|İslam’ın bazı yorumları kaç güne kadar kürtaja izin verir?|24|40|12|90|Bazı yorumlar 24 güne kadar izin verir.
12|6|Değişme|Yüzyılımızda hangi ülkede İslam devrimi yaşandı?|İran|Türkiye|Mısır|Pakistan|İslam devrimi İran’da yaşandı.
12|6|Değişme|İran devrimi Şii İslam’ın hangi kavramıyla ilgilidir?|Ayetullah|Halife|Papa|Şeyhülislam|Bu kavram Ayetullah’tır.
12|6|Değişme|Modernliğin dinsel etkilerini küçülme, uyum ve yenilik olarak değerlendiren kimdir?|Lambert|Kehrer|Berger|Whyte|Bu değerlendirme Lambert’e aittir.
12|7|Ahlak|Ahlakın gelişmekte olduğunu savunan düşünürler kimlerdir?|Hobhouse ve Westermarck|Marx ve Engels|Riesman ve Whyte|Weber ve Berger|Hobhouse ve Westermarck ahlakın geliştiğini savunur.
12|7|Ahlak|Ahlakın rasyonel bir yönde ilerlediğini belirten kimdir?|Hobhouse|Westermarck|Riesman|Kehrer|Bunu Hobhouse belirtmiştir.
12|7|Ahlak|Gelecekte aklın ahlak üzerindeki etkisinin artacağını vurgulayan kimdir?|Westermarck|Hobhouse|Whyte|Lambert|Bunu Westermarck vurgulamıştır.
12|7|Ahlak|Son araştırmalara göre hangi ahlak kurallarında gerileme vardır?|Protestan ahlak kurallarında|Katolik ahlak kurallarında|İslam ahlakında|Budist ahlakında|Protestan ahlakında gerileme vardır.
12|7|Ahlak|“Yalnız Kalabalık” adlı eser kime aittir?|David Riesman|W. H. Whyte|Hobhouse|Westermarck|Bu eser Riesman’a aittir.
12|7|Ahlak|“Örgüt İçinde İnsan” adlı eser kime aittir?|W. H. Whyte|David Riesman|Kehrer|Berger|Bu eser Whyte’a aittir.
12|7|Ahlak|Whyte’a göre yeni ahlakta bireyin en üst gereksinimi nedir?|Aidiyet|Para|Özgürlük|Güç|En üst gereksinim aidiyettir.
12|7|Ahlak|Ahlak ve dinin birbirinden ayrılması hangi yüzyılın özelliğidir?|19. yüzyıl|17. yüzyıl|15. yüzyıl|21. yüzyıl|Bu 19. yüzyıl kültür değişimidir.
12|7|Ahlak|Ahlak ve dinin hâlâ sıkı sıkıya bağlı olduğu ülke hangisidir?|Hindistan|Fransa|ABD|İngiltere|Hindistan’da ahlak ve din sıkı bağlıdır.
`;
