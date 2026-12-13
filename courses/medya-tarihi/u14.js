// Ünite 14 · Medyanın Dönüşümü ve Günümüz Medyası. Kaynak: mediaTarihi/MI107_unite14.pdf ("p" = PDF sayfası).
// Soru satırı: ünite | sayfa | konu | soru | doğru | çeldirici 1 | çeldirici 2 | çeldirici 3 | açıklama

export const unit = {
  n: 14,
  title: 'Medyanın dönüşümü ve günümüz medyası',
  short: 'Yeni medya',
  color: '#7A3E65',
  e: '📱',
  cards: [
    { id: '14-yeni', e: '💾', t: 'Yeni medya nedir?', p: 3,
      s: ['Yeni medya, **analog** medyayı **dijitale** çevirdi.',
          'İnternet her veriye **eşit hızda** ulaşır. Dijital veri **sayısız kez çoğaltılabilir**.',
          'Yeni medyanın kökleri **19. yüzyılın sonundadır**. O dönemin çoğaltma tekniklerine dayanır.',
          '**Manovich**’e göre yeni medyanın **iki katmanı** vardır: kültürel katman ve bilgisayar katmanı.',
          'Bilgisayarın mantığı, medyanın eski kültürel mantığını da etkiler.'],
      q: 'Manovich’e göre yeni medyanın iki katmanı nedir?', a: 'Kültürel katman ve bilgisayar katmanı',
      h: 'Manovich = “Makine + Kültür”: iki kat.' },
    { id: '14-europeana', e: '🏛️', t: 'Europeana ve siber kültür', p: 3,
      s: ['**Europeana**, Avrupa Birliği’nin dijital bir projesidir.',
          'Avrupa’nın kültürel mirasına **tek bir noktadan** ve **çok dilli** olarak ulaşılır. Dijital sergiler de vardır.',
          'Kültür bilgisayara geçince yeni biçimler doğdu: **oyunlar**, **sanal dünyalar** ve web siteleri.',
          'Eski biçimler de değişti: **fotoğraf** ve **sinema**.',
          '**Siber kültür** kavramı akademide **1990’ların ortasından** beri kullanılır.'],
      q: 'Avrupa kültürel mirasını tek noktadan dijital olarak sunan AB projesi hangisidir?', a: 'Europeana',
      h: 'Europe + ana = Avrupa’nın dijital anası (müzesi).' },
    { id: '14-mayfield', e: '🤝', t: 'Mayfield: sosyal medya insanidir', p: 3,
      s: ['**Mayfield**’a göre sosyal medya, insani özelliklerin internete yansımasıdır.',
          'Bu özellikler şunlardır: **paylaşmak**, **buluşmak**, ticaret yapmak, arkadaş aramak ve tartışmak.',
          'Bu yüzden sosyal medya **çok hızlı** yayıldı.',
          'Kameralar ucuzladı. Hızlı internet arttı. Kullanım **basitleşti**.',
          'Böylece insanlar **kendi içeriklerini** üretti ve yaydı.'],
      q: 'Mayfield sosyal medyanın hızlı yayılmasını neye bağlar?', a: 'İnsani özelliklerin (paylaşma, buluşma, tartışma) internete yansıması olmasına',
      h: 'Mayfield = “Meydan” (field): insanlar meydanda buluşur.' },
    { id: '14-sayilar', e: '📊', t: 'Sosyal medya sayıları', p: 3,
      s: ['Nielsen’e göre Mayıs 2011’de **YouTube**’un ABD’de 128,2 milyon kullanıcısı vardı. Ayda **800 milyondan** fazla ziyaretçisi vardı.',
          'YouTube’a **bir ayda** çok video yüklenir. Bu, ABD’nin 3 büyük yayıncısının **60 yılda** ürettiğinden fazladır.',
          '2012’de **Twitter**’ın 555 milyon kullanıcısı vardı. Facebook’tan sonra **ikinciydi**.',
          'Bir ayda Facebook’ta **405 dakika** geçirilir. Twitter’da **89 dakika** geçirilir. Twitter bu sırada üçüncüdür.',
          'Ekim 2012’de Facebook’un ayda **1 milyara** yakın aktif kullanıcısı vardı. Ayda **700 milyar dakika** kullanılıyordu.',
          'Facebook’ta her 20 dakikada **1 milyon link** paylaşılır. **2 milyon arkadaşlık teklifi** ve 3 milyon mesaj gönderilir.'],
      q: 'Facebook’ta her 20 dakikada kaç arkadaşlık teklifi gönderilir?', a: '2 milyon (1 milyon link, 3 milyon mesaj)',
      h: '20 dakikada 1-2-3: 1 link, 2 arkadaş, 3 mesaj (milyon).' },
    { id: '14-sinir', e: '🧱', t: '1960 sonrası dönüşüm', p: 3,
      s: ['1960’tan sonra görüntülü ve sesli bütün araçlar **kökten değişti**.',
          'İlk değişim şuydu: **Ülke sınırları silikleşti**.',
          'Telekomünikasyon, bilgi işlem ve görsel-işitsel medya önce **ayrı ayrı** gelişti.',
          'Telekom gelirinin **yüzde 75**’i hâlâ **telefondan** geliyordu.',
          'Telekomda **devlet güçlüydü**. Bilgi işlem ise **piyasa ekonomisi** içinde gelişti.'],
      q: '1960’tan itibaren kitle iletişim araçlarındaki ilk dönüşüm nedir?', a: 'Ülkelerin sınırlarının silikleşmesi',
      h: '60’lardan sonra sınırlar silindi. Telekom gelirinin 3/4’ü telefon.' },
    { id: '14-kitap', e: '📚', t: 'Cep kitabından e-kitaba', p: 4,
      s: ['Kitaptaki en önemli yenilik **cep kitabıdır**. **1930’larda** İngiltere ve ABD’de doğdu. Savaştan sonra bütün dünyaya yayıldı.',
          '**1980’lerde** **mikro bilgisayarlar** daktilonun yerini aldı. Apple bunlara örnektir.',
          '**1990’ların başında** **CD-ROM** basılı kitapla yarıştı.',
          '**E-kitap** ucuzdur. Saklaması da kolaydır.',
          '**Sesli e-kitap** **görme engellilere** çok yardım etti. Onların okuma sorununu büyük ölçüde rahatlattı.'],
      q: 'Kitap alanında en önemli yenilik olarak gösterilen ürün hangisidir?', a: 'Cep kitabı (1930’lar, İngiltere ve ABD)',
      h: 'Cep 30’lar, Apple 80’ler, CD-ROM 90’lar, e-kitap bugün.' },
    { id: '14-sanal', e: '🗞️', t: 'Sanal basın', p: 4,
      s: ['**Roy Greenslade**’e göre gazeteciler önemini yitirmedi. Ama artık **dev şirketlerin küçük bir parçası** oldular.',
          '**New York Times** interneti insanlaştırmak istedi. Bunun için **Abuzz** uygulamasını yaptı.',
          '**Tribune**, Times Mirror’ı satın aldı. Gazeteye **60 web sitesi** verdi.',
          '**Financial Times** internet ve basılı ekiplerini **tek takımda** topladı. Hepsine aynı ücreti verdi.',
          'Dergilere örnek: **Handbag.com** ve CharlotteStreet.com. Handbag.com, The Telegraph’ındır.'],
      q: 'New York Times’ın okurları uygun kaynaklara yönlendiren uygulaması hangisidir?', a: 'Abuzz',
      h: 'Abuzz = arı vızıltısı: soruyu duyup yönlendirir. FT = tek takım.' },
    { id: '14-ekagit', e: '📄', t: 'Ekranda kâğıt', p: 5,
      s: ['**Barnes and Noble** bir yazılım yaptı. Bu yazılım kitapları internetten okumayı kolaylaştırdı.',
          '**Microsoft** **Cleartype**’ı yaptı. Amaç, ekranda kâğıt kalitesinde yazı göstermekti.',
          '**Xerox** **katlanabilen elektronik kâğıt** yaptı. Bunun için Gyricon maddesini kullandı.'],
      q: 'Xerox elektronik kâğıdı hangi maddeden yararlanarak geliştirdi?', a: 'Gyricon',
      h: 'Clear-type = net yazı (Microsoft). Gyricon = Xerox’un katlanan kâğıdı.' },
    { id: '14-radyo', e: '📻', t: 'Dijital ve online radyo', p: 5,
      s: ['**Dijital İşitsel Yayın**’ın, yani **DİY**’in kuralları 1996 Yayıncılık Yasası ile kondu.',
          'DİY’in avantajları: **CD kalitesinde ses** ve aynı bantta **daha fazla kanal**. Ekranda bilgi de gösterilir.',
          'İlk ulusal ticari dijital radyo **Digital One**’dır. **Kasım 1999**’da başladı.',
          'İnternet radyosu **tematik yayıncılıkta** çığır açtı. Tematik, yani tek bir konuya ayrılmış.',
          'İnternetten **3000** radyo-TV programına ulaşılabilir. Eskiden dinleyici, radyo alıcısı olan kişiydi.',
          'Transistörden sonra radyo küçüldü. Telefona, saate, hatta kaleme girdi.'],
      q: 'İlk ulusal ticari dijital radyo kanalı hangisidir?', a: 'Digital One (Kasım 1999)',
      h: 'DİY 96’da kural, 99’da Digital One. “One” = ilk.' },
    { id: '14-digiturk', e: '🛰️', t: 'Etkileşimli TV: Digiturk', p: 5,
      s: ['Türkiye’de etkileşimli TV için **2000’lerin başı** beklendi. Etkileşimli, yani izleyici de katılabilir.',
          '**Digiturk** **1999**’da kuruldu. Sayısal bir uydu platformudur.',
          'Digiturk’te farklı kamera açısı, farklı dil, oyun ve bankacılık vardır.',
          'Digiturk’ün **15** etkileşimli kanalı vardır. **Halkbank**, Bilyoner ve Yemek Sepeti üzerinden işlem yapılır.',
          '**534. kanal** **İBB Trafik** kanalıdır. Bu, e-Devlet uygulamasına bir örnektir.',
          'Etkileşimli TV, **e-Devlet** için uygun bir platform sayılır.'],
      q: 'Digiturk’te e-Devlet uygulamasına örnek gösterilen kanal hangisidir?', a: 'İBB Trafik (534. kanal)',
      h: 'Digiturk 99, 15 kanal, 534 = trafik.' },
    { id: '14-dsmart', e: '📶', t: 'D-Smart, Teledünya, IPTV', p: 6,
      s: ['**D-Smart**’ın 4 etkileşimli kanalı vardır. Yayın bilgisi, fal, bahis ve oyun içindir. e-Devlet **yoktur**.',
          '**Teledünya** 2009 sonunda başladı. **Türksat**’ın sayısal kablo yayınıdır.',
          'Ama Teledünya’nın mevcut kutuları etkileşime **uygun değildir**.',
          'Türksat e-Devlet kapısını da işletir.',
          '**IPTV** 2011 başında başladı. **TTNet** sundu. TTNet, Türk Telekom grubundandır. IPTV için geniş bant gerekir.',
          'IPTV’de Twitter, Flickr, Yemek Sepeti, mesajlaşma ve nöbetçi eczane hizmeti vardır.'],
      q: 'IPTV hizmetini 2011’de hangi şirket sundu?', a: 'TTNet (Türk Telekom grubu)',
      h: 'D-Smart 4 kanal, Teledünya = Türksat kablo, IPTV = İnternet Protokolü TV = TTNet.' },
    { id: '14-uydu', e: '🌌', t: 'Video, DVD ve uydular', p: 6,
      s: ['**VCR** ve **DVD** ile ekrandaki yüzleri istediğimiz zaman izleriz. Video kamerayla kendi programımızı da yaparız.',
          'Sabit yörüngeli uydular bir bilim kurgu yazarının fikriydi: **Arthur C. Clarke**.',
          'Uydular **15 yılda** uluslararası görüşmelerin **üçte ikisinden** fazlasını taşır oldu.',
          'Uydu **telefonu pahalıdır**. Çünkü her kullanıcıya özel bir kanal açılır.',
          'Uydu **TV ucuzdur**. Çünkü milyonlarca izleyici maliyeti **paylaşır**.'],
      q: 'Sabit yörüngeli uydular kimin fikriydi?', a: 'Bilim kurgu yazarı Arthur C. Clarke',
      h: 'Clarke yazdı, uydu uçtu. Telefon yalnız = pahalı, TV kalabalık = ucuz.' },
    { id: '14-intranet', e: '🏢', t: 'Intranet ve extranet', p: 6,
      s: ['**Intranet** sadece kurumun içindeki bilgisayarları bağlar. **LAN** ve WAN ağlarını da bağlar. TCP ve IP kurallarıyla çalışır.',
          'Kısaca intranet, **kurum içi internettir**. Çalışanlar **şifreyle** girer.',
          'Belge dağıtımı, insan kaynakları, eğitim ve tele-konferans için kullanılır.',
          'Intranet internete **Firewall** üzerinden çıkar. Firewall, ağı koruyan bir güvenlik duvarıdır.',
          '**Extranet** de intranet gibi çalışır. Ama **izin verilen** dış kişiler de girebilir.',
          'Bu dış kişiler şunlardır: **müşteri**, **bayi**, alıcı ve satıcı.'],
      q: 'Müşteri ve bayileri aynı ortamda buluşturan sistem hangisidir?', a: 'Extranet',
      h: 'INtranet = İÇeride, EXtranet = dışarıdaki dostlar (EX = dış).' },
    { id: '14-birlesen', e: '📲', t: 'Birleşen medya: cep telefonu', p: 7,
      s: ['Eskiden fotoğraf makinesi, bilgisayar, telefon ve kasetçalar **ayrı aletlerdi**.',
          'Artık **en küçük cep telefonu** bunların hepsini yapıyor.',
          'İnternetten **ücretsiz** uzak mesafe görüşmesi yapılır. Ev ağındaki **MP3**’ler dinlenir.',
          '**Video-konferans** üç aracı birleştirir: **TV**, internet ve telefon.',
          'Video-konferansla uzaktaki şirketlere aynı anda bağlanılır.'],
      q: 'Video-konferans teknolojisi hangi araçları birleştirir?', a: 'Televizyon, internet ve telefonu',
      h: 'Dört alet bir cepte: Foto-Bilgisayar-Telefon-Müzik.' },
    { id: '14-eticaret', e: '🛒', t: 'E-ticaret ve dot.com', p: 7,
      s: ['İnternet ekonomisinde yeni oyuncular çıktı: altyapı, erişim ve içerik sağlayıcılar. E-ticaret girişimcileri de çıktı.',
          '1990’ların ikinci yarısında internet şirketleri borsada çok başarılı oldu.',
          'Buna **dot.com patlaması** denir. **Yeni ekonomi** de denir.',
          'Reklam fiyatını **ziyaretçi sayısı** belirler. **Hipermetin**, yani tıklanan bağlantı, reklamı hemen alışverişe çevirir.',
          'Kredi kartı **güvenlik standartları** ve **şifreleme** ticareti kolaylaştırdı.',
          '**1999**’da **28 milyon** kişi internetten alışveriş yaptı. Bunların 9 milyonu ayda bir, 1 milyonu haftada bir alışveriş yaptı.'],
      q: '1990’ların ikinci yarısında internet şirketlerinin borsadaki başarısına ne ad verilir?', a: 'Dot.com patlaması',
      h: 'Nokta-kom patladı: yeni ekonomi. 1999’da 28 milyon alışverişçi.' },
    { id: '14-secondlife', e: '🎮', t: 'Online oyunlar: Second Life', p: 8,
      s: ['Oyunlar da **dijital kapitalizmin** bir parçası oldu.',
          '**Second Life** görsel bir dünyası olan çevrimiçi bir oyundur. Oyuncu kendini bir **avatar** ile gösterir.',
          '2008’de **10 milyondan** fazla kullanıcısı vardı. Ayda **1,5 milyon** kez giriş yapılıyordu.',
          'Oyuncular oyunda **mülk** edinir. Oyun parasını gerçek **dolara** çevirebilir.',
          'Oyunda her gün **1 milyon dolar** harcanır.'],
      q: 'Second Life’ta oyuncular kendilerini neyle temsil eder?', a: 'Avatar ile',
      h: 'Second Life = ikinci hayat, ikinci ben = avatar. Günde 1 milyon dolar.' }
  ],
  timeline: [
    [1930, '1930’lar', 'Cep kitabı İngiltere ve ABD’de'],
    [1960, '1960', 'Görsel-işitsel medyada kökten dönüşüm'],
    [1980, '1980’ler', 'Mikro bilgisayarlar daktilonun yerine'],
    [1991, '1990’lar başı', 'CD-ROM yaygınlaştı'],
    [1995, '1990’lar ortası', 'Siber kültür kavramı'],
    [1996, '1996', 'DİY için Yayıncılık Yasası'],
    [1997, '1990’lar sonu', 'Dot.com patlaması'],
    [1999, '1999', 'Digital One; Digiturk; 28 milyon online alışveriş'],
    [2008, '2008', 'Second Life 10 milyon kullanıcı'],
    [2009, '2009', 'Teledünya (Türksat)'],
    [2011, '2011', 'IPTV (TTNet); YouTube 128 milyon ABD kullanıcı'],
    [2012, '2012', 'Facebook 1 milyara yakın; Twitter 555 milyon'],
  ],
  pairs: [
    ['Manovich', 'İki katman'], ['Europeana', 'AB dijital miras'], ['Mayfield', 'Sosyal medya insanidir'],
    ['Abuzz', 'New York Times'], ['Cleartype', 'Microsoft'], ['Gyricon', 'Xerox e-kâğıt'], ['Digital One', 'İlk dijital radyo'],
    ['IPTV', 'TTNet'], ['Teledünya', 'Türksat'], ['Arthur C. Clarke', 'Sabit yörünge uydusu'], ['Extranet', 'Müşteri ve bayi'],
    ['Second Life', 'Avatar'],
  ],
};

export const rows = `
14|3|Yeni medya|Yeni medya analog medyayı neye çevirmiştir?|Dijital temsile|Elektronik ama analog sinyale|Baskı için hazırlanan fiziksel kalıba|Mekanik bir kayıt sistemine|Dijital veriler sayısız kez çoğaltılabilir.|Yalnızca fotoğrafik negatife
14|3|Yeni medya|Yeni medyanın kökleri hangi dönemdeki tekniklerde bulunur?|19. yüzyılın sonunda|18. yüzyılın sonunda|19. yüzyılın başında|20. yüzyılın ortasında|Bu teknikler kültürel ürünlerin yeniden üretimini ve kitleselleşmesini sağladı.|20. yüzyılın sonunda
14|3|Yeni medya|Yeni medyanın kültürel ve bilgisayar olmak üzere iki katmanı olduğunu söyleyen kimdir?|Manovich|Mayfield|McLuhan|Castells|Bilgisayarın mantığı medyanın kültürel mantığını da etkiler.|Jenkins
14|3|Yeni medya|Avrupa kültürel mirasına tek erişim noktasından çok dilli ulaşım sağlayan proje hangisidir?|Europeana|Minitel|Arte|Wikipedia|Europeana AB’nin dijital gündeminde yer alır.|Google Books
14|3|Yeni medya|Kültürün bilgisayarlaşmasıyla ortaya çıkan yeni kültürel formlardan biri hangisidir?|Sanal dünyalar|Sabit kare film|Analog ses bandı|Kâğıt tabanlı referans arşivi|Bilgisayar oyunları ve web siteleri de yeni formlardır.|Mekanik projeksiyon gösterisi
14|3|Yeni medya|Siber kültür kavramı akademik alanda ne zamandan beri kullanılır?|1990’ların ortasından|1970’lerin başından|1980’lerin başından|1990’ların başından|Yeni kültürel formlar siber kültür alanını doğurdu.|2000’lerin ortasından
14|3|Sosyal medya|Sosyal medyayı insani özelliklerin internete yansıması olarak gören kimdir?|Mayfield|Manovich|Greenslade|Clarke|Bu yüzden sosyal medya çok hızlı yayıldı.|Castells
14|3|Sosyal medya|Nielsen’in Mayıs 2011 raporuna göre ABD’de kaç milyon YouTube kullanıcısı vardı?|128,2 milyon|108,2 milyon|118,2 milyon|138,2 milyon|YouTube’u her ay 800 milyondan fazla farklı kullanıcı ziyaret eder.|148,2 milyon
14|3|Sosyal medya|YouTube’a bir ayda yüklenen video süresi neyle karşılaştırılır?|ABD’nin üç büyük yayıncısının 60 yılda ürettiğinden fazladır|ABD’nin üç büyük yayıncısının 60 yıllık üretiminden azdır|ABD’nin tek büyük yayıncısının 10 yıllık üretimine eşittir|ABD’nin iki büyük yayıncısının 20 yıllık üretiminden azdır|Bu kullanıcı içeriğinin gücünü gösterir.|ABD’nin üç büyük yayıncısının bir yıllık üretimine eşittir
14|3|Sosyal medya|2012 verilerine göre 555 milyon kullanıcıyla Facebook’tan sonra ikinci sırada olan site hangisidir?|Twitter|YouTube|LinkedIn|Instagram|Kullanıcılar Twitter’da ayda ortalama 89 dakika geçiriyordu.|Pinterest
14|3|Sosyal medya|Kullanıcılar Facebook’ta aylık ortalama kaç dakika geçiriyordu?|405|305|365|445|Twitter 89 dakika ile üçüncü sıradaydı.|505
14|3|Sosyal medya|Facebook’ta her 20 dakikada kaç mesaj iletilir?|3 milyon|1,5 milyon|2 milyon|4 milyon|Ayrıca 1 milyon link ve 2 milyon arkadaşlık teklifi gönderilir.|4,5 milyon
14|3|Sosyal medya|Facebook kullanıcılarının yüzde kaçı her gün sayfasına giriş yapar?|%50|%35|%40|%60|Mayıs 2012’de ayda toplam 700 milyar dakika harcanıyordu.|%65
14|3|Dönüşüm|1960’tan itibaren görsel-işitsel kitle iletişim araçlarında ilk olarak ne oldu?|Ülkelerin sınırları silikleşti|Yayın dolaşımı her ülkede giderek daha yerel kaldı|İçerik değişimi yalnızca basılı mecralarda arttı|Sınır ötesi yayın yerine yerel verici şebekeleri kapandı|Telekom, bilgi işlem ve görsel-işitsel alanlar önce ayrı gelişmişti.|Ülkeler arası program alışverişi bütünüyle durdu
14|4|Dönüşüm|Telekomünikasyon gelirlerinin yüzde kaçı telefondan geliyordu?|%75|%60|%65|%80|Geri kalanı büyük ölçüde yazı ve veri aktarımından geliyordu.|%85
14|4|Dönüşüm|Devletin müdahalesinin güçlü olduğu, sıkı düzenlenen sektör hangisidir?|Telekomünikasyon|Bilgi işlem|Sinema|Video oyunları|Bilgi işlem ise piyasa ekonomisi çerçevesinde gelişti.|Gazete dağıtımı
14|4|Kitap|Kitap alanındaki en önemli yenilik olarak gösterilen ürün hangisidir?|Cep kitabı|Ansiklopedi|Sesli kitap|Çizgi roman|1930’larda İngiltere ve ABD’de çıktı, savaş sonrası dünyayı fethetti.|Mikrofiş
14|4|Kitap|1980’lerde ilk mikro bilgisayarlar neyin yerine geçti?|Daktiloların|Telefonların|Radyoların|Televizyonların|Apple gibi mikro bilgisayarlar basım tekniklerini de etkiledi.|Mekanik dizgi makinelerinin
14|4|Kitap|1990’ların başından itibaren basılı kitapla yarışa giren teknoloji hangisidir?|CD-ROM|Mikrofilm|Kaset|Teleks|CD-ROM ile kitap bilgisayar ortamına aktarıldı.|Elektronik posta
14|4|Kitap|Sesli e-kitapların en önemli katkısı nedir?|Görme engellilerin okuma sorununu büyük ölçüde rahatlatması|Yalnızca fiziksel kitapların depolanmasını ucuzlatması|Basılı kitabın ilk baskısındaki imla hatalarını düzeltmesi|Alışveriş sitelerindeki kitap fiyatlarını karşılaştırmayı sağlaması|E-kitap ayrıca düşük maliyet ve kolay saklama sağlar.|Yayınevinin dağıtım ağını genişletmesi
14|4|Sanal basın|Gazetecilerin dev şirketlerin küçük parçaları hâline geldiğini söyleyen kimdir?|Roy Greenslade|Manovich|Mayfield|Arthur C. Clarke|Medya patronları siyasi sınırların ötesine yatırım yapmaya başladı.|Walter Lippmann
14|4|Sanal basın|New York Times’ın “interneti insanlaştırmak” için başlattığı uygulama hangisidir?|Abuzz|Handbag|Cleartype|Gyricon|Abuzz okurları sorularına göre uygun kaynaklara yönlendirdi.|Digital One
14|4|Sanal basın|Times Mirror’ı devralan ve gazeteye 60 web sitesi veren şirket hangisidir?|Tribune|Financial Times|New York Times|Telegraph|Haber odalarına internet, TV ve radyo çıkışları yerleştirildi.|Gannett
14|4|Sanal basın|Sanal ve basılı sürüm ekiplerini tek takımda toplayan gazete hangisidir?|Financial Times|The Telegraph|Chicago Tribune|The Sun|Tüm gazeteciler için aynı ödeme yapısı geçerli kılındı.|The Guardian
14|5|Sanal basın|Handbag.com hangi yayın kuruluşuna aittir?|The Telegraph|Associated Newspapers|Financial Times|New York Times|Associated Newspapers’ın sanal dergisi ise CharlotteStreet.com’du.|Tribune Company
14|5|Sanal basın|Ekranda kâğıt kalitesini yakalamayı sağlayan Cleartype yazılımını kim geliştirdi?|Microsoft|Xerox|Apple|Barnes and Noble|Barnes and Noble ise internette kitap okuma yazılımı sundu.|Adobe
14|5|Sanal basın|Xerox katlanabilen elektronik kâğıdı hangi maddeyle geliştirdi?|Gyricon|Silikon|Grafen|Selüloit|Bu kâğıt bilgisayar ekranının vasıflarını taşır.|E Ink
14|5|Online radyo|Dijital İşitsel Yayın (DİY) için gerekli şartlar hangi yasayla kondu?|1996 Yayıncılık Yasası|1934 FCC Yasası|1994 RTÜK Yasası|2002 Radyo-TV Yasası|DİY CD kalitesinde ses ve daha fazla kanal sunar.|2003 İletişim Yasası
14|5|Online radyo|Aşağıdakilerden hangisi DİY’in avantajlarından biri değildir?|Yalnızca uzun dalgada yayın yapması|CD kalitesinde ses|Aynı bant genişliğinde daha fazla kanal|Ekran sayesinde bilgi aktarımı|DİY alıcılarına eklenen ekranla bilgi de aktarılır.|Aynı yayın üzerinden metin bilgilerinin iletilmesi
14|5|Online radyo|İlk ulusal ticari dijital radyo kanalı hangisidir?|Digital One|BBC Radio 1|Lig Radyo|Radio Stampa|Digital One Kasım 1999’da açıldı.|Classic FM
14|5|Online radyo|İnternet radyo yayıncılığı hangi açıdan yeni bir çığır açmıştır?|Tematik yayıncılık|Yalnızca bölgesel vericide yayına olanak sağlaması|İçeriklerin eş zamanlı herkese aynı sırada sunulması|Dinleyiciye ancak geleneksel tek kanal aboneliğiyle erişilmesi|Bilgisayara takılan bir cihazla 3000 radyo-TV programına erişilebilir.|Bütün istasyonların aynı genel yayın akışına bağlanması
14|5|Online radyo|Radyonun ilk yıllarında “dinleyici” kimdi?|Radyo alıcısına sahip olan kişi|Yayın frekansını tahsis eden kişi|Radyo programının sunucusu|Program arşivinden sorumlu kişi|Radyo alıcısına sahip olmak otomatik olarak dinleyici olmak demekti.|Radyo yayını için ilan satın alan kişi
14|5|Etkileşimli TV|Türkiye’de çeşitli etkileşimli TV uygulamalarının yer aldığı, 1999’da kurulan sayısal uydu platformu hangisidir?|Digiturk|D-Smart|Teledünya|Tivibu|Digiturk’te 15 farklı etkileşimli kanal vardır.|Filbox
14|5|Etkileşimli TV|Digiturk’te izleyicinin işlem yapabildiği kanallardan biri hangisidir?|Yemek Sepeti|TV Hava Durumu|İBB Trafik|Ajans Press|Halkbank, Bilyoner ve Müşteri Hizmetleri de işlem kanallarıdır.|TRT Spor
14|5|Etkileşimli TV|Digiturk’ün 534 numaralı kanalı hangisidir?|İBB Trafik|Halkbank|Bilyoner|Süper Lig Bilgi Kanalı|Etkileşimli TV’nin e-Devlet için kullanılabileceğine örnektir.|Yemek Sepeti
14|6|Etkileşimli TV|D-Smart’ın kaç etkileşimli kanalı vardır?|4|2|3|5|Yayın bilgilendirme, fal, bahis ve oyun kanallarıdır.|6
14|6|Etkileşimli TV|Sayısal kablo platformu Teledünya’yı hangi kurum sağlar?|Türksat|TTNet|TRT|Digiturk|Teledünya 2009’un sonlarında yayına başladı.|D-Smart
14|6|Etkileşimli TV|IPTV hizmetini 2011’de sunmaya başlayan şirket hangisidir?|TTNet|Türksat|Digiturk|D-Smart|TTNet Türk Telekom grubuna bağlıdır.|Superonline
14|6|Etkileşimli TV|IPTV hizmeti hangi hanelerde verilir?|Geniş bant internet erişimi olan hanelerde|Yalnızca analog karasal yayın alabilen hanelerde|Yalnızca uydu anteni olan hanelerde|İnternet erişimi olmadan yalnızca sayısal kablo izleyen hanelerde|Set üstü kutular yüksek tanımlı yayına da uygundur.|Sadece sabit telefon hattı olup geniş bant erişimi olmayan hanelerde
14|6|Uydular|Sabit yörüngeli uydular kimin fikriydi?|Arthur C. Clarke|Jules Verne|Marconi|Zworykin|Clarke bir bilim kurgu yazarıdır.|Herman Potočnik
14|6|Uydular|Uydular 15 yıl içinde uluslararası görüşmelerin ne kadarını taşıdı?|Üçte ikisinden fazlasını|Yarısını|Onda birini|Tamamını|Uydular kısa sürede iletişim şeklimizi değiştirdi.|Üçte birinden azını
14|6|Uydular|Uydu telefonu neden pahalıdır?|Kullanıcı için özel bir uydu kanalı açıldığı için|Ses kalitesi için stüdyo donanımı gerektirdiği için|Radyo yayınının da aynı anda satın alınması gerektiği için|Uydu kapasitesinden hiç pay ayırmadan karasal hat kullanıldığı için|Uydu TV’de ise milyonlarca izleyici maliyeti paylaşır.|Her aramanın çok sayıda alıcıya aynı anda yayınlanması gerektiği için
14|6|Uydular|Uydu televizyonu neden ucuzdur?|Milyonlarca izleyici uydunun maliyetini paylaştığı için|Her izleyici kendi özel uydu kanalını kullandığı için|Bir televizyon yayını yalnızca tek bir alıcıya dağıtıldığı için|Her ev kendi uydu donanımının tüm işletimini üstlendiği için|Her izleyici bu sayede düşük bedel öder.|Aynı yayın her izleyiciye ayrı bir bağlantı üzerinden taşındığı için
14|6|Intranet|Sadece kurum içindeki bilgisayarları birbirine bağlayan TCP/IP tabanlı ağ hangisidir?|Intranet|Extranet|İnternet|Usenet|Intranet kurum içi internet olarak da tanımlanır.|Gopher
14|7|Intranet|Intranetten internete çıkış hangi sistem üzerinden yapılır?|Firewall|Modem|Gopher|BBS|Firewall bazı emniyet tedbirleriyle internet çıkışı sağlar.|Proxy önbelleği
14|7|Intranet|Müşteri, bayi, alıcı ve satıcıları aynı ortamda buluşturan sistem hangisidir?|Extranet|Intranet|LAN|WAN|Extranete sadece tanımlanan ve izin verilen kişiler girebilir.|Arpanet
14|7|Birleşen medya|Eskiden ayrı olan fotoğraf makinesi, bilgisayar, telefon ve kasetçaların işini bugün ne yapar?|Cep telefonu|Televizyon|Radyo|Faks|Akıllı yazılımlar ve küçülen çipler cihazlar arasındaki farkı kaldırdı.|Oyun konsolu
14|7|Birleşen medya|Televizyon, internet ve telefonu birleştiren teknoloji hangisidir?|Video-konferans|Teleks|Pantelegraf|Minitel|Uzaktaki şirketlere eş zamanlı bağlanmayı sağlar.|Sabit hat konferansı
14|7|E-ticaret|1990’ların ikinci yarısında internet şirketlerinin borsadaki başarısına ne denir?|Dot.com patlaması|Büyük Buhran|Kara Perşembe|Sanayi Devrimi|Bu şirketlere yeni ekonomi şirketleri de denir.|Dot.com çöküşü
14|7|E-ticaret|İnternet sitelerine verilen reklamın bedelini ne belirler?|Ziyaretçi sayısı|Yayıncı şirketin faaliyet yaşı|Sitenin adındaki karakter sayısı|Kullanılan web sunucusunun markası|Hipermetinler reklamı anında alışverişe dönüştürebilir.|Reklamın yazı tipinin büyüklüğü
14|8|E-ticaret|1999’da yaklaşık kaç kişi online alışveriş yaptı?|28 milyon|18 milyon|23 milyon|33 milyon|9 milyon kişi ayda bir, 1 milyon kişi haftada bir alışveriş yaptı.|38 milyon
14|8|Online oyunlar|Oyun ekonomisini açıklamak için örnek gösterilen online oyun hangisidir?|Second Life|Tetris|Pac-Man|Minecraft|Second Life görsel bir dünyayı içeren online oyundur.|World of Warcraft
14|8|Online oyunlar|Second Life’ta oyuncular kendilerini neyle temsil eder?|Avatar|Profil fotoğrafı|Takma ad|Ses kaydı|Oyuncular mülk edinip oyun parasını dolara çevirebilir.|Sanal para birimi
14|8|Online oyunlar|2008’de Second Life’ın kaç kullanıcısı vardı?|10 milyondan fazla|2 milyondan fazla|5 milyondan fazla|20 milyondan fazla|Ayda yaklaşık 1,5 milyon kişi giriş yapıyordu.|50 milyondan fazla
14|8|Online oyunlar|Second Life’ta her gün ne kadar harcama yapılır?|1 milyon dolar|100 bin dolar|500 bin dolar|2 milyon dolar|Bu, sanal dünyada işleyen bir ekonomi olduğunu gösterir.|5 milyon dolar
`;
