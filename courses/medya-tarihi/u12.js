// Ünite 12 · Türk Medya Grupları. Kaynak: mediaTarihi/MI107_unite12.pdf ("p" = PDF sayfası).
// Soru satırı: ünite | sayfa | konu | soru | doğru | çeldirici 1 | çeldirici 2 | çeldirici 3 | açıklama

export const unit = {
  n: 12,
  title: 'Türk medya grupları',
  short: 'Holdingler',
  color: '#9A5B13',
  e: '🏢',
  cards: [
    { id: '12-ticari', e: '🏭', t: 'Medya büyük şirkete dönüşüyor', p: 3,
      s: ['Medyanın büyük ticari şirkete dönüşümü **19. yüzyılda** başladı (**Thompson**).',
          'Nedenler: **basım teknikleri**, **kentsel nüfus** artışı, **okuma-yazma** artışı.',
          'Okur artınca **reklam** gazetenin mali temeli oldu.',
          'Bir-iki gazeteli **aile şirketleri** yerini çok gazeteli **büyük örgütlere** bıraktı.'],
      q: 'Medya kurumlarının büyük ticari şirketlere dönüşümü hangi yüzyılda başladı?', a: '19. yüzyılda',
      h: 'Okur artar → reklam artar → sermaye büyür → aile şirketi biter.' },
    { id: '12-gazeteci', e: '✒️', t: 'Gazeteci patron geleneği', p: 3,
      s: ['Türkiye’de **1948’e kadar** patronlar hep **gazetecilikten yetişmiş** kişilerdi.',
          'Patron genellikle gazetenin **başyazarı**ydı.',
          'İstisna: **Sabah**’ın sahibi **Mihran Efendi** (başyazar değildi).',
          'Son örnekler: **Yunus Nadi**, **Ahmet Emin Yalman**, **Falih Rıfkı Atay**, **Sedat Simavi**, Zekeriya ve Sabiha Sertel...'],
      q: 'Türkiye’de 1948’e kadar gazete patronları kimlerdi?', a: 'Gazetecilikten yetişmiş, çoğu zaman başyazar olan kişiler',
      h: '48’e kadar “kalemi olan patron”; sonra “parası olan patron”.' },
    { id: '12-1990', e: '📈', t: '1990’lar: holdingler geliyor', p: 3,
      s: ['**1990’larda** devlet tekeli kırıldı; medya **plansız ve kontrolsüz** büyüdü.',
          'Medya, **medya dışından** gelen büyük sermaye gruplarına geçti.',
          'Gazete, dergi, dağıtım ve TV’ler **holdinglerin** yönetimine girdi.',
          'Bir dönem **Kanal D, Star TV, ATV, Show TV** reklamlarını **bir havuzda** topladı.'],
      q: 'Reklamlarını bir havuzda toplama kararı alan dört kanal hangileridir?', a: 'Kanal D, Star TV, ATV ve Show TV',
      h: 'Havuzdaki dörtlü: “D-S-A-S” = Dört Kanal Aynı Su.' },
    { id: '12-neden', e: '🛡️', t: 'Patronlar medyayı neden tutar?', p: 4,
      s: ['Medya **az kâr** eder, hatta zarar eder. Patronlar yine de bırakmaz.',
          'Neden? **Diğer işlerini** ve içinde çalıştıkları **sistemi** güvenceye almak için.',
          '**1)** Diğer sektörlerinin **reklam aracı**.',
          '**2)** Siyasi erke karşı **baskı aracı**.',
          '**3)** Rakip sektörlerle **mücadele aracı**.',
          '**4)** Kamuoyunu **eğlendirip uyutarak** tepkisiz toplum yaratmak (Tekinalp).'],
      q: 'Tekinalp’e göre patronlar medyayı az kazandırmasına rağmen neden ellerinde tutar?', a: 'Diğer işletmelerini ve içinde çalıştıkları sistemi güvence altına almak için',
      h: 'R-B-M-U: Reklam, Baskı, Mücadele, Uyutma → “Rahat Bir Medya Uyutur”.' },
    { id: '12-2002', e: '📜', t: '2002 yasası ve el değiştirmeler', p: 4,
      s: ['Medya grupları sürekli **el değiştirir**, **şirket evlilikleri** yapar, **taşeron** şirketler kurar.',
          '**2002** radyo-TV yasası patronların isteğine göre düzenlendi.',
          'Patronların **devlet ihalelerine** ve **borsaya** girme yasağı **kaldırıldı**.',
          'Eski yasanın **29. maddesi** hisseleri sınırlıyordu ama gerçek sahiplik bilinmiyordu.',
          'Medyada **rant paylaşımı** 2008’lere kadar sürdü.'],
      q: '2002 yasasıyla medya patronları için hangi yasak kaldırıldı?', a: 'Devlet ihalelerine ve borsaya girme yasağı',
      h: '2002 = patronlara “iki kapı” açıldı: ihale ve borsa.' },
    { id: '12-bilgin', e: '⚖️', t: 'Dinç Bilgin’den 2008’e', p: 4,
      s: ['**Dinç Bilgin**, **Etibank** yolsuzluğu nedeniyle **mahkûm** oldu.',
          'Sabah, ATV, Yeni Asır, Kanal 6 → **Turgay Ciner** ve **M. Emin Karamehmet**’e geçti.',
          '**2006**: 3 grup: **Doğan, Ciner, Karamehmet**.',
          'Ciner şirketleri **TMSF**’ye devredilip satıldı; **Çalık** grubu doğdu.',
          '**2008**: 3 grup: **Doğan, Çalık, Karamehmet**.'],
      q: '2008’de Türkiye’deki üç büyük medya grubu hangileriydi?', a: 'Doğan, Çalık ve Karamehmet',
      h: '2006: D-C-K (Ciner). 2008: D-Ç-K (Çalık). Sadece C, Ç oldu!' },
    { id: '12-dogan', e: '🦅', t: 'Doğan Grubu', p: 4,
      s: ['Medyada **ilk büyük holdingleşme**: **Aydın Doğan**.',
          'Önce taşımacılık, müteahhitlik, otomobil-traktör bayiliği yaptı; **Koç Grubu** destekledi.',
          '**1979**: **Abdi İpekçi** öldürüldü; Milliyet’in sahibi **Ercüment Karacan** basından çekildi.',
          'Herkes Koç’un alacağını sandı; Koçlar **Aydın Doğan**’ı destekledi.',
          '**1979**’da Milliyet’in **%75**’i, **1980**’de **tamamı**.',
          '**2018**’e kadar **89 şirket**; sonra büyük kısmı **Demirören**’e devredildi.'],
      q: 'Türk medyasında ilk büyük holdingleşmeyi kim gerçekleştirdi?', a: 'Aydın Doğan',
      h: 'Doğan, Milliyet’le doğdu: 79’da %75, 80’de %100.' },
    { id: '12-cukurova', e: '🌾', t: 'Çukurova Grubu', p: 5,
      s: ['Kurucular: **Karamehmetzade Hafız Mehmet Bey** ve **Eliyeşil Sadık Paşa** (toprak sahipleri).',
          '**1925**: ilk endüstri işi, **iplik fabrikası**.',
          'Pamukbank (1960), **Yapı Kredi** (1980), İnterbank; sonra **Turkcell**’i kurdu.',
          '**1996 Superonline**; **1997 Akşam** gazetesi; **Güneş** (1 Mart 1997).',
          '**1999**: **Show TV**’nin **%83**’ü (Erol Aksoy’da %17 kaldı). **2001**: **Sky Türk**.',
          '**TMSF** İnterbank’ın **455 milyon dolar** borcu için **12 şirkete** el koydu. Bugün medyada **yok**.'],
      q: 'TMSF, Çukurova Grubu’nun hangi bankanın borcu nedeniyle medya şirketlerine el koydu?', a: 'İnterbank (455 milyon dolar)',
      h: 'Çukurova = pamuk: iplik fabrikası, PAMUKbank. 455 → 12 şirket.' },
    { id: '12-dogus', e: '🌅', t: 'Doğuş Yayın Grubu', p: 6,
      s: ['**1951**’de kuruldu; **sekiz** sektörde çalışır.',
          '**16 Eylül 1993**: Doğan ile **Kanal D** ortaklığı; **1995**’te hisseleri Doğan’a devretti.',
          'En güçlü çıkış: **1999**, **Cavit Çağlar**’dan **NTV**.',
          'Uluslararası: **MSNBC, National Geographic, Condé Nast**.',
          'Kanallar: NTV, **Star TV**, Kral TV. Dergiler: **Vogue, GQ**. İnternet: **Puhutv**.'],
      q: 'Doğuş Grubu NTV’yi kimden satın aldı?', a: 'Cavit Çağlar’dan (1999)',
      h: 'Doğuş ≠ Doğan! Doğuş = NTV + Vogue. “NTV’de Vogue okuyan Doğuş”.' },
    { id: '12-ihlas', e: '📰', t: 'İhlas Yayın Holding', p: 6,
      s: ['Kurucu **Enver Ören**: 1970’te üniversiteyi bırakıp **Hakikat** gazetesini kurdu.',
          'Hakikat sonra **Türkiye Gazetesi** oldu.',
          '**1978 Japonya**: **Asahi Shimbun**’un **abonelik** sistemini inceledi; 80’lerde büyük tiraj.',
          '**1993**: İhlas Haber Ajansı, **TGRT TV** (22 Nisan 1993), TGRT FM.',
          '**10 Temmuz 2003** İhlas Yayın Holding; **2010** halka arz.',
          '**29 Ekim 2004** TGRT Haber; **2006**’da TGRT satıldı (isim hakkı grupta kaldı).'],
      q: 'Enver Ören hangi Japon gazetesinin abonelik sistemini Türkiye Gazetesi’ne uyguladı?', a: 'Asahi Shimbun',
      h: 'Hakikat → Türkiye. Japon’dan abonelik: “Asahi = abone”.' },
    { id: '12-kanal7', e: '7️⃣', t: 'Kanal 7 Medya Grubu', p: 7,
      s: ['**Kanal 7** televizyonu **1994**’te yayına başladı.',
          '1994-2008 sahibi: **Hayat Görsel Yayıncılık A.Ş.**',
          '2008’den sonra **Yeni Dünya İletişim A.Ş.**; ilk yönetim kurulu başkanı **Recai Kutan**.',
          'Bünyesinde: Kanal 7, **Ülke TV**, TVT, Avrupa 7, Radyo 7, **haber7.com**.'],
      q: 'Kanal 7’nin ilk dönem yönetim kurulu başkanı kimdir?', a: 'Recai Kutan',
      h: '7 → Hayat. 94’te başladı. Ülke TV de bu grupta.' },
    { id: '12-turkuvaz', e: '💎', t: 'Turkuvaz Medya Grubu', p: 8,
      s: ['Çalık’ın medya grubu **5 Aralık 2007** TMSF ihalesinde satıldı → **Turkuvaz A.Ş.**',
          'Sahibi: **Cemal Kalyoncu**. **22 şirket**.',
          'Türkiye’nin **en büyük iki** medya kuruluşundan biri.',
          'Gazeteler: **Sabah, Takvim, Fotomaç, Yeni Asır, Daily Sabah**.',
          'TV: **ATV, A Haber, A Spor, Minika**. Dergi: **Forbes Türkiye, Cosmopolitan**. Ayrıca **D&R**.'],
      q: 'Sabah ve ATV hangi medya grubuna aittir?', a: 'Turkuvaz Medya Grubu',
      h: 'Turkuvaz = “A” rengi: ATV, A Haber, A Spor. Sabah da onların.' },
    { id: '12-ciner', e: '📺', t: 'Ciner Yayın Grubu ve Show TV', p: 8,
      s: ['Ciner Grup **1978**’de kuruldu; sahibi **Turgay Ciner**.',
          '**Show TV** 1991’de kuruldu; ilk yayın **1 Mart 1992**, **Paris**’ten.',
          'Show TV, **Magic Box (Interstar)**’dan sonra **ikinci özel kanal**.',
          '**1994**’te merkezini **İstanbul**’a taşıdı.',
          '**2007** Habertürk TV, **2009** Habertürk Gazetesi; ayrıca **Bloomberg HT**.'],
      q: 'Show TV’nin ilk yayını nereden yapıldı?', a: 'Paris’ten (1 Mart 1992)',
      h: 'Show TV = Paris şovu. Ciner = Habertürk + Bloomberg HT.' },
    { id: '12-albayrak', e: '🏗️', t: 'Albayrak Grubu', p: 8,
      s: ['**1952**’de **inşaat** ile başladı; 1982’ye kadar sadece inşaat.',
          '**1997**: **Yeni Şafak** gazetesini satın aldı.',
          '**2005**: **ATR** televizyonu → **2007**’de adı **TV NET**.',
          'Dergiler: **Derin Tarih**, Gerçek Hayat, **Bilge Çocuk**...'],
      q: 'Albayrak Grubu medyaya hangi gazeteyle girdi?', a: 'Yeni Şafak (1997)',
      h: 'Albayrak → Yeni Şafak (yeni gün doğar) → TV NET.' },
    { id: '12-star', e: '🌟', t: 'Star Medya Grubu', p: 9,
      s: ['İlk sahibi Kıbrıslı iş adamı **Ali Özmen Safa**.',
          '**15 Mart 2006** TMSF ihalesi: **8 milyon dolar** ile **Star Gazetesi** + Kanal 24 isim hakkı.',
          '**2007**: **24 TV**. **2010**: **Karamel TV** (ilk kadın-çocuk temalı) → **2013**’te **TV 4**.',
          'Bünyesi: Star, **Akşam, Güneş** gazeteleri, 360 TV, **Alem FM, Lig Radyo**.'],
      q: 'Star Gazetesi’ni 2006 TMSF ihalesinde kim satın aldı?', a: 'Kıbrıslı iş adamı Ali Özmen Safa',
      h: 'Star → 24 → Karamel → TV 4. Safa “sefa” sürdü.' },
    { id: '12-demiroren', e: '⛽', t: 'Demirören Medya Grubu', p: 9,
      s: ['**1958**: Türkiye’nin **ilk LPG dağıtıcısı**.',
          '**2011**: Doğan, **Vatan ve Milliyet**’i Demirören-Karacan ortak şirketi **DK Gazetecilik**’e devretti.',
          '**2012**: Karacan hisselerini devretti; Demirören **tek başına**.',
          'Sahibi: **Erdoğan Demirören**. Milliyet, Vatan, Milliyet TV.'],
      q: 'Demirören Grubu medyaya hangi gazetelerle girdi?', a: 'Vatan ve Milliyet (2011)',
      h: 'Demirören = LPG’den gazeteye. DK = Demirören + Karacan.' },
    { id: '12-mng', e: '🎬', t: 'MNG ve TV8', p: 9,
      s: ['**1948**’de **Mehmet Nazif Günal** kurdu (MNG = baş harfleri); önce **inşaat**.',
          'Medyaya giriş: **22 Şubat 1999**, **TV8**.',
          '**13 Kasım 2013**: TV8 **Acun Ilıcalı**’nın **Acun Medya**’sına satıldı.',
          'MNG’nin bugün medyada faaliyeti **yok**. Acun 2016’da **TV 8,5**’i açtı.'],
      q: 'TV8 2013’te kime satıldı?', a: 'Acun Ilıcalı’nın Acun Medya’sına',
      h: 'MNG = Mehmet Nazif Günal (baş harfler!). TV8 → Acun.' },
  ],
  timeline: [
    [1925, '1925', 'Çukurova iplik fabrikası'],
    [1948, '1948', 'Gazeteci patron dönemi sona erdi'],
    [1970, '1970', 'Enver Ören Hakikat gazetesi'],
    [1979, '1979', 'Aydın Doğan Milliyet’in %75’i'],
    [1992, '1 Mart 1992', 'Show TV Paris’ten yayında'],
    [1993, '1993', 'TGRT TV kuruldu'],
    [1994, '1994', 'Kanal 7 yayında'],
    [1997, '1997', 'Yeni Şafak Albayrak’ta; Akşam Çukurova’da'],
    [1999, '1999', 'NTV Doğuş’ta; Show TV Çukurova’da; TV8'],
    [2002, '2002', 'Yeni RTÜK yasası'],
    [2006, '2006', 'Doğan, Ciner, Karamehmet'],
    [2007, '5 Aralık 2007', 'Turkuvaz’a satış'],
    [2008, '2008', 'Doğan, Çalık, Karamehmet'],
    [2011, '2011', 'Demirören Milliyet ve Vatan'],
    [2013, '2013', 'TV8 Acun Medya’ya'],
  ],
  pairs: [
    ['Aydın Doğan', 'Milliyet 1979'], ['Doğuş', 'NTV'], ['Enver Ören', 'Türkiye Gazetesi'], ['Albayrak', 'Yeni Şafak'],
    ['Turkuvaz', 'Sabah ve ATV'], ['Ciner', 'Habertürk'], ['Demirören', 'Milliyet ve Vatan'], ['Ali Özmen Safa', 'Star Gazetesi'],
    ['Acun Ilıcalı', 'TV8'], ['Recai Kutan', 'Kanal 7'], ['Çukurova', 'Show TV %83'], ['Dinç Bilgin', 'Etibank davası'],
  ],
};

export const rows = `
12|3|Holdingleşme|Thompson’a göre medyanın büyük ticari şirkete dönüşümü ne zaman başladı?|19. yüzyılda|15. yüzyılda|20. yüzyılın sonunda|21. yüzyılda|Basım teknikleri, kentleşme ve okuma-yazma artışı bunu hızlandırdı.
12|3|Holdingleşme|Okur sayısı artınca gazetelerin mali temelinde hangisi önemli rol oynadı?|Ticari reklamcılık|Devlet yardımı|Bağışlar|Abonelik vergisi|Reklam geliri okur sayısı ve profiliyle doğrudan bağlantılı hâle geldi.
12|3|Gazeteci patronlar|Türkiye’de hangi yıla kadar gazete patronları hep gazetecilikten yetişmiş kişilerdi?|1948|1923|1980|1990|Patron genelde gazetenin başyazarıydı.
12|3|Gazeteci patronlar|Başyazar olmayan az sayıdaki patrona örnek olan Sabah’ın sahibi kimdir?|Mihran Efendi|Yunus Nadi|Sedat Simavi|Falih Rıfkı Atay|Patronların çoğu başyazardı; Mihran Efendi istisnaydı.
12|3|Gazeteci patronlar|Aşağıdakilerden hangisi gazeteci patronların son örneklerinden biridir?|Yunus Nadi|Aydın Doğan|Turgay Ciner|Erdoğan Demirören|Yunus Nadi, Ahmet Emin Yalman, Sedat Simavi gazeteci patronlardı.
12|3|Holdingleşme|1990’larda medya sektöründe ne oldu?|Devlet tekeli kırıldı, sektör plansız ve kontrolsüz büyüdü|Medya tamamen devletleşti|Bütün gazeteler kapandı|Medya yalnızca gazetecilerin elinde kaldı|Medya, medya dışındaki büyük sermaye gruplarına geçti.
12|3|Holdingleşme|Bir dönem reklamlarını bir havuzda toplamaya karar veren kanallar hangileridir?|Kanal D, Star TV, ATV ve Show TV|TRT 1, TRT 2, TRT 3 ve TRT 4|NTV, CNN Türk, Habertürk ve TGRT|Kanal 7, TV8, TV 4 ve 360|Ortak çıkarlar bu dört kanalı bir araya getirdi.
12|4|Medya ve güç|Tekinalp’e göre patronlar az kâr etmesine rağmen medyayı neden tutar?|Diğer işletmelerini ve sistemi güvence altına almak için|Gazetecilik tutkusu için|Devlet zorunlu kıldığı için|Medya en kârlı sektör olduğu için|Medya reklam, baskı ve mücadele aracı olarak kullanılır.
12|4|Medya ve güç|Aşağıdakilerden hangisi medyanın patronlara sağladığı güvencelerden biri değildir?|Kamuoyunu siyasi hatalar hakkında uyarmak|Diğer sektörlerin reklam aracı olmak|Siyasi erke baskı aracı olmak|Rakip sektörlerle mücadele aracı olmak|Tersine, medya kamuoyunu eğlendirip uyutarak sistemin yanlışlarından uzaklaştırır.
12|4|Medya ve güç|Medya gruplarının sahiplik yapısı nasıl değişir?|El değiştirme, şirket evlilikleri ve taşeron şirketlerle|Hiç değişmez|Yalnızca devlet kararıyla|Sadece miras yoluyla|Siyaset, şirketler ve medya iç içe geçmiştir.
12|4|Yasalar|2002 yasasıyla medya patronları için hangi yasak kaldırıldı?|Devlet ihalelerine ve borsaya girme yasağı|Gazete çıkarma yasağı|Yabancı yayın yasağı|Reklam yasağı|Yasa medya patronlarının arzusuna göre düzenlendi.
12|4|Yasalar|Eski yasanın hangi maddesi medyadaki hisse paylarını sınırlıyordu?|29. madde|133. madde|3984. madde|1. madde|Sınırlama vardı ama gerçek sahiplik pek bilinmiyordu.
12|4|El değiştirmeler|Dinç Bilgin hangi yolsuzluk nedeniyle mahkûm oldu?|Etibank yolsuzluğu|İnterbank yolsuzluğu|Pamukbank yolsuzluğu|İmar yolsuzluğu|Grubuna ait yayınlar Ciner ve Karamehmet tarafından alındı.
12|4|El değiştirmeler|2006 yılında Türkiye’deki üç büyük medya grubu hangileriydi?|Doğan, Ciner ve Karamehmet|Doğan, Çalık ve Karamehmet|Doğuş, İhlas ve Albayrak|Demirören, Turkuvaz ve Star|2008’de Ciner’in yerini Çalık aldı.
12|4|El değiştirmeler|2008 yılında Türkiye’deki üç büyük medya grubu hangileriydi?|Doğan, Çalık ve Karamehmet|Doğan, Ciner ve Karamehmet|Doğuş, Ciner ve İhlas|Turkuvaz, Demirören ve Doğan|Ciner grubu 2008’de tartışmalı biçimde Çalık’a satıldı.
12|4|Doğan Grubu|Türk medyasında ilk büyük holdingleşmeyi kim gerçekleştirdi?|Aydın Doğan|Enver Ören|Turgay Ciner|Mehmet Nazif Günal|Aydın Doğan Koç Grubu’nun desteğini aldı.
12|4|Doğan Grubu|Aydın Doğan medyaya hangi gazeteyle girdi?|Milliyet|Hürriyet|Sabah|Vatan|Abdi İpekçi’nin öldürülmesinden sonra Ercüment Karacan basından çekildi.
12|4|Doğan Grubu|Milliyet’i 1979’da Aydın Doğan’ın almasını destekleyen grup hangisidir?|Koç Grubu|Çukurova Grubu|Doğuş Grubu|Sabancı Grubu|Herkes Koç’un alacağını düşünse de Koçlar Aydın Doğan’ı destekledi.
12|5|Doğan Grubu|Aydın Doğan Milliyet’in tamamını hangi yıl aldı?|1980|1979|1989|1995|1979’da %75’ini, 1980’de tamamını aldı.
12|5|Doğan Grubu|Doğan Grubu 2018’e kadar yaklaşık kaç şirketten oluşuyordu?|89|12|22|8|Sonra yazılı ve görsel medyanın büyük kısmını Demirören Holding’e devretti.
12|5|Çukurova|Çukurova Grubu ilk endüstri işine 1925’te hangi fabrikayla girdi?|İplik fabrikası|Kâğıt fabrikası|Matbaa|Şeker fabrikası|Kurucular Çukurova’da büyük toprak sahipleriydi.
12|5|Çukurova|Çukurova Grubu bilişim sektöründe hangi şirketi kurdu?|Turkcell|Türk Telekom|Avea|Digiturk|1996’da Superonline ile internet hizmetlerine de girdi.
12|5|Çukurova|Çukurova Grubu 1999’da Show TV’nin yüzde kaçını aldı?|%83|%17|%50|%100|Erol Aksoy’un %17 hissesi kaldı.
12|5|Çukurova|Çukurova Grubu’nun 5 Haziran 2001’de kurduğu haber kanalı hangisidir?|Sky Türk|NTV|Habertürk|TGRT Haber|Sky Türk Türksat uydusu ve kablo üzerinden yayın yaptı.
12|6|Çukurova|TMSF hangi bankanın 455 milyon dolarlık borcu için Çukurova’nın 12 şirketine el koydu?|İnterbank|Pamukbank|Yapı Kredi|Etibank|Show TV, Akşam ve Sky Türk el konulanların başındaydı.
12|6|Doğuş|Doğuş Grubu hangi yıl kuruldu?|1951|1978|1999|1925|Grup sekiz farklı sektörde faaliyet gösterir.
12|6|Doğuş|Doğuş Grubu 1993’te Doğan Holding ile hangi kanalda ortak oldu?|Kanal D|Show TV|Star TV|ATV|1995’te hisselerinin tamamını Doğan Grubu’na devretti.
12|6|Doğuş|Doğuş Grubu televizyondaki en güçlü çıkışını hangi kanalla yaptı?|NTV|Star TV|Kral TV|Kanal D|NTV’yi 1999’da Cavit Çağlar’dan satın aldı.
12|6|Doğuş|Vogue ve GQ dergileri hangi gruba aittir?|Doğuş Yayın Grubu|Turkuvaz Medya Grubu|Doğan Grubu|İhlas Holding|Doğuş, Condé Nast gibi uluslararası yayıncılarla çalışır.
12|6|İhlas|İhlas Grubu’nun kurucusu kimdir?|Enver Ören|Aydın Doğan|Recai Kutan|Cemal Kalyoncu|Ören 1970’te üniversitedeki görevini bırakıp Hakikat Gazetesi’ni kurdu.
12|6|İhlas|Hakikat Gazetesi daha sonra hangi adla yayınlandı?|Türkiye Gazetesi|Yeni Şafak|Akşam|Tercüman|10-15 bin tiraj alan gazete Türkiye Gazetesi oldu.
12|7|İhlas|Enver Ören abonelik sistemini hangi gazeteden örnek aldı?|Japonya’daki Asahi Shimbun|New York Times|Le Monde|The Times|Bu sistemle Türkiye Gazetesi 80’lerde büyük tiraj yaptı.
12|7|İhlas|İhlas Grubu’nun ilk televizyon kanalı TGRT hangi yıl kuruldu?|1993|1970|2004|2010|TGRT 22 Nisan 1993’te kuruldu.
12|7|İhlas|İhlas Yayın Holding hisselerini halka hangi yıl arz etti?|2010|2003|1993|2006|Aynı yıl İMKB’de işlem görmeye başladı.
12|7|Kanal 7|Kanal 7 televizyonu hangi yıl yayına başladı?|1994|1990|1999|2008|İlk sahibi Hayat Görsel Yayıncılık A.Ş. idi.
12|7|Kanal 7|Kanal 7’nin ilk kurulduğu dönemdeki yönetim kurulu başkanı kimdir?|Recai Kutan|Enver Ören|Turgay Ciner|Ali Özmen Safa|Yeni Dünya İletişim A.Ş. unvanıyla kurulmuştu.
12|8|Turkuvaz|Çalık Holding’in medya grubu TMSF ihalesinde hangi tarihte satıldı?|5 Aralık 2007|15 Mart 2006|1 Mart 1992|13 Kasım 2013|Gruba ait tüm varlıklar Turkuvaz A.Ş. bünyesine geçti.
12|8|Turkuvaz|Turkuvaz Medya Grubu’nun sahibi kimdir?|Cemal Kalyoncu|Turgay Ciner|Aydın Doğan|Erdoğan Demirören|Grup Türkiye’nin en büyük iki medya kuruluşundan biridir.
12|8|Turkuvaz|Sabah gazetesi ve ATV bugün hangi gruba aittir?|Turkuvaz Medya Grubu|Ciner Yayın Grubu|Doğan Grubu|Star Medya Grubu|Takvim, Fotomaç, A Haber ve A Spor da bu gruptadır.
12|8|Ciner|Show TV’nin ilk yayını nereden yapıldı?|Paris’ten|Londra’dan|Ankara’dan|Berlin’den|Özel TV yasası olmadığı için yayın 1 Mart 1992’de Paris’ten yapıldı.
12|8|Ciner|Ünite 12’ye göre Show TV Türkiye’nin kaçıncı özel televizyon kanalıdır?|İkinci|Birinci|Üçüncü|Beşinci|Magic Box (Interstar) birinci, Show TV ikinci özel kanaldır.
12|8|Ciner|Show TV merkezini hangi yıl İstanbul’a taşıdı?|1994|1992|2005|2007|Gerekli yasal düzenlemelerden sonra İstanbul’a taşındı.
12|8|Ciner|Habertürk TV hangi yıl Ciner Grubu’na katıldı?|2007|1992|2009|2013|Gazete Habertürk ise 2009’da katıldı.
12|9|Albayrak|Albayrak Grubu medya sektörüne hangi gazeteyle girdi?|Yeni Şafak|Akşam|Türkiye|Star|Yeni Şafak 1997’de satın alındı.
12|9|Albayrak|ATR televizyonunun 2007’deki yeni adı nedir?|TV NET|TV 4|24 TV|Ülke TV|Albayrak Grubu ATR’yi 2005’te kurdu.
12|9|Star Medya|Star Gazetesi’ni 2006 TMSF ihalesinde satın alan kimdir?|Ali Özmen Safa|Cemal Kalyoncu|Turgay Ciner|Acun Ilıcalı|8 milyon dolarlık teklifle Star’ı ve Kanal 24 isim hakkını aldı.
12|9|Star Medya|“Türkiye’nin ilk kadın ve çocuk temalı kanalı” Karamel TV’nin yeni adı nedir?|TV 4|360 TV|24 TV|TV 8,5|Karamel TV 8 Temmuz 2013’te adını TV 4 yaptı.
12|9|Demirören|Demirören Holding iş hayatına 1958’de hangi alanda başladı?|İlk LPG dağıtıcı şirketi|İnşaat|Bankacılık|Tekstil|2011’de Vatan ve Milliyet ile medyaya girdi.
12|9|Demirören|Demirören Grubu medyaya hangi gazetelerle girdi?|Vatan ve Milliyet|Sabah ve Takvim|Akşam ve Güneş|Hürriyet ve Posta|Doğan Medya Grubu bu gazeteleri DK Gazetecilik’e devretti.
12|9|MNG|MNG kısaltması neyin baş harfleridir?|Mehmet Nazif Günal|Medya Net Grubu|Milli Neşriyat Gazetesi|Merkez Nakliye Grubu|Şirketler topluluğu 1948’de kuruldu.
12|9|MNG|MNG Holding medyaya hangi kanalla girdi?|TV8|TV 4|Kanal 7|Show TV|TV8 22 Şubat 1999’da yayına başladı.
12|9|MNG|TV8 2013’te kime satıldı?|Acun Ilıcalı’nın Acun Medya’sına|Turkuvaz’a|Doğuş Grubu’na|Ciner Grubu’na|Acun Ilıcalı 2016’da TV 8,5’i de açtı.
`;
