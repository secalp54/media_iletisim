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
      s: ['İnternet bir savunma fikri olarak başladı. Amaç ABD’yi **füze saldırılarından korumaktı**. Bu görüş **Platt**’a aittir.',
          '1950 ve 60’larda **Soğuk Savaş** vardı. **ABD ve SSCB** birbirini füzeyle tehdit ediyordu.',
          'Radarı füze üslerine bağlamak için bir ağ kuruldu. Adı **SAGE** idi.',
          'SAGE yavaştı ve **işe yaramadı**.',
          '**1960’ların sonunda** sistem değiştirildi. Artık araştırma bilgisi paylaşacaktı. Adı **ARPANET** oldu.'],
      q: 'Radarı füze üslerine bağlamak için kurulan ilk ağın adı nedir?', a: 'SAGE',
      h: 'SAGE işe yaramadı, ARPANET doğdu. “Sage” bilge demek ama bilgece çalışmadı.' },
    { id: '11-yayilma', e: '🌍', t: 'İnternet dünyaya nasıl yayıldı?', p: 3,
      s: ['İnternet 1970’lerde ABD’de çıktı. Ama dünyaya **ABD’den yayılmadı**.',
          'Yayılma hızını her ülkenin **kendi kültürü ve ekonomisi** belirledi.',
          '**University College London** araştırma için ARPANET’e bağlıydı.',
          '**BITNET** ve **UUCP** gibi halka açık ağlar vardı. Bunlar internetten daha hızlı yayıldı.',
          '1970’lerin ortasında bazı ülkelerde **devlet kontrollü ağlar** vardı.'],
      x: ['Devlet kontrollü ağı olan ülkeler: Norveç, İsveç, Japonya, Almanya, Yeni Zelanda, Kanada.'],
      q: 'İnternetten daha hızlı yaygınlaşan halka açık ağlar hangileridir?', a: 'BITNET ve UUCP',
      h: 'BIT ve UUCP: “küçükler koştu, dev yavaş kaldı”.' },
    { id: '11-minitel', e: '🇫🇷', t: 'Minitel', p: 3,
      s: ['1982’de **France Telecom** **Minitel** sistemini sundu.',
          'Minitel hem **iletişim** hem **ağ hizmeti** veren ilk sistemdi.',
          'Fransa’da bilgisayar azdı. Bu yüzden şirket **ucuz özel terminaller** dağıttı.',
          'Böylece halk bilgiye, ticarete ve eğlenceye ulaştı.'],
      q: 'Minitel sistemini 1982’de hangi şirket sundu?', a: 'France Telecom',
      h: 'Mini-tel = Fransa’nın mini interneti, 82’de.' },
    { id: '11-eposta', e: '📧', t: 'ARPANET ve e-posta', p: 3,
      s: ['1971’de **UCLA**’da Prof. **Leonard Kleinrock** ARPANET’i kullanılabilir hâle getirdi.',
          'ARPANET’te en çok kullanılan iletişim yolu **e-postaydı**.',
          'E-posta önce savunma için kullanıldı. **1973**’ten sonra **kişisel** işler için de kullanıldı.',
          '**Vint Cerf** ve **Robert Kahn** iki kural yazdı: TCP ve IP. TCP, İletim Denetim Protokolüdür. IP, İnternet Protokolüdür.',
          'ARPANET IP’yi **1983**’te kabul etti. **@** simgesi de yerleşti.',
          'Üç yıl sonra uzantılar geldi: **com** ticari, **mil** askerî, edu eğitim demektir.'],
      q: 'ARPANET’in başlıca iletişim biçimi neydi?', a: 'Elektronik posta (e-mail)',
      h: 'Kleinrock = “Klein” küçük başladı, büyüdü. Cerf-Kahn = C-K = “Ç-K: Çevrimiçi Kural”.' },
    { id: '11-www', e: '🕸️', t: 'CompuServe ve WWW', p: 3,
      s: ['İlk çevrimiçi ticari hizmet sağlayıcı **CompuServe** idi. **1979**’da kuruldu.',
          'Onu **American Online**, yani **AOL**, ve Prodigy izledi.',
          'Bu üçünün üye sayısı **3 yılda 3,5 milyona** ulaştı.',
          '**World Wide Web**’i İngiliz mühendis **Tim Berners-Lee** tasarladı. Bu 1989’da oldu.',
          '**Tarayıcı** ve **e-posta** interneti basit ve çekici yaptı.'],
      q: 'World Wide Web’i 1989’da kim tasarladı?', a: 'İngiliz mühendis Tim Berners-Lee',
      h: 'WWW = 89’da Tim. CompuServe = “Kompüter Servisi”, ilk ticari.' },
    { id: '11-bbs', e: '📌', t: 'Üniversitelerin katkısı', p: 4,
      s: ['1970’lerden sonra iletişim hizmetlerini çoğunlukla **üniversiteler** geliştirdi.',
          '1970’lerde **BBS** çıktı. BBS, Bildiri Panosu Sistemi demektir.',
          '**1974**’te **UNIX** işletim sistemi çıktı.',
          '**1977**’de **MODEM** çıktı. Modem dosya alışverişini sağladı.',
          '**1980**’de **Usenet News** çıktı. İlgi grupları bununla haber paylaştı.'],
      q: 'İlgi grupları arasında haber paylaşımını sağlayan sistem hangisidir?', a: 'Usenet News (1980)',
      h: 'Sıra: BBS, UNIX 74, MODEM 77, Usenet 80. “Bütün Ustalar Masada Uyur”.' },
    { id: '11-1995', e: '💼', t: '1995: internet herkesin', p: 4,
      s: ['1990’larda internet **ticarileşti**. Hacker ruhlu gençlerin işini artık **sermaye** finanse etti ve kontrol etti.',
          '1995’te **Microsoft**, **Internet Explorer** ile internete girdi.',
          '1995’te internet neredeyse **tamamen özelleşmişti**.',
          '**Castells**’e göre internet çoğu insan için ancak **1995**’te başladı.',
          'Askerî kökenden bazı ilkeler kaldı: **esneklik** ve **komuta merkezi olmadan** çalışmak.',
          'Bir ilke daha kaldı: Ağdaki her nokta **özerktir**, yani kendi başına çalışır.'],
      q: 'Castells’e göre internet insanların çoğu için hangi yıl başladı?', a: '1995',
      h: '95 = Explorer + Yahoo + özelleşme. Herkes 95’te bindi.' },
    { id: '11-yahoo', e: '🔎', t: 'Yahoo, Google, geniş bant', p: 4,
      s: ['**1995**’te **Yahoo** kullanıma girdi. Ünite metni onu ilk arama motoru olarak anar.',
          'Birkaç yıl sonra **Google** kuruldu. Google bir **üniversite projesiydi**.',
          'Google’ın yeniliği **PageRank** idi. Yani Sayfa Sıralaması.',
          '1990’larda internet yavaştı. Bağlantı **dial-up**, yani telefon hattıyla yapılıyordu.',
          '90’ların ikinci yarısında **kablo modem** ve **DSL** geldi. Bunlar geniş bant, yani hızlı bağlantıydı.'],
      q: 'Google’ı büyüten arama yeniliği hangisidir?', a: 'PageRank (Sayfa Sıralaması)',
      h: 'Page Rank = sayfaya not verir. Dial-up “dııt dııt”, DSL hızlı.' },
    { id: '11-motor1', e: '🗂️', t: 'İlk arama motorları', p: 4,
      s: ['**Archie** ilk arama motorudur. **1990**’da çıktı. FTP sitelerinin listelerini tarıyordu. 1995’te bitti.',
          '**Jughead** ve **Veronica** 1991’de çıktı. Gopher listelerinde arama yapıyordu. 1994’te kapandı, 2006’da geri döndü.',
          '**Vlib** de 1991’de çıktı. **Berners-Lee** ve CERN kurdu. Sunucuların sanal kütüphanesiydi. 1994’te kapandı.',
          '**WebCrawler** 1994’te çıktı. İlk **tam metin** aramasını o yaptı.',
          'WebCrawler’ı 1995’te Excite, 2001’de Infospace satın aldı.'],
      q: 'Dünyanın ilk tam metin aramasına izin veren arama motoru hangisidir?', a: 'WebCrawler (1994)',
      h: 'Archie, Jughead, Veronica: çizgi roman arkadaşları! İlk sıra onların.' },
    { id: '11-motor2', e: '🔍', t: 'Sonraki arama motorları', p: 5,
      s: ['**Infoseek** 1994’te çıktı. 1997’de ayda 7,3 milyon ziyaret aldı. 1998’de **Walt Disney** satın aldı.',
          '**Altavista** **doğal dil aramasını** ilk sunan motordur. 1997’de günde 80 milyon ziyaret aldı.',
          '**Yandex** 1997’de çıktı. **Rusya**’nın en büyük arama motorudur. 10 milyardan fazla sayfası vardır.',
          '**Google** 1998’de çıktı. PageRank kullandı. **AOL ve Yahoo** onu arama ortağı seçti.',
          '**MSN** 1998’de çıktı. Haziran 2009’da adı **Bing** oldu.',
          '**AlltheWeb** 1998’de çıktı. 2003’te **Overture** onu 70 milyon dolara aldı.'],
      q: 'Doğal dil aramasını ilk sunan arama motoru hangisidir?', a: 'Altavista',
      h: 'Disney Infoseek’i aldı (Mickey arıyor). Yandex = Rus. MSN, sonra Bing.' },
    { id: '11-50m', e: '📊', t: '50 milyon kişiye ulaşma süresi', p: 5,
      s: ['Her araç 50 milyon kişiye farklı sürede ulaştı.',
          '**Radyo 30 yılda** ulaştı. **Televizyon 13 yılda** ulaştı.',
          '**İnternet** ise sadece **4 yılda** ulaştı.',
          'Peltekoğlu’na göre dünya nüfusunun yaklaşık **yüzde 10**’u internettedir. Bu **550 milyon** kişidir.',
          'Artık önemli olan bilgiye **erişmek değildir**. Önemli olan onu **kullanabilmektir**.'],
      q: '50 milyon kişiye ulaşmak internetin kaç yılını aldı?', a: '4 yıl (radyo 30, TV 13)',
      h: '30-13-4: Radyo yaşlı, TV orta, internet bebek.' },
    { id: '11-web', e: '🖥️', t: 'Web sitesi', p: 5,
      s: ['Web sitesi, kurumun **kültürüne ve kimliğine** göre tasarlanan bir çevrimiçi ortamdır.',
          'Web sitesi kurumun **dışarıya görünen yüzüdür**. Tanıtım, bilgi ve satış için kullanılır.',
          'Web sitesi **ilk kitle iletişim aracıdır** ki **eşik bekçisi** olmadan iletişim kurar.',
          'Eşik bekçisi, haberi süzen gazeteci ya da editördür.',
          'Arama motorlarında **spiders**, yani örümcekler denen yazılımlar vardır. Bunlar sayfalardaki kelimeleri toplar.'],
      q: 'Web sitelerini diğer kitle araçlarından ayıran özellik nedir?', a: 'Eşik bekçisi (editör filtresi) olmadan doğrudan iletişim kurması',
      h: 'Kapıda bekçi yok: kurum doğrudan konuşur. Spider = örümcek ağı tarar.' },
    { id: '11-email', e: '✉️', t: 'Elektronik posta', p: 6,
      s: ['E-posta, kurumun **iç ve dış** hedef kitleleriyle ilişki kurma yoludur.',
          'E-posta doğrudan bir adrese gider. Bu yüzden **nokta atışı** yapılabilir.',
          'Aynı binadaki birime de, başka ülkedeki birime de gönderilir. Böylece **mesafeler kalkar**.',
          'Akıllı telefon, laptop ve tablet vardır. Bu yüzden iki yönlü iletişim için **yüz yüze** olmak gerekmez.',
          '**Sabit bir yerde** olmak da gerekmez.'],
      q: 'E-postanın doğrudan adrese gönderilmesi ne sağlar?', a: 'Nokta atışı iletişim',
      h: 'E-posta = keskin nişancı: tam hedefe.' },
    { id: '11-web2', e: '🔄', t: 'Web 2.0 ve sosyal medya', p: 6,
      s: ['**Web 1.0** yerini **Web 2.0**’a bıraktı. Web 2.0’da kullanıcı çok daha aktiftir.',
          'Kullanıcı bilgiye ulaşır. Onu **paylaşır, yayar ve yorumlar**. Bu yüzden **sosyal medya** doğdu.',
          'Önce tek yönlü bir **iletim** vardı. Yukarıdan aşağıya doğruydu.',
          'Şimdi çok yönlü bir **iletişim** var. Etkileşimli ve demokratiktir.',
          'Güç kurumlardan bireylere geçti. Yani **blog yazan** ve **tweet atan** kişilere geçti.',
          'Sosyal medya gündemi belirleyebilir. Yönetim bile değiştirebilir. Bu yüzden **Twitter Devrimi** kavramı doğdu.'],
      q: 'Sosyal medya ile iletişim nasıl değişti?', a: 'Tek yönlü iletim yerini çok yönlü, etkileşimli ve demokratik iletişime bıraktı',
      h: 'Web 1.0 = oku. Web 2.0 = oku + yaz + paylaş.' },
    { id: '11-genc', e: '📱', t: 'Gençler ve sosyal medyanın özellikleri', p: 7,
      s: ['12-17 yaş arası gençlerin **yüzde 93**’ü çevrimiçidir. **Yüzde 63**’ü her gün çevrimiçidir.',
          'Sosyal medya **sürekli güncellenir**. Birçok kişi aynı anda kullanır ve paylaşır.',
          'Sosyal medya katılımcı bir medyadır. Markanın nasıl görüldüğünü öğrenmek için bir **rehberdir**.',
          'Sosyal medya bir **değerlendirme aracıdır**. Satın almadan önceki farkındalığı, sonraki deneyime bağlar.',
          'Sosyal medya **etki** kavramına dayanır. **Bütünleşik pazarlamayla** uyumludur.'],
      q: '12-17 yaş kuşağının yüzde kaçı her gün online’dır?', a: '%63 (%93’ü online mecrayla ilişkide)',
      h: '93 bağlı, 63 her gün. İkisi de “3” ile biter.' },
    { id: '11-araclar', e: '🧰', t: 'Sosyal medya araçları', p: 7,
      s: ['Metin **altı temel araç** der. Ama yedi isim sayar.',
          'İlk dört araç: **sosyal ağ siteleri**, **bloglar**, podcastler ve forumlar.',
          'Son üç araç: **içerik toplulukları**, **wikiler** ve mikrobloglar.',
          'Sınavda “altı araç” ifadesi geçebilir. Listeyi tanımak yeterlidir.'],
      q: 'Sosyal medya araçları hangileridir?', a: 'Sosyal ağ siteleri, bloglar, podcastler, forumlar, içerik toplulukları, wikiler ve mikrobloglar',
      h: 'S-B-P-F-İ-W-M: “Sabah Börek, Pasta, Fıstık, İçecek, Waffle, Muffin”. Yedi atıştırmalık = yedi araç.' },
    { id: '11-ag', e: '👥', t: 'Sosyal ağ siteleri ve bloglar', p: 7,
      s: ['**Sosyal ağ** sitelerinde profil oluşturulur ve başkalarıyla tanışılır. Türkiye’de en popüleri **Facebook**’tur.',
          'Başka sosyal ağlar da vardır: MySpace, Google+, My Yahoo.',
          'İş için de ağlar vardır: **LinkedIn**, Xing, Coroflot.',
          '**Blog**, kişisel görüş sayfasıdır. Bir **günlüğe** benzer. Teknik bilgi gerekmez.',
          'Blog türleri dörttür: **kişisel**, temasal, topluluk ve **kurumsal**.',
          'Blog servisleri: **WordPress**, Blogger, Tumblr, My Opera, Live Journal.'],
      q: 'İş bağlantısı kurulan ve CV yüklenen profesyonel ağlara örnek nedir?', a: 'LinkedIn, Xing, Coroflot',
      h: 'Blog = web günlüğü (web + log). LinkedIn = işe “link”.' },
    { id: '11-podcast', e: '🎧', t: 'Podcast, forum, wiki', p: 7,
      s: ['**Podcast**, **abonelikle** ulaşılan ses ve görüntü dosyalarıdır. 2004’te başladı.',
          'Program kaydedilir. Sonra **istenen zamanda** ve istenen araçta izlenir.',
          '**Forum**, bir ilgi alanı üzerine **çevrimiçi tartışma** yeridir.',
          'Forumlar sosyal medyadan **daha önce** çıktı. DonanımHaber ve memurlar.net buna örnektir.',
          '**Wiki**, **birçok yazarın** birlikte yazdığı ortak bir belgedir. En bilineni Wikipedia’dır.'],
      q: 'Podcast hangi yıl kullanılmaya başladı?', a: '2004',
      h: 'Pod = iPod; 2004’te cebe girdi. Wiki = “hızlı” (Hawaii dilinde), herkes yazar.' },
    { id: '11-mikro', e: '🐦', t: 'Mikroblog ve içerik toplulukları', p: 8,
      s: ['**Mikroblog**, ne yaptığını **anında ve kısaca** paylaşmaktır. En bilineni Twitter’dır.',
          'Twitter’da her yazı **140 karakterle** sınırlıydı.',
          'Bir gelişmeyi **en hızlı** duyuran yer mikrobloglardır.',
          '**İçerik toplulukları**na üye olunur. Orada fotoğraf ve video paylaşılır.',
          'Örnekler: **Flickr**, **YouTube**, Instagram, SlideShare, Vimeo.'],
      q: 'Twitter’da her yazı kaç karakterle sınırlıydı?', a: '140 karakter',
      h: '140 = kuş cıvıltısı kadar kısa. YouTube = içerik topluluğu, ağ değil.' }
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
11|3|İnternetin gelişimi|Platt’a göre internet hangi amaçla başladı?|ABD’yi füze saldırılarından korumak için|Üniversiteler arası dosya paylaşımını kurmak için|Uluslararası telefon trafiğini sayısallaştırmak için|Araştırma bilgisini ticari abonelere sunmak için|İnternetin yaratıcıları onun eğlence ve alışveriş için kullanılacağını düşünmemişti.|Kamu kurumları arasında e-posta kullanmak için
11|3|İnternetin gelişimi|Radarı füze üslerine bağlamak için geliştirilen ve işe yaramayan ağ hangisidir?|SAGE|ARPANET|BITNET|NPL ağı|SAGE karmaşık ve yavaş bir ağdı.|CYCLADES
11|3|İnternetin gelişimi|1960’ların sonunda araştırma bilgisi paylaşmak için geliştirilen ağ hangisidir?|ARPANET|SAGE|BITNET|USENET|Savunma bölümü bilim adamları sistemi değiştirerek ARPANET’i geliştirdi.|NSFNET
11|3|İnternetin gelişimi|İnternetin dünyaya yayılma hızını ne belirledi?|Ülkelerin kendi kültür ve ekonomileri|ABD’deki altyapı kararlarının bütün ülkelere aynen uygulanması|Tek tip bağlantı ücretlerinin bütün dünyada kabul edilmesi|Yalnızca bilgisayar üretim hacminin belirleyici olması|İnternet dünyaya doğrudan ABD’den yayılmadı.|Uluslararası bir kurumun tek elden yayılımı planlaması
11|3|İnternetin gelişimi|ARPANET’i araştırma amacıyla kullanan Avrupa kurumu hangisidir?|University College London|Oxford Üniversitesi|Cambridge Üniversitesi|CERN|UCL’nin ARPANET bağlantıları vardı.|Edinburgh Üniversitesi
11|3|İnternetin gelişimi|İnternetten daha hızlı yaygınlaşan, siyasi açıdan dikkat çekmeyen ağlar hangileridir?|BITNET ve UUCP|SAGE ve ARPANET|Usenet ve NSFNET|Minitel ve Prestel|Bu ağlar halktan kullanıcılara destekleniyordu.|NPL ve CYCLADES
11|3|İnternetin gelişimi|1982’de Minitel sistemini piyasaya süren şirket hangisidir?|France Telecom|Deutsche Telekom|British Telecom|AT&T|Minitel hem iletişim hem ağ hizmeti sunarak bir ilk oldu.|Telefónica
11|3|İnternetin gelişimi|France Telecom Minitel’i yaygınlaştırmak için ne yaptı?|Ucuz özel amaçlı terminaller verdi|Hanelere yalnızca standart kişisel bilgisayarları kiraladı|Bağlantıyı yalnızca üniversite bilgisayarlarıyla sınırlandırdı|Uzaktan bağlantı için genel amaçlı cihaz sahipliğini şart koştu|Fransa’da o dönem çok az kişinin bilgisayarı vardı.|Terminalleri yalnızca ticari abonelik yapan işletmelere dağıttı
11|3|İnternetin gelişimi|ARPANET’i 1971’de UCLA’da kullanılabilir hâle getiren kimdir?|Leonard Kleinrock|Tim Berners-Lee|Lawrence Roberts|Vint Cerf|ARPANET’in başlıca iletişim biçimi e-postaydı.|Robert Kahn
11|3|İnternetin gelişimi|E-posta hangi yıldan itibaren kişisel amaçlarla da kullanıldı?|1973|1971|1975|1980|Başlangıçta savunma konularıyla ilgiliydi.|1983
11|3|İnternetin gelişimi|İletim Denetim Protokolü ve İnternet Protokolü’nü tasarlayanlar kimlerdir?|Vint Cerf ve Robert Kahn|Larry Page ve Sergey Brin|Leonard Kleinrock ve Lawrence Roberts|Bob Metcalfe ve David Boggs|ARPANET İnternet Protokolü’nü 1983’te kabul etti.|Tim Berners-Lee ve Robert Cailliau
11|3|İnternetin gelişimi|Askerî adresler için hangi kısaltma kullanılır?|mil|com|edu|gov|Ticari adresler com, eğitim adresleri e(du) ile gösterildi.|net
11|3|İnternetin gelişimi|İlk çevrimiçi ticari hizmet sağlayıcı hangisidir?|CompuServe (1979)|American Online (AOL)|Prodigy|The Source|CompuServe’ü AOL ve Prodigy izledi.|Delphi
11|3|İnternetin gelişimi|World Wide Web hangi yıl tasarlandı?|1989|1983|1986|1991|İngiliz mühendis Tim Berners-Lee tasarladı.|1993
11|3|İnternetin gelişimi|İnterneti basit ve çekici kılan ikili hangisidir?|Tarayıcılar ve e-posta|Dosya aktarımı ve uzaktan oturum açma|Alan adı sistemi ve dosya sıkıştırma|Çevirmeli bağlantı ve yerel ağlar|Bu ikisi bir araya gelince kullanıcı sayısı hızla arttı.|Terminal hizmetleri ve dizin sunucuları
11|4|İnternetin gelişimi|1970’lerde kullanıma giren “Bildiri Panosu Sistemi”nin kısaltması nedir?|BBS|IRC|FTP|UUCP|BBS bugünkü uygulamaların atalarından biridir.|DNS
11|4|İnternetin gelişimi|İlgi grupları arasında haber paylaşımını sağlayan Usenet News hangi yıl başladı?|1980|1974|1977|1983|UNIX 1974, MODEM 1977, Usenet News 1980’de başladı.|1986
11|4|İnternetin gelişimi|Microsoft hangi ürünle 1995’te internet işine girdi?|Internet Explorer|MSN Messenger|Microsoft Edge|Windows Live Mail|Bununla internet alanı yeni bir döneme girdi.|Bing
11|4|İnternetin gelişimi|Castells’e göre internet insanların büyük çoğunluğu için ne zaman başladı?|1995|1969|1983|1989|1995’te internet neredeyse tamamen özelleştirilmişti.|1993
11|4|İnternetin gelişimi|İnternette yaşayan askerî kökenli ilkelerden biri hangisidir?|Belli bir komuta merkezi olmadan işlemesi|Bütün trafiği tek noktadan yöneten merkezî denetim|Uç noktaların bağlantı kurabilmek için tek bir merkezden izin alması|Yayınların yalnızca önceden belirlenmiş bir güzergâhtan gitmesi|Esneklik ve her noktanın özerkliği de bu ilkelerdendir.|Bilgiye erişimin yalnızca kurum içi abonelikle sağlanması
11|4|İnternetin gelişimi|Google’ın arama konusundaki önemli yeniliği hangisidir?|Sayfa Sıralaması (PageRank)|Doğal dilde sorgu işleme|Tam metin indeksleme|FTP dizinlerini tarama|Google da bir üniversite araştırma projesi olarak başladı.|Konu başlıklarını elle sınıflandırma
11|4|İnternetin gelişimi|1990’ların ikinci yarısında dial-up yerine hangi teknolojiler geldi?|Kablo modem ve DSL|ISDN ve çevirmeli telefon bağlantısı|Fiber optik ve 3G|Wi-Fi ve 4G|Geniş bant internetin yaygınlaşmasına büyük katkı yaptı.|Minitel ve ISDN
11|4|Arama motorları|1990’da ortaya çıkan ilk arama motoru hangisidir?|Archie|Veronica|Jughead|WebCrawler|Archie FTP sitelerinin indekslerini sunuyordu; 1995’te bitti.|Infoseek
11|4|Arama motorları|Berners-Lee ve CERN ortaklığıyla 1991’de kurulan sanal kütüphane hangisidir?|Vlib|Archie|Veronica|WebCrawler|Vlib 1994’te kapatıldı.|W3Catalog
11|4|Arama motorları|Dünyanın ilk tam metin aramasına izin veren arama motoru hangisidir?|WebCrawler|Archie|Veronica|Excite|1994’te açıldı; 1995’te Excite, 2001’de Infospace aldı.|Altavista
11|5|Arama motorları|Infoseek’i 1998’de satın alan şirket hangisidir?|Walt Disney|Microsoft|Yahoo!|Excite|Infoseek 2001’de hizmetini tamamladı.|InfoSpace
11|5|Arama motorları|Doğal dil araması özelliğini ilk sunan arama motoru hangisidir?|Altavista|Infoseek|Excite|Archie|Altavista 1997’de günde 80 milyon ziyarete ulaştı.|Yandex
11|5|Arama motorları|Rusya’da en büyük arama motoru payına sahip motor hangisidir?|Yandex|Rambler|Google|Bing|Yandex 1997’de açıldı.|Mail.ru arama
11|5|Arama motorları|Google’ı arama ortağı olarak hemen seçen şirketler hangileridir?|AOL ve Yahoo|Microsoft ve Apple|Excite ve InfoSpace|Disney ve Lycos|Google 1998’de PageRank teknolojisiyle açıldı.|Overture ve AltaVista
11|5|Arama motorları|MSN arama motoru 2009’da hangi motorla değiştirildi?|Bing|Live Search|Yahoo! Search|Google Search|Haziran 2009’da resmen Bing oldu.|AltaVista
11|5|Arama motorları|AlltheWeb’i 2003’te 70 milyon dolara satın alan şirket hangisidir?|Overture|InfoSpace|Lycos|Walt Disney|Ardından AlltheWeb Yahoo’ya geçti.|Excite
11|5|İnternetin gücü|50 milyon kişiye ulaşmak için radyonun kaç yıl beklemesi gerekti?|30 yıl|13 yıl|4 yıl|20 yıl|Televizyon 13, internet sadece 4 yıl bekledi.|40 yıl
11|5|İnternetin gücü|50 milyon kişiye ulaşmak internetin kaç yılını aldı?|4 yıl|13 yıl|30 yıl|6 yıl|İnternet radyo ve televizyondan çok daha hızlı yayıldı.|8 yıl
11|5|İnternetin gücü|Peltekoğlu’na göre internette artık ne önem kazanmıştır?|Bilgiye erişmek değil, onu kullanabilmek|Bilgiyi değerlendirmek yerine mümkün olduğunca büyük arşivler kurmak|Bilgiyi kullanmaktan çok ona rakiplerden önce erişmek|Bilgiyi işlemek yerine tek merkezden dağıtmak|Herkesin her şeyi yayınlayabilmesi güven sorunu da yaratır.|Bilgiyi uygulamaktan çok çoğaltmak ve depolamak
11|5|Web sitesi|Web sitelerini diğer kitle iletişim araçlarından ayıran özellik nedir?|Eşik bekçisi filtresi olmadan doğrudan iletişim sağlaması|İletişimin yayıncıdan alıcıya tek yönlü kalması|Her internet yayınının bir haber editöründen onay alması|İçeriğin yalnızca belirli yayın saatlerinde erişilebilir olması|İçerik gazeteci ya da editör tarafından filtre edilmez.|Dağıtımın alıcı kitlesine göre değişmeden yapılması
11|5|Web sitesi|Arama motorlarında web sayfalarındaki kelimeleri toplayan yazılıma ne denir?|Spiders|Çerezler|İndeks dosyaları|Anahtar sözcükler|Spiders (örümcekler) sayfaları tarayıp kelimeleri toplar.|Sonuç sıralama algoritmaları
11|6|E-posta|E-postanın doğrudan adreslere gönderilmesi neyi mümkün kılar?|Nokta atışı iletişimi|Aynı duyurunun ayrım gözetmeden geniş kitleye ulaştırılmasını|İletilerin yalnızca bir yayın editörünün onayıyla dağıtılmasını|Alıcının adresi bilinmeden herkese açık duyuru yapılmasını|E-posta bireylerle birebir iletişim kurmayı sağlar.|Bir içeriğin kullanıcıdan kullanıcıya değişmeden topluca yayımlanmasını
11|6|Sosyal medya|Kullanıcının çok daha aktif rol oynadığı web teknolojisine ne denir?|Web 2.0|Web 1.0|ARPANET|Minitel|Web 2.0 ile kullanıcı bilgiyi paylaşır, yayar ve yorumlar.|Gopher
11|6|Sosyal medya|Sosyal medyayla birlikte “iletim”in yerini ne aldı?|Çok yönlü, etkileşimli ve demokratik iletişim|Tek yönlü yayın akışının daha büyük bir kitleye erişmesi|Merkezî dağıtım ve kullanıcıların yalnızca alıcı olarak kalması|Editoryal denetimin her paylaşımda zorunlu olması|Yukarıdan aşağı tek yönlü iletim yerini eşdüzeyli iletişime bıraktı.|İletilerin kullanıcılara tek tek ancak geri bildirim olmadan iletilmesi
11|6|Sosyal medya|Sosyal medyanın sosyal değişime etkisiyle literatüre giren kavram hangisidir?|Twitter Devrimi|Gutenberg Devrimi|Bilgi Devrimi|Dijital Devrim|Mesajlar akıllı telefonlarda anında belirir.|Ağ Toplumu
11|7|Sosyal medya|12-17 yaş arası kuşağın yüzde kaçı online mecrayla ilişkidedir?|%93|%73|%83|%89|Bu kuşağın %63’ü ise her gün online’dır.|%97
11|7|Sosyal medya|Sosyal medyanın bir özelliği hangisidir?|Sürekli güncellenebilmesi ve paylaşıma açık olması|Yayın akışının yalnızca önceden belirlenen saatlerde yenilenmesi|Kullanıcıların içeriği yalnızca okuyabilmesi|Yayınlanan içeriğe yalnızca ilk yazarın erişebilmesi|Çoklu kullanıma ve sanal paylaşıma da açıktır.|Paylaşımların her zaman tek bir yayın yönetmeninden çıkması
11|7|Sosyal medya araçları|Aşağıdakilerden hangisi sosyal medya araçlarından biri değildir?|Telgraf|Blog|Wiki|Podcast|Araçlar sosyal ağ siteleri, blog, podcast, forum, içerik toplulukları, wiki ve mikroblogdur.|Mikroblog
11|7|Sosyal medya araçları|Türkiye’deki en popüler sosyal ağ sitesi hangisidir?|Facebook|MySpace|LinkedIn|Xing|Ünite metnine göre Türkiye’de en popüler sosyal ağ Facebook’tur.|Hi5
11|7|Sosyal medya araçları|İş bağlantısı kurulan ve CV yüklenen profesyonel ağlardan biri hangisidir?|LinkedIn|X (Twitter)|Flickr|WordPress|LinkedIn, Xing ve Coroflot profesyonel ağlardır.|Wikipedia
11|7|Sosyal medya araçları|Bireylerin görüşlerini yazdığı, günlüğe benzeyen kişisel web sayfalarına ne denir?|Blog|Wiki|Forum|Mikroblog|Blog oluşturmak program dili gerektirmez.|Podcast
11|7|Sosyal medya araçları|Aşağıdakilerden hangisi blog oluşturma servisidir?|WordPress|Flickr|YouTube|LinkedIn|WordPress, Blogger, Tumblr en bilinen servislerdir.|Wikipedia
11|7|Sosyal medya araçları|Abonelikle ulaşılabilen ses ve görüntü dosyalarına ne denir?|Podcast|Blog yazısı|Wiki sayfası|Forum başlığı|Podcast 2004’te kullanılmaya başladı.|Mikroblog dizisi
11|8|Sosyal medya araçları|Sosyal medya kavramından daha önce ortaya çıkan araç hangisidir?|Forum|Mikroblog|Podcast|İçerik topluluğu|Forumlar belirli bir ilgi alanında çevrimiçi tartışma platformlarıdır.|Modern sosyal ağ sitesi
11|8|Sosyal medya araçları|Özellikle çoklu yazar ve grup işbirliğine göre tasarlanmış araç hangisidir?|Wiki|Kişisel blog|Mikroblog|Podcast kanalı|En bilinen wiki Wikipedia’dır.|Fotoğraf paylaşım albümü
11|8|Sosyal medya araçları|En bilinen mikroblog hangisidir?|Twitter|Facebook|Wikipedia|Flickr|Mikrobloglar anlık ve kısa içerik paylaşımı sağlar.|LinkedIn
11|8|Sosyal medya araçları|Twitter’da her yazı kaç karakterle sınırlıydı?|140|120|160|200|Ünite metnine göre her yazı 140 karakterle sınırlıdır.|280
11|8|Sosyal medya araçları|Bir gelişmeyi dünyada en hızlı duyuran yerler hangileridir?|Mikrobloglar|Forumlar|Wikiler|Kişisel bloglar|Mikrobloglar özellikle profesyonellerce haber paylaşımında kullanılır.|Podcast dizinleri
11|8|Sosyal medya araçları|YouTube ve Flickr hangi sosyal medya aracına örnektir?|İçerik toplulukları|Mikrobloglar|Wikiler|Tartışma forumları|Instagram, SlideShare ve Vimeo da içerik topluluklarıdır.|Profesyonel ağlar
`;
