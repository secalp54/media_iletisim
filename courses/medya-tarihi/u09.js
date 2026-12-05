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
      s: ['Sinemadan önce eğlence: **tiyatro** (Yunan kökenli) ve **gölge oyunu**.',
          'Gölge oyununun kökeni için iki görüş var: **Asya’dan Batı’ya** ya da **Batı’dan Doğu’ya**.',
          'Daha güçlü görüş: **Asya’dan Batı’ya** yayıldı (Hindistan, Cava ya da Çin).',
          'İlk kez **Çin**’de çıktığı söylenir.'],
      q: 'Gölge oyununun yayılışı hakkındaki daha güçlü görüş hangisidir?', a: 'Asya’dan Batı’ya yayıldığı',
      h: 'Gölge, güneş gibi DOĞU’dan doğar, Batı’ya gider.' },
    { id: '9-wu', e: '👑', t: 'İmparator Wu’nun hikâyesi', p: 3,
      s: ['Çin İmparatoru **Wu** (MÖ 140-87) çok sevdiği **karısını kaybetti**.',
          '**Şav-Wöng** adlı biri, perdeye ona benzeyen bir kadının **gölgesini** düşürdü.',
          'Bu gölgeyi ölen kadının **hayali** olarak sundu (**MÖ 121**).'],
      q: 'Rivayete göre ilk gölge oyunu hangi imparator için yapıldı?', a: 'Çin İmparatoru Wu (MÖ 121)',
      h: 'Wu’nun “vuu” diye üzülmesi; Şav-Wöng gölgeyle teselli etti.' },
    { id: '9-hayal', e: '🕌', t: 'İslam dünyasında gölge oyunu', p: 3,
      s: ['İslam dünyasındaki gölge oyununun **Cava**’dan geldiği kabul edilebilir.',
          'Adları: **hayâl-i zıll** (gölge hayali), **zıll-i hayal**, **hayal-i sitare** (perde hayal).',
          'Tasavvufçular perdeyi **evrene** benzetti: görünmeyen oynatıcı = **görünmeyen yaratıcı**.',
          '**İbni Batuta** 1345’te Cava’ya uğradı; Cava oyununu **Arap ve Türk** oyununa benzetti.',
          'Ortak yanlar: **beyaz perde**, **yağ kandili**, **deriden** görüntü, **müzik**, görüntüler **yandan**.'],
      q: 'Cava gölge oyununu Arap ve Türk oyununa benzeten gezgin kimdir?', a: 'İbni Batuta (1345)',
      h: 'Hayal-i zıll: zıll = gölge. Batuta “batıp çıkan” gezgin.' },
    { id: '9-retina', e: '👁️', t: 'Ağtabaka (retina) izlenimi', p: 3,
      s: ['Beyin, gözdeki görüntüyü **kaybolduktan sonra da** kısa süre algılar.',
          'Ardışık görüntüleri **hareket** olarak görürüz.',
          '**Sessiz sinema: saniyede 16 kare**. **Sesli sinema: saniyede 24 kare**.',
          'Saniyede **10’dan fazla** resim art arda gelince hareket izlenimi oluşur.',
          'Fotoğraftan önce de biliniyordu: sayfaları hızla çevrilen **resimli kitaplar**.'],
      q: 'Sessiz ve sesli sinemada saniyede kaç kare gösterilir?', a: 'Sessiz 16, sesli 24',
      h: 'Sessiz = 16 (sus, 1-6), Sesli = 24 (konuş, 2-4). 10’u geçerse hareket.' },
    { id: '9-obscura', e: '📦', t: 'Camera Obscura (Karanlık Kutu)', p: 3,
      s: ['**16. yüzyılda**, Rönesans’ta **Leonardo da Vinci** icat etti.',
          '**Fotoğraf makinelerinin atası**dır.',
          'Bir duvarında küçük delik olan **karanlık oda**; dışarıdaki görüntü karşı duvara **baş aşağı** düşer.',
          'Olaya ilk kez **MÖ 4. yüzyılda Aristo** değindi.',
          '**Objektifsiz fotoğraf**tır: objektif yerine **0,25-1 mm** delik.',
          'Kibrit kutusundan karavana, ışık geçirmeyen her kapalı yer olabilir.'],
      q: 'Camera Obscura’yı kim icat etti?', a: 'Leonardo da Vinci (16. yüzyıl)',
      h: 'Obscura = karanlık. Aristo FARK etti, Da Vinci YAPTI.' },
    { id: '9-niepce', e: '📷', t: 'İlk fotoğraf', p: 4,
      s: ['Camera Obscura’ya **ışığa duyarlı malzeme** koymayı ilk düşünen: **Thomas Wedgwood** (1800’ler).',
          'Bunu gerçekleştiren Fransız **Niepce** oldu.',
          'İlk fotoğrafı **1826**’da çekti.'],
      q: 'İlk fotoğrafı 1826’da kim çekti?', a: 'Fransız Niepce',
      h: 'W düşündü, N yaptı: Wedgwood → Niepce. 1826 = “18’de 26 sene sonra”.' },
    { id: '9-1895', e: '🎞️', t: '1895: sinema doğuyor', p: 4,
      s: ['Sinema **1895**’te aynı anda iki yerde doğdu:',
          '**Fransa**’da **Lumière Kardeşler**, **ABD**’de **Edison**’un laboratuvarı.',
          'İçerik sorunuyla yüzleşen **ilk elektrikli medya**dır.',
          '“**Kültürel sanayi**”nin parçasıdır: hem sanayi gibi örgütlenmeli hem seyircinin zevkini izlemeli.',
          'Filme alınmış haber ve **belgesellerde** “görüntü ve gerçeklik” sorununu ortaya koyar.'],
      q: 'Sinema 1895’te hangi iki yerde aynı anda doğdu?', a: 'Fransa’da Lumière Kardeşler, ABD’de Edison’un laboratuvarı',
      h: 'Lumière = ışık (Fransızca). 1895: Işık Fransa’da, Edison Amerika’da.' },
    { id: '9-fener', e: '🔦', t: 'Büyülü fenerler ve Roget', p: 4,
      s: ['Hareketli resmi perdeye yansıtma rüyası **en az üç yüzyıl** eskidir.',
          '**17. yüzyıl ortası**: “**büyülü fenerler**” (ilkel slayt projektörü).',
          '**Peter Mark Roget**: **görme sürerliliği** ilkesini ciddi biçimde ele aldı (19. yy başı).',
          '**Reynaud**’nun **praksinoskobu** gibi araçlar kırılgandı, **oyuncak** düzeyinde kaldı.'],
      q: 'Görme sürerliliği ilkesini ciddi biçimde ele alan kimdir?', a: 'Peter Mark Roget',
      h: 'Roget = “Retina Görür”. Reynaud’nunki oyuncak.' },
    { id: '9-marey', e: '🐎', t: 'Marey ve Muybridge', p: 4,
      s: ['1870-1880’lerde bilim insanları **hayvan ve insan hareketini** incelemek için fotoğrafa yöneldi.',
          '**Etienne Jules Marey** (Fransa) ve **Eadweard Muybridge** (ABD’de yaşayan İngiliz).',
          'Bunlar **proto-sinema** araçları yaptı.',
          'Edison ve diğer mucitlerin amacı ise farklıydı: **kâr getiren ticari eğlence**.'],
      q: 'Hareket incelemeleriyle proto-sinema araçları yapan iki bilim insanı kimdir?', a: 'Etienne Jules Marey ve Eadweard Muybridge',
      h: 'M-M: Marey ve Muybridge bilim için; Edison para için.' },
    { id: '9-dickson', e: '🔭', t: 'Kinetograf ve kinetoskop', p: 4,
      s: ['İlk kamera (**kinetograf**) ve gösterim makinesi (**kinetoskop**): **Edison’un yardımcısı W. K. L. Dickson**.',
          '**1892** kamera, **1893** dikiz delikli kinetoskop.',
          '1893 yazı **Chicago Columbian Fuarı**’nda sergilendi; **aynı anda tek kişi** izleyebiliyordu.',
          'Bir **peni** ya da **nikel** (5 sent) atılırdı; **35 mm** siyah-beyaz kısa gösteri.',
          'İlk filmler **15 metre**, yaklaşık **15 saniye**.'],
      q: 'Kinetograf ve kinetoskopu kim yarattı?', a: 'Edison’un yardımcısı W. K. L. Dickson',
      h: 'Kineto-GRAF = yazar (kamera), kineto-SKOP = bakar (gösterim). Hepsi tek kişilik.' },
    { id: '9-blackmaria', e: '🏚️', t: 'Black Maria: ilk stüdyo', p: 4,
      s: ['Dünyanın ilk film stüdyosu: **New Jersey**’deki **Black Maria**.',
          '**Katranlı kâğıttan** bir baraka ve içinde **sabit bir kamera**.'],
      q: 'Dünyanın ilk film stüdyosunun adı nedir?', a: 'Black Maria (New Jersey)',
      h: 'Black = siyah: katranlı kâğıt kapkara.' },
    { id: '9-projektor', e: '📽️', t: 'Projektörün yarışı', p: 4,
      s: ['**Francis Jenkins ve Thomas Armat** (Washington): projektörün temel ilkesini buldu.',
          'İlke: film bir süre **durur**, kare geçerken **ışık**.',
          '**William Paul**: 1896 başı Londra’da **animatograf**.',
          '**Lumière kardeşler**: 1895 sonu Paris’te **sinematograf** (kamera + projektör + banyo).',
          '**Dickson ve Herman Casler**: 1896’da dönemin en iyi projektörü **biograf**.'],
      q: 'Kamera, projektör ve banyoyu birleştiren sinematografı kim sergiledi?', a: 'Auguste ve Louis Lumière (1895 sonu, Paris)',
      h: 'Animato-Paul, Sinemato-Lumière, Bio-Dickson.' },
    { id: '9-patent', e: '📜', t: 'Salonlar ve Patent Şirketi', p: 5,
      s: ['Filmler önce **gezici gösterilerde** ve **oyun salonlarında**; sonra **eğlence salonlarında**.',
          '**Motion Picture Patents Company**: ekipman ve üretim için yalnızca **on lisans** verdi.',
          '**General Film Exchange** ile lisanslı gösterimcilere film dağıttı.',
          'Gösterimci **haftada 2 dolar** öderdi.'],
      q: 'Lisanslı gösterimciler General Film Exchange’e haftada ne kadar öderdi?', a: '2 dolar',
      h: 'Patent Şirketi: 10 lisans, haftada 2 dolar.' },
    { id: '9-buyume', e: '📈', t: '1905-1918: izleyici patlaması', p: 5,
      s: ['**Birinci etken:** **konulu film**. Sinema bir-iki dakikadan kurtuldu.',
          'Tek makaralı western, komedi, melodram: **10-15 dakika**.',
          '**İkinci etken:** **nikelodeonlar**: sadece film gösteren salonlar.',
          'İlk sürekli gösterim salonları **1896 New Orleans ve Chicago**.',
          '**1902**: **Thomas Tally**, Los Angeles’ta **10 sentlik** “**Electric Theater**”ı açtı (kadın ve çocuklara).'],
      q: '1905-1918 arasında izleyiciyi büyüten iki etken nedir?', a: 'Konulu filmin ortaya çıkışı ve nikelodeonlar',
      h: 'K-N: Konu + Nikelodeon (nikel = 5 sent).' },
    { id: '9-chaplin', e: '🎩', t: 'Müzikhol ve Chaplin', p: 5,
      s: ['Sinema temalarını ve sanatçılarını önce **müzikholden** aldı.',
          '**Pandomim** de sessiz sinemaya çok iyi uydu.',
          '**Charlie Chaplin** müzikhol ailesinden geliyordu; **sesli filme tam uyum sağlayamadı**.',
          '**1910**’da New York’ta **Mack Sennett** keşfetti.',
          'Sennett o sırada Biograph’ta **Griffith**’in yanında figürandı.'],
      q: 'Charlie Chaplin’i kim keşfetti?', a: 'Mack Sennett (1910, New York)',
      h: 'Chaplin’i Sennett seçti: S-S. Sessiz yıldız, seste zorlandı.' },
    { id: '9-anlati', e: '📖', t: 'Yazıdan beslenen sinema', p: 5,
      s: ['Sinemanın esin kaynağı **her zaman yazı** oldu: **roman, dizi, tiyatro**.',
          'Böylece **denenmiş repertuar** ve hazır izleyici kitlesi buldu.',
          'İlk bantlar **orta planda**, **zayıf alan derinliğiyle** çekiliyordu (“**tablo**” estetiği).',
          'İlk **hareketli kamera**: **Venedik’te bir gondolda**.',
          '**Montaj** sinematografik anlatımın parçası oldu.'],
      q: 'İlk hareketli kamera çekimi nerede yapıldı?', a: 'Venedik’te bir gondol üzerinde',
      h: 'Gondol sallanır → kamera ilk kez hareket etti.' },
    { id: '9-star', e: '⭐', t: 'Star system', p: 6,
      s: ['Sahnenin bazı büyük isimleri sinemaya **uyum sağlayamadı**.',
          'Sahnede sönük ama **pelikülde cazibeli** oyuncular öne çıktı.',
          '**Star system** Hollywood’da **1920’lerde** doğdu.',
          'Yıldızla **özdeşleşmek** kolaydı. Yıldızlar “**stüdyolar sistemi**”nin kalbindeydi.',
          'Keystone, Chaplin’in yeniliklerini **montajda kesip attı**.'],
      q: 'Hollywood’da star system hangi yıllarda ortaya çıktı?', a: '1920’lerde',
      h: 'Yıldız (star) 20’lerde parladı.' },
    { id: '9-klasik', e: '🏛️', t: 'Klasik Hollywood tarzı', p: 6,
      s: ['Öne çıkardığı üç şey: **devamlılık**, **gerçekçilik**, **anlaşılırlık**.',
          '**19. yüzyıl tiyatrosunun** yazım süreçlerine çok şey borçludur.',
          'Anlatıcı girişlerini kaldırır; yazar girişi sadece **başta ve sonda**.',
          '**Flash-back** çok **seyrek** ve özenle kullanılır.',
          'Ticari çerçevede üretilen **popüler eğlence**.'],
      q: 'Klasik Hollywood tarzı hangi üç şeyi öne çıkarır?', a: 'Anlatının devamlılığı, temsilin gerçekçiliği ve anlaşılırlık',
      h: 'D-G-A: “Dümdüz Gerçek Anlaşılır” film.' },
    { id: '9-ekonomi', e: '💰', t: 'Sinemanın ekonomisi', p: 6,
      s: ['**1914** sonrası çifte değişim: **Avrupa → ABD** ve **teknik → gösteri salonları**.',
          '1914 öncesi en iyi filmler **İtalyan ve Fransız**dı. Savaş onları vurdu.',
          'Savaş bitmeden ABD dünyadaki filmlerin **%85**’ini (ABD’dekilerin **%98**’ini) üretiyordu.',
          'Hollywood **1920-1940** arasında merkezdeydi.',
          '**Louis B. Mayer (MGM), Warner Kardeşler, William Fox**: dağıtımdan yapımcılığa geçti.',
          '**MGM** ve **Paramount**: **Publix** ve **Loew** zincirleriyle yüzlerce salonu da kontrol etti.'],
      q: 'Savaş bitmeden ABD dünyada gösterilen filmlerin yüzde kaçını üretiyordu?', a: '%85 (ABD’dekilerin %98’i)',
      h: '85 dünya, 98 ev. MGM = Mayer’in Görkemli Markası.' },
    { id: '9-endustri', e: '🏭', t: 'İlk kültür endüstrisi', p: 6,
      s: ['Sinema, 20. yüzyılın “**kültür endüstrilerinin ilki**” olarak örgütlendi.',
          'Üretim, dağıtım, tüketim: **kapitalist şema**.',
          'Küçük girişimcilikten **büyük tekellere** geçti.',
          'Aynı zamanda **sanat**tır. Hollywood **20. yüzyıl Amerika’sının aynası**dır.',
          '**Sesin** kodlanmış entegrasyonu Hollywood’da yapıldı.'],
      q: 'Sinema 20. yüzyılda hangi alanın ilki olarak örgütlendi?', a: 'Kültür endüstrilerinin',
      h: 'Sinema = sanat + sanayi: “San-San”.' },
    { id: '9-sansur', e: '✂️', t: 'Sansür ve ABD', p: 7,
      s: ['1914’ten önce sinema elit değil, **yetişkin, popüler, şehirli, göçmen** kitlenin ucuz eğlencesiydi.',
          'Komik filmler **kaba ve utanmazdı**: ilk sansürcülerin dikkatini çekti.',
          '**Ahlak grupları ve aile birlikleri**, çocukların da kolayca erişmesinden endişelendi.',
          'Asıl endişe: sinemanın **popüler kültürün** değerlerini taşıması.',
          'İkinci dönemde sektör **otodisiplini** seçti; **eski bir yüksek memur** çalıştırdı.',
          '**1929 buhranı** Amerikalıları geleneksel değerlere döndürdü.'],
      q: 'ABD’de sinema sektörü sansür tehdidine karşı ne yaptı?', a: 'Otodisiplini seçti ve eski bir yüksek memur çalıştırdı',
      h: 'Dış sansür gelmesin diye “kendi makasımız kendi elimizde”.' },
    { id: '9-avrupa', e: '⛪', t: 'Avrupa’da sansür', p: 7,
      s: ['Hollywood filmleriyle **Amerikan ahlakını**, araba ve müzik zevkini de ihraç etti.',
          '**İngiltere 1912**: **British Board of Film Censors** kuruldu.',
          'Bu kurul **43 kurallık** bir liste hazırladı.',
          'Latin ülkelerinde **Katolik Kilisesi** tavsiye edilen ve yasaklanan filmlerin listesini yaptı.',
          'Kilise, hayır kurumlarının seanslarıyla film izlemenin **yayılmasına da** katkı verdi.'],
      q: 'İngiltere’de 1912’de kurulan film sansür kurulu kaç kurallık liste hazırladı?', a: '43',
      h: '1912 + 43 kural: “On iki’de kurul, kırk üç kural”.' },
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
9|3|Gölge oyunu|Gölge oyununun kökeni hakkında daha güçlü görüş hangisidir?|Asya’dan Batı’ya yayıldığı|Batı’dan Doğu’ya yayıldığı|Afrika’da doğduğu|Yunanistan’da doğduğu|Asya’nın zengin gölge oyunu geleneği bu görüşü güçlendirir.
9|3|Gölge oyunu|Rivayete göre ilk gölge oyunu hangi ülkede ortaya çıktı?|Çin|Hindistan|Mısır|Yunanistan|İmparator Wu için MÖ 121’de yapıldığı anlatılır.
9|3|Gölge oyunu|İmparator Wu’ya ölen karısının hayalini perdede gösteren kişi kimdir?|Şav-Wöng|İbni Batuta|Konfüçyüs|Marco Polo|Şav-Wöng perdeye bir kadının gölgesini düşürdü.
9|3|Gölge oyunu|İslam dünyasında gölge oyununa verilen adlardan biri hangisidir?|Hayâl-i zıll|Avvisi|Meddah|Orta oyunu|Hayâl-i zıll gölge hayali demektir.
9|3|Gölge oyunu|Tasavvufçular gölge oyunundaki perdeyi neye benzetmiştir?|Evrene|Denize|İnsan kalbine|Kitaba|Görünmeyen oynatıcı, görünmeyen yaratıcıya benzetildi.
9|3|Gölge oyunu|1345’te Cava’ya uğrayıp oradaki gölge oyununu Arap ve Türk oyununa benzeten kimdir?|İbni Batuta|Evliya Çelebi|Marco Polo|İbni Haldun|Her ikisinde beyaz perde, yağ kandili ve deriden görüntüler vardı.
9|3|Retina|Sessiz sinemada saniyede kaç kare yansıtılırdı?|16|24|10|30|Sesli sinemada ise saniyede 24 kare yansıtılır.
9|3|Retina|Sesli sinemada saniyede kaç kare yansıtılır?|24|16|10|50|Sessiz sinemada 16, sesli sinemada 24 kare.
9|3|Retina|Saniyede kaçtan fazla resim art arda gösterilince hareket izlenimi oluşur?|10|2|50|100|Sinemanın temeli, retinanın 10’dan fazla resmi hareket olarak algılamasıdır.
9|3|Camera Obscura|Camera Obscura’yı kim icat etti?|Leonardo da Vinci|Aristo|Niepce|Edison|16. yüzyılda Rönesans döneminde Da Vinci icat etti.
9|3|Camera Obscura|Camera Obscura olayına ilk kez kim değindi?|Aristo (MÖ 4. yüzyıl)|Leonardo da Vinci|Platon|Galileo|Aristo değindi, sonra resim yapımında kullanıldı.
9|3|Camera Obscura|Camera Obscura’da dışarıdaki görüntü karşı duvarda nasıl oluşur?|Baş aşağı|Renkli ve büyük|Yan yatmış|Hareketli|Küçük delikten geçen ışık görüntüyü ters düşürür.
9|3|Camera Obscura|Camera Obscura’da objektifin yerini ne alır?|0,25-1 mm çapında bir delik|Büyük bir cam mercek|Ayna|Film şeridi|Bu yüzden ona objektifsiz fotoğraf denir.
9|4|Fotoğraf|Camera Obscura’ya ışığa duyarlı malzeme koymayı ilk kim düşündü?|Thomas Wedgwood|Niepce|Daguerre|Edison|Wedgwood düşündü, Niepce gerçekleştirdi.
9|4|Fotoğraf|İlk fotoğraf hangi yıl çekildi?|1826|1895|1800|1760|Fransız Niepce ilk fotoğrafı 1826’da çekti.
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
9|7|Sansür|1914’ten önce sinema hangi kitleye yönelik bir eğlenceydi?|Popüler, şehirli, büyük ölçüde göçmen kitleye|Elitlere|Sadece çocuklara|Sadece din adamlarına|Müzikhol gibi ucuz bir eğlenceydi.
9|7|Sansür|ABD’de ahlak grupları sinemadan en çok neden endişelendi?|Popüler kültürün değer ve biçimlerini taşımasından|Filmlerin çok pahalı olmasından|Sinemanın radyoyu öldürmesinden|Filmlerin çok uzun olmasından|Asıl endişe, sinemanın popüler kültüre araç olmasıydı.
9|7|Sansür|Amerikalıları geleneksel değerlere döndüren olay hangisidir?|1929 buhranı|Birinci Dünya Savaşı|Titanic’in batışı|Sesli filme geçiş|1929 buhranı geleneksel değerlerin yeniden onaylanmasını getirdi.
9|7|Sansür|İngiltere’de 1912’de kurulan film sansür kurulu hangisidir?|British Board of Film Censors|BBC|Printers’ Ink|Motion Picture Patents Company|Kurul 43 kurallık bir liste hazırladı.
9|7|Sansür|Latin ülkelerinde tavsiye edilen ve yasaklanan filmlerin listesini kim yaptı?|Katolik Kilisesi|Devlet radyosu|Hollywood stüdyoları|Üniversiteler|Kilise aynı zamanda hayır kurumlarıyla film izlemeyi de yaydı.
`;
