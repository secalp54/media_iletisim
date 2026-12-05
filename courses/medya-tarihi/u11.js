// Ünite 11 · İnternet ve Sosyal Medya. Kaynak: mediaTarihi/MI107_unite11.pdf ("p" = PDF sayfası).
// Soru satırı: ünite | sayfa | konu | soru | doğru | çeldirici 1 | çeldirici 2 | çeldirici 3 | açıklama

export const unit = {
  n: 11,
  title: 'İnternet ve sosyal medya',
  short: 'Ağın doğuşu',
  color: '#3B5BA5',
  e: '🌐',
  cards: [
    { id: '11-fuze', e: '🚀', t: 'İnternet füzeden doğdu', p: 3,
      s: ['İnternet, ABD’yi **füze saldırılarından korumanın** bir yolu olarak başladı (**Platt**).',
          '**Soğuk Savaş** (1950-60’lar): **ABD ve SSCB** birbirini füzeyle tehdit ediyordu.',
          'Radarı füze üslerine bağlamak için **SAGE** adlı yavaş bir ağ kuruldu; **işe yaramadı**.',
          '**1960’ların sonunda** sistem araştırma bilgisi paylaşacak şekilde değiştirildi: **ARPANET**.'],
      q: 'Radarı füze üslerine bağlamak için kurulan ilk ağın adı nedir?', a: 'SAGE',
      h: 'SAGE işe yaramadı → ARPANET doğdu. “Sage” bilge demek ama bilgece çalışmadı.' },
    { id: '11-yayilma', e: '🌍', t: 'İnternet dünyaya nasıl yayıldı?', p: 3,
      s: ['İnternet 1970’lerde ABD’de çıktı; ama dünyaya **ABD’den yayılmadı**.',
          'Yayılma hızını ülkelerin **kendi kültür ve ekonomisi** belirledi.',
          '**University College London** araştırma için ARPANET’e bağlıydı.',
          '**BITNET** ve **UUCP** gibi halka açık ağlar internetten **daha hızlı** yayıldı.',
          '1970’lerin ortası: **Norveç, İsveç, Japonya, Almanya, Yeni Zelanda, Kanada**’da devlet kontrollü ağlar.'],
      q: 'İnternetten daha hızlı yaygınlaşan halka açık ağlar hangileridir?', a: 'BITNET ve UUCP',
      h: 'BIT ve UUCP: “küçükler koştu, dev yavaş kaldı”.' },
    { id: '11-minitel', e: '🇫🇷', t: 'Minitel', p: 3,
      s: ['**1982**: **France Telecom** **Minitel** sistemini sundu.',
          'Hem **iletişim** hem **ağ hizmeti** veren **ilk** sistemdi.',
          'Fransa’da bilgisayar azdı; şirket **ucuz özel terminaller** dağıttı.',
          'Halk bilgiye, ticarete ve eğlenceye ulaştı.'],
      q: 'Minitel sistemini 1982’de hangi şirket sundu?', a: 'France Telecom',
      h: 'Mini-tel = Fransa’nın mini interneti, 82’de.' },
    { id: '11-eposta', e: '📧', t: 'ARPANET ve e-posta', p: 3,
      s: ['**1971**: **UCLA**’da Prof. **Leonard Kleinrock** ARPANET’i kullanılabilir yaptı.',
          'ARPANET’in başlıca iletişim biçimi: **e-posta**.',
          'E-posta önce savunma için; **1973**’ten itibaren **kişisel** amaçla da.',
          '**Vint Cerf ve Robert Kahn**: İletim Denetim Protokolü (TCP) ve İnternet Protokolü (IP).',
          'ARPANET IP’yi **1983**’te kabul etti; **@** simgesi yerleşti.',
          '3 yıl sonra uzantılar: **com** (ticari), **mil** (askerî), **e(du)** (eğitim).'],
      q: 'ARPANET’in başlıca iletişim biçimi neydi?', a: 'Elektronik posta (e-mail)',
      h: 'Kleinrock = “Klein” küçük başladı, büyüdü. Cerf-Kahn = C-K = “Ç-K: Çevrimiçi Kural”.' },
    { id: '11-www', e: '🕸️', t: 'CompuServe ve WWW', p: 3,
      s: ['İlk çevrimiçi ticari hizmet sağlayıcı: **CompuServe (1979)**.',
          'Onu **American Online (AOL)** ve **Prodigy** izledi. Üçünün üyesi **3 yılda 3,5 milyon**.',
          '**World Wide Web**: **1989**’da İngiliz mühendis **Tim Berners-Lee** tasarladı.',
          '**Tarayıcı + e-posta** interneti basit ve çekici yaptı.'],
      q: 'World Wide Web’i 1989’da kim tasarladı?', a: 'İngiliz mühendis Tim Berners-Lee',
      h: 'WWW = 89’da Tim. CompuServe = “Kompüter Servisi”, ilk ticari.' },
    { id: '11-bbs', e: '📌', t: 'Üniversitelerin katkısı', p: 4,
      s: ['1970’lerden itibaren iletişim hizmetlerini çoğunlukla **üniversiteler** geliştirdi.',
          '**BBS** (Bildiri Panosu Sistemi): 1970’ler.',
          '**UNIX** işletim sistemi: **1974**.',
          '**MODEM** (dosya alışverişi): **1977**.',
          '**Usenet News** (ilgi gruplarında haber paylaşımı): **1980**.'],
      q: 'İlgi grupları arasında haber paylaşımını sağlayan sistem hangisidir?', a: 'Usenet News (1980)',
      h: 'Sıra: BBS → UNIX 74 → MODEM 77 → Usenet 80. “Bütün Ustalar Masada Uyur”.' },
    { id: '11-1995', e: '💼', t: '1995: internet herkesin', p: 4,
      s: ['1990’lar: **ticarileşme**. Hacker ruhlu gençlerin işi **sermayeyle** finanse ve kontrol edildi.',
          '**1995**: **Microsoft**, **Internet Explorer** ile internete girdi.',
          '1995’te internet neredeyse **tamamen özelleşmişti**.',
          '**Castells**: İnternet çoğu insan için ancak **1995**’te başladı.',
          'Askerî kökten kalan ilkeler: **esneklik**, **komuta merkezi olmadan** işleme, her noktanın **özerkliği**.'],
      q: 'Castells’e göre internet insanların çoğu için hangi yıl başladı?', a: '1995',
      h: '95 = Explorer + Yahoo + özelleşme. Herkes 95’te bindi.' },
    { id: '11-yahoo', e: '🔎', t: 'Yahoo, Google, geniş bant', p: 4,
      s: ['**1995**: ilk arama motoru olarak anılan **Yahoo** kullanıma girdi (ünite metni).',
          'Birkaç yıl sonra **Google** kuruldu; bir **üniversite projesi**ydi.',
          'Google’ın yeniliği: **PageRank** (Sayfa Sıralaması).',
          '1990’larda yavaş **dial-up**; 90’ların ikinci yarısında **kablo modem ve DSL** geniş bant.'],
      q: 'Google’ı büyüten arama yeniliği hangisidir?', a: 'PageRank (Sayfa Sıralaması)',
      h: 'Page Rank = sayfaya not verir. Dial-up “dııt dııt”, DSL hızlı.' },
    { id: '11-motor1', e: '🗂️', t: 'İlk arama motorları', p: 4,
      s: ['**Archie (1990)**: ilk arama motoru; FTP sitelerinin indeksleri. **1995**’te bitti.',
          '**Jughead-Veronica (1991)**: Gopher listelerinde arama. 1994’te kapandı, 2006’da döndü.',
          '**Vlib (1991)**: **Berners-Lee + CERN**; sunucuların **sanal kütüphanesi**. 1994’te kapandı.',
          '**WebCrawler (1994)**: ilk **tam metin** araması. 1995 Excite, 2001 Infospace aldı.'],
      q: 'Dünyanın ilk tam metin aramasına izin veren arama motoru hangisidir?', a: 'WebCrawler (1994)',
      h: 'Archie, Jughead, Veronica: çizgi roman arkadaşları! İlk sıra onların.' },
    { id: '11-motor2', e: '🔍', t: 'Sonraki arama motorları', p: 5,
      s: ['**Infoseek (1994)**: 1997’de aylık **7,3 milyon** ziyaret; **1998**’de **Walt Disney** aldı.',
          '**Altavista**: **doğal dil araması**nı ilk sundu. 1997’de günde **80 milyon** ziyaret.',
          '**Yandex (1997)**: **Rusya**’nın en büyüğü, 10 milyar+ sayfa.',
          '**Google (1998)**: PageRank; **AOL ve Yahoo** arama ortağı seçti.',
          '**MSN (1998)** → Haziran **2009**’da **Bing**. **AlltheWeb (1998)**: 2003’te **Overture** 70 milyon dolara aldı.'],
      q: 'Doğal dil aramasını ilk sunan arama motoru hangisidir?', a: 'Altavista',
      h: 'Disney Infoseek’i aldı (Mickey arıyor). Yandex = Rus. MSN → Bing.' },
    { id: '11-50m', e: '📊', t: '50 milyon kişiye ulaşma süresi', p: 5,
      s: ['50 milyon kişiye ulaşmak için: **radyo 30 yıl**, **televizyon 13 yıl**, **internet 4 yıl**.',
          'Dünya nüfusunun yaklaşık **%10**’u, **550 milyon** kişi internette (Peltekoğlu).',
          'Artık önemli olan bilgiye **erişmek değil**, onu **kullanabilmek**.'],
      q: '50 milyon kişiye ulaşmak internetin kaç yılını aldı?', a: '4 yıl (radyo 30, TV 13)',
      h: '30-13-4: Radyo yaşlı, TV orta, internet bebek.' },
    { id: '11-web', e: '🖥️', t: 'Web sitesi', p: 5,
      s: ['Web sitesi, kurumun **kültürüne ve kimliğine** uygun tasarlanan online ortamdır.',
          'Kurumun **dışa yansıyan yüzü**: tanıtım, bilgi, satış.',
          '**Eşik bekçisi** (gazeteci, editör) **filtresi olmadan** iletişim kuran **ilk kitle iletişim aracı**.',
          'Arama motorlarında **spiders** adlı yazılım sayfalardaki kelimeleri toplar.'],
      q: 'Web sitelerini diğer kitle araçlarından ayıran özellik nedir?', a: 'Eşik bekçisi (editör filtresi) olmadan doğrudan iletişim kurması',
      h: 'Kapıda bekçi yok: kurum doğrudan konuşur. Spider = örümcek ağı tarar.' },
    { id: '11-email', e: '✉️', t: 'Elektronik posta', p: 6,
      s: ['Kurumun **iç ve dış** hedef kitleleriyle ilişki kurma yolu.',
          'Doğrudan adrese gönderildiği için “**nokta atışı**” yapılabilir.',
          'Aynı binada da, başka ülkedeki birimle de: **mesafeler kalkar**.',
          'Akıllı telefon, laptop, tablet: iki yönlü iletişim için **yüz yüze** ya da **sabit mekân** gerekmez.'],
      q: 'E-postanın doğrudan adrese gönderilmesi ne sağlar?', a: 'Nokta atışı iletişim',
      h: 'E-posta = keskin nişancı: tam hedefe.' },
    { id: '11-web2', e: '🔄', t: 'Web 2.0 ve sosyal medya', p: 6,
      s: ['**Web 1.0** yerini **Web 2.0**’a bıraktı: kullanıcı çok daha **aktif**.',
          'Kullanıcı bilgiye ulaşır, **paylaşır, yayar, yorumlar** → **sosyal medya** doğdu.',
          'Tek yönlü, yukarıdan aşağı “**iletim**” yerine çok yönlü, etkileşimli, demokratik “**iletişim**”.',
          'Güç kurumlardan **blog yazan, tweet atan** bireylere geçti.',
          'Sosyal medya **gündemi belirleyen**, yönetim değiştirebilen bir güçtür. “**Twitter Devrimi**” kavramı doğdu.'],
      q: 'Sosyal medya ile iletişim nasıl değişti?', a: 'Tek yönlü iletim yerini çok yönlü, etkileşimli ve demokratik iletişime bıraktı',
      h: 'Web 1.0 = oku. Web 2.0 = oku + yaz + paylaş.' },
    { id: '11-genc', e: '📱', t: 'Gençler ve sosyal medyanın özellikleri', p: 7,
      s: ['**12-17** yaş kuşağının **%93**’ü online, **%63**’ü **her gün** online.',
          'Sosyal medya **sürekli güncellenir**, **çoklu kullanıma** ve paylaşıma açıktır.',
          'Katılımcı bir medyadır; markanın nasıl algılandığını öğrenmek için **rehberdir**.',
          'Satın alma öncesi farkındalık ile sonrası deneyimi bağlayan **değerlendirme aracıdır**.',
          '**Etki** kavramına dayanır; **bütünleşik pazarlamayla** uyumludur.'],
      q: '12-17 yaş kuşağının yüzde kaçı her gün online’dır?', a: '%63 (%93’ü online mecrayla ilişkide)',
      h: '93 bağlı, 63 her gün. İkisi de “3” ile biter.' },
    { id: '11-araclar', e: '🧰', t: 'Sosyal medya araçları', p: 7,
      s: ['Metin “**altı** temel araç” der ama yedi isim sayar:',
          '**Sosyal ağ siteleri, bloglar, podcastler, forumlar, içerik toplulukları, wikiler, mikrobloglar**.',
          'Sınavda “altı araç” ifadesi geçebilir; listeyi tanımak yeter.'],
      q: 'Sosyal medya araçları hangileridir?', a: 'Sosyal ağ siteleri, bloglar, podcastler, forumlar, içerik toplulukları, wikiler ve mikrobloglar',
      h: 'S-B-P-F-İ-W-M → “Sabah Börek, Pasta, Fıstık, İçecek, Waffle, Muffin”: yedi atıştırmalık = yedi araç.' },
    { id: '11-ag', e: '👥', t: 'Sosyal ağ siteleri ve bloglar', p: 7,
      s: ['**Sosyal ağ**: profil oluşturup başkalarıyla tanışılan siteler. Türkiye’de en popüler: **Facebook**.',
          'Diğerleri: MySpace, Google+, My Yahoo. **İş ağları**: **LinkedIn, Xing, Coroflot**.',
          '**Blog**: kişisel görüş sayfası, **günlüğe** benzer; teknik bilgi gerekmez.',
          'Blog türleri: **kişisel, temasal, topluluk, kurumsal**.',
          'Servisler: **WordPress, Blogger, Tumblr**, My Opera, Live Journal.'],
      q: 'İş bağlantısı kurulan ve CV yüklenen profesyonel ağlara örnek nedir?', a: 'LinkedIn, Xing, Coroflot',
      h: 'Blog = web günlüğü (web + log). LinkedIn = işe “link”.' },
    { id: '11-podcast', e: '🎧', t: 'Podcast, forum, wiki', p: 7,
      s: ['**Podcast**: **abonelikle** ulaşılan ses ve görüntü dosyaları. **2004**’te başladı.',
          'Program kaydedilir, **istenen zaman, istenen araçta** izlenir.',
          '**Forum**: belirli ilgi alanı etrafında **çevrimiçi tartışma**. Sosyal medyadan **daha önce** çıktı. (DonanımHaber, memurlar.net)',
          '**Wiki**: **çok yazarlı**, grup işbirliğine göre tasarlanmış ortak belge. En bilineni **Wikipedia**.'],
      q: 'Podcast hangi yıl kullanılmaya başladı?', a: '2004',
      h: 'Pod = iPod; 2004’te cebe girdi. Wiki = “hızlı” (Hawaii dilinde), herkes yazar.' },
    { id: '11-mikro', e: '🐦', t: 'Mikroblog ve içerik toplulukları', p: 8,
      s: ['**Mikroblog**: ne yaptığını **anında ve kısaca** paylaşma. En bilineni **Twitter**.',
          'Twitter’da her yazı **140 karakter** ile sınırlıydı.',
          'Bir gelişmeyi **en hızlı** duyuran yer mikrobloglardır.',
          '**İçerik toplulukları**: üyelikle fotoğraf, video paylaşımı.',
          'Örnekler: **Flickr, YouTube, Instagram, SlideShare, Vimeo**.'],
      q: 'Twitter’da her yazı kaç karakterle sınırlıydı?', a: '140 karakter',
      h: '140 = kuş cıvıltısı kadar kısa. YouTube = içerik topluluğu, ağ değil.' },
  ],
  timeline: [
    [1960, '1960’lar sonu', 'ARPANET geliştirildi'],
    [1971, '1971', 'Kleinrock, UCLA’da ARPANET'],
    [1973, '1973', 'E-posta kişisel amaçla'],
    [1979, '1979', 'CompuServe, ilk ticari sağlayıcı'],
    [1982, '1982', 'Minitel (France Telecom)'],
    [1983, '1983', 'ARPANET IP’yi kabul etti'],
    [1989, '1989', 'Berners-Lee World Wide Web'],
    [1990, '1990', 'Archie arama motoru'],
    [1994, '1994', 'WebCrawler tam metin arama'],
    [1995, '1995', 'Internet Explorer, Yahoo, özelleşme'],
    [1998, '1998', 'Google ve PageRank'],
    [2004, '2004', 'Podcast'],
    [2009, '2009', 'MSN yerine Bing'],
  ],
  pairs: [
    ['SAGE', 'Radar ağı, işe yaramadı'], ['Kleinrock', 'ARPANET, UCLA'], ['Cerf ve Kahn', 'TCP/IP'],
    ['Berners-Lee', 'World Wide Web'], ['Minitel', 'France Telecom'], ['CompuServe', 'İlk ticari sağlayıcı'],
    ['WebCrawler', 'Tam metin arama'], ['Altavista', 'Doğal dil araması'], ['Yandex', 'Rusya'],
    ['Wikipedia', 'Wiki'], ['Twitter', 'Mikroblog'], ['LinkedIn', 'Profesyonel ağ'],
  ],
};

export const rows = `
11|3|İnternetin gelişimi|Platt’a göre internet hangi amaçla başladı?|ABD’yi füze saldırılarından korumak için|Sinema bileti satmak için|Üniversiteleri birleştirmek için|Telefonları değiştirmek için|İnternetin yaratıcıları onun eğlence ve alışveriş için kullanılacağını düşünmemişti.
11|3|İnternetin gelişimi|Radarı füze üslerine bağlamak için geliştirilen ve işe yaramayan ağ hangisidir?|SAGE|ARPANET|BITNET|Minitel|SAGE karmaşık ve yavaş bir ağdı.
11|3|İnternetin gelişimi|1960’ların sonunda araştırma bilgisi paylaşmak için geliştirilen ağ hangisidir?|ARPANET|SAGE|Usenet|WWW|Savunma bölümü bilim adamları sistemi değiştirerek ARPANET’i geliştirdi.
11|3|İnternetin gelişimi|İnternetin dünyaya yayılma hızını ne belirledi?|Ülkelerin kendi kültür ve ekonomileri|Yalnızca ABD’nin kararları|BM kararları|NATO anlaşmaları|İnternet dünyaya doğrudan ABD’den yayılmadı.
11|3|İnternetin gelişimi|ARPANET’i araştırma amacıyla kullanan Avrupa kurumu hangisidir?|University College London|Sorbonne|CERN|Oxford|UCL’nin ARPANET bağlantıları vardı.
11|3|İnternetin gelişimi|İnternetten daha hızlı yaygınlaşan, siyasi açıdan dikkat çekmeyen ağlar hangileridir?|BITNET ve UUCP|SAGE ve ARPANET|Minitel ve Usenet|BBS ve UNIX|Bu ağlar halktan kullanıcılara destekleniyordu.
11|3|İnternetin gelişimi|1982’de Minitel sistemini piyasaya süren şirket hangisidir?|France Telecom|Deutsche Telekom|British Telecom|ATT|Minitel hem iletişim hem ağ hizmeti sunarak bir ilk oldu.
11|3|İnternetin gelişimi|France Telecom Minitel’i yaygınlaştırmak için ne yaptı?|Ucuz özel amaçlı terminaller verdi|Bilgisayarları yasakladı|Ücretsiz televizyon dağıttı|Radyo reklamı yaptı|Fransa’da o dönem çok az kişinin bilgisayarı vardı.
11|3|İnternetin gelişimi|ARPANET’i 1971’de UCLA’da kullanılabilir hâle getiren kimdir?|Leonard Kleinrock|Tim Berners-Lee|Bill Gates|Vint Cerf|ARPANET’in başlıca iletişim biçimi e-postaydı.
11|3|İnternetin gelişimi|E-posta hangi yıldan itibaren kişisel amaçlarla da kullanıldı?|1973|1971|1983|1995|Başlangıçta savunma konularıyla ilgiliydi.
11|3|İnternetin gelişimi|İletim Denetim Protokolü ve İnternet Protokolü’nü tasarlayanlar kimlerdir?|Vint Cerf ve Robert Kahn|Larry Page ve Sergey Brin|Kleinrock ve Platt|Gates ve Jobs|ARPANET İnternet Protokolü’nü 1983’te kabul etti.
11|3|İnternetin gelişimi|Askerî adresler için hangi kısaltma kullanılır?|mil|com|edu|org|Ticari adresler com, eğitim adresleri e(du) ile gösterildi.
11|3|İnternetin gelişimi|İlk çevrimiçi ticari hizmet sağlayıcı hangisidir?|CompuServe (1979)|American Online|Prodigy|Yahoo|CompuServe’ü AOL ve Prodigy izledi.
11|3|İnternetin gelişimi|World Wide Web hangi yıl tasarlandı?|1989|1971|1995|2004|İngiliz mühendis Tim Berners-Lee tasarladı.
11|3|İnternetin gelişimi|İnterneti basit ve çekici kılan ikili hangisidir?|Tarayıcılar ve e-posta|Radyo ve televizyon|Telgraf ve telefon|Modem ve faks|Bu ikisi bir araya gelince kullanıcı sayısı hızla arttı.
11|4|İnternetin gelişimi|1970’lerde kullanıma giren “Bildiri Panosu Sistemi”nin kısaltması nedir?|BBS|WWW|DSL|FTP|BBS bugünkü uygulamaların atalarından biridir.
11|4|İnternetin gelişimi|İlgi grupları arasında haber paylaşımını sağlayan Usenet News hangi yıl başladı?|1980|1974|1977|1995|UNIX 1974, MODEM 1977, Usenet News 1980’de başladı.
11|4|İnternetin gelişimi|Microsoft hangi ürünle 1995’te internet işine girdi?|Internet Explorer|Windows Live|MSN Messenger|Bing|Bununla internet alanı yeni bir döneme girdi.
11|4|İnternetin gelişimi|Castells’e göre internet insanların büyük çoğunluğu için ne zaman başladı?|1995|1969|1983|2004|1995’te internet neredeyse tamamen özelleştirilmişti.
11|4|İnternetin gelişimi|İnternette yaşayan askerî kökenli ilkelerden biri hangisidir?|Belli bir komuta merkezi olmadan işlemesi|Tek merkezden yönetilmesi|Yalnızca askerlerin kullanması|Reklamla finanse edilmesi|Esneklik ve her noktanın özerkliği de bu ilkelerdendir.
11|4|İnternetin gelişimi|Google’ın arama konusundaki önemli yeniliği hangisidir?|Sayfa Sıralaması (PageRank)|Doğal dil araması|Tam metin araması|FTP araması|Google da bir üniversite araştırma projesi olarak başladı.
11|4|İnternetin gelişimi|1990’ların ikinci yarısında dial-up yerine hangi teknolojiler geldi?|Kablo modem ve DSL|Telgraf ve teleks|Uydu ve radyo|Faks ve modem|Geniş bant internetin yaygınlaşmasına büyük katkı yaptı.
11|4|Arama motorları|1990’da ortaya çıkan ilk arama motoru hangisidir?|Archie|Google|Yahoo|WebCrawler|Archie FTP sitelerinin indekslerini sunuyordu; 1995’te bitti.
11|4|Arama motorları|Berners-Lee ve CERN ortaklığıyla 1991’de kurulan sanal kütüphane hangisidir?|Vlib|Archie|Gopher|Infoseek|Vlib 1994’te kapatıldı.
11|4|Arama motorları|Dünyanın ilk tam metin aramasına izin veren arama motoru hangisidir?|WebCrawler|Altavista|Archie|Yandex|1994’te açıldı; 1995’te Excite, 2001’de Infospace aldı.
11|5|Arama motorları|Infoseek’i 1998’de satın alan şirket hangisidir?|Walt Disney|Microsoft|Yahoo|Google|Infoseek 2001’de hizmetini tamamladı.
11|5|Arama motorları|Doğal dil araması özelliğini ilk sunan arama motoru hangisidir?|Altavista|Google|Infoseek|Archie|Altavista 1997’de günde 80 milyon ziyarete ulaştı.
11|5|Arama motorları|Rusya’da en büyük arama motoru payına sahip motor hangisidir?|Yandex|Bing|AlltheWeb|Excite|Yandex 1997’de açıldı.
11|5|Arama motorları|Google’ı arama ortağı olarak hemen seçen şirketler hangileridir?|AOL ve Yahoo|Microsoft ve Apple|Disney ve CBS|Excite ve Infospace|Google 1998’de PageRank teknolojisiyle açıldı.
11|5|Arama motorları|MSN arama motoru 2009’da hangi motorla değiştirildi?|Bing|Altavista|Yahoo|Google|Haziran 2009’da resmen Bing oldu.
11|5|Arama motorları|AlltheWeb’i 2003’te 70 milyon dolara satın alan şirket hangisidir?|Overture|Google|Disney|Excite|Ardından AlltheWeb Yahoo’ya geçti.
11|5|İnternetin gücü|50 milyon kişiye ulaşmak için radyonun kaç yıl beklemesi gerekti?|30 yıl|13 yıl|4 yıl|50 yıl|Televizyon 13, internet sadece 4 yıl bekledi.
11|5|İnternetin gücü|50 milyon kişiye ulaşmak internetin kaç yılını aldı?|4 yıl|13 yıl|30 yıl|1 yıl|İnternet radyo ve televizyondan çok daha hızlı yayıldı.
11|5|İnternetin gücü|Peltekoğlu’na göre internette artık ne önem kazanmıştır?|Bilgiye erişmek değil, onu kullanabilmek|Bilgiyi saklamak|Bilgiyi satın almak|Bilgiyi yasaklamak|Herkesin her şeyi yayınlayabilmesi güven sorunu da yaratır.
11|5|Web sitesi|Web sitelerini diğer kitle iletişim araçlarından ayıran özellik nedir?|Eşik bekçisi filtresi olmadan doğrudan iletişim sağlaması|Yalnızca devlet tarafından yönetilmesi|Sadece ses taşıması|Tek yönlü olması|İçerik gazeteci ya da editör tarafından filtre edilmez.
11|5|Web sitesi|Arama motorlarında web sayfalarındaki kelimeleri toplayan yazılıma ne denir?|Spiders|Cookies|Bots|Viruses|Spiders (örümcekler) sayfaları tarayıp kelimeleri toplar.
11|6|E-posta|E-postanın doğrudan adreslere gönderilmesi neyi mümkün kılar?|Nokta atışı iletişimi|Kitlesel yayını|Sansürü|Reklamsız yayını|E-posta bireylerle birebir iletişim kurmayı sağlar.
11|6|Sosyal medya|Kullanıcının çok daha aktif rol oynadığı web teknolojisine ne denir?|Web 2.0|Web 1.0|ARPANET|Minitel|Web 2.0 ile kullanıcı bilgiyi paylaşır, yayar ve yorumlar.
11|6|Sosyal medya|Sosyal medyayla birlikte “iletim”in yerini ne aldı?|Çok yönlü, etkileşimli ve demokratik iletişim|Tek yönlü yayın|Devlet denetimli haberleşme|Mektuplaşma|Yukarıdan aşağı tek yönlü iletim yerini eşdüzeyli iletişime bıraktı.
11|6|Sosyal medya|Sosyal medyanın sosyal değişime etkisiyle literatüre giren kavram hangisidir?|Twitter Devrimi|Gutenberg Devrimi|Sanayi Devrimi|Radyo Devrimi|Mesajlar akıllı telefonlarda anında belirir.
11|7|Sosyal medya|12-17 yaş arası kuşağın yüzde kaçı online mecrayla ilişkidedir?|%93|%63|%50|%30|Bu kuşağın %63’ü ise her gün online’dır.
11|7|Sosyal medya|Sosyal medyanın bir özelliği hangisidir?|Sürekli güncellenebilmesi ve paylaşıma açık olması|Tek yönlü olması|Yalnızca devlet kullanımına açık olması|Ücretli abonelik gerektirmesi|Çoklu kullanıma ve sanal paylaşıma da açıktır.
11|7|Sosyal medya araçları|Aşağıdakilerden hangisi sosyal medya araçlarından biri değildir?|Telgraf|Blog|Wiki|Podcast|Araçlar sosyal ağ siteleri, blog, podcast, forum, içerik toplulukları, wiki ve mikroblogdur.
11|7|Sosyal medya araçları|Türkiye’deki en popüler sosyal ağ sitesi hangisidir?|Facebook|MySpace|LinkedIn|Xing|Ünite metnine göre Türkiye’de en popüler sosyal ağ Facebook’tur.
11|7|Sosyal medya araçları|İş bağlantısı kurulan ve CV yüklenen profesyonel ağlardan biri hangisidir?|LinkedIn|Flickr|Wikipedia|Blogger|LinkedIn, Xing ve Coroflot profesyonel ağlardır.
11|7|Sosyal medya araçları|Bireylerin görüşlerini yazdığı, günlüğe benzeyen kişisel web sayfalarına ne denir?|Blog|Wiki|Forum|Podcast|Blog oluşturmak program dili gerektirmez.
11|7|Sosyal medya araçları|Aşağıdakilerden hangisi blog oluşturma servisidir?|WordPress|YouTube|LinkedIn|Wikipedia|WordPress, Blogger, Tumblr en bilinen servislerdir.
11|7|Sosyal medya araçları|Abonelikle ulaşılabilen ses ve görüntü dosyalarına ne denir?|Podcast|Blog|Wiki|Forum|Podcast 2004’te kullanılmaya başladı.
11|8|Sosyal medya araçları|Sosyal medya kavramından daha önce ortaya çıkan araç hangisidir?|Forum|Mikroblog|Podcast|İçerik topluluğu|Forumlar belirli bir ilgi alanında çevrimiçi tartışma platformlarıdır.
11|8|Sosyal medya araçları|Özellikle çoklu yazar ve grup işbirliğine göre tasarlanmış araç hangisidir?|Wiki|Blog|Mikroblog|Podcast|En bilinen wiki Wikipedia’dır.
11|8|Sosyal medya araçları|En bilinen mikroblog hangisidir?|Twitter|Facebook|Wikipedia|Flickr|Mikrobloglar anlık ve kısa içerik paylaşımı sağlar.
11|8|Sosyal medya araçları|Twitter’da her yazı kaç karakterle sınırlıydı?|140|1000|14|500|Ünite metnine göre her yazı 140 karakterle sınırlıdır.
11|8|Sosyal medya araçları|Bir gelişmeyi dünyada en hızlı duyuran yerler hangileridir?|Mikrobloglar|Forumlar|Wikiler|Bloglar|Mikrobloglar özellikle profesyonellerce haber paylaşımında kullanılır.
11|8|Sosyal medya araçları|YouTube ve Flickr hangi sosyal medya aracına örnektir?|İçerik toplulukları|Mikrobloglar|Wikiler|Forumlar|Instagram, SlideShare ve Vimeo da içerik topluluklarıdır.
`;
