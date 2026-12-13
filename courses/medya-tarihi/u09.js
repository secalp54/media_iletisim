// Ünite 9 · Sinema. Kaynak: mediaTarihi/MI107_unite9.pdf ("p" = PDF sayfası).
// Soru satırı: ünite | sayfa | konu | soru | doğru | çeldirici 1 | çeldirici 2 | çeldirici 3 | açıklama

export const unit = {
  n: 9,
  title: 'Sinema',
  short: 'Hareketli resim',
  color: '#8C4A2F',
  e: '🎬',
  cards: [
    { id: '9-golge', e: '🪔', t: 'Sinemadan önce: gölge oyunu', p: 3,
      s: ['Sinemadan önce iki eğlence vardı: **tiyatro** ve **gölge oyunu**. Tiyatro Yunan kökenlidir.',
          'Gölge oyununun kökeni için iki görüş vardır.',
          'Birinci görüş: **Asya’dan Batı’ya** yayıldı. İkinci görüş: Batı’dan Doğu’ya yayıldı.',
          'Daha güçlü görüş birincisidir. Yani Asya’dan, Hindistan, Cava ya da Çin’den yayıldı.',
          'Gölge oyununun ilk kez **Çin**’de çıktığı söylenir.'],
      q: 'Gölge oyununun yayılışı hakkındaki daha güçlü görüş hangisidir?', a: 'Asya’dan Batı’ya yayıldığı',
      h: 'Gölge, güneş gibi DOĞU’dan doğar, Batı’ya gider.' },
    { id: '9-wu', e: '👑', t: 'İmparator Wu’nun hikâyesi', p: 3,
      s: ['Çin İmparatoru **Wu** çok sevdiği **karısını kaybetti**.',
          'Wu, MÖ 140 ile MÖ 87 arasında yaşadı.',
          '**Şav-Wöng** adlı biri perdeye bir kadının **gölgesini** düşürdü. Bu kadın ölen eşe benziyordu.',
          'Şav-Wöng bu gölgeyi ölen kadının **hayali** olarak sundu.',
          'Bu olay **MÖ 121**’de oldu.'],
      q: 'Rivayete göre ilk gölge oyunu hangi imparator için yapıldı?', a: 'Çin İmparatoru Wu (MÖ 121)',
      h: 'Wu’nun “vuu” diye üzülmesi; Şav-Wöng gölgeyle teselli etti.' },
    { id: '9-hayal', e: '🕌', t: 'İslam dünyasında gölge oyunu', p: 3,
      s: ['İslam dünyasındaki gölge oyununun **Cava**’dan geldiği kabul edilebilir.',
          'Oyunun adları şunlardır: **hayâl-i zıll**, yani gölge hayali. Zıll-i hayal ve **hayal-i sitare**, yani perde hayal.',
          'Tasavvufçular perdeyi **evrene** benzetti. Görünmeyen oynatıcı, **görünmeyen yaratıcı** gibiydi.',
          '**İbni Batuta** 1345’te Cava’ya uğradı. Cava oyununu **Arap ve Türk** oyununa benzetti.',
          'Ortak yanları: **beyaz perde**, **yağ kandili**, deriden görüntü ve müzik. Görüntüler yandan görünür.'],
      q: 'Cava gölge oyununu Arap ve Türk oyununa benzeten gezgin kimdir?', a: 'İbni Batuta (1345)',
      h: 'Hayal-i zıll: zıll = gölge. Batuta “batıp çıkan” gezgin.' },
    { id: '9-retina', e: '👁️', t: 'Ağtabaka izlenimi', p: 3,
      s: ['Ağtabaka, yani **retina**, gözün arkasındaki tabakadır.',
          'Beyin, gözdeki görüntüyü **kaybolduktan sonra da** kısa bir süre algılar.',
          'Bu yüzden art arda gelen görüntüleri **hareket** olarak görürüz.',
          'Saniyede **10’dan fazla** resim art arda gelirse hareket izlenimi oluşur.',
          '**Sessiz sinemada** saniyede 16 kare vardır. **Sesli sinemada** saniyede 24 kare vardır.',
          'Bu, fotoğraftan önce de biliniyordu. Sayfaları hızla çevrilen **resimli kitaplar** buna örnektir.'],
      q: 'Sessiz ve sesli sinemada saniyede kaç kare gösterilir?', a: 'Sessiz 16, sesli 24',
      h: 'Sessiz = 16 (sus, 1-6), Sesli = 24 (konuş, 2-4). 10’u geçerse hareket.' },
    { id: '9-obscura', e: '📦', t: 'Camera Obscura: karanlık kutu', p: 3,
      s: ['Camera Obscura’yı **Leonardo da Vinci** icat etti. Bu, **16. yüzyılda**, Rönesans döneminde oldu.',
          'Camera Obscura **fotoğraf makinelerinin atasıdır**.',
          'Bir **karanlık odadır**. Bir duvarında küçük bir delik vardır. Dışarıdaki görüntü karşı duvara **baş aşağı** düşer.',
          'Bu olaya ilk kez **Aristo** değindi. Bu, **MÖ 4. yüzyılda** oldu.',
          'Bu bir **objektifsiz fotoğraftır**. Objektif yerine **0,25 ile 1 mm** arası bir delik vardır.',
          'Işık geçirmeyen her kapalı yer olabilir. Bir kibrit kutusu da olur, bir karavan da.'],
      q: 'Camera Obscura’yı kim icat etti?', a: 'Leonardo da Vinci (16. yüzyıl)',
      h: 'Obscura = karanlık. Aristo FARK etti, Da Vinci YAPTI.' },
    { id: '9-niepce', e: '📷', t: 'İlk fotoğraf', p: 4,
      s: ['**Thomas Wedgwood** 1800’lerde bir şey düşündü.',
          'Camera Obscura’nın içine **ışığa duyarlı malzeme** koymak istedi.',
          'Bunu gerçekleştiren kişi Fransız **Niepce** oldu.',
          'Niepce ilk fotoğrafı **1826**’da çekti.'],
      q: 'İlk fotoğrafı 1826’da kim çekti?', a: 'Fransız Niepce',
      h: 'W düşündü, N yaptı: Wedgwood, sonra Niepce. 1826 = “18’de 26 sene sonra”.' },
    { id: '9-1895', e: '🎞️', t: '1895: sinema doğuyor', p: 4,
      s: ['Sinema **1895**’te aynı anda iki yerde doğdu.',
          '**Fransa**’da **Lumière Kardeşler** vardı. ABD’de ise Edison’un laboratuvarı vardı.',
          'Sinema, içerik sorunuyla karşılaşan **ilk elektrikli medyadır**.',
          'Sinema **kültürel sanayinin** bir parçasıdır. Hem bir sanayi gibi örgütlenmeli, hem de seyircinin zevkini izlemelidir.',
          'Haber filmleri ve **belgeseller** bir soruyu ortaya koyar: Görüntü gerçeği gösterir mi?'],
      q: 'Sinema 1895’te hangi iki yerde aynı anda doğdu?', a: 'Fransa’da Lumière Kardeşler, ABD’de Edison’un laboratuvarı',
      h: 'Lumière = ışık (Fransızca). 1895: Işık Fransa’da, Edison Amerika’da.' },
    { id: '9-fener', e: '🔦', t: 'Büyülü fenerler ve Roget', p: 4,
      s: ['Hareketli resmi perdeye yansıtma isteği **en az üç yüzyıl** eskidir.',
          '**17. yüzyılın ortasında** **büyülü fenerler** vardı. Bunlar ilkel slayt makineleriydi.',
          '**Peter Mark Roget** 19. yüzyılın başında **görme sürerliliği** ilkesini ciddi biçimde ele aldı.',
          'Görme sürerliliği, görüntünün gözde kısa süre kalmasıdır.',
          '**Reynaud**’nun **praksinoskobu** gibi araçlar kırılgandı. Bu yüzden oyuncak düzeyinde kaldılar.'],
      q: 'Görme sürerliliği ilkesini ciddi biçimde ele alan kimdir?', a: 'Peter Mark Roget',
      h: 'Roget = “Retina Görür”. Reynaud’nunki oyuncak.' },
    { id: '9-marey', e: '🐎', t: 'Marey ve Muybridge', p: 4,
      s: ['1870 ve 1880’lerde bilim insanları fotoğrafa yöneldi.',
          'Amaçları **hayvan ve insan hareketini** incelemekti.',
          'İki önemli isim vardı: Fransız **Etienne Jules Marey** ve **Eadweard Muybridge**. Muybridge ABD’de yaşayan bir İngilizdi.',
          'Bu iki kişi **proto-sinema** araçları yaptı. Yani sinemanın ilk öncülerini yaptılar.',
          'Edison ve diğer mucitlerin amacı farklıydı. Onlar **kâr getiren ticari eğlence** istiyordu.'],
      q: 'Hareket incelemeleriyle proto-sinema araçları yapan iki bilim insanı kimdir?', a: 'Etienne Jules Marey ve Eadweard Muybridge',
      h: 'M-M: Marey ve Muybridge bilim için; Edison para için.' },
    { id: '9-dickson', e: '🔭', t: 'Kinetograf ve kinetoskop', p: 4,
      s: ['İlk kamerayı ve ilk gösterim makinesini **W. K. L. Dickson** yaptı. Dickson, **Edison’un yardımcısıydı**.',
          'Kameranın adı **kinetograf** idi. 1892’de yapıldı. Gösterim makinesinin adı **kinetoskop** idi. 1893’te yapıldı.',
          'Kinetoskop 1893 yazında **Chicago Columbian Fuarı**’nda sergilendi.',
          'Kinetoskopta bir dikiz deliği vardı. Bu yüzden **aynı anda tek kişi** izleyebiliyordu.',
          'Bir **peni** ya da **nikel** atılırdı. Nikel 5 sent demektir. Gösteri 35 mm, siyah-beyaz ve kısaydı.',
          'İlk filmler **15 metre** uzunluktaydı. Yaklaşık **15 saniye** sürüyordu.'],
      q: 'Kinetograf ve kinetoskopu kim yarattı?', a: 'Edison’un yardımcısı W. K. L. Dickson',
      h: 'Kineto-GRAF = yazar (kamera), kineto-SKOP = bakar (gösterim). Hepsi tek kişilik.' },
    { id: '9-blackmaria', e: '🏚️', t: 'Black Maria: ilk stüdyo', p: 4,
      s: ['Dünyanın ilk film stüdyosunun adı **Black Maria** idi.',
          'Bu stüdyo **New Jersey**’deydi.',
          '**Katranlı kâğıttan** yapılmış bir barakaydı.',
          'İçinde **sabit bir kamera** vardı.'],
      q: 'Dünyanın ilk film stüdyosunun adı nedir?', a: 'Black Maria (New Jersey)',
      h: 'Black = siyah: katranlı kâğıt kapkara.' },
    { id: '9-projektor', e: '📽️', t: 'Projektörün yarışı', p: 4,
      s: ['**Francis Jenkins** ve **Thomas Armat** Washington’da projektörün temel ilkesini buldu.',
          'İlke şuydu: Film bir süre **durur**. Kare geçerken **ışık** verilir.',
          '**William Paul** 1896 başında Londra’da **animatografı** sundu.',
          '**Lumière kardeşler** 1895 sonunda Paris’te **sinematografı** sundu.',
          'Sinematograf üç işi birden yapıyordu: kamera, projektör ve banyo.',
          '**Dickson** ve **Herman Casler** 1896’da biografı yaptı. Bu, dönemin en iyi projektörüydü.'],
      q: 'Kamera, projektör ve banyoyu birleştiren sinematografı kim sergiledi?', a: 'Auguste ve Louis Lumière (1895 sonu, Paris)',
      h: 'Animato-Paul, Sinemato-Lumière, Bio-Dickson.' },
    { id: '9-patent', e: '📜', t: 'Salonlar ve Patent Şirketi', p: 5,
      s: ['Filmler önce **gezici gösterilerde** ve oyun salonlarında gösterildi.',
          'Sonra **eğlence salonlarında** gösterildi.',
          '**Motion Picture Patents Company** kuruldu. Bu şirket ekipman ve üretim için yalnızca **on lisans** verdi.',
          'Şirket **General Film Exchange** ile lisanslı gösterimcilere film dağıttı.',
          'Gösterimci bunun için **haftada 2 dolar** öderdi.'],
      q: 'Lisanslı gösterimciler General Film Exchange’e haftada ne kadar öderdi?', a: '2 dolar',
      h: 'Patent Şirketi: 10 lisans, haftada 2 dolar.' },
    { id: '9-buyume', e: '📈', t: '1905-1918: izleyici patlaması', p: 5,
      s: ['1905-1918 arasında izleyici sayısı iki sebeple büyüdü.',
          '**Birinci sebep** **konulu filmdir**. Filmler artık bir-iki dakikadan uzundu.',
          'Tek makaralı western, komedi ve melodramlar **10-15 dakika** sürüyordu.',
          '**İkinci sebep** **nikelodeonlardır**. Bunlar sadece film gösteren salonlardı.',
          'İlk sürekli gösterim salonları **1896**’da New Orleans ve Chicago’da açıldı.',
          '1902’de **Thomas Tally** Los Angeles’ta **Electric Theater**’ı açtı. Giriş 10 sentti. Kadınlara ve çocuklara açıktı.'],
      q: '1905-1918 arasında izleyiciyi büyüten iki etken nedir?', a: 'Konulu filmin ortaya çıkışı ve nikelodeonlar',
      h: 'K-N: Konu + Nikelodeon (nikel = 5 sent).' },
    { id: '9-chaplin', e: '🎩', t: 'Müzikhol ve Chaplin', p: 5,
      s: ['Sinema konularını ve sanatçılarını önce **müzikholden** aldı.',
          '**Pandomim** de sessiz sinemaya çok iyi uydu. Pandomim, sözsüz oyunculuktur.',
          '**Charlie Chaplin** bir müzikhol ailesinden geliyordu.',
          'Chaplin **sesli filme tam uyum sağlayamadı**.',
          'Chaplin’i **1910**’da New York’ta **Mack Sennett** keşfetti.',
          'Sennett o sırada Biograph şirketinde **Griffith**’in yanında figürandı.'],
      q: 'Charlie Chaplin’i kim keşfetti?', a: 'Mack Sennett (1910, New York)',
      h: 'Chaplin’i Sennett seçti: S-S. Sessiz yıldız, seste zorlandı.' },
    { id: '9-anlati', e: '📖', t: 'Yazıdan beslenen sinema', p: 5,
      s: ['Sinema her zaman **yazıdan** beslendi. **Roman**, dizi ve tiyatro ona kaynak oldu.',
          'Böylece **denenmiş bir repertuar** buldu. Yani başarısı bilinen hikâyeler buldu. Hazır bir izleyici kitlesi de buldu.',
          'İlk filmler **orta planda** ve zayıf alan derinliğiyle çekiliyordu. Buna **tablo estetiği** denir.',
          'İlk **hareketli kamera** çekimi **Venedik’te bir gondolda** yapıldı.',
          'Sonra **montaj** sinema anlatımının bir parçası oldu.'],
      q: 'İlk hareketli kamera çekimi nerede yapıldı?', a: 'Venedik’te bir gondol üzerinde',
      h: 'Gondol sallanır, kamera ilk kez hareket etti.' },
    { id: '9-star', e: '⭐', t: 'Star system', p: 6,
      s: ['Sahnenin bazı büyük oyuncuları sinemaya **uyum sağlayamadı**.',
          'Sahnede sönük olan bazı oyuncular ise **filmde çok çekici** göründü.',
          '**Star system**, yani yıldız sistemi, Hollywood’da **1920’lerde** doğdu.',
          'İzleyici kendini yıldızla **özdeşleştirebiliyordu**. Yani kendini onun yerine koyabiliyordu.',
          'Yıldızlar **stüdyolar sisteminin** kalbindeydi.',
          'Keystone şirketi, Chaplin’in yeniliklerini **montajda kesip attı**.'],
      q: 'Hollywood’da star system hangi yıllarda ortaya çıktı?', a: '1920’lerde',
      h: 'Yıldız (star) 20’lerde parladı.' },
    { id: '9-klasik', e: '🏛️', t: 'Klasik Hollywood tarzı', p: 6,
      s: ['Klasik Hollywood tarzı üç şeyi öne çıkarır: **devamlılık**, **gerçekçilik** ve anlaşılırlık.',
          'Bu tarz, **19. yüzyıl tiyatrosunun** yazım yöntemlerine çok şey borçludur.',
          'Anlatıcının araya girmesini kaldırır. Yazar sadece **başta ve sonda** görünür.',
          '**Flash-back**, yani geriye dönüş, çok **seyrek** kullanılır.',
          'Bu tarz, ticari amaçla üretilen bir **popüler eğlencedir**.'],
      q: 'Klasik Hollywood tarzı hangi üç şeyi öne çıkarır?', a: 'Anlatının devamlılığı, temsilin gerçekçiliği ve anlaşılırlık',
      h: 'D-G-A: “Dümdüz Gerçek Anlaşılır” film.' },
    { id: '9-ekonomi', e: '💰', t: 'Sinemanın ekonomisi', p: 6,
      s: ['1914’ten sonra iki değişim oldu. Merkez **Avrupa’dan ABD’ye** geçti. Önem de teknikten **gösteri salonlarına** geçti.',
          '1914’ten önce en iyi filmler **İtalyan ve Fransız** filmleriydi. Ama savaş bu ülkeleri vurdu.',
          'Savaş bitmeden ABD, dünyadaki filmlerin **yüzde 85**’ini üretiyordu. ABD’deki filmlerin ise **yüzde 98**’ini üretiyordu.',
          'Hollywood **1920-1940** arasında sinemanın merkeziydi.',
          '**Louis B. Mayer**, Warner Kardeşler ve William Fox önce dağıtımcıydı. Sonra yapımcı oldular. Mayer’in şirketi **MGM** idi.',
          '**MGM** ve **Paramount**, Publix ve Loew zincirleriyle yüzlerce salonu da yönetti.'],
      q: 'Savaş bitmeden ABD dünyada gösterilen filmlerin yüzde kaçını üretiyordu?', a: '%85 (ABD’dekilerin %98’i)',
      h: '85 dünya, 98 ev. MGM = Mayer’in Görkemli Markası.' },
    { id: '9-endustri', e: '🏭', t: 'İlk kültür endüstrisi', p: 6,
      s: ['Sinema 20. yüzyılın **ilk kültür endüstrisi** olarak örgütlendi.',
          'Üretim, dağıtım ve tüketim vardı. Bu bir **kapitalist şemadır**.',
          'Sinema küçük girişimcilikten **büyük tekellere** geçti. Tekel, pazarı tek başına tutan büyük şirkettir.',
          'Sinema aynı zamanda bir **sanattır**.',
          'Hollywood, **20. yüzyıl Amerika’sının aynasıdır**.',
          'Sesin filme düzenli olarak eklenmesi de Hollywood’da yapıldı.'],
      q: 'Sinema 20. yüzyılda hangi alanın ilki olarak örgütlendi?', a: 'Kültür endüstrilerinin',
      h: 'Sinema = sanat + sanayi: “San-San”.' },
    { id: '9-sansur', e: '✂️', t: 'Sansür ve ABD', p: 7,
      s: ['1914’ten önce sinema ucuz bir eğlenceydi. İzleyiciler elit değildi. Yetişkin, şehirli ve **göçmen** halktı.',
          'Komik filmler **kaba ve utanmazdı**. Bu yüzden ilk sansürcülerin dikkatini çekti.',
          '**Ahlak grupları** ve **aile birlikleri** endişelendi. Çünkü çocuklar da filmlere kolayca ulaşıyordu.',
          'Asıl endişe şuydu: Sinema **popüler kültürün** değerlerini taşıyordu.',
          'Sonra sektör **otodisiplini** seçti. Yani kendini kendisi denetledi. Bunun için **eski bir yüksek memur** çalıştırdı.',
          '**1929 buhranı** Amerikalıları geleneksel değerlere döndürdü.'],
      q: 'ABD’de sinema sektörü sansür tehdidine karşı ne yaptı?', a: 'Otodisiplini seçti ve eski bir yüksek memur çalıştırdı',
      h: 'Dış sansür gelmesin diye “kendi makasımız kendi elimizde”.' },
    { id: '9-avrupa', e: '⛪', t: 'Avrupa’da sansür', p: 7,
      s: ['Hollywood filmlerle birlikte **Amerikan ahlakını** da dışarıya sattı. Araba ve müzik zevkini de sattı.',
          '**İngiltere**’de 1912’de bir sansür kurulu kuruldu: **British Board of Film Censors**.',
          'Bu kurul **43 kurallık** bir liste hazırladı.',
          'Latin ülkelerinde **Katolik Kilisesi** bir liste yaptı. Bu listede tavsiye edilen ve yasaklanan filmler vardı.',
          'Kilise, hayır kurumlarının gösterileriyle film izlemenin **yayılmasına da** yardım etti.'],
      q: 'İngiltere’de 1912’de kurulan film sansür kurulu kaç kurallık liste hazırladı?', a: '43',
      h: '1912 + 43 kural: “On iki’de kurul, kırk üç kural”.' }
  ],
  timeline: [
    [-121, 'MÖ 121', 'İmparator Wu için gölge oyunu'],
    [1345, '1345', 'İbni Batuta Cava’da'],
    [1550, '16. yüzyıl', 'Da Vinci Camera Obscura'],
    [1826, '1826', 'Niepce ilk fotoğraf'],
    [1892, '1892', 'Dickson kinetograf'],
    [1893, '1893', 'Kinetoskop, Chicago fuarı'],
    [1895, '1895', 'Lumière ve Edison: sinema doğdu'],
    [1896, '1896', 'Biograf; ilk sürekli gösterim salonları'],
    [1902, '1902', 'Electric Theater, Los Angeles'],
    [1910, '1910', 'Sennett Chaplin’i keşfetti'],
    [1912, '1912', 'British Board of Film Censors'],
    [1914, '1914', 'Merkez Avrupa’dan ABD’ye kaydı'],
    [1929, '1929', 'Buhran, geleneksel değerlere dönüş'],
  ],
  pairs: [
    ['Leonardo da Vinci', 'Camera Obscura'], ['Niepce', 'İlk fotoğraf 1826'], ['Dickson', 'Kinetograf'],
    ['Lumière kardeşler', 'Sinematograf'], ['William Paul', 'Animatograf'], ['Black Maria', 'İlk film stüdyosu'],
    ['Thomas Tally', 'Electric Theater'], ['Mack Sennett', 'Chaplin’i keşfetti'], ['İbni Batuta', 'Cava gölge oyunu'],
    ['Roget', 'Görme sürerliliği'],
  ],
};

export const rows = `
9|3|Gölge oyunu|Sinemadan önce insanların benimsediği iki eğlence aracı hangisidir?|Tiyatro ve gölge oyunu|Radyo ve gazete|Opera ve sirk|Fotoğraf ve resim|Tiyatro Yunan kökenlidir; gölge oyununun kökeni ise tartışmalıdır.
9|3|Gölge oyunu|Gölge oyununun kökeni hakkında daha güçlü görüş hangisidir?|Asya’dan Batı’ya yayıldığı|Batı’dan Asya’ya taşındığı|Orta Avrupa’da gelişip Doğu Akdeniz’e yayıldığı|Sadece Avrupa limanlarında bağımsız geliştiği|Asya’nın zengin gölge oyunu geleneği bu görüşü güçlendirir.|Kuzey Afrika’da doğup Orta Asya’ya taşındığı
9|3|Gölge oyunu|Rivayete göre ilk gölge oyunu hangi ülkede ortaya çıktı?|Çin|Hindistan|Endonezya|Japonya|İmparator Wu için MÖ 121’de yapıldığı anlatılır.|Kore
9|3|Gölge oyunu|İmparator Wu’ya ölen karısının hayalini perdede gösteren kişi kimdir?|Şav-Wöng|Konfüçyüs|Mo Ti|Liu An|Şav-Wöng perdeye bir kadının gölgesini düşürdü.|Zhang Heng
9|3|Gölge oyunu|İslam dünyasında gölge oyununa verilen adlardan biri hangisidir?|Hayâl-i zıll|Avvisi|Meddah|Orta oyunu|Hayâl-i zıll gölge hayali demektir.
9|3|Gölge oyunu|Tasavvufçular gölge oyunundaki perdeyi neye benzetmiştir?|Evrene|Güneşe|Gölgelerin kaynağı olan insana|Sahneyi aydınlatan ışığa|Görünmeyen oynatıcı, görünmeyen yaratıcıya benzetildi.|Oyunu yöneten hayalîye
9|3|Gölge oyunu|1345’te Cava’ya uğrayıp oradaki gölge oyununu Arap ve Türk oyununa benzeten kimdir?|İbni Batuta|Marco Polo|Evliya Çelebi|İbni Haldun|Her ikisinde beyaz perde, yağ kandili ve deriden görüntüler vardı.|Ma Huan
9|3|Retina|Sessiz sinemada saniyede kaç kare yansıtılırdı?|16|12|18|20|Sesli sinemada ise saniyede 24 kare yansıtılır.|24
9|3|Retina|Sesli sinemada saniyede kaç kare yansıtılır?|24|16|20|25|Sessiz sinemada 16, sesli sinemada 24 kare.|30
9|3|Retina|Saniyede kaçtan fazla resim art arda gösterilince hareket izlenimi oluşur?|10|6|8|12|Sinemanın temeli, retinanın 10’dan fazla resmi hareket olarak algılamasıdır.|16
9|3|Camera Obscura|Camera Obscura’yı kim icat etti?|Leonardo da Vinci|Aristo|Niepce|Edison|16. yüzyılda Rönesans döneminde Da Vinci icat etti.
9|3|Camera Obscura|Camera Obscura olayına ilk kez kim değindi?|Aristo (MÖ 4. yüzyıl)|Leonardo da Vinci|Platon|Galileo|Aristo değindi, sonra resim yapımında kullanıldı.
9|3|Camera Obscura|Camera Obscura’da dışarıdaki görüntü karşı duvarda nasıl oluşur?|Baş aşağı|Baş yukarı ve aynı yönde|Yatayda ters fakat dikeyde aynı yönde|Sağa doğru 90 derece dönmüş|Küçük delikten geçen ışık görüntüyü ters düşürür.|Arka yüzeyde değil, delikle aynı yüzeyde
9|3|Camera Obscura|Camera Obscura’da objektifin yerini ne alır?|0,25-1 mm çapında bir delik|0,05–0,1 mm çapında iğne deliği|2–4 mm çapında karşılıklı iki delik|3–5 mm çapında saydam pencere|Bu yüzden ona objektifsiz fotoğraf denir.|5–10 mm çapında mercek yuvası
9|4|Fotoğraf|Camera Obscura’ya ışığa duyarlı malzeme koymayı ilk kim düşündü?|Thomas Wedgwood|Niepce|Daguerre|Edison|Wedgwood düşündü, Niepce gerçekleştirdi.
9|4|Fotoğraf|İlk fotoğraf hangi yıl çekildi?|1826|1822|1824|1828|Fransız Niepce ilk fotoğrafı 1826’da çekti.|1830
9|4|Sinemanın doğuşu|Sinema 1895’te Fransa’da kimlerle doğdu?|Lumière Kardeşler|Warner Kardeşler|Wright Kardeşler|Edison ve Dickson|Aynı yıl ABD’de Edison’un laboratuvarında da doğdu.
9|4|Sinemanın doğuşu|Gelişimi boyunca içerik sorunuyla yüzleşen ilk elektrikli medya hangisidir?|Sinema|Telgraf|Radyo|Telefon|Sinema kültürel sanayinin bir parçası olarak içerik üretmek zorundaydı.
9|4|Ön sinema|Reynaud’nun praksinoskobu gibi araçlar neden oyuncak düzeyinde kaldı?|Kırılgan ve kullanışsız oldukları için|Çok pahalı oldukları için|Yasaklandıkları için|Renkli olmadıkları için|Retina sürekliliğine dayanıyorlardı ama kırılgandılar.
9|4|Ön sinema|17. yüzyıl ortasında tasarlanan ilkel slayt projektörlerine ne denir?|Büyülü fenerler|Kinetoskop|Biograf|Praksinoskop|Hareketli resim yansıtma rüyası en az üç yüzyıl eskidir.
9|4|Ön sinema|Hayvan ve insan hareketini fotoğrafla inceleyen iki bilim insanı kimdir?|Marey ve Muybridge|Edison ve Dickson|Lumière ve Paul|Roget ve Reynaud|Bu ikisi proto-sinema araçları yarattı.
9|4|Ön sinema|Edison gibi mucitlerin hareketli resme ilgisinin asıl nedeni neydi?|Kâr getiren ticari eğlence|Bilimsel hareket araştırması|Askerî keşif|Dinî eğitim|Marey ve Muybridge bilim için, mucitler kâr için çalıştı.
9|4|Kinetoskop|İlk hareketli resim kamerası olan kinetografı kim yarattı?|W. K. L. Dickson|Thomas Edison|Louis Lumière|William Paul|Onur, Edison’un yardımcısı Dickson’a aittir.
9|4|Kinetoskop|Kinetoskopun bir özelliği hangisidir?|Aynı anda yalnızca bir kişiye hizmet verirdi|Yüzlerce kişiye perdede gösterirdi|Sesli filmler oynatırdı|Renkli görüntü verirdi|Dikiz deliğinden tek kişi izleyebiliyordu.
9|4|Kinetoskop|Kinetoskop ilk kez nerede sergilendi?|Chicago’daki Columbian Fuarı (1893)|Paris Dünya Fuarı|Londra Kristal Saray|New York Metropolitan|1893 yazında Chicago’da sergilendi.
9|4|Kinetoskop|Dickson-Edison kinetografıyla çekilen ilk filmler yaklaşık ne kadar sürerdi?|15 saniye|15 dakika|1 saat|2 dakika|Filmler 15 metre uzunluğunda ve yaklaşık 15 saniyeydi.
9|4|Kinetoskop|Dünyanın ilk film stüdyosu hangisidir?|Black Maria|Keystone|Biograph|Orange Stüdyoları|New Jersey’de katranlı kâğıttan bir barakaydı.
9|4|Projektör|Projektörün temel ilkesini kimler keşfetti?|Francis Jenkins ve Thomas Armat|Lumière kardeşler|Marey ve Muybridge|Dickson ve Casler|Film durur, kare geçişinden sonra aydınlatılır.
9|4|Projektör|William Paul 1896’da Londra’da hangi projektörü sergiledi?|Animatograf|Sinematograf|Biograf|Kinetoskop|Paul animatografı, Lumière’ler sinematografı sergiledi.
9|4|Projektör|Lumière kardeşlerin sinematografı neyin birleşimiydi?|Kamera, projektör ve banyo ilacı|Radyo ve kamera|Telefon ve projektör|Fener ve ayna|1895 sonunda Paris’te sergilendi.
9|4|Projektör|1896’da döneminin en üstün projektörü olan biografı kimler geliştirdi?|Dickson ve Herman Casler|Edison ve Tally|Jenkins ve Armat|Mayer ve Fox|American Mutoscope and Biograph Company’nin temelini attılar.
9|5|Gösterim|Motion Picture Patents Company kaç lisans sunuyordu?|On|Bir|Yüz|Elli|Yalnızca on lisans verdi.
9|5|Gösterim|1905-1918 arasında izleyiciyi büyüten ilk etken nedir?|Konulu filmin ortaya çıkışı|Sesli film|Renkli film|Televizyon|Konulu film sinemayı bir-iki dakikalık sınırdan kurtardı.
9|5|Gösterim|Sadece hareketli resim gösterimine ayrılmış salonlara ne denir?|Nikelodeon|Müzikhol|Vodvil|Burlesk|Nikelodeonlar filmleri kendi başına eğlence kaynağı yaptı.
9|5|Gösterim|1902’de Los Angeles’ta “Electric Theater”ı kim açtı?|Thomas Tally|Thomas Edison|Mack Sennett|William Fox|10 sent karşılığında kadınlar ve çocuklar için sinema sundu.
9|5|Gösterim|Tek makaralı western ve komediler ortalama ne kadar sürerdi?|10-15 dakika|1-2 dakika|1 saat|3 saat|Birinci Dünya Savaşı sıralarında yerlerini uzun metraj aldı.
9|5|Gelişim|Sinema başlangıçta temalarını ve sanatçılarını nereden aldı?|Müzikholden|Operadan|Radyodan|Gazeteden|Pandomim de sessiz sinemaya iyi uydu.
9|5|Gelişim|Charlie Chaplin’i 1910’da New York’ta keşfeden kimdir?|Mack Sennett|Griffith|Edison|Louis B. Mayer|Sennett o dönem Biograph’ta Griffith için figürandı.
9|5|Gelişim|Charlie Chaplin hangi geçişe tam uyum sağlayamadı?|Seslendirmeye (sesli filme)|Renkli filme|Televizyona|Uzun metraja|Müzikhol kökenli Chaplin sessiz sinemanın ustasıydı.
9|5|Gelişim|İlk hareketli kamera çekimi nerede yapıldı?|Venedik’te bir gondolda|Paris’te bir trende|New York’ta bir otomobilde|Londra’da bir balonda|1905 öncesi küçük dramatik anlatılarda gizlice kullanıldı.
9|6|Gelişim|Hollywood’da star system ne zaman ortaya çıktı?|1920’lerde|1895’te|1940’larda|1960’larda|Yıldızlar stüdyolar sisteminin kalbindeydi.
9|6|Gelişim|Chaplin’in yeniliklerini montajda kesip atan firma hangisidir?|Keystone|MGM|Paramount|Biograph|Keystone komedileri kendi kalıbına sokmak istiyordu.
9|6|Hollywood|Klasik Hollywood tarzı neyi öne çıkarır?|Devamlılık, gerçekçilik ve anlaşılırlık|Deneysellik ve soyutluk|Sık flash-back kullanımı|Anlatıcının sürekli araya girmesi|Flash-back çok seyrek ve özenle kullanılır.
9|6|Hollywood|Klasik Hollywood tarzı hangi geleneğe çok şey borçludur?|19. yüzyıl tiyatrosunun yazım süreçlerine|Gölge oyununa|Antik Yunan heykeline|Radyo tiyatrosuna|Senaristlere yönelik tiyatro el kitapları da esin verdi.
9|6|Ekonomi|1914 öncesinde en iyi filmler hangi ülkelerindi?|İtalya ve Fransa|ABD ve İngiltere|Almanya ve Rusya|Japonya ve Çin|1914 savaşı bu filmlerin seyircisini büyük ölçüde azalttı.
9|6|Ekonomi|Savaşın sonundan önce ABD dünyada gösterilen filmlerin yüzde kaçını üretiyordu?|%85|%50|%98|%25|ABD’de gösterilenlerin ise %98’ini üretiyordu.
9|6|Ekonomi|MGM’in kurucusu kimdir?|Louis B. Mayer|William Fox|Thomas Tally|Mack Sennett|Mayer, Warner Kardeşler ve Fox dağıtımdan yapımcılığa geçti.
9|6|Ekonomi|1920’lerde yatay açıdan en iyi entegre olmuş iki şirket hangisidir?|MGM ve Paramount|Fox ve Warner|Biograph ve Keystone|RCA ve NBC|Publix ve Loew zincirleriyle yüzlerce salonu kontrol ettiler.
9|6|Ekonomi|Sinema 20. yüzyılda neyin ilki olarak örgütlendi?|Kültür endüstrilerinin|Kamu yayıncılığının|Sosyal medyanın|Haber ajanslarının|Üretim, dağıtım ve tüketimi kapitalist şemada birleştirdi.
9|7|Sansür|1914’ten önce sinema hangi kitleye yönelik bir eğlenceydi?|Popüler, şehirli, büyük ölçüde göçmen kitleye|Metropollerdeki küçük ve yüksek gelirli burjuva çevresine|Yalnızca kırsal bölgelerdeki tarım işçilerine|Öncelikle turistik bölgelerdeki uluslararası gezginlere|Müzikhol gibi ucuz bir eğlenceydi.|Düzenli tiyatro aboneliği bulunan seçkin çevrelere
9|7|Sansür|ABD’de ahlak grupları sinemadan en çok neden endişelendi?|Popüler kültürün değer ve biçimlerini taşımasından|Filmlerin çok pahalı olmasından|Sinemanın radyoyu öldürmesinden|Filmlerin çok uzun olmasından|Asıl endişe, sinemanın popüler kültüre araç olmasıydı.
9|7|Sansür|Amerikalıları geleneksel değerlere döndüren olay hangisidir?|1929 buhranı|Birinci Dünya Savaşı|Titanic’in batışı|Sesli filme geçiş|1929 buhranı geleneksel değerlerin yeniden onaylanmasını getirdi.
9|7|Sansür|İngiltere’de 1912’de kurulan film sansür kurulu hangisidir?|British Board of Film Censors|BBC|Printers’ Ink|Motion Picture Patents Company|Kurul 43 kurallık bir liste hazırladı.
9|7|Sansür|Latin ülkelerinde tavsiye edilen ve yasaklanan filmlerin listesini kim yaptı?|Katolik Kilisesi|Devlet radyosu|Hollywood stüdyoları|Üniversiteler|Kilise aynı zamanda hayır kurumlarıyla film izlemeyi de yaydı.
`;
