// Ünite 10 · Televizyon. Kaynak: mediaTarihi/MI107_unite10.pdf ("p" = PDF sayfası).
// Soru satırı: ünite | sayfa | konu | soru | doğru | çeldirici 1 | çeldirici 2 | çeldirici 3 | açıklama

export const unit = {
  n: 10,
  title: 'Televizyon',
  short: 'Küçük ekran',
  color: '#2E6E5E',
  e: '📺',
  cards: [
    { id: '10-cocuk', e: '🐣', t: 'Radyonun çelimsiz uzantısı', p: 3,
      s: ['Televizyon önce **radyonun çelimsiz bir uzantısı** olarak doğdu. Çelimsiz, yani zayıf.',
          '**II. Dünya Savaşı** radyoyu medyaların kralı yaptı. Ama televizyonu **geciktirdi**.',
          'Savaştan sonra TV, radyo modeline yakın kaldı. **ABD’de ticari**, Batı Avrupa’da **kamusal** oldu.',
          'Sonra devletin tekeli sorgulandı. Çünkü halk, hükümetin **haberleri yönetmesine** tepki gösterdi.',
          'Bu görüş **Jeanneney**’e aittir.'],
      q: 'Televizyonun kitleselleşmesini geciktiren olay hangisidir?', a: 'İkinci Dünya Savaşı',
      h: 'Savaş radyoya taç giydirdi, TV’yi bekletti.' },
    { id: '10-modeller', e: '⚖️', t: 'İki model yeniden', p: 3,
      s: ['TV de akşamları **ailece** izlendi. **1980’lerin başına** kadar radyonun yerini almaya çalıştı.',
          '**ABD**’de **büyük özel şebekeler** vardı. Reklamla para kazanıyorlardı. En çok seyirciyi istiyorlardı.',
          '**Avrupa**’da 1980’lerin ortasına kadar **kamu televizyonları** vardı. Bunları hükümet kontrol ediyordu.',
          'Avrupa kamu TV’si **gelişmiş kültür ile popüler kültürü** birleştirmeye çalıştı.',
          'Program yapımcıları **radyo ve sinema** becerilerinden yararlandı.'],
      q: 'Avrupa kamu televizyonları neyin sentezini oluşturmaya çalıştı?', a: 'Gelişmiş kültür ile popüler kültürün',
      h: 'ABD = Alışveriş (reklam). AB = Ahlak-Bilgi (kamu).' },
    { id: '10-ad', e: '🔤', t: 'Televizyon kelimesi', p: 3,
      s: ['**Tele** Yunanca bir kelimedir. **Uzak** demektir.',
          '**Visio** Latince bir kelimedir. **Görme** demektir.',
          'Televizyon, hareketli görüntü ve sesi uzaktaki bir alıcıya aktarır.',
          'Bu aktarma **aynı anda** ya da kısa bir gecikmeyle olur.',
          'İnsanlar uzağa resim göndermeyi çok önce hayal etti. **Jules Verne**’in yazıları buna örnektir.'],
      q: '“Televizyon” kelimesi hangi iki sözcükten oluşur?', a: 'Yunanca “tele” (uzak) ve Latince “visio” (görme)',
      h: 'Tele-vizyon = uzak-görü. Tele-fon = uzak-ses.' },
    { id: '10-pantelegraf', e: '✉️', t: 'Pantelegraf ve belinograf', p: 3,
      s: ['Önce **sabit resimler** gönderildi.',
          '1856’da İtalyan **Caselli**, **pantelegrafı** icat etti.',
          'Fransız **PTT**’si bunu el yazısı mesaj ve çizgi resim göndermek için kullandı.',
          '**Belinograf** ise fotoğraf gönderebiliyordu.',
          'Ama belinograf televizyonun değil, **faksın atasıdır**. Çünkü görüntüyü nokta nokta iletiyordu.'],
      q: 'Belinograf aslında hangi aracın atasıdır?', a: 'Faks makinesinin',
      h: 'Belinograf = Belge gönderir, yani Faks.' },
    { id: '10-tarama', e: '📏', t: 'Fotoelektrik ve satır sorunu', p: 3,
      s: ['Televizyon, **fotoelektrik** buluşlardan doğdu.',
          'En büyük güçlük **elektronik taramaydı**. Yani elektronları satırlara dizmekti.',
          '**Satır sayısı arttıkça** resim güzelleşir. Ama **maliyet de** artar.',
          'Müşteriler alıcı almaktan çekindi. Çünkü alıcının kısa sürede **eskiyeceğinden** korktular.'],
      q: 'Televizyonun aşması gereken en büyük teknik güçlük neydi?', a: 'Elektronik tarama (en uygun satır sayısı)',
      h: 'Çok satır = çok para + net resim.' },
    { id: '10-korn', e: '⏱️', t: 'Arthur Korn’un hesabı', p: 4,
      s: ['**Arthur Korn** üç sorun saydı.',
          'Birincisi **analiz hızı**. İkincisi **görüntünün yeniden oluşması**. Üçüncüsü aktarım kapasitesi.',
          'Korn’a göre bir fotoğraf **altı dakikada** aktarılıyordu.',
          'Oysa **saniyenin üçte birinde** aktarılmalıydı.',
          'Bu yüzden telefotoğraf **en az on kat** hızlanmalıydı.'],
      q: 'Arthur Korn’a göre uzak görüntü sorunu ne zaman çözülür?', a: 'Bir fotoğraf 6 dakika yerine saniyenin üçte birinde aktarılabildiğinde',
      h: 'Korn: 6 dakikadan 1/3 saniyeye, 10 kat hız.' },
    { id: '10-zworykin', e: '🔬', t: 'Zworykin ve ikonoskop', p: 4,
      s: ['Önce radyodaki **elektronik tüp** teknolojisinin gelişmesi beklendi.',
          '1923’te **Vladimir Zworykin** **ikonoskop** için patent aldı.',
          'İkonoskop, hareketli görüntüyü gerçekten çözen ve yeniden kuran **ilk tüptür**.',
          'Zworykin işe **çar ordusunun** iletişim biriminde başlamıştı.',
          'Sonra **Westinghouse** için çalıştı.'],
      x: ['Bröve = **patent**, yani buluşun sahiplik belgesi.'],
      q: 'Hareketli görüntüyü analiz eden ilk tüp hangisidir?', a: 'İkonoskop (Zworykin, 1923)',
      h: 'İkon = resim, skop = bakmak. Zworykin = Z ile son harf, ama ilk tüp.' },
    { id: '10-1939', e: '🇺🇸', t: 'Kuzey Amerika: 1939 ve 1950’ler', p: 4,
      s: ['Kuzey Amerika’da ilk TV yayını **1939**’da yapıldı.',
          'II. Dünya Savaşı televizyonu **yaklaşık on yıl** geciktirdi.',
          '**1950’lerin başında** TV satışları patladı.',
          'Bu yüzden radyo artık **eskisi gibi olamayacaktı**.',
          'İlk programlar **radyodan ve sinemadan** alındı.',
          'En çok **komedi ve macera dizileri** yapıldı.'],
      q: 'Kuzey Amerika’da ilk televizyon yayınları hangi yıl başladı?', a: '1939',
      h: '1939 = savaşın başladığı yıl; TV doğdu ama savaş on yıl uyuttu.' },
    { id: '10-sinema', e: '🎟️', t: 'TV sinemayı vurdu', p: 4,
      s: ['**Eisenhower** 1953’te şöyle dedi: Sıkılan yurttaş evde TV izler. Bu, bir dolarlık sinema biletinden **daha ucuz ve rahattır**.',
          'Haftalık sinema seyircisi **1948’de 90 milyondu**. **1956’da 47 milyona** düştü.',
          'Sinema salonu sayısı **1945’te 20.000** ile en yüksekti.',
          '1948’de 17.575 salon kaldı. 1956’da 14.509 salon kaldı.',
          '1948’de **20th Century Fox**, **ABC** kanalını satın almayı denedi.'],
      q: 'ABD’de haftalık sinema seyircisi 1948’den 1956’ya nasıl değişti?', a: '90 milyondan 47 milyona düştü',
      h: '90’dan 47’ye: seyirci yarıya indi.' },
    { id: '10-teknik', e: '🛰️', t: 'Teknik gelişmeler', p: 4,
      s: ['1950’lerde TV’nin sorunları vardı. Görüntü **karlıydı**. Seste sorun vardı.',
          'Sinyal de kesiliyordu. Bu en çok **banliyölerde**, yani şehir dışındaki semtlerde oluyordu.',
          'Sonra vakum tüpün yerini **transistör** aldı. Ardından **entegre devre** geldi.',
          'Ucuz **renkli alıcılar** çıktı. **Kablolu yayın** ve uydu bağlantıları da geldi.'],
      q: 'Televizyonda eski vakum tüplerinin yerini ne aldı?', a: 'Transistör (sonra entegre devreler)',
      h: 'Tüp, Transistör, Entegre: T-T-E.' },
    { id: '10-1960', e: '🌐', t: '1960’lar ve Japonya', p: 5,
      s: ['1960’ların ortasında **90’dan fazla** ülkede TV istasyonu vardı. İzleyici **750 milyonu** aşıyordu.',
          '**CBS**’nin Havana, Mexico City, Porto Riko ve 20 Kanada şehrinde ortaklıkları vardı.',
          'Amerikan modeli **eğlenceye** ağırlık verdi. Siyasi konulardan kaçındı.',
          '**Japonya**’da 1953’te **NHK** televizyonu halka tanıttı. İlk ticari istasyon da kuruldu.',
          'Binlerce kişi televizyonda **güreş maçı** izledi.',
          'Beş yıl sonra **kraliyet düğünü** yayınlandı. Bu yüzden **bir milyon** televizyon satıldı.'],
      q: 'Japonya’da televizyonu 1953’te halka tanıtan kurum hangisidir?', a: 'NHK',
      h: 'NHK 53’te güreşle başladı; düğünle 1 milyon TV.' },
    { id: '10-fransa', e: '🇫🇷', t: 'Fransa ve İtalya', p: 5,
      s: ['1946’da Fransa’daki **bütün partiler** bir şeyi destekledi: radyo ve TV **kamulaştırılmalıydı**. Yani devletin olmalıydı.',
          'Yedi yıl sonra yalnızca 60.000 evde TV vardı. **1954**’te **45 verici** için beş yıllık bir plan yapıldı.',
          '**İtalya**’da 1974’te Anayasa Mahkemesi bir karar verdi. Bu karar **özel yayıncılığın** önünü açtı.',
          'Ardından **1975 Yayıncılık Yasası** çıktı.',
          '1978’de İtalya’da **506 yerel TV** ve 2275 radyo vardı. Kişi başına istasyon sayısında **ABD’yi geçti**.',
          'On yıl sonra **İspanya** da benzer bir karar aldı.'],
      q: '1978’de İtalya’da kaç yerel televizyon istasyonu vardı?', a: 'En az 506',
      h: 'İtalya’da patlama: 74 karar, 75 yasa, 78’de 506 TV.' },
    { id: '10-ingiltere', e: '🇬🇧', t: 'İngiltere: BBC ve ITV', p: 5,
      s: ['**1954**’te muhafazakâr hükümet **ITV**’ye izin verdi. ITV reklamla para kazanıyordu.',
          'Bu yüzden İngiltere özel TV’de **öncü** oldu.',
          'Ama **BBC** yine en önemli kurumdu. BBC hükümetten **bağımsızdı**. Amacı kamu eğitimiydi.',
          'BBC **1964**’te **iki kanala** geçti.',
          'IBA adlı kurum bir kural koydu: **16 ITV şirketi** olacaktı. Saatte en fazla **7 dakika** reklam yayınlanacaktı.',
          'En önemli ITV şirketi **Thames Television** idi.'],
      x: ['1983’te haftada **500 saat** program vardı.', 'BBC **287** saat yayın yaptı.', 'ITV **105** saat yayın yaptı.', 'Channel 4 **75** saat yayın yaptı.', 'TV a.m. **21** saat yayın yaptı.'],
      q: 'İngiltere’de 1954’te yayın izni alan reklamlı özel televizyon hangisidir?', a: 'ITV (Independent Television)',
      h: 'ITV = İngiliz Ticari Vizyon. Saatte 7 dakika reklam.' },
    { id: '10-dunya', e: '🗺️', t: 'Günümüzde dünya TV’si', p: 6,
      s: ['TV’nin en gelişmiş olduğu bölgeler **Kuzey Amerika ve Avrupa**’dır.',
          'Afrika ve Asya’da TV ile tanışmamış **milyonlarca aile** vardır.',
          'Avrupa’da **devletçi ve çoğulcu** bir sistem vardır. Çoğulcu, yani birçok farklı kanal vardır.',
          '**1980’lerde** bir **özelleştirme rüzgârı** esti. Bu yüzden Avrupa’da özel yayıncılık büyüdü.',
          'Pek çok ülkede dizi ve programların **yarıdan fazlası ABD’den** gelir.'],
      q: 'Avrupa’da özel yayıncılığın gelişmesini sağlayan rüzgâr hangi yıllarda esti?', a: '1980’lerde (özelleştirme ve piyasa ekonomisi)',
      h: '80’ler = özelleştirme rüzgârı.' },
    { id: '10-ulkeler', e: '🏳️', t: 'Ülke ülke kamu yayıncıları', p: 6,
      s: ['**İngiltere**’nin kamu yayıncısı **BBC**’dir. Dünyanın en büyük kamu yayıncısıdır. Savaşta bile tarafsız kaldı.',
          '**Fransa**’da **Arte** kanalı vardır. Fransız-Alman ortaklığıdır. Reklamsızdır.',
          '**İtalya**’nın kamu yayıncısı **RAI**’dir. 1993’te özerk oldu. Berlusconi TV gücüyle başbakan oldu.',
          '**Almanya**’nın kamu yayıncıları **ARD ve ZDF**’dir. Her ev GEZ’e aylık ücret öder.',
          '**Japonya**’nın kamu yayıncısı **NHK**’dır. Reklamsızdır. Ruhsat ücretiyle çalışır. Bilimsel araştırmaya önem verir.'],
      x: ['İngiltere özel kanallar: ITV, Channel Four, Sky TV.', 'Fransa kanallar: TF1, France 2, France 3, Canal Plus.', 'Fransa: **TV 5**, 5 kıtada Fransızca yayın yapar.', 'İtalya: RAI 1980’lerde 3 partiye paylaştırılmıştı.', 'Almanya özel kanallar: RTL, SAT 1.'],
      q: 'Fransız-Alman ortaklığıyla kurulan reklamsız kültür kanalı hangisidir?', a: 'Arte',
      h: 'Arte = Art (sanat). İngiliz BBC, İtalyan RAI, Alman ARD-ZDF, Japon NHK.' },
    { id: '10-abd', e: '🇺🇸', t: 'ABD, İran, Yunanistan', p: 6,
      s: ['ABD’de yayıncılık üç büyük şirketin elindedir: **NBC, CBS ve ABC**. Her birinin 200’den fazla kanalı vardır.',
          'Haber kanalları **CNN** ve **Fox News**’tür.',
          '**HBO**’da her program için ücret ödenir. **PBS** ise kamu yayıncısıdır.',
          'ABD’de yayınları **FCC** denetler. FCC, Federal İletişim Komisyonu demektir. **1934**’te kuruldu.',
          '**İran**’da İİC 28 dilde radyo, **8 dilde** TV yayını yapar.',
          '**Yunanistan**’ın kamu yayıncısı **ERT**’dir.'],
      q: 'ABD’de radyo-TV yayınlarını denetleyen kurum hangisidir?', a: 'FCC (Federal İletişim Komisyonu, 1934)',
      h: 'Üç büyük: N-C-A (NBC, CBS, ABC). Denetçi FCC, 1934.' },
    { id: '10-itu', e: '🎓', t: 'Türkiye: İTÜ televizyonu', p: 7,
      s: ['Türkiye’de TV **İTÜ** ile başladı. İTÜ **1952**’de laboratuvarda deneme yayınları yaptı.',
          'Yayınlar önce **Gümüşsuyu** binasında izlendi. Sonra **Beyoğlu**’nda izlendi.',
          'İlk yayında bir **Kore Savaşı** filmi gösterildi. Gazeteci **Burhan Felek** de canlı konuştu.',
          'Yayınlar **15 günde bir** yapılırdı. Saat **17.00 ile 18.00** arasındaydı.',
          '**1966**’da yaklaşık **2000** alıcı vardı.',
          '**1970**’te bir öğrenci saldırısı oldu ve yayın kesildi. Donanım **TRT’ye** verildi.'],
      q: 'Türkiye’de televizyonun başlangıcı kabul edilen yayınlar hangisidir?', a: 'İTÜ’nün 1952 deneme yayınları',
      h: 'İTÜ 52: Kore filmi + Burhan Felek. “İki haftada bir, beşten altıya”.' },
    { id: '10-trt', e: '📡', t: 'TRT’nin ilk yayını', p: 8,
      s: ['**1963**’te 14 radyo çalışanı eğitime gönderildi. **Hamburg Televizyonu**’na gittiler.',
          '**1964**’te TRT kanunu çıktı. **Almanya**’dan teknik yardım istendi.',
          'İlk stüdyo **Ankara’da bir apartman katındaydı**. Cihazları Almanya **bağışladı**.',
          'İlk yayın 30 Ocak 1968’de yapıldı. **Mahmut Tali Öngören** **Başlarken** adlı konuşmayı yaptı.',
          'Haberleri spiker **Zafer Cilasun** sundu. Yayın yaklaşık 1 saat sürdü. **1 milyon** kişi izledi.',
          'Amaç **ilkeli yayıncılıktı**. Eğlence bir amaç değil, bir **araçtı**.'],
      q: 'TRT’nin ilk yayını hangi tarihte yapıldı?', a: '30 Ocak 1968',
      h: '30 Ocak: “Başlarken” Öngören, haberde Cilasun. Ö-C: Önce Cilasun’a söz.' },
    { id: '10-trt70', e: '🎞️', t: 'TRT 1970’ler ve 1980’ler', p: 8,
      s: ['**1971 darbesinden** sonra TRT özerkliğini kaybetti. Adı **tarafsız kamu iktisadi kuruluşu** oldu.',
          'Olimpiyatlar ve **Eurovision** naklen, yani canlı yayınlandı. Bölgeler için de programlar yapıldı.',
          '**1974 Kıbrıs Barış Harekâtı** canlı haberlerle verildi. Bu yüzden TV’ye ilgi arttı.',
          '**Halit Refiğ**, Metin Erksan ve Lütfi Akad TV dizileri çekti.',
          '1980’lerde **renkli TV** geldi. Açıköğretim dersleri ve Özal’ın **İcraatın İçinden** programı yayınlandı.',
          'Yeni kanallar açıldı: **TRT 2** 1986’da açıldı. TRT 3 ve TRT GAP 1989’da açıldı.'],
      x: ['Bölge programlarının yapıldığı yerler: Edirne, Antalya, Erzurum, Çukurova, Gaziantep, Diyarbakır.'],
      q: '1980’lerde TRT’deki en önemli yenilik nedir?', a: 'Renkli televizyon',
      h: '71 darbe: özerklik gitti. 74 Kıbrıs: ilgi arttı. 80’ler: renk geldi.' },
    { id: '10-kanallar', e: '🔢', t: 'TRT kanalları', p: 8,
      s: ['**TRT 1** 24 saat yayın yapan genel kanaldır.',
          '**TRT 2**, 18 Mart 2010’da **TRT Haber** oldu.',
          '**TRT 3** spor kanalıdır. TBMM TV ve TRT GAP da bu frekanstadır. TRT GAP, Doğu ve Güneydoğu için yayın yapar.',
          '**TRT Çocuk** **1 Kasım 2008**’de açıldı. TRT 4 ise 2011’de kapandı ve yerine TRT Okul açıldı.',
          '**TRT 6** **Kırmançi ve Zazaca** yayın yapar. TRT Türk Kafkasya ve Orta Asya için yayın yapar.',
          '**TRT Avaz** **21 Mart 2009**’da, yani Nevruz gününde açıldı.'],
      x: ['TRT Müzik 2009’da açıldı. Açılışı Bülent Arınç yaptı.', 'TRT Belgesel 2009’da açıldı.', 'TRT Arapça 4 Nisan 2010’da açıldı. 350 milyonluk bir bölgeye yayın yapar.', 'TRT HD Haziran 2010’da açıldı. Görüntüsü 1920×1080’dir.', 'TRT Diyanet 2013’te açıldı.'],
      q: 'Nevruz günü (21 Mart 2009) yayına başlayan TRT kanalı hangisidir?', a: 'TRT Avaz',
      h: 'Avaz = ses, Nevruz’da “avazı çıktı”. TRT 2 = Haber oldu.' },
    { id: '10-star', e: '⭐', t: 'Star 1 ve özel TV’ler', p: 10,
      s: ['1990’da **Magic Box**, yani **Star 1**, Türkiye’ye yayın yapmaya başladı. Yayın Eutelsat uydusundan geliyordu.',
          'Programlar Türkiye’de hazırlanırdı. Sonra uyduyla **Almanya**’ya gönderilirdi. Oradan **geri** Türkiye’ye verilirdi.',
          'Bunun sebebi şuydu: **Anayasa** özel kanala izin vermiyordu.',
          'Star 1, **1. Futbol Ligi**’nin yayın hakkını satın aldı. Bu hak önce TRT’deydi.',
          'Ardından başka kanallar geldi: **Teleon**, Show TV, Kanal 6, ATV, Kanal D.',
          'İlk paralı kanal **Cine 5** oldu.'],
      q: 'Türkiye’nin ilk özel televizyon kanalı hangisidir?', a: 'Magic Box (Star 1), 1990',
      h: 'Star 1 = Almanya üzerinden “sihirli kutu” (Magic Box) hilesi.' },
    { id: '10-rtuk', e: '⚖️', t: 'Anayasa 133 ve RTÜK', p: 10,
      s: ['1982 Anayasasının **133. maddesi** şöyle diyordu: Radyo ve TV **ancak devlet** tarafından kurulur.',
          '**1993**’te bu madde değişti. Radyo ve TV kurmak **serbest** oldu. Şartları kanun belirleyecekti.',
          '1994’te **3984 sayılı** kanun meclisten geçti. Aynı yıl **RTÜK** kuruldu.',
          'RTÜK **uyarı** verebilir. Programı durdurabilir. **Para cezası** da verebilir.',
          'Bugün yaklaşık **553 kanal** vardır.',
          'Bunların 247’si karasal, **205**’i uydu, **101**’i kablo kanalıdır.'],
      q: 'Özel radyo-TV’lere yasal dayanak sağlayan Anayasa değişikliği hangi yıl yapıldı?', a: '1993 (madde 133)',
      h: '133, 93’te değişti, 94’te 3984 ve RTÜK. “Üç-üç, dokuz-üç, dokuz-dört”.' }
  ],
  timeline: [
    [1856, '1856', 'Caselli pantelegraf'],
    [1923, '1923', 'Zworykin ikonoskop'],
    [1939, '1939', 'Kuzey Amerika’da ilk TV yayını'],
    [1952, '1952', 'İTÜ deneme yayınları'],
    [1953, '1953', 'Japonya’da NHK televizyonu'],
    [1954, '1954', 'İngiltere’de ITV'],
    [1964, '1964', 'TRT kuruldu; BBC iki kanal'],
    [1968, '30 Ocak 1968', 'TRT’nin ilk yayını'],
    [1971, '1971', 'TRT özerkliğini kaybetti'],
    [1974, '1974', 'Kıbrıs Harekâtı naklen; İtalya kararı'],
    [1986, '1986', 'TRT 2'],
    [1990, '1990', 'Star 1 (Magic Box)'],
    [1993, '1993', 'Anayasa 133 değişti'],
    [1994, '1994', '3984 sayılı kanun, RTÜK'],
  ],
  pairs: [
    ['Zworykin', 'İkonoskop'], ['Caselli', 'Pantelegraf'], ['NHK', 'Japonya'], ['RAI', 'İtalya'],
    ['ARD ve ZDF', 'Almanya'], ['ERT', 'Yunanistan'], ['FCC', 'ABD denetimi'], ['Arte', 'Fransız-Alman reklamsız'],
    ['Mahmut Tali Öngören', '“Başlarken”'], ['Burhan Felek', 'İTÜ ilk yayın'], ['Cine 5', 'İlk paralı kanal'], ['RTÜK', '1994'],
  ],
};

export const rows = `
10|3|TV’nin doğuşu|Televizyon başlangıçta neyin uzantısı olarak doğdu?|Radyonun|Sinemanın|Telefonun|Fotoğrafın|Jeanneney’e göre TV radyonun çelimsiz bir uzantısı olarak doğdu.|Telgrafın
10|3|TV’nin doğuşu|Televizyonun deneme dönemini uzatan olay hangisidir?|İkinci Dünya Savaşı|Birinci Dünya Savaşı|1929 Ekonomik Bunalımı|Soğuk Savaş|Mühendislerin çabası savaşa kaydığı için TV sekteye uğradı.|Kore Savaşı
10|3|TV’nin doğuşu|Televizyonda devlet tekelinin sorgulanmasının asıl nedeni neydi?|Hükümetlerin habere hâkimiyetine halkın tepkisi|Lisans sürecinde bölgesel kanalların dışlanması|Reklam gelirlerinin kamu bütçesine aktarılması|Program saatlerinin merkezden belirlenmesine tepki|Neden çeşitlilikten çok, haber üzerindeki devlet hâkimiyetine tepkiydi.|Ücretli yayınların abonelerin erişimini daraltması
10|3|TV’nin doğuşu|ABD’de televizyon nasıl örgütlendi?|Reklamla finanse edilen büyük özel şebekeler|Abonelikle finanse edilen büyük özel şebekeler|Lisans harcıyla finanse edilen özerk kamu şebekeleri|Vergiyle finanse edilen federal kamu istasyonları|ABD’de amaç azami seyirciye ulaşmaktı.|Bağışla finanse edilen bölgesel eğitim istasyonları
10|3|TV’nin doğuşu|Avrupa’da 1980’lerin ortasına kadar hangi tür televizyonlar gelişti?|Hükümet kontrollü kamu televizyonları|Reklamla finanse edilen ulusal özel şebekeler|Abonelikle finanse edilen bölgesel kablo kanalları|Lisans geliriyle yönetilen ticari uydu ağları|Bu kanallar gelişmiş ve popüler kültürün sentezini aradı.|Bağışla finanse edilen yerel eğitim televizyonları
10|3|Gelişim|“Televizyon” kelimesindeki “tele” ne anlama gelir?|Uzak|Görme|Ses|Hareket|Tele Yunanca uzak, visio Latince görme demektir.|Görüntü
10|3|Gelişim|Uzağa resim gönderme hayalinin tanıklığını hangi yazarda buluruz?|Jules Verne|H. G. Wells|Edgar Allan Poe|Mary Shelley|Jules Verne’in yazılarında bu hayal görülür.|Robert Louis Stevenson
10|3|Gelişim|1856’da pantelegrafı icat eden kimdir?|İtalyan Caselli|Arthur Korn|Édouard Belin|Paul Nipkow|Pantelegraf Fransız PTT’sinde el yazısı mesaj için kullanıldı.|Frederick Bakewell
10|3|Gelişim|Belinograf aslında hangi aracın atasıdır?|Faks makinesinin|Televizyon alıcısının|Telgraf makinesinin|Telefonun|Nokta nokta iletim yaptığı için faksın atasıdır.|Fotoğraf makinesinin
10|3|Gelişim|Televizyon hangi keşiflerden doğdu?|Fotoelektrik keşiflerden|Elektromanyetik indüksiyon keşiflerinden|Elektrokimyasal kayıt keşiflerinden|Fotoğrafik pozlama keşiflerinden|Bazı cisimlerin elektrik enerjisini ışığa çevirmesi temeldir.|Akustik kayıt keşiflerinden
10|3|Gelişim|Satır sayısı artınca ne olur?|Maliyet artar, resim daha net olur|Maliyet artar, resim daha az net olur|Maliyet düşer, resim daha net olur|Maliyet düşer, resim daha az net olur|Bu yüzden en uygun satır sayısı uzun süre tartışıldı.|Maliyet aynı kalır, resim daha net olur
10|4|Gelişim|Arthur Korn’a göre bir fotoğrafın aktarım süresi ne olmalıydı?|6 dakika yerine en az saniyenin üçte biri|6 dakika yerine 3 saniye|6 dakika yerine saniyenin onda biri|6 dakika yerine 30 saniye|Korn telefotoğrafın en az on kat hızlanması gerektiğini söyledi.|6 dakika yerine 3 dakika
10|4|Gelişim|1923’te ikonoskop için bröve alan kimdir?|Vladimir Zworykin|Arthur Korn|Lee de Forest|John Logie Baird|İkonoskop hareketli görüntüyü analiz eden ilk tüptür.|Philo Farnsworth
10|4|Gelişim|Zworykin hangi şirket için çalışıyordu?|Westinghouse|RCA|Telefunken|Siemens|Kariyerine çar ordusunda başladı, Westinghouse için çalıştı.|General Electric
10|4|Yayınlar|Kuzey Amerika’da ilk televizyon yayınları hangi yıl başladı?|1939|1923|1936|1945|Savaş TV’nin kitleselleşmesini yaklaşık on yıl geciktirdi.|1952
10|4|Yayınlar|Televizyon 1950’lerde ilk içeriğini nereden aldı?|Radyo ve sinemadan|Radyo ve tiyatrodan|Sinema ve gazeteden|Gazete ve radyodan|Kısa sürede komedi ve macera dizileri öne çıktı.|Sinema ve tiyatrodan
10|4|Yayınlar|1953’te sıkılan yurttaşın evde TV izlemeyi tercih ettiğini günlüğüne yazan başkan kimdir?|Eisenhower|Franklin D. Roosevelt|John F. Kennedy|Harry S. Truman|Bir dolarlık bilet yerine evde TV daha ucuz ve konforluydu.|Lyndon B. Johnson
10|4|Yayınlar|ABD’de haftalık sinema seyircisi 1948’de 90 milyondan 1956’da kaça düştü?|47 milyon|37 milyon|57 milyon|67 milyon|Televizyon seyirciyi salonlardan evlere çekti.|77 milyon
10|4|Yayınlar|ABD’de sinema salonu sayısı hangi yıl 20.000 ile zirve yaptı?|1945|1939|1948|1950|1956’da sayı 14.509’a indi.|1956
10|4|Yayınlar|1948’de ABC’yi satın almaya çalışan film şirketi hangisidir?|Twentieth Century Fox|MGM|Paramount|Warner Bros|Film şirketleri TV lisanslarını ele geçirmeye çalıştı.|Universal Pictures
10|4|Teknik|Televizyonda vakum tüplerinin yerini ne aldı?|Transistör|Entegre devre|İkonoskop|Katot ışınlı tüp|Transistörü entegre devreler izledi.|Görüntü bobini
10|5|Yaygınlaşma|1960’ların ortasında dünya çapında TV izleyicisi kaçı aştı?|750 milyon|550 milyon|650 milyon|850 milyon|90’dan fazla ülkede TV istasyonu kurulmuştu.|950 milyon
10|5|Yaygınlaşma|Japonya’da 1953’te televizyonu halka tanıtan kurum hangisidir?|NHK|TBS|Fuji TV|TV Asahi|Aynı yıl binlerce kişi canlı güreş maçı izledi.|Tokyo Channel 12
10|5|Yaygınlaşma|Japonya’da bir milyon televizyon satışını sağlayan olay hangisidir?|Kraliyet düğünü|Tokyo Olimpiyatları|Güreş maçı|Tahta çıkış töreni|İngiliz kraliyet düğününe benzer bir etki yarattı.|Beyzbol finali
10|5|Yaygınlaşma|1946’da Fransa’da bütün siyasi partiler neyi destekledi?|Radyo ve televizyonun kamulaştırılmasını|Radyo ve televizyonun özel işletmelere devrini|Yalnızca radyonun kamulaştırılmasını|Yalnızca televizyonun kamulaştırılmasını|Yedi yıl sonra yine de sadece 60.000 evde TV vardı.|Radyo ve televizyonda karma finansmanı
10|5|Yaygınlaşma|Fransa 1954’te kaç yeni verici için beş yıllık plan yaptı?|45|35|40|50|Plan ulusal TV ağını genişletmek içindi.|55
10|5|Yaygınlaşma|İtalya’da özel yayıncılığın önünü açan Anayasa Mahkemesi kararı hangi yıldadır?|1974|1964|1970|1976|1975 Yayıncılık Yasası’ndan sonra özel istasyonlarda patlama yaşandı.|1984
10|5|Yaygınlaşma|1978’de İtalya’da kaç yerel televizyon istasyonu vardı?|En az 506|En az 405|En az 450|En az 560|Ayrıca 2275 radyo istasyonu vardı; kişi başına istasyonda ABD’yi geçti.|En az 605
10|5|İngiltere|İngiltere’de 1954’te yayın izni verilen reklamlı özel TV şebekesi hangisidir?|ITV|BBC 2|Channel 4|TV-am|İngiltere özel TV konusunda Avrupa’da öncüdür.|Sky TV
10|5|İngiltere|BBC hangi yıl iki kanaldan yayına geçti?|1964|1954|1955|1967|BBC hükümetten bağımsız, kamu eğitimi amaçlı kaldı.|1969
10|5|İngiltere|IBA kurallarına göre ITV şirketlerinin saatlik reklam süresi en fazla kaç dakikaydı?|7|5|6|8|On altı ITV şirketinin en önemlisi Thames Television’dı.|9
10|5|İngiltere|1983’te İngiltere’de haftalık 500 saatlik programın en büyük payı kime aitti?|BBC’nin iki kanalına (287 saat)|ITV’nin bölgesel şirketlerine|Channel 4’ün programlarına|TV-am’in sabah kuşağına|ITV 105, Channel 4 75, TV a.m. 21 saat aldı.|S4C’nin bölgesel yayınlarına
10|6|Dünya|Günümüzde televizyonculuğun en çok geliştiği bölgeler hangileridir?|Kuzey Amerika ve Avrupa|Doğu Asya ve Avrupa|Kuzey Amerika ve Doğu Asya|Güney Amerika ve Avrupa|Afrika ve Asya’da TV ile tanışmamış milyonlarca aile vardır.|Okyanusya ve Kuzey Amerika
10|6|Dünya|Birçok ülkede TV dizilerinin yarıdan fazlası nereden ithal edilir?|ABD’den|İngiltere’den|Japonya’dan|Fransa’dan|ABD sinemada olduğu gibi TV’de de üstündür.|İtalya’dan
10|6|Dünya|Dünyanın en büyük kamusal yayıncı kuruluşu hangisidir?|BBC|NHK|RAI|PBS|BBC savaşta bile özerkliğini ve tarafsızlığını korudu.|CBC
10|6|Dünya|Fransız-Alman devlet ortaklığıyla kurulan reklamsız kanal hangisidir?|Arte|TV5|Canal Plus|TF1|Arte ortak Avrupa bilinci oluşturmaya çalışır.|France 2
10|6|Dünya|İtalya’da kamu yayıncılığını üstlenen kurum hangisidir?|RAI|Mediaset|La7|Sky Italia|RAI 1993’te tekrar özerkleştirildi.|Telemontecarlo
10|6|Dünya|Medya gücü sayesinde başbakanlığa yükselen İtalyan kimdir?|Berlusconi|Romano Prodi|Aldo Moro|Bettino Craxi|Berlusconi üçü ulusal, 100’den fazla özel kanalın sahibiydi.|Giulio Andreotti
10|6|Dünya|Almanya’daki iki özerk radyo-TV kuruluşu hangileridir?|ARD ve ZDF|RTL ve SAT.1|ARD ve RTL|ZDF ve SAT.1|Özel kanalların en büyükleri RTL ve SAT 1’dir.|ZDF ve ProSieben
10|6|Dünya|Almanya’da evinde radyo-TV olanlar aylık ücreti hangi kuruma öder?|GEZ|Federal Posta İdaresi|ARD’nin bölgesel kuruluşları|Federal Ağ Ajansı|GEZ, Radyo-Televizyon Ücretleri Toplama Kurumu’dur.|ZDF’nin yayın merkezi
10|6|Dünya|ABD’de yayıncılık hangi üç şebekenin tekelindedir?|NBC, CBS ve ABC|ABC, CBS ve PBS|NBC, ABC ve Fox|CBS, NBC ve PBS|Her biri 200’den fazla kanalı yönetir.|ABC, CBS ve CNN
10|7|Dünya|ABD’de yayınları denetleyen FCC hangi yıl kuruldu?|1934|1927|1931|1939|FCC yayın izni verir, tekelleşmeyi sınırlar, kamu çıkarını gözetir.|1948
10|7|Dünya|ABD’de üye televizyonlara kültür ve eğitim programları dağıtan kamu kuruluşu hangisidir?|PBS|NPR|CPB|BBC|HBO ise program başına ücretli yayın yapar.|CBS
10|7|Dünya|Yunanistan’da kamu yayıncılığını hangi kurum üstlenmiştir?|ERT|ANT1|Mega|Alpha TV|Başlıca özel kanallar Mega, Alpha, Delta ve Star’dır.|Star Channel
10|7|Türkiye|Türkiye’de televizyonun başlangıcı kabul edilen yayınlar hangisidir?|İTÜ’nün 1952 deneme yayınları|TRT’nin 1968 Ankara deneme yayını|İTÜ’nün 1960 düzenli yayınları|Star 1’in 1990 uydu yayını|İTÜ bir laboratuvar çalışması olarak başlattı.|TRT’nin 1972 haftalık yayınları
10|7|Türkiye|İTÜ’nün ilk yayınında canlı konuşma yapan gazeteci kimdir?|Burhan Felek|Zafer Cilasun|Mahmut Tali Öngören|Abdi İpekçi|Önce Kore Savaşı ile ilgili bir film gösterildi.|Vedat Nedim Tör
10|7|Türkiye|İTÜ’nün ilk yayınları ne sıklıkla yapılıyordu?|15 günde bir, 17.00-18.00 arası|Haftada bir, 17.00–18.00 arası|15 günde bir, 19.00–20.00 arası|Haftada bir, 19.00–20.00 arası|İçerik tiyatro, müzik, sağlık, çocuk ve kültür programlarıydı.|Ayda bir, 17.00–18.00 arası
10|7|Türkiye|İTÜ yayınları ne zaman ve neden kesildi?|1970’te bir grup öğrencinin saldırısıyla|1968’de TRT deneme yayınına başlayınca|1963’te eğitim ekibi Almanya’ya gönderilince|1972’de TRT yayın saatlerini artırınca|Sonra İTÜ teknik donanımını TRT’ye devretti.|1970’te TRT ile yayın bölgeleri çakışınca
10|8|TRT|1963’te 14 radyo çalışanı televizyon eğitimi için nereye gönderildi?|Hamburg Televizyonu’na|Berlin Televizyonu’na|Köln Televizyonu’na|BBC’ye|Almanya TRT’ye teknik yardım ve bağış cihaz verdi.|RAI’ye
10|8|TRT|TRT’nin ilk yayını hangi tarihte yapıldı?|30 Ocak 1968|1 Mayıs 1964|29 Ekim 1967|30 Ocak 1969|Yayın yaklaşık 1 saat sürdü ve 1 milyon kişi izledi.|1 Mart 1972
10|8|TRT|TRT’nin ilk yayınını “Başlarken” konuşmasıyla açan kimdir?|Mahmut Tali Öngören|Zafer Cilasun|Burhan Felek|Vedat Nedim Tör|Haberleri spiker Zafer Cilasun sundu.|Adnan Öztrak
10|8|TRT|TRT’nin ilk dönem yayınlarında eğlence nasıl görülüyordu?|Amaç değil araç olarak|Başlıca yayın amacı olarak|Yalnızca haberden sonraki dolgu olarak|Ticari gelirin kaynağı olarak|Amaç ilkeli yayıncılıktı.|Eğitimden bütünüyle ayrı bir kuşak olarak
10|8|TRT|1971 darbesinden sonra TRT ne hâline getirildi?|Tarafsız bir kamu iktisadi kuruluşu|Özerk kamu yayın kurumu|Bir bakanlığa bağlı genel müdürlük|Üniversiteye bağlı yayın merkezi|TRT Kanunu değişti, özerklik kaldırıldı.|Yerel yönetim yayın kuruluşu
10|8|TRT|Halkın televizyona ilgisini artıran 1974 olayı hangisidir?|Kıbrıs Barış Harekâtı’nın naklen verilmesi|İzmir Akdeniz Oyunları’nın naklen verilmesi|Kıbrıs haberlerinin yalnızca radyodan duyurulması|TRT’nin ilk renkli yılbaşı yayını|Harekât televizyonda adım adım verildi.|İstanbul vericisinin deneme yayınına geçmesi
10|8|TRT|1980’lerde TRT’deki en önemli yenilik nedir?|Renkli televizyon|Düzenli uydu yayıncılığı|Paralı televizyon|Yüksek çözünürlüklü yayın|Ayrıca Açıköğretim dersleri TV’den verildi.|Karasal sayısal yayın
10|8|TRT|Turgut Özal’ın hükümet icraatlarını anlattığı program hangisidir?|İcraatın İçinden|Başlarken|Gündem|Açık Oturum|Program düzenli yayınlandı; TV propagandası partiler arasında tartışma yarattı.|32. Gün
10|8|TRT|TRT 2 hangi yıl yayına başladı?|1986|1983|1984|1989|TRT 3 ve TRT GAP 1989’da yayına geçti.|1990
10|8|TRT kanalları|TRT 2 18 Mart 2010’da hangi kanala dönüştü?|TRT Haber|TRT Belgesel|TRT Müzik|TRT HD|TRT 2 kapanarak TRT Haber oldu.|TRT Türk
10|9|TRT kanalları|TRT 6 hangi lehçelerde yayın yapar?|Kırmançi ve Zazaca|Kırmançi ve Soranice|Soranice ve Zazaca|Zazaca ve Lurice|Haber, müzik, drama ve belgesel yayınlar.|Kırmançi ve Lurice
10|9|TRT kanalları|Nevruz günü 21 Mart 2009’da yayına başlayan kanal hangisidir?|TRT Avaz|TRT Türk|TRT Müzik|TRT Çocuk|Orta Asya, Kafkasya ve Balkanlar’daki Türk dili konuşanlara hitap eder.|TRT Belgesel
10|9|TRT kanalları|TRT Türk’ün yöneldiği bölge hangisidir?|Kafkasya ve Orta Asya|Balkanlar ve Avrupa|Kuzey Afrika ve Orta Doğu|Güney Asya ve Uzak Doğu|Dil ve düşünce birliği yaratmayı amaçlar.|Kuzey Amerika ve Okyanusya
10|9|TRT kanalları|TRT Arapça yayınıyla yaklaşık kaç milyonluk coğrafyaya hitap etmeyi amaçlar?|350 milyon|250 milyon|300 milyon|400 milyon|Kanal 4 Nisan 2010’da yayına başladı.|450 milyon
10|10|Özel TV|Türkiye’ye dönük ilk özel televizyon kanalı hangisidir?|Magic Box (Star 1)|Show TV|Kanal D|Cine 5|1990’da Eutelsat uydusundan kanal kiralayarak başladı.|Teleon
10|10|Özel TV|Star 1 programları Türkiye’ye nasıl ulaşıyordu?|Türkiye’de hazırlanıp uyduyla Almanya’ya, oradan Türkiye’ye|Almanya’da hazırlanıp Türkiye’deki karasal vericiler üzerinden|Türkiye’de hazırlanıp Almanya’ya uğramadan yerli verici üzerinden|Almanya’da hazırlanıp Türkiye’ye karasal kablo bağlantısıyla|Anayasa özel kanala izin vermediği için bu yol seçildi.|Türkiye’de hazırlanıp İngiltere üzerinden uyduyla Türkiye’ye
10|10|Özel TV|Türkiye’nin ilk paralı kanalı hangisidir?|Cine 5|Star 1|Teleon|HBB|Star 1’i Teleon, Show TV, Kanal 6, ATV gibi kanallar izledi.|Show TV
10|10|Özel TV|1982 Anayasası’nın 133. maddesi ilk hâliyle ne diyordu?|Radyo ve televizyon istasyonları ancak devlet eliyle kurulur|Radyo istasyonları devlet, televizyon istasyonları özel girişim eliyle kurulur|Radyo ve televizyon istasyonları kamu ve özel girişim eliyle kurulabilir|Radyo ve televizyon istasyonları yalnızca yerel yönetimler eliyle kurulur|Bu yüzden özel kanallar uzun süre tartışıldı.|Radyo ve televizyon istasyonları izinle yalnızca özel girişim eliyle kurulur
10|10|Özel TV|Özel radyo ve televizyonlara yasal dayanak sağlayan Anayasa değişikliği hangi yıl yapıldı?|1993|1990|1992|1994|Madde 133’e göre kurmak ve işletmek kanunla düzenlenecek şartlarla serbest oldu.|1995
10|10|Özel TV|RTÜK hangi yıl kuruldu?|1994|1990|1993|1995|3984 sayılı kanun gereği 1994’te kuruldu.|1997
10|10|Özel TV|RTÜK’ün yetkileri arasında hangisi vardır?|Uyarı, program durdurma ve para cezası vermek|Özel kanallarda görev alacak sunucuları atamak|Belediyelerin yayın bütçelerine ödenek ayırmak|Kanallar adına reklam sözleşmesi yapmak|RTÜK ulusal, bölgesel ve yerel yayıncıları denetler.|Kamu kanallarının günlük yayın akışını hazırlamak
10|10|Özel TV|Türkiye’de yaklaşık kaç televizyon kanalı olduğu sanılmaktadır?|553|453|503|603|247 karasal, 205 uydu, 101 kablo kanalı vardır.|653
`;
