// Ünite 13 · Türkiye'de İletişim Eğitimi ve Haber Ajansları. Kaynak: mediaTarihi/MI107_unite13.pdf ("p" = PDF sayfası).
// Soru satırı: ünite | sayfa | konu | soru | doğru | çeldirici 1 | çeldirici 2 | çeldirici 3 | açıklama

export const unit = {
  n: 13,
  title: 'İletişim eğitimi ve haber ajansları',
  short: 'Okullar ve ajanslar',
  color: '#5A6B2E',
  e: '🎓',
  cards: [
    { id: '13-enstitu', e: '🏛️', t: 'İlk adım: Gazetecilik Enstitüsü', p: 3,
      s: ['İlk girişim **1947**’de oldu. Gazeteciler Cemiyeti Başkanı **Sedat Simavi** İstanbul Üniversitesi’ne yazdı.',
          '24 Kasım 1949’da karar alındı. **İktisat Fakültesi**’ne bağlı bir **Gazetecilik Enstitüsü** kurulacaktı.',
          'Enstitü 1950’de **479 öğrenciyle** derse başladı. Eğitim **2 yıl** sürüyordu.',
          'Lise mezunları ve **2 yıl gazetecilik yapmış** kişiler alındı. Diploma almak için **polis memurları** da geldi.',
          'Ama çoğu öğrenci dersleri ilginç bulmadı. Bu yüzden derslere **devam etmedi**.'],
      q: 'Türkiye’de gazetecilik eğitimi için ilk girişimi kim yaptı?', a: 'Sedat Simavi (1947)',
      h: '47 istek, 49 karar, 50 ders. “Simavi sordu, İstanbul açtı”.' },
    { id: '13-hoca', e: '👨‍🏫', t: 'Hoca bulmak zordu', p: 3,
      s: ['Akademik eğitim almış sadece iki gazeteci vardı: **Ahmet Emin Yalman** ve **Zekeriya Sertel**.',
          'Ama Yalman’ın **zamanı yoktu**. Sertel ise **yurtdışındaydı**.',
          'Bu yüzden dersleri meslekten gazeteciler verdi. Örneğin **Cevat Fehmi Başkut**, **Burhan Felek** ve Şükrü Baban.',
          '1960’ta Öğrenci Derneği istedi. Eğitim **3 yıla** çıktı. Sonra **4 yıl** oldu.',
          'Okulun adı **Gazetecilik Halkla İlişkiler Yüksek Okulu** oldu.',
          '1982’de **YÖK** ile adı **Basın Yayın Yüksek Okulu** oldu.'],
      q: '1982’de YÖK yasasıyla İstanbul’daki okulun adı ne oldu?', a: 'İstanbul Üniversitesi Basın Yayın Yüksek Okulu',
      h: 'Süre 2, sonra 3 (1960), sonra 4 yıl. İsim: Enstitü, Yüksek Okul, BYYO.' },
    { id: '13-ankara', e: '🇺🇳', t: 'Ankara: UNESCO ve Hıfzı Topuz', p: 3,
      s: ['İstanbul’daki enstitü basını **dar** ele alıyordu. Sadece yazılı basına bakıyordu.',
          '**Şubat 1962**’de **Ankara Gazeteciler Cemiyeti** ODTÜ’ye başvurdu.',
          'ODTÜ bunu **BM Teknik Yardım Teşkilatı**’na iletti. O da **UNESCO**’ya iletti.',
          'UNESCO incelemek için **Dr. Hıfzı Topuz**’u gönderdi.',
          'ODTÜ uygun değildi. Çünkü **yeni kuruluyordu**. Eğitim dili de **İngilizceydi**.',
          'Bu yüzden istek **Siyasal Bilgiler Fakültesi**’ne gitti. **20 Haziran 1962**’de Haberleşme Enstitüsü fikri kabul edildi.'],
      q: 'ODTÜ iletişim okulu için neden uygun bulunmadı?', a: 'Henüz kuruluş aşamasındaydı ve eğitim dili İngilizceydi',
      h: 'ODTÜ: “Yeni + İngilizce”, olmaz. Topuz UNESCO’dan geldi.' },
    { id: '13-byyo', e: '🚪', t: 'Ankara BYYO kapılarını açıyor', p: 4,
      s: ['Okul sadece gazetecilik öğretmemeliydi. **TV, radyo, sinema** ve **halkla ilişkiler** de öğretmeliydi.',
          '30 Haziran 1964’te adı **Basın Yayın Yüksek Okulu** oldu. Bu karar **24 Ağustos 1964**’te Resmî Gazete’de çıktı.',
          'Program için dünyaya **anket** gönderildi. UNESCO da **Prof. Roger Clausse**’u gönderdi.',
          'Okul **7 Kasım 1965**’te eğitime başladı. İlk müdür **Prof. Dr. Fahir Armaoğlu** idi.',
          'Dört genç **UNESCO bursuyla** yurtdışına gitti: Yurdakul Fincancı, Haluk Şahin, **Oya Tokgöz** ve Aysel Aziz.',
          'Okulun üç bölümü vardı: **gazetecilik**, **radyo-televizyon** ve halkla ilişkiler.'],
      q: 'Ankara Üniversitesi SBF Basın Yayın Yüksek Okulu hangi tarihte eğitime başladı?', a: '7 Kasım 1965',
      h: '62 başvuru, 64 isim, 65 kapı açıldı. Armaoğlu = ilk müdür.' },
    { id: '13-ozel', e: '🏫', t: 'Özel gazetecilik okulları', p: 4,
      s: ['**8 Haziran 1965**’te **625 sayılı** Özel Öğretim Kurumları Kanunu çıktı.',
          '**1966**’da **İstanbul Özel Gazetecilik Yüksek Okulu** açıldı. Gündüz eğitimi 2 yıl, gece eğitimi 3 yıldı.',
          '**1967**’de Ankara’da **Başkent Özel Gazetecilik Yüksek Okulu** açıldı.',
          '**1968**’de İzmir’de **Karataş Özel Gazetecilik Okulu** açıldı.',
          '**Eylül 1971**’de bir yasa çıktı. Özel yüksek okullar **devlete** katıldı. Yani İktisadi ve Ticari İlimler Akademilerine bağlandı.',
          'Eskişehir’de Televizyon ile Eğitim Enstitüsü vardı. **1975**’te adı **Sinema TV Yüksek Okulu** oldu.'],
      q: 'Özel yüksek okulları devlete katan yasa ne zaman çıktı?', a: 'Eylül 1971',
      h: '66 İstanbul, 67 Ankara, 68 İzmir: her yıl bir şehir. 71’de hepsi devlete.' },
    { id: '13-yok', e: '📐', t: 'YÖK ve 41 sayılı kararname', p: 4,
      s: ['**2547 sayılı** yasayla **YÖK** kuruldu.',
          '**1982**’de **41 sayılı** kanun hükmünde kararname çıktı. Bu kararname yüksek öğretimi yeniden düzenledi.',
          'Ankara ve İstanbul’daki okullar **Basın-Yayın Yüksek Okulu** oldu. **Rektörlüklere** bağlandı.',
          'Akademiler üniversite oldu. Böylece **Gazi**, **Marmara** ve Ege BYYO’ları kuruldu.',
          'Bütün basın-yayın okulları **tek biçime** getirildi. Ama **Eskişehir**’de değişiklik yapılmadı.'],
      q: '1982’de yüksek öğretimi yeniden düzenleyen kararname kaç sayılıdır?', a: '41 sayılı kanun hükmünde kararname',
      h: 'YÖK = 2547. Kararname = 41. “25-47 YÖK, 4-1 tek tip”.' },
    { id: '13-fakulte', e: '🎓', t: 'İletişim fakülteleri doğuyor', p: 5,
      s: ['1992’de 3837 sayılı yasa çıktı. **Beş BYYO**, **İletişim Fakültesi** oldu.',
          'Ayrıca iki fakülte daha kuruldu: **Selçuk** İletişim Fakültesi Konya’da, **Anadolu** İletişim Bilimleri Fakültesi Eskişehir’de.',
          'Böylece toplam **7** fakülte oldu.',
          '1992-93 yılında **1428** yeni öğrenci vardı. Toplam öğrenci **5955** idi.',
          'Aynı yıl **792** mezun ve **738** lisansüstü öğrenci vardı.',
          'Bugün yaklaşık 50 fakülte vardır. **5’i Kıbrıs**’ta, **1’i Kırgızistan**’da, Manas Üniversitesi’ndedir.'],
      x: ['7 fakülte nerede? İstanbul **2**, Ankara **2**, İzmir **1**, Eskişehir **1**, Konya **1**.'],
      q: '1992’de 3837 sayılı yasayla kaç iletişim fakültesi oldu?', a: '7 (İstanbul 2, Ankara 2, İzmir 1, Eskişehir 1, Konya 1)',
      h: '92’de 5 + 2 = 7 fakülte. “İki İstanbul, iki Ankara, birer İzmir-Eskişehir-Konya”.' },
    { id: '13-ajans', e: '📡', t: 'İlk haber ajansları', p: 6,
      s: ['Gerçek anlamda ilk haber ajansı **Ağustos 1835**’te Fransa’da kuruldu.',
          'Bu ajans **Charles Louis Havas**’ın **çeviri bürosuydu**.',
          '1848’de ABD’de **New York Associated Press** kuruldu. 1892’de adı **Associated Press** oldu.',
          '1851’de **Julius Reuter** Londra’da **Reuters**’ı kurdu. Reuter, Alman asıllıydı.',
          'Almanya’da **Wolff** Haber Ajansı vardı. Metinde kuruluş yılı **1885** olarak geçer.'],
      q: 'Gerçek anlamda ilk haber ajansı nedir?', a: 'Havas’ın 1835’te Fransa’da kurduğu çeviri bürosu',
      h: 'H-A-R: Havas 35, AP 48, Reuters 51. “HAvas ARtı Reuters”.' },
    { id: '13-ap', e: '🇺🇸', t: 'Associated Press: AP', p: 6,
      s: ['AP bir **kooperatiftir**. Kâr amacı olmayan **ilk** ajanstır.',
          '**Mayıs 1848**’de kuruldu. Öncüsü **James Gordon Bennett**’tir.',
          'Kurucular **6 gazeteyi** temsil eden **10 kişiydi**.',
          'AP’nin 112 ülkede 15.000 abonesi ve **240 bürosu** vardır. 24 saat, **6 dilde** yayın yapar.',
          'Dünya nüfusunun **üçte birinden** fazlasına haber ulaştırır.',
          'Türkiye bülteninde günde **300 haber** vardır. Bir kısmını **Anadolu Ajansı** çevirir ve dağıtır.'],
      q: 'Kooperatif biçiminde, kâr beklemeden kurulan ilk haber ajansı hangisidir?', a: 'Associated Press (1848)',
      h: 'AP = “Ahbaplar Paylaşır”, yani kooperatif. 6 gazete, 10 kişi.' },
    { id: '13-reuters', e: '🇬🇧', t: 'Reuters', p: 6,
      s: ['Reuters en büyük **üç** ajanstan biridir. 24 dilde yayın yapar. Günde **2 milyon** kelime üretir.',
          'Reuters’ın özelliği şudur: **Sadece uluslararası** haber yayımlar.',
          'Kurucusunun asıl adı **Israel Beer Josaphat**’tır. Hristiyan oldu ve **Paul Julius Reuter** adını aldı.',
          '1941’de **Gazete Sahipleri Birliği** Reuters’ı satın aldı. Böylece bir **kooperatif** oldu.',
          'Gelirin **yüzde 85**’i **İngiltere dışından** gelir. Müşteri sayısı 1980’de 13.000’di. 2001’de 558.000 oldu.',
          'Türkiye’de **en geniş servis ağı** Reuters’ındır. **Türkiye Yatırım Servisi** de vardır.'],
      q: 'Reuters’ı diğer ajanslardan ayıran özellik nedir?', a: 'Yalnızca uluslararası haber yayımlaması',
      h: 'Reuters = dünyaya bakar, evine değil. Gelirin %85’i dışarıdan.' },
    { id: '13-afp', e: '🇫🇷', t: 'AFP', p: 7,
      s: ['AFP **1835**’te **Havas** çeviri bürosu olarak kuruldu.',
          'AFP **165 ülkede** çalışır. **2000** çalışanı vardır. Bunların 1200’ü gazetecidir.',
          'Fotoğraf dağıtımında **5 merkez** vardır.',
          'AFP’nin **54** anlaşmalı ajansı vardır.',
          'AFP, üç büyük ajanstan biri oldu. Bunu **1985 telefoto** hizmetine borçludur. Telefoto, fotoğrafı uzağa gönderme yoludur.'],
      x: ['5 fotoğraf merkezi: **Paris**, **Washington**, Hong Kong, Lefkoşe, Montevideo.'],
      q: 'AFP üç büyük ajanstan biri olmasını hangi hizmete borçludur?', a: '1985’teki telefoto hizmetine',
      h: 'AFP = Havas’ın torunu. 85’te fotoğrafla büyüdü.' },
    { id: '13-dpa', e: '🇩🇪', t: 'DPA ve ITAR-TASS', p: 7,
      s: ['**DPA**’yı **1949**’da Batı Almanya’daki gazete ve radyo sahipleri kurdu.',
          'DPA’nın **199** hissedarı vardır. Yüzde 75’i Alman gazeteleri, yüzde 13’ü radyo-TV’lerdir. Merkezi **Hamburg**’dur.',
          'SSCB dağılınca **ITAR** kuruldu. 1992’de **TASS** ile birleşti.',
          'TASS **ulusal** servisleri yönetir. ITAR **uluslararası** servisleri yönetir.',
          'ITAR-TASS 50 ülkeye 7 dilde yayın yapar. Bütçesinin **yüzde 60**’ı **kamudan** gelir.'],
      q: 'DPA’nın merkezi neresidir?', a: 'Hamburg',
      h: 'DPA = Deutsche, Hamburg (Alman burgeri). ITAR + TASS = 92’de evlendi.' },
    { id: '13-ansa', e: '🇮🇹', t: 'ANSA, MENA, EFE', p: 7,
      s: ['**ANSA** İtalya’nın ajansıdır. Sahipleri günlük gazetelerdir. Yani bir **kooperatiftir**. 53 gazete ve 44 ortak vardır.',
          'ANSA günde **400.000** kelime toplar. **5 dilde** yayın yapar.',
          '**MENA** Mısır’ın ajansıdır. 1955’te kuruldu. 1956’da ilk yayınını yaptı. **8 dilde** yayın yapar.',
          'MENA **Ortadoğu’nun en eski ve en güçlü** ajansıdır. Türkiye ofisi **Ankara**’dadır.',
          '**EFE** İspanya’nın ajansıdır. Hisselerinin çoğu **hükümetindir**.',
          'EFE, **İber Yarımadası** ve **Latin Amerika**’nın en büyük haber kaynağıdır.'],
      q: 'Ortadoğu’nun en eski ve en güçlü haber ajansı hangisidir?', a: 'MENA (Mısır, 1955)',
      h: 'ANSA = İtalya (pizza paylaşan kooperatif). MENA = Mısır. EFE = İspanya, Latin Amerika.' },
    { id: '13-kyodo', e: '🌏', t: 'Kyodo, XinHua, Bernama', p: 8,
      s: ['**Kyodo** Japonya’nın ajansıdır. Gazete ve radyolara haber veren bir **kooperatiftir**. Jiji Press ise ticari bir şirkettir.',
          'Kyodo, Latin harfli mesajları **Japon alfabesine** çevirir. 30 ülkeye günde **22 saat** İngilizce yayın yapar.',
          '**XinHua** **Çin**’in resmî ajansıdır. Bu adı 1937’de aldı. Merkezi Pekin’dir. 7000 çalışanı vardır.',
          'Çin’de yabancı ajansların bültenlerini de **XinHua** dağıtır.',
          '**Bernama** Malezya’nın ajansıdır. 1967’de yasası çıktı. **1968**’de çalışmaya başladı.',
          'Bernama kâr amacı gütmeyen bir kooperatiftir. **Devlet onu denetlemez**. AFP’nin Malezya’daki **tek dağıtıcısıdır**.'],
      q: 'Çin Halk Cumhuriyeti’nin resmî haber ajansı hangisidir?', a: 'XinHua',
      h: 'Kyodo = Japon kooperatif, Jiji = Japon ticari. XinHua = Çin. Bernama = Malezya.' },
    { id: '13-aa', e: '🇹🇷', t: 'Anadolu Ajansı', p: 8,
      s: ['Anadolu Ajansı’nı **Kurtuluş Savaşı** sırasında **Halide Edip** ve Yunus Nadi kurdu.',
          'Haberler **telgrafhane** olan her yere gönderildi. Telgrafhane olmayan yerlerde **camilere ilan** asıldı.',
          'AA ilk haberini **13 Nisan 1920**’de duyurdu.',
          '8 Haziran 1920’de Basın Yayın Genel Müdürlüğü’ne bağlandı. **1 Mart 1925**’te **anonim şirket** oldu.',
          'Hisselerin **yüzde 52**’si kişilerin, **yüzde 48**’i devletindir. AA bir devlet kurumu ya da KİT değildir.',
          'Türk medyası **dış haberleri** en çok AA’dan alır.'],
      x: ['KİT = **Kamu İktisadi Teşebbüsü**, yani devletin ticari şirketi.'],
      q: 'Anadolu Ajansı ilk haberini hangi tarihte duyurdu?', a: '13 Nisan 1920',
      h: 'AA, Meclis’ten (23 Nisan) 10 gün önce: 13 Nisan 1920. Halide + Yunus = H-Y.' }
  ],
  timeline: [
    [1835, '1835', 'Havas çeviri bürosu (ilk ajans)'],
    [1848, '1848', 'New York Associated Press'],
    [1851, '1851', 'Reuters, Londra'],
    [1920, '13 Nisan 1920', 'Anadolu Ajansı ilk haber'],
    [1937, '1937', 'XinHua adı'],
    [1947, '1947', 'Sedat Simavi’nin girişimi'],
    [1949, '1949', 'Gazetecilik Enstitüsü kararı; DPA'],
    [1950, '1950', 'Enstitü 479 öğrenciyle açıldı'],
    [1955, '1955', 'MENA kuruldu'],
    [1965, '7 Kasım 1965', 'Ankara BYYO açıldı'],
    [1966, '1966', 'İstanbul Özel Gazetecilik YO'],
    [1971, '1971', 'Özel okullar devlete katıldı'],
    [1982, '1982', 'YÖK ve 41 sayılı KHK'],
    [1992, '1992', '3837 sayılı yasa, 7 iletişim fakültesi'],
  ],
  pairs: [
    ['Sedat Simavi', 'İlk girişim 1947'], ['Hıfzı Topuz', 'UNESCO’dan inceleme'], ['Fahir Armaoğlu', 'Ankara BYYO ilk müdür'],
    ['Havas', 'İlk ajans 1835'], ['AP', 'İlk kooperatif ajans'], ['Reuters', 'Sadece uluslararası'], ['DPA', 'Hamburg'],
    ['MENA', 'Mısır'], ['EFE', 'İspanya'], ['XinHua', 'Çin'], ['Bernama', 'Malezya'], ['Anadolu Ajansı', '13 Nisan 1920'],
  ],
};

export const rows = `
13|3|Gazetecilik Enstitüsü|Türkiye’de gazetecilik eğitimi için ilk girişim hangi yıl yapıldı?|1947|1950|1923|1965|Gazeteciler Cemiyeti Başkanı Sedat Simavi İstanbul Üniversitesi’ne yazdı.
13|3|Gazetecilik Enstitüsü|Gazetecilik eğitimi için İstanbul Üniversitesi’ne başvuran Gazeteciler Cemiyeti başkanı kimdir?|Sedat Simavi|Yunus Nadi|Ahmet Emin Yalman|Burhan Felek|Rektör öneriyi olumlu karşıladı.
13|3|Gazetecilik Enstitüsü|Gazetecilik Enstitüsü hangi fakülteye bağlı olarak kuruldu?|İktisat Fakültesi|Hukuk Fakültesi|Edebiyat Fakültesi|Siyasal Bilgiler Fakültesi|24 Kasım 1949’da kuruluş kararı alındı.
13|3|Gazetecilik Enstitüsü|Gazetecilik Enstitüsü 1950’de kaç öğrenciyle derslere başladı?|479|1428|50|792|Gazeteciler ve polis memurları diploma için öğrenci sayısını kabarttı.
13|3|Gazetecilik Enstitüsü|Gazetecilik Enstitüsü’nde eğitim süresi başlangıçta kaç yıldı?|2|3|4|5|1960’ta 3 yıla, daha sonra 4 yıla çıktı.
13|3|Gazetecilik Enstitüsü|Gazetecilik Enstitüsü’ne lise şartı olmadan kimler kabul ediliyordu?|İki yıl fiilen gazetecilik yapmış olanlar|Polis müdürleri|Öğretmenler|Milletvekilleri|Geçici madde gereği bu kişiler öğrenim durumuna bakılmaksızın alındı.
13|3|Gazetecilik Enstitüsü|Enstitüde ders veremeyen iki akademik gazeteci kimlerdir?|Ahmet Emin Yalman ve Zekeriya Sertel|Burhan Felek ve Şükrü Baban|Sedat Simavi ve Yunus Nadi|Hıfzı Topuz ve Oya Tokgöz|Yalman’ın zamanı yoktu, Sertel yurtdışındaydı.
13|3|Gazetecilik Enstitüsü|1982 YÖK yasasıyla İstanbul’daki okulun adı ne oldu?|İstanbul Üniversitesi Basın Yayın Yüksek Okulu|İletişim Fakültesi|Gazetecilik Enstitüsü|Haberleşme Enstitüsü|Okul İstanbul Üniversitesi Rektörlüğüne bağlandı.
13|3|Ankara BYYO|Ankara’da yeni bir iletişim okulu kurulmasını gündeme getiren kurum hangisidir?|Ankara Gazeteciler Cemiyeti|TRT|Basın İlan Kurumu|Anadolu Ajansı|Cemiyet Şubat 1962’de ODTÜ’ye başvurdu.
13|3|Ankara BYYO|UNESCO’nun Türkiye’ye inceleme için gönderdiği kişi kimdir?|Dr. Hıfzı Topuz|Prof. Roger Clausse|Prof. Bedri Gürsoy|Fahir Armaoğlu|Topuz UNESCO Haberleşme Bölümü’nde görevliydi.
13|3|Ankara BYYO|ODTÜ’nün iletişim okulu için uygun bulunmamasının nedeni nedir?|Kuruluş aşamasında olması ve eğitim dilinin İngilizce olması|Ankara dışında olması|Öğrencisinin olmaması|Özel üniversite olması|Bu yüzden istek Ankara Üniversitesi SBF’ye iletildi.
13|3|Ankara BYYO|SBF Profesörler Kurulu “Haberleşme Enstitüsü”nü hangi tarihte ilke olarak kabul etti?|20 Haziran 1962|7 Kasım 1965|30 Haziran 1964|24 Kasım 1949|Kararda SBF Dekanı Prof. Bedri Gürsoy’un çağrısı etkiliydi.
13|4|Ankara BYYO|Ankara’daki okulun yalnızca gazeteciliği değil neleri kapsaması istendi?|Televizyon, radyo, sinema ve halkla ilişkileri|Yalnızca matbaacılığı|Hukuk ve iktisadı|Tıp ve mühendisliği|Uygulamaya ve meslek çevreleriyle ilişkilere de önem verilmeliydi.
13|4|Ankara BYYO|Program hazırlanması için UNESCO’nun Ankara’ya gönderdiği profesör kimdir?|Roger Clausse|Hıfzı Topuz|Georges Pitoeff|Bedri Gürsoy|Clausse Brüksel Üniversitesi Sosyal İletişim Bölümü yöneticisiydi.
13|4|Ankara BYYO|Ankara Üniversitesi SBF Basın Yayın Yüksek Okulu hangi tarihte eğitime başladı?|7 Kasım 1965|1 Eylül 1962|24 Ağustos 1964|13 Nisan 1920|Okul ilk müdür Prof. Dr. Fahir Armaoğlu yönetiminde açıldı.
13|4|Ankara BYYO|Ankara BYYO’nun ilk müdürü kimdir?|Prof. Dr. Fahir Armaoğlu|Dr. Hıfzı Topuz|Prof. Suut Kemal Yetkin|Oya Tokgöz|Okul 7 Kasım 1965’te kapılarını açtı.
13|4|Ankara BYYO|UNESCO bursuyla yurtdışına gönderilen gençlerden biri hangisidir?|Aysel Aziz|Sedat Simavi|Burhan Felek|Enver Ören|Yurdakul Fincancı, Haluk Şahin, Oya Tokgöz ve Aysel Aziz gönderildi.
13|4|Ankara BYYO|Ankara BYYO’da hangi bölümler bulunuyordu?|Gazetecilik, radyo-televizyon, halkla ilişkiler|Sinema, tiyatro, müzik|Reklam, grafik, fotoğraf|Hukuk, iktisat, siyaset|5 yıl meslekte çalışmış lise mezunları da sınavla alınabiliyordu.
13|4|Özel okullar|Özel yüksek okulların açılmasının yolunu açan kanun hangisidir?|625 sayılı Özel Öğretim Kurumları Kanunu|2547 sayılı YÖK Kanunu|3837 sayılı kanun|41 sayılı kararname|Kanun 8 Haziran 1965’te TBMM’den geçti.
13|4|Özel okullar|İstanbul Özel Gazetecilik Yüksek Okulu hangi yıl öğretime açıldı?|1966|1965|1967|1971|Başkent 1967’de, Karataş 1968’de açıldı.
13|4|Özel okullar|1968’de İzmir’de açılan özel gazetecilik okulu hangisidir?|Karataş Özel Gazetecilik Okulu|Başkent Özel Gazetecilik Yüksek Okulu|Ege Gazetecilik Enstitüsü|Konak Basın Okulu|Mithatpaşa Özel Eğitim Kurumları İşletmeciliği tarafından açıldı.
13|4|Özel okullar|Eylül 1971’de çıkan yasayla özel yüksek okullar ne oldu?|Devlet okullarına katıldı|Üniversite oldu|Kapatıldı ve öğrenciler dağıtıldı|Vakıf okulu oldu|İktisadi ve Ticari İlimler Akademilerine bağlandılar.
13|4|Özel okullar|Eskişehir’deki Televizyon ile Eğitim Enstitüsü 1975’te neye dönüştü?|Sinema TV Yüksek Okulu’na|İletişim Fakültesi’ne|Basın Yayın Yüksek Okulu’na|Açıköğretim Fakültesi’ne|Sonra İletişim Sanatları bölümleri oluşturuldu.
13|4|YÖK dönemi|Yüksek Öğretim Kurulu hangi sayılı yasayla kuruldu?|2547|3837|625|41|YÖK’le tüm üniversitelerde yeni düzenlemeler gündeme geldi.
13|5|YÖK dönemi|1982’de yüksek öğretim kurumlarını yeniden düzenleyen kararname kaç sayılıdır?|41|2547|3837|625|Basın-yayın yüksek okulları tek bir biçime indirgendi.
13|5|YÖK dönemi|41 sayılı kararnameyle hangi şehirdeki oluşumda değişiklik yapılmadı?|Eskişehir|Ankara|İstanbul|İzmir|Diğer okullar Basın-Yayın Yüksek Okulu adıyla rektörlüklere bağlandı.
13|5|İletişim fakülteleri|Basın-Yayın Yüksek Okullarını İletişim Fakültesine dönüştüren yasa kaç sayılıdır?|3837|2547|41|625|Yasa 1992’de çıkarıldı.
13|5|İletişim fakülteleri|1992’de kaç Basın-Yayın Yüksek Okulu iletişim fakültesine dönüştü?|Beş|Yedi|İki|On|Ayrıca Selçuk ve Anadolu’da iki fakülte kuruldu; toplam yedi oldu.
13|5|İletişim fakülteleri|1992’de Eskişehir’de kurulan fakültenin adı nedir?|Anadolu Üniversitesi İletişim Bilimleri Fakültesi|Osmangazi İletişim Fakültesi|Eskişehir Sinema Fakültesi|Anadolu Basın Yayın Yüksek Okulu|Adı farklı olsa da iletişim fakültesi sayısını yediye çıkardı.
13|5|İletişim fakülteleri|1992’den sonra iletişim fakültelerinin şehirlere dağılımı nasıldı?|İstanbul 2, Ankara 2, İzmir 1, Eskişehir 1, Konya 1|İstanbul 3, Ankara 3, İzmir 1|Her ilde bir fakülte|Sadece İstanbul ve Ankara’da|Toplam yedi fakülte vardı.
13|5|İletişim fakülteleri|1992-93 döneminde iletişim fakültelerine kaç öğrenci alındı?|1428|479|5955|792|Toplam öğrenci 5955, mezun 792, lisansüstü 738 oldu.
13|5|İletişim fakülteleri|Bugün yaklaşık kaç iletişim fakültesi vardır?|50|7|14|100|5’i Kıbrıs’ta, 1’i Kırgızistan’dadır.
13|6|Haber ajansları|Gerçek anlamda ilk haber ajansı kim tarafından kuruldu?|Charles Louis Havas (1835)|Julius Reuter (1851)|James Gordon Bennett (1848)|Wolff (1885)|Havas’ın çeviri bürosu Ağustos 1835’te Fransa’da kuruldu.
13|6|Haber ajansları|Reuters haber ajansı nerede kuruldu?|Londra|Berlin|Paris|New York|Alman asıllı Julius Reuter 1851’de Londra’da kurdu.
13|6|Associated Press|Kooperatif biçiminde, kâr amacı gütmeden kurulan ilk haber ajansı hangisidir?|Associated Press|Reuters|Havas|Wolff|Mayıs 1848’de 6 gazeteyi temsil eden 10 kişi kurdu.
13|6|Associated Press|New York Associated Press hangi yıl Associated Press adını aldı?|1892|1848|1885|1941|1885’te Western Associated Press, 1892’de Associated Press oldu.
13|6|Associated Press|Türk medyasının dış haberlerdeki ana kaynağı hangisidir?|Anadolu Ajansı|Reuters|AP|AFP|AP’nin Türkiye bülteninin bir kısmını AA çevirip dağıtır.
13|6|Reuters|Reuters’ın en belirgin özelliği nedir?|Yalnızca uluslararası haber yayımlaması|Yalnızca spor haberi yapması|Sadece İngilizce yayın yapması|Devlet ajansı olması|24 dilde günde 2 milyon kelime yayımlar.
13|6|Reuters|Reuters’ın kurucusunun asıl adı nedir?|Israel Beer Josaphat|James Gordon Bennett|Charles Louis Havas|Bernhard Wolff|Hristiyanlığı seçince Paul Julius Reuter adını aldı.
13|6|Reuters|Reuters 1941’de kim tarafından satın alınıp kooperatife dönüştürüldü?|Gazete Sahipleri Birliği|İngiliz hükümeti|BBC|Associated Press|Reuters o tarihten beri kooperatif yapıdadır.
13|7|Reuters|Reuters gelirinin yüzde kaçı İngiltere dışındaki abonelerden gelir?|%85|%15|%50|%100|Müşteri sayısı 2001’de 558.000’e yükseldi.
13|7|Reuters|Türkiye’de en geniş servis ağına sahip ajans hangisidir?|Reuters|AP|AFP|DPA|Reuters’in Türkiye Yatırım Servisi mali piyasa haberleri verir.
13|7|AFP|AFP’nin fotoğraf ve grafik dağıtımındaki beş kutuptan biri hangisidir?|Lefkoşe|Ankara|Londra|Tokyo|Kutuplar Paris, Washington, Hong Kong, Lefkoşe ve Montevideo’dur.
13|7|AFP|AFP üç büyük ajanstan biri olmasını neye borçludur?|1985’te başlattığı telefoto hizmetine|Radyo yayınlarına|Devlet desteğine|İnternet sitesine|165 ülkede 2000 çalışanı vardır.
13|7|DPA|DPA hangi yıl kuruldu?|1949|1835|1992|1955|Batı Almanya’daki gazete ve radyo sahipleri kurdu.
13|7|DPA|DPA’nın merkezi neresidir?|Hamburg|Berlin|Münih|Frankfurt|DPA’nın hisselerinin %75’i Alman gazetelerine aittir.
13|7|ITAR-TASS|ITAR ajansı hangi yıl TASS ile birleşti?|1992|1949|1937|1985|TASS ulusal, ITAR uluslararası servisleri yönetir.
13|7|ITAR-TASS|ITAR-TASS bütçesinin yüzde kaçı kamu kaynaklarından gelir?|%60|%80|%13|%100|Geri kalanı abone gelirleridir.
13|7|ANSA|ANSA hangi ülkenin haber ajansıdır?|İtalya|İspanya|Mısır|Japonya|ANSA, İtalyan gazetelerinin sahibi olduğu kooperatif bir ajanstır.
13|8|MENA|Ortadoğu’nun en eski ve en güçlü ajansı hangisidir?|MENA|XinHua|Bernama|EFE|MENA 1955’te Mısırlı gazetelerin ortak sermayesiyle kuruldu.
13|8|MENA|MENA’nın Türkiye ofisi nerededir?|Ankara|İstanbul|İzmir|Adana|MENA 8 dilde yayın yapar.
13|8|EFE|İber Yarımadası ve Latin Amerika’nın en büyük haber kaynağı olan ajans hangisidir?|EFE|ANSA|AFP|MENA|Çoğunluk hisseleri İspanyol hükümetine aittir.
13|8|Kyodo|Japonya’da kitap yayıncıları, bankalar ve ticari merkezlere haber ulaştıran ticari şirket hangisidir?|Jiji Press|Kyodo|NHK|Asahi|Kyodo ise gazetelere ve radyolara haber aktaran bir kooperatiftir.
13|8|XinHua|Çin Halk Cumhuriyeti’nin resmî haber ajansı hangisidir?|XinHua|Kyodo|Bernama|ITAR-TASS|XinHua bu adı 1937’de aldı; merkezi Pekin’dedir.
13|8|Bernama|Bernama hangi ülkenin ajansıdır?|Malezya|Endonezya|Tayland|Filipinler|1968’de faaliyete geçti; AFP’nin ülkedeki tek dağıtıcısıdır.
13|8|Anadolu Ajansı|Anadolu Ajansı kimlerin çalışmaları sonucu kuruldu?|Halide Edip ve Yunus Nadi|Sedat Simavi ve Burhan Felek|Ahmet Emin Yalman ve Zekeriya Sertel|Falih Rıfkı Atay ve Hıfzı Topuz|Kurtuluş Savaşı sırasında kuruldu.
13|8|Anadolu Ajansı|Telgrafhane olmayan yerlerde AA haberlerinin nasıl duyurulması önerildi?|Camilere ilan asılarak|Radyodan okunarak|Davulcuyla|Gazete dağıtılarak|Telgrafhane olan yerlere telgrafla ulaşılacaktı.
13|9|Anadolu Ajansı|Anadolu Ajansı ilk haberini hangi tarihte duyurdu?|13 Nisan 1920|23 Nisan 1920|29 Ekim 1923|1 Mart 1925|Kuruluş yıllarında ajansı bir kişi yönetiyordu.
13|9|Anadolu Ajansı|Anadolu Ajansı hangi tarihte anonim şirket statüsüne geçti?|1 Mart 1925|8 Haziran 1920|13 Nisan 1920|30 Ocak 1968|Hisselerin %52’si kişilerde, %48’i devlettedir.
13|9|Anadolu Ajansı|Anadolu Ajansı hisselerinin dağılımı nasıldır?|%52 kişilerde, %48 devlette|%100 devlette|%75 gazetelerde, %25 devlette|%60 kamu, %40 abone|AA bir devlet kurumu ya da KİT değildir.
`;
