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
      s: ['Medya **19. yüzyılda** büyük ticari şirketlere dönüşmeye başladı. Bu görüş **Thompson**’a aittir.',
          'Üç sebep vardı: **basım teknikleri** gelişti, şehir nüfusu arttı, okuma-yazma bilen sayısı arttı.',
          'Okur artınca **reklam** da arttı. Reklam gazetenin para kaynağı oldu.',
          'Bir-iki gazetesi olan **aile şirketleri** azaldı.',
          'Yerlerini çok gazetesi olan **büyük örgütler** aldı.'],
      q: 'Medya kurumlarının büyük ticari şirketlere dönüşümü hangi yüzyılda başladı?', a: '19. yüzyılda',
      h: 'Okur artar, reklam artar, sermaye büyür, aile şirketi biter.' },
    { id: '12-gazeteci', e: '✒️', t: 'Gazeteci patron geleneği', p: 3,
      s: ['Türkiye’de **1948’e kadar** gazete patronları **gazetecilikten yetişmiş** kişilerdi.',
          'Patron çoğu zaman gazetenin **başyazarıydı**. Başyazar, gazetenin baş yazısını yazan kişidir.',
          'Bir istisna vardı: **Sabah**’ın sahibi **Mihran Efendi** başyazar değildi.',
          'Bu geleneğin son örnekleri şunlardır: **Yunus Nadi** ve **Ahmet Emin Yalman**.',
          'Falih Rıfkı Atay, Sedat Simavi, Zekeriya ve Sabiha Sertel de bu örneklerdendir.'],
      q: 'Türkiye’de 1948’e kadar gazete patronları kimlerdi?', a: 'Gazetecilikten yetişmiş, çoğu zaman başyazar olan kişiler',
      h: '48’e kadar “kalemi olan patron”; sonra “parası olan patron”.' },
    { id: '12-1990', e: '📈', t: '1990’lar: holdingler geliyor', p: 3,
      s: ['**1990’larda** devletin tekeli kırıldı. Medya **plansız ve kontrolsüz** büyüdü.',
          'Medya, **medya dışından** gelen büyük sermaye gruplarının eline geçti.',
          'Gazeteler, dergiler, dağıtım şirketleri ve TV’ler **holdinglere** bağlandı.',
          'Bir dönem dört kanal reklamlarını **bir havuzda** topladı.',
          'Bu kanallar **Kanal D**, **Star TV**, ATV ve Show TV idi.'],
      q: 'Reklamlarını bir havuzda toplama kararı alan dört kanal hangileridir?', a: 'Kanal D, Star TV, ATV ve Show TV',
      h: 'Havuzdaki dörtlü: “D-S-A-S” = Dört Kanal Aynı Su.' },
    { id: '12-neden', e: '🛡️', t: 'Patronlar medyayı neden tutar?', p: 4,
      s: ['Medya **az kâr** eder, hatta zarar eder. Ama patronlar medyayı yine de bırakmaz.',
          'Çünkü medya, onların **diğer işlerini** ve içinde çalıştıkları **sistemi** korur. Bu görüş Tekinalp’e aittir.',
          'Birincisi: Medya, diğer işlerinin **reklam aracıdır**.',
          'İkincisi: Medya, siyasi güce karşı bir **baskı aracıdır**.',
          'Üçüncüsü: Medya, rakip sektörlerle **mücadele aracıdır**.',
          'Dördüncüsü: Medya halkı **eğlendirip uyutur**. Böylece tepkisiz bir toplum yaratır.'],
      q: 'Tekinalp’e göre patronlar medyayı az kazandırmasına rağmen neden ellerinde tutar?', a: 'Diğer işletmelerini ve içinde çalıştıkları sistemi güvence altına almak için',
      h: 'R-B-M-U: Reklam, Baskı, Mücadele, Uyutma. “Rahat Bir Medya Uyutur”.' },
    { id: '12-2002', e: '📜', t: '2002 yasası ve el değiştirmeler', p: 4,
      s: ['Medya grupları sürekli **el değiştirir**. Şirketler birleşir.',
          '**Taşeron** şirketler kurulur. Taşeron, işi alt sözleşmeyle yapan şirkettir.',
          '**2002** radyo-TV yasası patronların isteğine göre yazıldı.',
          'Patronlar önceden **devlet ihalelerine** ve **borsaya** giremiyordu. Bu yasak kaldırıldı.',
          'Eski yasanın **29. maddesi** hisse oranını sınırlıyordu. Ama gerçek sahibin kim olduğu bilinmiyordu.',
          'Medyada **rant paylaşımı** 2008’e kadar sürdü. Rant, emeksiz kazanç demektir.'],
      q: '2002 yasasıyla medya patronları için hangi yasak kaldırıldı?', a: 'Devlet ihalelerine ve borsaya girme yasağı',
      h: '2002 = patronlara “iki kapı” açıldı: ihale ve borsa.' },
    { id: '12-bilgin', e: '⚖️', t: 'Dinç Bilgin’den 2008’e', p: 4,
      s: ['**Dinç Bilgin**, **Etibank** yolsuzluğu yüzünden mahkûm oldu.',
          'Onun Sabah, ATV, Yeni Asır ve Kanal 6’sı el değiştirdi. **Turgay Ciner** ve **M. Emin Karamehmet**’e geçti.',
          '2006’da üç büyük grup vardı: **Doğan**, **Ciner** ve Karamehmet.',
          'Sonra Ciner’in şirketleri **TMSF**’ye verildi ve satıldı. Böylece **Çalık** grubu doğdu.',
          '2008’de üç büyük grup vardı: **Doğan**, **Çalık** ve Karamehmet.'],
      q: '2008’de Türkiye’deki üç büyük medya grubu hangileriydi?', a: 'Doğan, Çalık ve Karamehmet',
      h: '2006: D-C-K (Ciner). 2008: D-Ç-K (Çalık). Sadece C, Ç oldu!' },
    { id: '12-dogan', e: '🦅', t: 'Doğan Grubu', p: 4,
      s: ['Medyada **ilk büyük holdingleşmeyi** **Aydın Doğan** yaptı.',
          'Doğan önce taşımacılık, müteahhitlik ve otomobil-traktör bayiliği yaptı. **Koç Grubu** onu destekledi.',
          '1979’da **Abdi İpekçi** öldürüldü. Bu yüzden Milliyet’in sahibi **Ercüment Karacan** basından çekildi.',
          'Herkes Milliyet’i Koç’un alacağını sandı. Ama Koçlar **Aydın Doğan**’ı destekledi.',
          'Doğan 1979’da Milliyet’in **yüzde 75**’ini aldı. 1980’de **tamamını** aldı.',
          'Grubun 2018’e kadar **89 şirketi** vardı. Sonra büyük kısmı **Demirören**’e geçti.'],
      q: 'Türk medyasında ilk büyük holdingleşmeyi kim gerçekleştirdi?', a: 'Aydın Doğan',
      h: 'Doğan, Milliyet’le doğdu: 79’da %75, 80’de %100.' },
    { id: '12-cukurova', e: '🌾', t: 'Çukurova Grubu', p: 5,
      s: ['Grubu iki toprak sahibi kurdu: **Karamehmetzade Hafız Mehmet Bey** ve **Eliyeşil Sadık Paşa**.',
          'İlk sanayi işleri **1925**’te kurulan bir **iplik fabrikasıydı**.',
          'Sonra bankalar aldılar: Pamukbank, **Yapı Kredi** ve İnterbank. Sonra **Turkcell**’i kurdular.',
          '1996’da **Superonline**, 1997’de **Akşam** gazetesi geldi. Güneş gazetesi 1 Mart 1997’de geldi.',
          '1999’da **Show TV**’nin yüzde 83’ünü aldılar. Erol Aksoy’da yüzde 17 kaldı. 2001’de **Sky Türk** geldi.',
          '**TMSF**, İnterbank’ın 455 milyon dolar borcu için 12 şirkete el koydu. Grup bugün medyada **yoktur**.'],
      x: ['Pamukbank **1960**’ta alındı.', 'Yapı Kredi **1980**’de alındı.'],
      q: 'TMSF, Çukurova Grubu’nun hangi bankanın borcu nedeniyle medya şirketlerine el koydu?', a: 'İnterbank (455 milyon dolar)',
      h: 'Çukurova = pamuk: iplik fabrikası, PAMUKbank. 455 borç, 12 şirket.' },
    { id: '12-dogus', e: '🌅', t: 'Doğuş Yayın Grubu', p: 6,
      s: ['Doğuş Grubu **1951**’de kuruldu. **Sekiz** sektörde çalışır.',
          '16 Eylül 1993’te Doğan ile **Kanal D**’yi birlikte kurdu. **1995**’te hisselerini Doğan’a verdi.',
          'En güçlü adımı 1999’da attı. **NTV**’yi **Cavit Çağlar**’dan satın aldı.',
          'Uluslararası ortakları vardır: **MSNBC**, **National Geographic** ve Condé Nast.',
          'Kanalları: NTV, **Star TV**, Kral TV. Dergileri: **Vogue**, GQ. İnternet platformu: Puhutv.'],
      q: 'Doğuş Grubu NTV’yi kimden satın aldı?', a: 'Cavit Çağlar’dan (1999)',
      h: 'Doğuş ile Doğan farklı! Doğuş = NTV + Vogue. “NTV’de Vogue okuyan Doğuş”.' },
    { id: '12-ihlas', e: '📰', t: 'İhlas Yayın Holding', p: 6,
      s: ['Kurucu **Enver Ören**’dir. 1970’te üniversiteyi bıraktı ve **Hakikat** gazetesini kurdu. Hakikat sonra Türkiye Gazetesi oldu.',
          '1978’de Japonya’ya gitti. **Asahi Shimbun** gazetesinin **abonelik** sistemini inceledi.',
          'Bu sistemi uyguladı. Bu yüzden 80’lerde gazetenin tirajı çok büyüdü. Tiraj, satılan gazete sayısıdır.',
          '**1993**’te İhlas Haber Ajansı, **TGRT TV** ve TGRT FM kuruldu. TGRT TV 22 Nisan 1993’te açıldı.',
          '**10 Temmuz 2003**’te İhlas Yayın Holding kuruldu. **2010**’da halka arz edildi.',
          '**29 Ekim 2004**’te TGRT Haber açıldı. **2006**’da TGRT satıldı. Ama isim hakkı grupta kaldı.'],
      q: 'Enver Ören hangi Japon gazetesinin abonelik sistemini Türkiye Gazetesi’ne uyguladı?', a: 'Asahi Shimbun',
      h: 'Hakikat, sonra Türkiye. Japon’dan abonelik: “Asahi = abone”.' },
    { id: '12-kanal7', e: '7️⃣', t: 'Kanal 7 Medya Grubu', p: 7,
      s: ['**Kanal 7** televizyonu **1994**’te yayına başladı.',
          '1994-2008 arasında sahibi **Hayat Görsel Yayıncılık A.Ş.** idi.',
          '2008’den sonra sahibi **Yeni Dünya İletişim A.Ş.** oldu.',
          'İlk yönetim kurulu başkanı **Recai Kutan** idi.',
          'Grupta şunlar vardır: Kanal 7, **Ülke TV**, TVT, Avrupa 7, Radyo 7 ve **haber7.com**.'],
      q: 'Kanal 7’nin ilk dönem yönetim kurulu başkanı kimdir?', a: 'Recai Kutan',
      h: '7 = Hayat. 94’te başladı. Ülke TV de bu grupta.' },
    { id: '12-turkuvaz', e: '💎', t: 'Turkuvaz Medya Grubu', p: 8,
      s: ['**5 Aralık 2007**’de TMSF bir ihale yaptı. Çalık’ın medya grubu satıldı ve adı **Turkuvaz A.Ş.** oldu.',
          'Sahibi **Cemal Kalyoncu**’dur. Grubun **22 şirketi** vardır.',
          'Türkiye’nin **en büyük iki** medya kuruluşundan biridir.',
          'Gazeteleri: **Sabah**, **Takvim**, Fotomaç, Yeni Asır, Daily Sabah.',
          'Kanalları: **ATV**, **A Haber**, A Spor, Minika.',
          'Dergileri: Forbes Türkiye, Cosmopolitan. Grupta **D&R** da vardır.'],
      q: 'Sabah ve ATV hangi medya grubuna aittir?', a: 'Turkuvaz Medya Grubu',
      h: 'Turkuvaz = “A” rengi: ATV, A Haber, A Spor. Sabah da onların.' },
    { id: '12-ciner', e: '📺', t: 'Ciner Yayın Grubu ve Show TV', p: 8,
      s: ['Ciner Grup **1978**’de kuruldu. Sahibi **Turgay Ciner**’dir.',
          '**Show TV** 1991’de kuruldu. İlk yayını 1 Mart 1992’de **Paris**’ten yaptı.',
          'Show TV, **ikinci özel kanaldır**. İlki Magic Box, yani **Interstar** idi.',
          'Show TV **1994**’te merkezini **İstanbul**’a taşıdı.',
          'Grup 2007’de Habertürk TV’yi, **2009**’da Habertürk Gazetesi’ni kurdu. **Bloomberg HT** de bu gruptadır.'],
      q: 'Show TV’nin ilk yayını nereden yapıldı?', a: 'Paris’ten (1 Mart 1992)',
      h: 'Show TV = Paris şovu. Ciner = Habertürk + Bloomberg HT.' },
    { id: '12-albayrak', e: '🏗️', t: 'Albayrak Grubu', p: 8,
      s: ['Albayrak Grubu **1952**’de **inşaat** ile başladı. 1982’ye kadar sadece inşaat yaptı.',
          '**1997**’de **Yeni Şafak** gazetesini satın aldı.',
          '2005’te **ATR** televizyonunu kurdu. 2007’de adı **TV NET** oldu.',
          'Dergileri de vardır: **Derin Tarih**, Gerçek Hayat, **Bilge Çocuk**.'],
      q: 'Albayrak Grubu medyaya hangi gazeteyle girdi?', a: 'Yeni Şafak (1997)',
      h: 'Albayrak: Yeni Şafak (yeni gün doğar), sonra TV NET.' },
    { id: '12-star', e: '🌟', t: 'Star Medya Grubu', p: 9,
      s: ['İlk sahibi Kıbrıslı iş adamı **Ali Özmen Safa**’dır.',
          '15 Mart 2006’da TMSF bir ihale yaptı. Safa **8 milyon dolar** ödedi. **Star Gazetesi**’ni ve Kanal 24 adını aldı.',
          '**2007**’de **24 TV** açıldı.',
          '2010’da **Karamel TV** açıldı. Bu, ilk kadın ve çocuk kanalıydı. 2013’te adı **TV 4** oldu.',
          'Grupta Star, **Akşam** ve **Güneş** gazeteleri vardır. 360 TV, Alem FM ve Lig Radyo da vardır.'],
      q: 'Star Gazetesi’ni 2006 TMSF ihalesinde kim satın aldı?', a: 'Kıbrıslı iş adamı Ali Özmen Safa',
      h: 'Star, 24, Karamel, TV 4. Safa “sefa” sürdü.' },
    { id: '12-demiroren', e: '⛽', t: 'Demirören Medya Grubu', p: 9,
      s: ['Demirören **1958**’de Türkiye’nin **ilk LPG dağıtıcısı** oldu.',
          '2011’de Doğan, **Vatan ve Milliyet**’i sattı. Bunları **DK Gazetecilik** aldı.',
          'DK Gazetecilik, Demirören ve Karacan’ın ortak şirketiydi.',
          '**2012**’de Karacan hisselerini verdi. Demirören **tek sahip** oldu.',
          'Sahibi **Erdoğan Demirören**’dir. Milliyet, Vatan ve Milliyet TV bu gruptadır.'],
      q: 'Demirören Grubu medyaya hangi gazetelerle girdi?', a: 'Vatan ve Milliyet (2011)',
      h: 'Demirören = LPG’den gazeteye. DK = Demirören + Karacan.' },
    { id: '12-mng', e: '🎬', t: 'MNG ve TV8', p: 9,
      s: ['MNG’yi 1948’de **Mehmet Nazif Günal** kurdu. MNG onun adının baş harfleridir. Önce **inşaat** yaptı.',
          'Medyaya **22 Şubat 1999**’da **TV8** ile girdi.',
          '13 Kasım 2013’te TV8 satıldı. **Acun Ilıcalı**’nın **Acun Medya** şirketi aldı.',
          'MNG’nin bugün medyada işi **yoktur**.',
          'Acun 2016’da **TV 8,5** kanalını açtı.'],
      q: 'TV8 2013’te kime satıldı?', a: 'Acun Ilıcalı’nın Acun Medya’sına',
      h: 'MNG = Mehmet Nazif Günal (baş harfler!). TV8, sonra Acun.' }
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
12|3|Holdingleşme|Thompson’a göre medyanın büyük ticari şirkete dönüşümü ne zaman başladı?|19. yüzyılda|18. yüzyılda|20. yüzyılın başında|20. yüzyılın ortasında|Basım teknikleri, kentleşme ve okuma-yazma artışı bunu hızlandırdı.|20. yüzyılın sonunda
12|3|Holdingleşme|Okur sayısı artınca gazetelerin mali temelinde hangisi önemli rol oynadı?|Ticari reklamcılık|Kamu ilanı gelirleri|Okur abonelikleri|Yayıncı sermayesi|Reklam geliri okur sayısı ve profiliyle doğrudan bağlantılı hâle geldi.|Dağıtım ortaklıkları
12|3|Gazeteci patronlar|Türkiye’de hangi yıla kadar gazete patronları hep gazetecilikten yetişmiş kişilerdi?|1948|1923|1980|1990|Patron genelde gazetenin başyazarıydı.|1946
12|3|Gazeteci patronlar|Başyazar olmayan az sayıdaki patrona örnek olan Sabah’ın sahibi kimdir?|Mihran Efendi|Yunus Nadi|Sedat Simavi|Falih Rıfkı Atay|Patronların çoğu başyazardı; Mihran Efendi istisnaydı.|Ahmet Cevdet
12|3|Gazeteci patronlar|Aşağıdakilerden hangisi gazeteci patronların son örneklerinden biridir?|Yunus Nadi|Aydın Doğan|Turgay Ciner|Erdoğan Demirören|Yunus Nadi, Ahmet Emin Yalman, Sedat Simavi gazeteci patronlardı.|Asil Nadir
12|3|Holdingleşme|1990’larda medya sektöründe ne oldu?|Devlet tekeli kırıldı, sektör plansız ve kontrolsüz büyüdü|Gazete grupları bölgesel kooperatiflere dönüştü|Kamu yayıncılığı televizyonu bırakıp radyoya yöneldi|Medya pazarına giriş yalnızca kamu lisansına bağlandı|Medya, medya dışındaki büyük sermaye gruplarına geçti.|Medya kuruluşları diğer sektörlerden bütünüyle ayrıldı
12|3|Holdingleşme|Bir dönem reklamlarını bir havuzda toplamaya karar veren kanallar hangileridir?|Kanal D, Star TV, ATV ve Show TV|TRT 1, TRT 2, TRT 3 ve TRT 4|NTV, CNN Türk, Habertürk ve TGRT|Kanal 7, TV8, TV 4 ve 360|Ortak çıkarlar bu dört kanalı bir araya getirdi.|HBB, Kanal 6, TGRT ve Kanal 7
12|4|Medya ve güç|Tekinalp’e göre patronlar az kâr etmesine rağmen medyayı neden tutar?|Diğer işletmelerini ve sistemi güvence altına almak için|Bağımsız haber üretiminin maliyetini karşılamak için|Reklam giderlerini tüm sektörlerde sabitlemek için|Yayın pazarına yeni rakip girişini teşvik etmek için|Medya reklam, baskı ve mücadele aracı olarak kullanılır.|Yayın gelirini yatırım portföyünün ana kaynağı yapmak için
12|4|Medya ve güç|Aşağıdakilerden hangisi medyanın patronlara sağladığı güvencelerden biri değildir?|Kamuoyunu siyasi hatalar hakkında uyarmak|Diğer sektörlerin reklam aracı olmak|Siyasi erke baskı aracı olmak|Rakip sektörlerle mücadele aracı olmak|Tersine, medya kamuoyunu eğlendirip uyutarak sistemin yanlışlarından uzaklaştırır.|Kamu kararlarını kendi sektörleri lehine etkilemek
12|4|Medya ve güç|Medya gruplarının sahiplik yapısı nasıl değişir?|El değiştirme, şirket evlilikleri ve taşeron şirketlerle|Özellikle lisans devirleri ve kamu bütçesiyle|Yalnızca iç ortaklara miras aktarımıyla|Sadece yayın sözleşmelerinin yenilenmesiyle|Siyaset, şirketler ve medya iç içe geçmiştir.|Haber kadrosunun ve dağıtım şirketlerinin ayrılmasıyla
12|4|Yasalar|2002 yasasıyla medya patronları için hangi yasak kaldırıldı?|Devlet ihalelerine ve borsaya girme yasağı|Özel yayın lisansı alma ve kanal kurma yasağı|Yabancı ortak edinme ve hisse devretme yasağı|Başka bir medya işletmesine ortak olma yasağı|Yasa medya patronlarının arzusuna göre düzenlendi.|Kamu ilanı alma ve reklam yayımlama yasağı
12|4|Yasalar|Eski yasanın hangi maddesi medyadaki hisse paylarını sınırlıyordu?|29. madde|4. madde|16. madde|34. madde|Sınırlama vardı ama gerçek sahiplik pek bilinmiyordu.|39. madde
12|4|El değiştirmeler|Dinç Bilgin hangi yolsuzluk nedeniyle mahkûm oldu?|Etibank yolsuzluğu|İnterbank yolsuzluğu|Pamukbank yolsuzluğu|İmar yolsuzluğu|Grubuna ait yayınlar Ciner ve Karamehmet tarafından alındı.|Demirbank yolsuzluğu
12|4|El değiştirmeler|2006 yılında Türkiye’deki üç büyük medya grubu hangileriydi?|Doğan, Ciner ve Karamehmet|Doğan, Çalık ve Karamehmet|Doğuş, İhlas ve Albayrak|Demirören, Turkuvaz ve Star|2008’de Ciner’in yerini Çalık aldı.|Doğan, Doğuş ve Karamehmet
12|4|El değiştirmeler|2008 yılında Türkiye’deki üç büyük medya grubu hangileriydi?|Doğan, Çalık ve Karamehmet|Doğan, Ciner ve Karamehmet|Doğuş, Ciner ve İhlas|Turkuvaz, Demirören ve Doğan|Ciner grubu 2008’de tartışmalı biçimde Çalık’a satıldı.|Doğan, Doğuş ve İhlas
12|4|Doğan Grubu|Türk medyasında ilk büyük holdingleşmeyi kim gerçekleştirdi?|Aydın Doğan|Enver Ören|Turgay Ciner|Mehmet Nazif Günal|Aydın Doğan Koç Grubu’nun desteğini aldı.|Mehmet Emin Karamehmet
12|4|Doğan Grubu|Aydın Doğan medyaya hangi gazeteyle girdi?|Milliyet|Hürriyet|Sabah|Vatan|Abdi İpekçi’nin öldürülmesinden sonra Ercüment Karacan basından çekildi.|Posta
12|4|Doğan Grubu|Milliyet’i 1979’da Aydın Doğan’ın almasını destekleyen grup hangisidir?|Koç Grubu|Çukurova Grubu|Doğuş Grubu|Sabancı Grubu|Herkes Koç’un alacağını düşünse de Koçlar Aydın Doğan’ı destekledi.|Eczacıbaşı Grubu
12|5|Doğan Grubu|Aydın Doğan Milliyet’in tamamını hangi yıl aldı?|1980|1979|1989|1995|1979’da %75’ini, 1980’de tamamını aldı.|1981
12|5|Doğan Grubu|Doğan Grubu 2018’e kadar yaklaşık kaç şirketten oluşuyordu?|89|69|79|99|Sonra yazılı ve görsel medyanın büyük kısmını Demirören Holding’e devretti.|109
12|5|Çukurova|Çukurova Grubu ilk endüstri işine 1925’te hangi fabrikayla girdi?|İplik fabrikası|Kâğıt fabrikası|Matbaa|Şeker fabrikası|Kurucular Çukurova’da büyük toprak sahipleriydi.|Cam fabrikası
12|5|Çukurova|Çukurova Grubu bilişim sektöründe hangi şirketi kurdu?|Turkcell|Türk Telekom|Avea|Digiturk|1996’da Superonline ile internet hizmetlerine de girdi.|Telsim
12|5|Çukurova|Çukurova Grubu 1999’da Show TV’nin yüzde kaçını aldı?|%83|%73|%87|%93|Erol Aksoy’un %17 hissesi kaldı.|%97
12|5|Çukurova|Çukurova Grubu’nun 5 Haziran 2001’de kurduğu haber kanalı hangisidir?|Sky Türk|NTV|Habertürk|TGRT Haber|Sky Türk Türksat uydusu ve kablo üzerinden yayın yaptı.|CNN Türk
12|6|Çukurova|TMSF hangi bankanın 455 milyon dolarlık borcu için Çukurova’nın 12 şirketine el koydu?|İnterbank|Pamukbank|Yapı Kredi|Etibank|Show TV, Akşam ve Sky Türk el konulanların başındaydı.|Demirbank
12|6|Doğuş|Doğuş Grubu hangi yıl kuruldu?|1951|1948|1955|1965|Grup sekiz farklı sektörde faaliyet gösterir.|1975
12|6|Doğuş|Doğuş Grubu 1993’te Doğan Holding ile hangi kanalda ortak oldu?|Kanal D|Show TV|Star TV|ATV|1995’te hisselerinin tamamını Doğan Grubu’na devretti.|Kanal 6
12|6|Doğuş|Doğuş Grubu televizyondaki en güçlü çıkışını hangi kanalla yaptı?|NTV|Star TV|Kral TV|Kanal D|NTV’yi 1999’da Cavit Çağlar’dan satın aldı.|Habertürk TV
12|6|Doğuş|Vogue ve GQ dergileri hangi gruba aittir?|Doğuş Yayın Grubu|Turkuvaz Medya Grubu|Doğan Grubu|İhlas Holding|Doğuş, Condé Nast gibi uluslararası yayıncılarla çalışır.|Ciner Medya Grubu
12|6|İhlas|İhlas Grubu’nun kurucusu kimdir?|Enver Ören|Aydın Doğan|Recai Kutan|Cemal Kalyoncu|Ören 1970’te üniversitedeki görevini bırakıp Hakikat Gazetesi’ni kurdu.|Mehmet Emin Karamehmet
12|6|İhlas|Hakikat Gazetesi daha sonra hangi adla yayınlandı?|Türkiye Gazetesi|Yeni Şafak|Akşam|Tercüman|10-15 bin tiraj alan gazete Türkiye Gazetesi oldu.|Güneş
12|7|İhlas|Enver Ören abonelik sistemini hangi gazeteden örnek aldı?|Japonya’daki Asahi Shimbun|New York Times|Le Monde|The Times|Bu sistemle Türkiye Gazetesi 80’lerde büyük tiraj yaptı.|Japonya’daki Yomiuri Shimbun
12|7|İhlas|İhlas Grubu’nun ilk televizyon kanalı TGRT hangi yıl kuruldu?|1993|1990|1992|1994|TGRT 22 Nisan 1993’te kuruldu.|1996
12|7|İhlas|İhlas Yayın Holding hisselerini halka hangi yıl arz etti?|2010|2007|2008|2009|Aynı yıl İMKB’de işlem görmeye başladı.|2012
12|7|Kanal 7|Kanal 7 televizyonu hangi yıl yayına başladı?|1994|1992|1993|1995|İlk sahibi Hayat Görsel Yayıncılık A.Ş. idi.|1996
12|7|Kanal 7|Kanal 7’nin ilk kurulduğu dönemdeki yönetim kurulu başkanı kimdir?|Recai Kutan|Enver Ören|Turgay Ciner|Ali Özmen Safa|Yeni Dünya İletişim A.Ş. unvanıyla kurulmuştu.|Zekeriya Karaman
12|8|Turkuvaz|Çalık Holding’in medya grubu TMSF ihalesinde hangi tarihte satıldı?|5 Aralık 2007|1 Nisan 2007|5 Aralık 2006|20 Aralık 2008|Gruba ait tüm varlıklar Turkuvaz A.Ş. bünyesine geçti.|13 Kasım 2013
12|8|Turkuvaz|Turkuvaz Medya Grubu’nun sahibi kimdir?|Cemal Kalyoncu|Turgay Ciner|Aydın Doğan|Erdoğan Demirören|Grup Türkiye’nin en büyük iki medya kuruluşundan biridir.|Mehmet Emin Karamehmet
12|8|Turkuvaz|Sabah gazetesi ve ATV bugün hangi gruba aittir?|Turkuvaz Medya Grubu|Ciner Yayın Grubu|Doğan Grubu|Star Medya Grubu|Takvim, Fotomaç, A Haber ve A Spor da bu gruptadır.|Çukurova Medya Grubu
12|8|Ciner|Show TV’nin ilk yayını nereden yapıldı?|Paris’ten|Londra’dan|Ankara’dan|Berlin’den|Özel TV yasası olmadığı için yayın 1 Mart 1992’de Paris’ten yapıldı.|Amsterdam’dan
12|8|Ciner|Ünite 12’ye göre Show TV Türkiye’nin kaçıncı özel televizyon kanalıdır?|İkinci|Birinci|Üçüncü|Beşinci|Magic Box (Interstar) birinci, Show TV ikinci özel kanaldır.|Dördüncü
12|8|Ciner|Show TV merkezini hangi yıl İstanbul’a taşıdı?|1994|1992|1993|1995|Gerekli yasal düzenlemelerden sonra İstanbul’a taşındı.|1997
12|8|Ciner|Habertürk TV hangi yıl Ciner Grubu’na katıldı?|2007|2004|2006|2008|Gazete Habertürk ise 2009’da katıldı.|2009
12|9|Albayrak|Albayrak Grubu medya sektörüne hangi gazeteyle girdi?|Yeni Şafak|Akşam|Türkiye|Star|Yeni Şafak 1997’de satın alındı.|Vakit
12|9|Albayrak|ATR televizyonunun 2007’deki yeni adı nedir?|TV NET|TV 4|24 TV|Ülke TV|Albayrak Grubu ATR’yi 2005’te kurdu.|TGRT Haber
12|9|Star Medya|Star Gazetesi’ni 2006 TMSF ihalesinde satın alan kimdir?|Ali Özmen Safa|Cemal Kalyoncu|Turgay Ciner|Acun Ilıcalı|8 milyon dolarlık teklifle Star’ı ve Kanal 24 isim hakkını aldı.|Ethem Sancak
12|9|Star Medya|“Türkiye’nin ilk kadın ve çocuk temalı kanalı” Karamel TV’nin yeni adı nedir?|TV 4|360 TV|24 TV|TV 8,5|Karamel TV 8 Temmuz 2013’te adını TV 4 yaptı.|Beyaz TV
12|9|Demirören|Demirören Holding iş hayatına 1958’de hangi alanda başladı?|İlk LPG dağıtıcı şirketi|Akaryakıt istasyonu işletmeciliği|Petrol ürünü rafinerisi|Boru hattı işletmeciliği|2011’de Vatan ve Milliyet ile medyaya girdi.|Tüpgaz cihazı imalatı
12|9|Demirören|Demirören Grubu medyaya hangi gazetelerle girdi?|Vatan ve Milliyet|Sabah ve Takvim|Akşam ve Güneş|Hürriyet ve Posta|Doğan Medya Grubu bu gazeteleri DK Gazetecilik’e devretti.|Posta ve Fanatik
12|9|MNG|MNG kısaltması neyin baş harfleridir?|Mehmet Nazif Günal|Medya Net Grubu|Milli Neşriyat Gazetesi|Merkez Nakliye Grubu|Şirketler topluluğu 1948’de kuruldu.|Mehmet Nuri Gür
12|9|MNG|MNG Holding medyaya hangi kanalla girdi?|TV8|TV 4|Kanal 7|Show TV|TV8 22 Şubat 1999’da yayına başladı.|Kanal D
12|9|MNG|TV8 2013’te kime satıldı?|Acun Ilıcalı’nın Acun Medya’sına|Turkuvaz’a|Doğuş Grubu’na|Ciner Grubu’na|Acun Ilıcalı 2016’da TV 8,5’i de açtı.|Çukurova Grubu’na
`;
