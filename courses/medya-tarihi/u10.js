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
      s: ['Televizyon başlangıçta **radyonun çelimsiz bir uzantısı** olarak doğdu.',
          '**II. Dünya Savaşı** radyoyu “medyaların kralı” yaptı, televizyonu ise **geciktirdi**.',
          'Savaş sonrası radyo modeline yakın kaldı: **ABD’de ticari**, **Batı Avrupa’da kamusal**.',
          'Devlet tekeli sorgulandı. Neden? Halkın, hükümetin **habere hâkimiyetine** tepkisi.',
          'Bu görüş **Jeanneney**’e aittir.'],
      q: 'Televizyonun kitleselleşmesini geciktiren olay hangisidir?', a: 'İkinci Dünya Savaşı',
      h: 'Savaş radyoya taç giydirdi, TV’yi bekletti.' },
    { id: '10-modeller', e: '⚖️', t: 'İki model yeniden', p: 3,
      s: ['TV de akşamları **ailece** izlendi; **1980’lerin başına** kadar radyonun yerini almaya çalıştı.',
          '**ABD:** reklamla finanse edilen, **azami seyirci** isteyen **büyük özel şebekeler**.',
          '**Avrupa:** 1980’lerin ortasına kadar **hükümet kontrollü kamu televizyonları**.',
          'Avrupa kamu TV’si **gelişmiş kültür ile popüler kültürün sentezini** arıyordu.',
          'Program yapımcıları **radyo ve sinema** becerilerinden yararlandı.'],
      q: 'Avrupa kamu televizyonları neyin sentezini oluşturmaya çalıştı?', a: 'Gelişmiş kültür ile popüler kültürün',
      h: 'ABD = Alışveriş (reklam). AB = Ahlak-Bilgi (kamu).' },
    { id: '10-ad', e: '🔤', t: 'Televizyon kelimesi', p: 3,
      s: ['**Tele** = Yunanca **uzak**. **Visio** = Latince **görme**.',
          'Hareketli görüntü ve sesin başka bir yerdeki alıcıya **eşzamanlı ya da kısa gecikmeyle** aktarılması.',
          'İnsanlar uzağa resim göndermeyi çok önce hayal etti: **Jules Verne**’in yazıları.'],
      q: '“Televizyon” kelimesi hangi iki sözcükten oluşur?', a: 'Yunanca “tele” (uzak) ve Latince “visio” (görme)',
      h: 'Tele-vizyon = uzak-görü. Tele-fon = uzak-ses.' },
    { id: '10-pantelegraf', e: '✉️', t: 'Pantelegraf ve belinograf', p: 3,
      s: ['Önce **sabit resimler** gönderildi.',
          '**1856**: İtalyan **Caselli**, **pantelegrafı** icat etti.',
          'Fransız **PTT**’si el yazısı mesaj ve çizgi resim göndermek için kullandı.',
          '**Belinograf** fotoğraf gönderebiliyordu; ama televizyonun değil **faksın atası**ydı (nokta nokta iletim).'],
      q: 'Belinograf aslında hangi aracın atasıdır?', a: 'Faks makinesinin',
      h: 'Belinograf = Belge gönderir → Faks.' },
    { id: '10-tarama', e: '📏', t: 'Fotoelektrik ve satır sorunu', p: 3,
      s: ['TV, **fotoelektrik** keşiflerden doğdu.',
          'En büyük güçlük: **elektronik tarama** (elektronları satırlara dizmek).',
          '**Satır sayısı arttıkça maliyet de** artar, ama resim güzelleşir.',
          'Müşteriler, kısa sürede **eskiyeceğinden** korktukları alıcıları almaktan çekindi.'],
      q: 'Televizyonun aşması gereken en büyük teknik güçlük neydi?', a: 'Elektronik tarama (en uygun satır sayısı)',
      h: 'Çok satır = çok para + net resim.' },
    { id: '10-korn', e: '⏱️', t: 'Arthur Korn’un hesabı', p: 4,
      s: ['**Arthur Korn** üç sorun saydı: **analiz hızı**, **görüntünün yeniden oluşumu**, **aktarım kapasitesi**.',
          'Bir fotoğraf **altı dakika** yerine **saniyenin üçte biri**nde aktarılmalı.',
          'Telefotoğraf **en az on kat** hızlanmalı.'],
      q: 'Arthur Korn’a göre uzak görüntü sorunu ne zaman çözülür?', a: 'Bir fotoğraf 6 dakika yerine saniyenin üçte birinde aktarılabildiğinde',
      h: 'Korn: 6 dakikadan 1/3 saniyeye, 10 kat hız.' },
    { id: '10-zworykin', e: '🔬', t: 'Zworykin ve ikonoskop', p: 4,
      s: ['**1923**’te **Vladimir Zworykin** “**ikonoskop**” için bröve (patent) aldı.',
          'Gerçek anlamda hareketli görüntüyü analiz edip yeniden oluşturan **ilk tüp**.',
          'Kariyerine **çar ordusunun** iletişim biriminde başlamıştı; **Westinghouse** için çalışıyordu.',
          'Önce radyo için kullanılan **elektronik tüp** teknolojisinin gelişmesi beklendi.'],
      q: 'Hareketli görüntüyü analiz eden ilk tüp hangisidir?', a: 'İkonoskop (Zworykin, 1923)',
      h: 'İkon = resim, skop = bakmak. Zworykin = Z ile son harf, ama ilk tüp.' },
    { id: '10-1939', e: '🇺🇸', t: 'Kuzey Amerika: 1939 ve 1950’ler', p: 4,
      s: ['Kuzey Amerika’da ilk yayın: **1939**.',
          'II. Dünya Savaşı TV’yi **yaklaşık on yıl** geciktirdi.',
          '**1950’lerin başında** satışlar patladı. Radyo artık **eskisi gibi olamayacaktı**.',
          'İlk içerik **radyo ve sinemadan**; en önemli yönelim **komedi ve macera dizileri**.'],
      q: 'Kuzey Amerika’da ilk televizyon yayınları hangi yıl başladı?', a: '1939',
      h: '1939 = savaşın başladığı yıl; TV doğdu ama savaş on yıl uyuttu.' },
    { id: '10-sinema', e: '🎟️', t: 'TV sinemayı vurdu', p: 4,
      s: ['**Eisenhower (1953)**: Sıkılan yurttaş bir dolarlık bilet yerine evde TV’yi **daha ucuz ve konforlu** bulur.',
          'Haftalık sinema seyircisi: **1948’de 90 milyon → 1956’da 47 milyon**.',
          'Salon sayısı: **1945’te 20.000** (zirve), **1948’de 17.575**, **1956’da 14.509**.',
          '**1948**: **20th Century Fox**, **ABC**’yi satın almayı denedi.'],
      q: 'ABD’de haftalık sinema seyircisi 1948’den 1956’ya nasıl değişti?', a: '90 milyondan 47 milyona düştü',
      h: '90’dan 47’ye: seyirci yarıya indi.' },
    { id: '10-teknik', e: '🛰️', t: 'Teknik gelişmeler', p: 4,
      s: ['1950’lerde sorunlar: **karlı görüntü**, ses sorunları, kesilen sinyal (özellikle **banliyölerde**).',
          'Sonra: vakum tüp yerine **transistör**, ardından **entegre devre**.',
          'Ucuz **renkli alıcılar**, **kablolu yayın**, **uydu** bağlantıları geldi.'],
      q: 'Televizyonda eski vakum tüplerinin yerini ne aldı?', a: 'Transistör (sonra entegre devreler)',
      h: 'Tüp → Transistör → Entegre: T-T-E.' },
    { id: '10-1960', e: '🌐', t: '1960’lar ve Japonya', p: 5,
      s: ['**1960’ların ortası**: **90’dan fazla** ülkede istasyon, **750 milyonu** aşkın izleyici.',
          '**CBS**’nin Havana, Mexico City, Porto Riko ve 20 Kanada şehrinde iştiraki vardı.',
          'Amerikan modeli: **eğlence** ağırlıklı, siyasi alınganlıktan kaçan.',
          '**Japonya 1953**: **NHK** televizyonu tanıttı; ilk ticari istasyon kuruldu. Binlerce kişi **güreş maçı** izledi.',
          'Beş yıl sonra **kraliyet düğünü**: **bir milyon** televizyon satıldı.'],
      q: 'Japonya’da televizyonu 1953’te halka tanıtan kurum hangisidir?', a: 'NHK',
      h: 'NHK 53’te güreşle başladı; düğünle 1 milyon TV.' },
    { id: '10-fransa', e: '🇫🇷', t: 'Fransa ve İtalya', p: 5,
      s: ['**1946**: Fransa’daki **bütün partiler** radyo-TV’nin **kamulaştırılmasını** destekledi.',
          'Yedi yıl sonra yalnızca **60.000** evde TV vardı.',
          '**1954**: **45 verici** için beş yıllık ulusal plan.',
          '**İtalya 1974**: Anayasa Mahkemesi kararı **özel yayıncılığın** önünü açtı; **1975 Yayıncılık Yasası**.',
          '**1978**: İtalya’da **506 yerel TV**, **2275 radyo**. Kişi başı istasyonda **ABD’yi geçti**.',
          'On yıl sonra **İspanya** benzer karar aldı.'],
      q: '1978’de İtalya’da kaç yerel televizyon istasyonu vardı?', a: 'En az 506',
      h: 'İtalya’da patlama: 74 karar, 75 yasa, 78’de 506 TV.' },
    { id: '10-ingiltere', e: '🇬🇧', t: 'İngiltere: BBC ve ITV', p: 5,
      s: ['**1954**: muhafazakâr hükümet reklamla finanse edilen **ITV**’ye izin verdi. İngiltere özel TV’de **öncü**.',
          '**BBC** yine esas öğe: hükümetten **bağımsız**, **kamu eğitimi** amaçlı.',
          'BBC **1964**’te **iki kanala** geçti.',
          'IBA kuralı: **16 ITV şirketi** (en önemlisi **Thames Television**), saatte en fazla **7 dakika** reklam.',
          '**1983**: haftada **500 saat** program: BBC **287**, ITV **105**, **Channel 4 75**, **TV a.m. 21**.'],
      q: 'İngiltere’de 1954’te yayın izni alan reklamlı özel televizyon hangisidir?', a: 'ITV (Independent Television)',
      h: 'ITV = İngiliz Ticari Vizyon. Saatte 7 dakika reklam.' },
    { id: '10-dunya', e: '🗺️', t: 'Günümüzde dünya TV’si', p: 6,
      s: ['En gelişmiş bölgeler: **Kuzey Amerika ve Avrupa**.',
          'Afrika ve Asya’da TV ile tanışmamış **milyonlarca aile** var.',
          'Avrupa’da **devletçi ve çoğulcu** sistem hâkim.',
          '**1980’lerin özelleştirme rüzgârı** Avrupa’da özel yayıncılığı büyüttü.',
          'Pek çok ülkede dizi ve programların **yarıdan fazlası ABD’den** ithal.'],
      q: 'Avrupa’da özel yayıncılığın gelişmesini sağlayan rüzgâr hangi yıllarda esti?', a: '1980’lerde (özelleştirme ve piyasa ekonomisi)' ,
      h: '80’ler = özelleştirme rüzgârı.' },
    { id: '10-ulkeler', e: '🏳️', t: 'Ülke ülke kamu yayıncıları', p: 6,
      s: ['**İngiltere: BBC**. Dünyanın en büyük kamu yayıncısı; savaşta bile **tarafsız**. Özel: **ITV, Channel Four, Sky TV**.',
          '**Fransa**: TF1, France 2, France 3, Canal Plus. **Arte** = Fransız-Alman, **reklamsız**. **TV 5** = 5 kıtada Fransızca.',
          '**İtalya: RAI**. 1980’lerde 3 partiye verildi, **1993**’te özerk. **Berlusconi** TV gücüyle başbakan oldu.',
          '**Almanya: ARD ve ZDF**. Özel: **RTL, SAT 1**. Her ev **GEZ**’e aylık ücret öder.',
          '**Japonya: NHK**. **Reklamsız**, ruhsat ücretiyle; bilimsel araştırmaya önem verir.'],
      q: 'Fransız-Alman ortaklığıyla kurulan reklamsız kültür kanalı hangisidir?', a: 'Arte',
      h: 'Arte = Art (sanat). İngiliz BBC, İtalyan RAI, Alman ARD-ZDF, Japon NHK.' },
    { id: '10-abd', e: '🇺🇸', t: 'ABD, İran, Yunanistan', p: 6,
      s: ['ABD: yayıncılık **NBC, CBS, ABC** üçlüsünün tekelinde (her biri 200+ kanal).',
          'Haber: **CNN** ve **Fox News**. **HBO**: program başına ücret. **PBS**: kamu yayıncısı.',
          'Yayınları **1934**’te kurulan **FCC** (Federal İletişim Komisyonu) denetler.',
          '**İran**: İİC 28 dilde radyo, **8 dilde** TV. **Yunanistan**: kamu yayıncısı **ERT**.'],
      q: 'ABD’de radyo-TV yayınlarını denetleyen kurum hangisidir?', a: 'FCC (Federal İletişim Komisyonu, 1934)',
      h: 'Üç büyük: N-C-A (NBC, CBS, ABC). Denetçi FCC, 1934.' },
    { id: '10-itu', e: '🎓', t: 'Türkiye: İTÜ televizyonu', p: 7,
      s: ['Türkiye’de TV’nin başlangıcı: **İTÜ**’nün **1952** laboratuvar deneme yayınları.',
          'Önce **Gümüşsuyu** binasında, sonra **Beyoğlu**’nda izlendi.',
          'İlk yayın: **Kore Savaşı** filmi + gazeteci **Burhan Felek**’in canlı konuşması.',
          '**15 günde bir**, **17.00-18.00** arası.',
          '**1966**’da yaklaşık **2000** alıcı vardı.',
          '**1970**’te öğrenci saldırısıyla kesildi; donanım **TRT’ye** devredildi.'],
      q: 'Türkiye’de televizyonun başlangıcı kabul edilen yayınlar hangisidir?', a: 'İTÜ’nün 1952 deneme yayınları',
      h: 'İTÜ 52: Kore filmi + Burhan Felek. “İki haftada bir, beşten altıya”.' },
    { id: '10-trt', e: '📡', t: 'TRT’nin ilk yayını', p: 8,
      s: ['**1963**: 14 radyo çalışanı eğitim için **Hamburg Televizyonu**’na gönderildi.',
          '**1964**: TRT kanunu çıktı; **Almanya**’dan teknik yardım istendi.',
          'İlk stüdyo **Ankara’da bir apartman katı**; cihazlar Almanya’nın **bağışı**.',
          '**30 Ocak 1968**: ilk yayın. **Mahmut Tali Öngören**’in “**Başlarken**” konuşması.',
          'Haberleri spiker **Zafer Cilasun** sundu. Yaklaşık **1 saat**, **1 milyon** izleyici.',
          'Amaç: **ilkeli yayıncılık**. Eğlence **amaç değil araç**.'],
      q: 'TRT’nin ilk yayını hangi tarihte yapıldı?', a: '30 Ocak 1968',
      h: '30 Ocak: “Başlarken” Öngören, haberde Cilasun. Ö-C: Önce Cilasun’a söz.' },
    { id: '10-trt70', e: '🎞️', t: 'TRT 1970’ler ve 1980’ler', p: 8,
      s: ['**1971 darbesi** sonrası TRT özerklikten çıktı: “**tarafsız kamu iktisadi kuruluşu**”.',
          'Olimpiyat, **Eurovision** naklen; Edirne, Antalya, Erzurum, Çukurova, Gaziantep, Diyarbakır’a **bölge programları**.',
          '**1974 Kıbrıs Barış Harekâtı** naklen haberleri ilgiyi artırdı.',
          '**Halit Refiğ, Metin Erksan, Lütfi Akad** TV dizileri çekti.',
          '**1980’ler**: **renkli TV**; Açıköğretim dersleri; Özal’ın “**İcraatın İçinden**”.',
          'Kanallar: **TRT 2 1986**, **TRT 3 ve TRT GAP 1989**.'],
      q: '1980’lerde TRT’deki en önemli yenilik nedir?', a: 'Renkli televizyon',
      h: '71 darbe → özerklik gitti. 74 Kıbrıs → ilgi arttı. 80’ler → renk geldi.' },
    { id: '10-kanallar', e: '🔢', t: 'TRT kanalları', p: 8,
      s: ['**TRT 1**: 24 saat genel kanal. **TRT 2** → **18 Mart 2010**’da **TRT Haber** oldu.',
          '**TRT 3**: spor; TBMM TV ve TRT GAP da bu frekansta. **TRT GAP**: Doğu ve Güneydoğu.',
          '**TRT Çocuk**: **1 Kasım 2008**. **TRT 4** 2011’de kapandı (TRT Okul açıldı).',
          '**TRT 6**: **Kırmançi ve Zazaca**. **TRT Türk**: Kafkasya ve Orta Asya.',
          '**TRT Müzik 2009** (Bülent Arınç açtı). **TRT Belgesel 2009**. **TRT Avaz 21 Mart 2009** (Nevruz).',
          '**TRT Arapça 4 Nisan 2010** (350 milyonluk coğrafya). **TRT HD Haziran 2010** (1920×1080). **TRT Diyanet 2013**.'],
      q: 'Nevruz günü (21 Mart 2009) yayına başlayan TRT kanalı hangisidir?', a: 'TRT Avaz',
      h: 'Avaz = ses, Nevruz’da “avazı çıktı”. TRT 2 = Haber oldu.' },
    { id: '10-star', e: '⭐', t: 'Star 1 ve özel TV’ler', p: 10,
      s: ['**1990**: **Magic Box (Star 1)**, **Eutelsat** uydusundan Türkiye’ye yayın.',
          'Programlar Türkiye’de hazırlanır, uyduyla **Almanya**’ya gönderilir, oradan **geri** Türkiye’ye verilirdi.',
          'Neden? **Anayasa** özel kanala izin vermiyordu.',
          'Star 1, TRT’nin elindeki **1. Futbol Ligi** yayın hakkını satın aldı.',
          'Ardından **Teleon**, Show TV, Kanal 6, ATV, Kanal D... **İlk paralı kanal: Cine 5**.'],
      q: 'Türkiye’nin ilk özel televizyon kanalı hangisidir?', a: 'Magic Box (Star 1), 1990',
      h: 'Star 1 = Almanya üzerinden “sihirli kutu” (Magic Box) hilesi.' },
    { id: '10-rtuk', e: '⚖️', t: 'Anayasa 133 ve RTÜK', p: 10,
      s: ['**1982 Anayasası madde 133**: radyo-TV **ancak devlet eliyle** kurulur.',
          '**1993**: madde değişti: kurmak ve işletmek **kanunla düzenlenecek şartlarla serbest**.',
          '**1994**: **3984 sayılı** kanun meclisten geçti; aynı yıl **RTÜK** kuruldu.',
          'RTÜK: **uyarı**, **program durdurma**, **para cezası** verebilir.',
          'Bugün yaklaşık **553 kanal**: **247 karasal**, **205 uydu**, **101 kablo**.'],
      q: 'Özel radyo-TV’lere yasal dayanak sağlayan Anayasa değişikliği hangi yıl yapıldı?', a: '1993 (madde 133)',
      h: '133 → 93’te değişti → 94’te 3984 ve RTÜK. “Üç-üç, dokuz-üç, dokuz-dört”.' },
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
10|3|TV’nin doğuşu|Televizyon başlangıçta neyin uzantısı olarak doğdu?|Radyonun|Sinemanın|Telefonun|Gazetenin|Jeanneney’e göre TV radyonun çelimsiz bir uzantısı olarak doğdu.
10|3|TV’nin doğuşu|Televizyonun deneme dönemini uzatan olay hangisidir?|İkinci Dünya Savaşı|Birinci Dünya Savaşı|1929 buhranı|Soğuk Savaş|Mühendislerin çabası savaşa kaydığı için TV sekteye uğradı.
10|3|TV’nin doğuşu|Televizyonda devlet tekelinin sorgulanmasının asıl nedeni neydi?|Hükümetlerin habere hâkimiyetine halkın tepkisi|Program çeşitliliği isteği|Reklam şirketlerinin baskısı|Teknik yetersizlik|Neden çeşitlilikten çok, haber üzerindeki devlet hâkimiyetine tepkiydi.
10|3|TV’nin doğuşu|ABD’de televizyon nasıl örgütlendi?|Reklamla finanse edilen büyük özel şebekeler|Hükümet kontrollü kamu kanalları|Kilise yayınları|Üniversite istasyonları|ABD’de amaç azami seyirciye ulaşmaktı.
10|3|TV’nin doğuşu|Avrupa’da 1980’lerin ortasına kadar hangi tür televizyonlar gelişti?|Hükümet kontrollü kamu televizyonları|Reklamlı özel şebekeler|Paralı kablo kanalları|Uydu kanalları|Bu kanallar gelişmiş ve popüler kültürün sentezini aradı.
10|3|Gelişim|“Televizyon” kelimesindeki “tele” ne anlama gelir?|Uzak|Görme|Ses|Işık|Tele Yunanca uzak, visio Latince görme demektir.
10|3|Gelişim|Uzağa resim gönderme hayalinin tanıklığını hangi yazarda buluruz?|Jules Verne|Victor Hugo|Shakespeare|Dickens|Jules Verne’in yazılarında bu hayal görülür.
10|3|Gelişim|1856’da pantelegrafı icat eden kimdir?|İtalyan Caselli|Arthur Korn|Zworykin|Marconi|Pantelegraf Fransız PTT’sinde el yazısı mesaj için kullanıldı.
10|3|Gelişim|Belinograf aslında hangi aracın atasıdır?|Faks makinesinin|Televizyonun|Radyonun|Fotoğraf makinesinin|Nokta nokta iletim yaptığı için faksın atasıdır.
10|3|Gelişim|Televizyon hangi keşiflerden doğdu?|Fotoelektrik keşiflerden|Telgraf keşiflerinden|Matbaa keşiflerinden|Ses kaydı keşiflerinden|Bazı cisimlerin elektrik enerjisini ışığa çevirmesi temeldir.
10|3|Gelişim|Satır sayısı artınca ne olur?|Maliyet artar, resim daha net olur|Maliyet düşer, resim bozulur|Ses kalitesi azalır|Yayın mesafesi kısalır|Bu yüzden en uygun satır sayısı uzun süre tartışıldı.
10|4|Gelişim|Arthur Korn’a göre bir fotoğrafın aktarım süresi ne olmalıydı?|6 dakika yerine en az saniyenin üçte biri|1 saat yerine 1 dakika|1 dakika yerine 6 saniye|10 dakika yerine 1 dakika|Korn telefotoğrafın en az on kat hızlanması gerektiğini söyledi.
10|4|Gelişim|1923’te ikonoskop için bröve alan kimdir?|Vladimir Zworykin|Arthur Korn|Lee de Forest|John Logie Baird|İkonoskop hareketli görüntüyü analiz eden ilk tüptür.
10|4|Gelişim|Zworykin hangi şirket için çalışıyordu?|Westinghouse|RCA|Telefunken|Siemens|Kariyerine çar ordusunda başladı, Westinghouse için çalıştı.
10|4|Yayınlar|Kuzey Amerika’da ilk televizyon yayınları hangi yıl başladı?|1939|1923|1952|1968|Savaş TV’nin kitleselleşmesini yaklaşık on yıl geciktirdi.
10|4|Yayınlar|Televizyon 1950’lerde ilk içeriğini nereden aldı?|Radyo ve sinemadan|Gazeteden|Tiyatrodan|İnternetten|Kısa sürede komedi ve macera dizileri öne çıktı.
10|4|Yayınlar|1953’te sıkılan yurttaşın evde TV izlemeyi tercih ettiğini günlüğüne yazan başkan kimdir?|Eisenhower|Roosevelt|Kennedy|Truman|Bir dolarlık bilet yerine evde TV daha ucuz ve konforluydu.
10|4|Yayınlar|ABD’de haftalık sinema seyircisi 1948’de 90 milyondan 1956’da kaça düştü?|47 milyon|80 milyon|20 milyon|10 milyon|Televizyon seyirciyi salonlardan evlere çekti.
10|4|Yayınlar|ABD’de sinema salonu sayısı hangi yıl 20.000 ile zirve yaptı?|1945|1939|1956|1960|1956’da sayı 14.509’a indi.
10|4|Yayınlar|1948’de ABC’yi satın almaya çalışan film şirketi hangisidir?|Twentieth Century Fox|MGM|Paramount|Warner Bros|Film şirketleri TV lisanslarını ele geçirmeye çalıştı.
10|4|Teknik|Televizyonda vakum tüplerinin yerini ne aldı?|Transistör|Ikonoskop|Belinograf|Pantelegraf|Transistörü entegre devreler izledi.
10|5|Yaygınlaşma|1960’ların ortasında dünya çapında TV izleyicisi kaçı aştı?|750 milyon|75 milyon|7 milyar|1 milyon|90’dan fazla ülkede TV istasyonu kurulmuştu.
10|5|Yaygınlaşma|Japonya’da 1953’te televizyonu halka tanıtan kurum hangisidir?|NHK|BBC|RAI|CBS|Aynı yıl binlerce kişi canlı güreş maçı izledi.
10|5|Yaygınlaşma|Japonya’da bir milyon televizyon satışını sağlayan olay hangisidir?|Kraliyet düğünü|Olimpiyatlar|Güreş maçı|Deprem haberleri|İngiliz kraliyet düğününe benzer bir etki yarattı.
10|5|Yaygınlaşma|1946’da Fransa’da bütün siyasi partiler neyi destekledi?|Radyo ve televizyonun kamulaştırılmasını|Özel televizyonları|Reklamlı yayını|Televizyonun yasaklanmasını|Yedi yıl sonra yine de sadece 60.000 evde TV vardı.
10|5|Yaygınlaşma|Fransa 1954’te kaç yeni verici için beş yıllık plan yaptı?|45|5|450|60|Plan ulusal TV ağını genişletmek içindi.
10|5|Yaygınlaşma|İtalya’da özel yayıncılığın önünü açan Anayasa Mahkemesi kararı hangi yıldadır?|1974|1964|1984|1994|1975 Yayıncılık Yasası’ndan sonra özel istasyonlarda patlama yaşandı.
10|5|Yaygınlaşma|1978’de İtalya’da kaç yerel televizyon istasyonu vardı?|En az 506|50|2275|10|Ayrıca 2275 radyo istasyonu vardı; kişi başına istasyonda ABD’yi geçti.
10|5|İngiltere|İngiltere’de 1954’te yayın izni verilen reklamlı özel TV şebekesi hangisidir?|ITV|BBC 2|Channel 4|Sky TV|İngiltere özel TV konusunda Avrupa’da öncüdür.
10|5|İngiltere|BBC hangi yıl iki kanaldan yayına geçti?|1964|1954|1936|1983|BBC hükümetten bağımsız, kamu eğitimi amaçlı kaldı.
10|5|İngiltere|IBA kurallarına göre ITV şirketlerinin saatlik reklam süresi en fazla kaç dakikaydı?|7|17|1|30|On altı ITV şirketinin en önemlisi Thames Television’dı.
10|5|İngiltere|1983’te İngiltere’de haftalık 500 saatlik programın en büyük payı kime aitti?|BBC’nin iki kanalına (287 saat)|ITV’ye|Channel 4’e|TV a.m.’e|ITV 105, Channel 4 75, TV a.m. 21 saat aldı.
10|6|Dünya|Günümüzde televizyonculuğun en çok geliştiği bölgeler hangileridir?|Kuzey Amerika ve Avrupa|Afrika ve Asya|Güney Amerika ve Okyanusya|Orta Doğu ve Afrika|Afrika ve Asya’da TV ile tanışmamış milyonlarca aile vardır.
10|6|Dünya|Birçok ülkede TV dizilerinin yarıdan fazlası nereden ithal edilir?|ABD’den|Japonya’dan|İngiltere’den|Hindistan’dan|ABD sinemada olduğu gibi TV’de de üstündür.
10|6|Dünya|Dünyanın en büyük kamusal yayıncı kuruluşu hangisidir?|BBC|NHK|RAI|PBS|BBC savaşta bile özerkliğini ve tarafsızlığını korudu.
10|6|Dünya|Fransız-Alman devlet ortaklığıyla kurulan reklamsız kanal hangisidir?|Arte|TV 5|Canal Plus|TF1|Arte ortak Avrupa bilinci oluşturmaya çalışır.
10|6|Dünya|İtalya’da kamu yayıncılığını üstlenen kurum hangisidir?|RAI|ERT|ARD|NHK|RAI 1993’te tekrar özerkleştirildi.
10|6|Dünya|Medya gücü sayesinde başbakanlığa yükselen İtalyan kimdir?|Berlusconi|Mussolini|Prodi|Moro|Berlusconi üçü ulusal, 100’den fazla özel kanalın sahibiydi.
10|6|Dünya|Almanya’daki iki özerk radyo-TV kuruluşu hangileridir?|ARD ve ZDF|RTL ve SAT 1|BBC ve ITV|RAI ve Arte|Özel kanalların en büyükleri RTL ve SAT 1’dir.
10|6|Dünya|Almanya’da evinde radyo-TV olanlar aylık ücreti hangi kuruma öder?|GEZ|RTÜK|FCC|IBA|GEZ, Radyo-Televizyon Ücretleri Toplama Kurumu’dur.
10|6|Dünya|ABD’de yayıncılık hangi üç şebekenin tekelindedir?|NBC, CBS ve ABC|CNN, Fox ve HBO|BBC, ITV ve Sky|PBS, HBO ve FCC|Her biri 200’den fazla kanalı yönetir.
10|7|Dünya|ABD’de yayınları denetleyen FCC hangi yıl kuruldu?|1934|1910|1954|1968|FCC yayın izni verir, tekelleşmeyi sınırlar, kamu çıkarını gözetir.
10|7|Dünya|ABD’de üye televizyonlara kültür ve eğitim programları dağıtan kamu kuruluşu hangisidir?|PBS|HBO|CNN|CBS|HBO ise program başına ücretli yayın yapar.
10|7|Dünya|Yunanistan’da kamu yayıncılığını hangi kurum üstlenmiştir?|ERT|RAI|NHK|İİC|Başlıca özel kanallar Mega, Alpha, Delta ve Star’dır.
10|7|Türkiye|Türkiye’de televizyonun başlangıcı kabul edilen yayınlar hangisidir?|İTÜ’nün 1952 deneme yayınları|TRT’nin 1968 yayını|Star 1’in 1990 yayını|Ankara Radyosu’nun 1938 yayını|İTÜ bir laboratuvar çalışması olarak başlattı.
10|7|Türkiye|İTÜ’nün ilk yayınında canlı konuşma yapan gazeteci kimdir?|Burhan Felek|Zafer Cilasun|Mahmut Tali Öngören|Abdi İpekçi|Önce Kore Savaşı ile ilgili bir film gösterildi.
10|7|Türkiye|İTÜ’nün ilk yayınları ne sıklıkla yapılıyordu?|15 günde bir, 17.00-18.00 arası|Her gün 24 saat|Haftada bir, akşam 20.00’de|Ayda bir, öğlen|İçerik tiyatro, müzik, sağlık, çocuk ve kültür programlarıydı.
10|7|Türkiye|İTÜ yayınları ne zaman ve neden kesildi?|1970’te bir grup öğrencinin saldırısıyla|1968’de TRT açılınca|1960 darbesiyle|1974 Kıbrıs harekâtıyla|Sonra İTÜ teknik donanımını TRT’ye devretti.
10|8|TRT|1963’te 14 radyo çalışanı televizyon eğitimi için nereye gönderildi?|Hamburg Televizyonu’na|BBC’ye|NHK’ya|RAI’ye|Almanya TRT’ye teknik yardım ve bağış cihaz verdi.
10|8|TRT|TRT’nin ilk yayını hangi tarihte yapıldı?|30 Ocak 1968|1 Mayıs 1964|29 Ekim 1952|30 Ocak 1933|Yayın yaklaşık 1 saat sürdü ve 1 milyon kişi izledi.
10|8|TRT|TRT’nin ilk yayınını “Başlarken” konuşmasıyla açan kimdir?|Mahmut Tali Öngören|Zafer Cilasun|Burhan Felek|Turgut Özal|Haberleri spiker Zafer Cilasun sundu.
10|8|TRT|TRT’nin ilk dönem yayınlarında eğlence nasıl görülüyordu?|Amaç değil araç olarak|Tek amaç olarak|Yasak olarak|Reklam aracı olarak|Amaç ilkeli yayıncılıktı.
10|8|TRT|1971 darbesinden sonra TRT ne hâline getirildi?|Tarafsız bir kamu iktisadi kuruluşu|Özel şirket|Özerk kurum|Askerî yayın birimi|TRT Kanunu değişti, özerklik kaldırıldı.
10|8|TRT|Halkın televizyona ilgisini artıran 1974 olayı hangisidir?|Kıbrıs Barış Harekâtı’nın naklen verilmesi|Renkli yayının başlaması|Eurovision birinciliği|Özel kanalların açılması|Harekât televizyonda adım adım verildi.
10|8|TRT|1980’lerde TRT’deki en önemli yenilik nedir?|Renkli televizyon|Uydu yayını|Özel kanallar|HD yayın|Ayrıca Açıköğretim dersleri TV’den verildi.
10|8|TRT|Turgut Özal’ın hükümet icraatlarını anlattığı program hangisidir?|İcraatın İçinden|Başlarken|Ana Haber|Pazar Sohbeti|Program düzenli yayınlandı; TV propagandası partiler arasında tartışma yarattı.
10|8|TRT|TRT 2 hangi yıl yayına başladı?|1986|1968|1989|1990|TRT 3 ve TRT GAP 1989’da yayına geçti.
10|8|TRT kanalları|TRT 2 18 Mart 2010’da hangi kanala dönüştü?|TRT Haber|TRT Belgesel|TRT Müzik|TRT HD|TRT 2 kapanarak TRT Haber oldu.
10|9|TRT kanalları|TRT 6 hangi lehçelerde yayın yapar?|Kırmançi ve Zazaca|Arapça ve Farsça|Azerice ve Kazakça|Rumca ve Ermenice|Haber, müzik, drama ve belgesel yayınlar.
10|9|TRT kanalları|Nevruz günü 21 Mart 2009’da yayına başlayan kanal hangisidir?|TRT Avaz|TRT Türk|TRT Müzik|TRT Çocuk|Orta Asya, Kafkasya ve Balkanlar’daki Türk dili konuşanlara hitap eder.
10|9|TRT kanalları|TRT Türk’ün yöneldiği bölge hangisidir?|Kafkasya ve Orta Asya|Avrupa|Arap dünyası|Amerika|Dil ve düşünce birliği yaratmayı amaçlar.
10|9|TRT kanalları|TRT Arapça yayınıyla yaklaşık kaç milyonluk coğrafyaya hitap etmeyi amaçlar?|350 milyon|35 milyon|3,5 milyar|50 milyon|Kanal 4 Nisan 2010’da yayına başladı.
10|10|Özel TV|Türkiye’ye dönük ilk özel televizyon kanalı hangisidir?|Magic Box (Star 1)|Show TV|Kanal D|Cine 5|1990’da Eutelsat uydusundan kanal kiralayarak başladı.
10|10|Özel TV|Star 1 programları Türkiye’ye nasıl ulaşıyordu?|Türkiye’de hazırlanıp uyduyla Almanya’ya, oradan Türkiye’ye|Doğrudan TRT vericisinden|Kablo ile İngiltere’den|Radyo dalgasıyla İtalya’dan|Anayasa özel kanala izin vermediği için bu yol seçildi.
10|10|Özel TV|Türkiye’nin ilk paralı kanalı hangisidir?|Cine 5|Star 1|Teleon|HBB|Star 1’i Teleon, Show TV, Kanal 6, ATV gibi kanallar izledi.
10|10|Özel TV|1982 Anayasası’nın 133. maddesi ilk hâliyle ne diyordu?|Radyo ve televizyon istasyonları ancak devlet eliyle kurulur|Radyo ve televizyon kurmak serbesttir|Televizyon yasaktır|Yabancı kanallar yasaktır|Bu yüzden özel kanallar uzun süre tartışıldı.
10|10|Özel TV|Özel radyo ve televizyonlara yasal dayanak sağlayan Anayasa değişikliği hangi yıl yapıldı?|1993|1990|1982|2000|Madde 133’e göre kurmak ve işletmek kanunla düzenlenecek şartlarla serbest oldu.
10|10|Özel TV|RTÜK hangi yıl kuruldu?|1994|1964|1983|2004|3984 sayılı kanun gereği 1994’te kuruldu.
10|10|Özel TV|RTÜK’ün yetkileri arasında hangisi vardır?|Uyarı, program durdurma ve para cezası vermek|Kanal sahibini tutuklamak|Gazete kapatmak|Seçim yapmak|RTÜK ulusal, bölgesel ve yerel yayıncıları denetler.
10|10|Özel TV|Türkiye’de yaklaşık kaç televizyon kanalı olduğu sanılmaktadır?|553|247|101|1000|247 karasal, 205 uydu, 101 kablo kanalı vardır.
`;
