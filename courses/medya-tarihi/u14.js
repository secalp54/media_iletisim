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
      s: ['Yeni medya, **analog** medyayı **dijital** temsile çevirdi.',
          'İnternet her veriye **eşit hızda** ulaştırır; dijital veri **sayısız kez çoğaltılır**.',
          'Kökleri **19. yüzyıl sonundaki** yeniden üretim tekniklerindedir.',
          '**Manovich**: yeni medyanın **iki katmanı** var: **kültürel** ve **bilgisayar**.',
          'Bilgisayarın mantığı, medyanın geleneksel kültürel mantığını da etkiler.'],
      q: 'Manovich’e göre yeni medyanın iki katmanı nedir?', a: 'Kültürel katman ve bilgisayar katmanı',
      h: 'Manovich = “Makine + Kültür”: iki kat.' },
    { id: '14-europeana', e: '🏛️', t: 'Europeana ve siber kültür', p: 3,
      s: ['**Europeana**: Avrupa Birliği’nin dijital gündemindeki proje.',
          'Avrupa kültürel mirasına **tek erişim noktasından**, **çok dilli** ulaşım; **dijital sergiler**.',
          'Kültürün bilgisayarlaşması yeni formlar doğurdu: **oyunlar, sanal dünyalar, web siteleri**.',
          'Eskileri de dönüştürdü: **fotoğraf, sinema**.',
          '**Siber kültür** kavramı akademide **1990’ların ortasından** beri kullanılıyor.'],
      q: 'Avrupa kültürel mirasını tek noktadan dijital olarak sunan AB projesi hangisidir?', a: 'Europeana',
      h: 'Europe + ana = Avrupa’nın dijital anası (müzesi).' },
    { id: '14-mayfield', e: '🤝', t: 'Mayfield: sosyal medya insanidir', p: 3,
      s: ['**Mayfield**: sosyal medya, **paylaşmak, buluşmak, ticaret, arkadaş aramak, tartışmak** gibi insani özelliklerin internete yansıması.',
          'Bu yüzden **çok hızlı** yayıldı.',
          'Kamera ucuzladı, hızlı internet arttı, kullanım **basitleşti**.',
          'İnsanlar **kendi içeriklerini** üretip yaydı.'],
      q: 'Mayfield sosyal medyanın hızlı yayılmasını neye bağlar?', a: 'İnsani özelliklerin (paylaşma, buluşma, tartışma) internete yansıması olmasına',
      h: 'Mayfield = “Meydan” (field): insanlar meydanda buluşur.' },
    { id: '14-sayilar', e: '📊', t: 'Sosyal medya sayıları', p: 3,
      s: ['**YouTube**: ABD’de **128,2 milyon** kullanıcı (Nielsen, Mayıs 2011); ayda **800 milyon+** ziyaretçi.',
          'YouTube’a **bir ayda** yüklenen video, ABD’nin 3 büyük yayıncısının **60 yılda** ürettiğinden fazla.',
          '**Twitter** (2012): **555 milyon** kullanıcı, Facebook’tan sonra **ikinci**.',
          'Aylık süre: **Facebook 405 dakika**, Twitter **89 dakika** (üçüncü).',
          'Facebook Ekim 2012: aylık **1 milyar**a yakın aktif kullanıcı; ayda **700 milyar dakika**.',
          'Her **20 dakikada**: **1 milyon link**, **2 milyon arkadaşlık teklifi**, **3 milyon mesaj**.'],
      q: 'Facebook’ta her 20 dakikada kaç arkadaşlık teklifi gönderilir?', a: '2 milyon (1 milyon link, 3 milyon mesaj)',
      h: '20 dakikada 1-2-3: 1 link, 2 arkadaş, 3 mesaj (milyon).' },
    { id: '14-sinir', e: '🧱', t: '1960 sonrası dönüşüm', p: 3,
      s: ['1960’tan itibaren görüntü ve ses destekli tüm araçlar **kökten dönüştü**.',
          'İlk değişim: **ülke sınırları silikleşti**.',
          'Telekomünikasyon, bilgi işlem ve işitsel-görsel medya önce **ayrı** ticari biçimlerde gelişti.',
          'Telekom gelirinin **%75**’i hâlâ **telefondan** geliyordu.',
          'Telekom = **devletin güçlü** olduğu sektör; bilgi işlem = **piyasa ekonomisi** çerçevesi.'],
      q: '1960’tan itibaren kitle iletişim araçlarındaki ilk dönüşüm nedir?', a: 'Ülkelerin sınırlarının silikleşmesi',
      h: '60’lardan sonra sınırlar silindi. Telekom gelirinin 3/4’ü telefon.' },
    { id: '14-kitap', e: '📚', t: 'Cep kitabından e-kitaba', p: 4,
      s: ['En önemli kitap yeniliği: **cep kitabı**; **1930’larda İngiltere ve ABD**’de doğdu, savaş sonrası dünyayı fethetti.',
          '**1980’ler**: **mikro bilgisayarlar** (Apple vb.) **daktilonun** yerini aldı.',
          '**1990’ların başı**: **CD-ROM** basılı kitapla yarıştı.',
          '**E-kitap**: düşük maliyet, kolay saklama.',
          '**Sesli e-kitap**: **görme engellilerin** okuma sorununu büyük ölçüde rahatlattı.'],
      q: 'Kitap alanında en önemli yenilik olarak gösterilen ürün hangisidir?', a: 'Cep kitabı (1930’lar, İngiltere ve ABD)',
      h: 'Cep 30’lar → Apple 80’ler → CD-ROM 90’lar → e-kitap bugün.' },
    { id: '14-sanal', e: '🗞️', t: 'Sanal basın', p: 4,
      s: ['**Roy Greenslade**: Gazeteciler önemini yitirmedi ama **dev şirketlerin küçük parçası** oldu.',
          '**New York Times**: “İnterneti insanlaştırmak” için **Abuzz** uygulaması.',
          '**Tribune**, Times Mirror’ı devraldı; gazeteye **60 web sitesi** verdi.',
          '**Financial Times**: sanal ve basılı ekipleri **tek takımda** topladı; **aynı ödeme** şartları.',
          'Dergiler: **Handbag.com** (The Telegraph), **CharlotteStreet.com**.'],
      q: 'New York Times’ın okurları uygun kaynaklara yönlendiren uygulaması hangisidir?', a: 'Abuzz',
      h: 'Abuzz = arı vızıltısı: soruyu duyup yönlendirir. FT = tek takım.' },
    { id: '14-ekagit', e: '📄', t: 'Ekranda kâğıt', p: 5,
      s: ['**Barnes and Noble**: kitapları internetten okumayı kolaylaştıran yazılım.',
          '**Microsoft**: ekranda kâğıt kalitesi için **Cleartype**.',
          '**Xerox**: **Gyricon** maddesiyle **katlanabilen elektronik kâğıt**.'],
      q: 'Xerox elektronik kâğıdı hangi maddeden yararlanarak geliştirdi?', a: 'Gyricon',
      h: 'Clear-type = net yazı (Microsoft). Gyricon = Xerox’un katlanan kâğıdı.' },
    { id: '14-radyo', e: '📻', t: 'Dijital ve online radyo', p: 5,
      s: ['**Dijital İşitsel Yayın (DİY)** şartları **1996 Yayıncılık Yasası** ile kondu.',
          'Avantajlar: **CD kalitesinde ses**, aynı bantta **daha fazla kanal**, **ekranla** bilgi.',
          'İlk ulusal ticari dijital radyo: **Digital One**, **Kasım 1999**.',
          'İnternet radyosu **tematik yayıncılıkta** çığır açtı; **3000** radyo-TV programına erişim.',
          'Eskiden dinleyici = **radyo alıcısı olan**. Transistörden sonra radyo telefona, saate, kaleme girdi.'],
      q: 'İlk ulusal ticari dijital radyo kanalı hangisidir?', a: 'Digital One (Kasım 1999)',
      h: 'DİY 96’da kural, 99’da Digital One. “One” = ilk.' },
    { id: '14-digiturk', e: '🛰️', t: 'Etkileşimli TV: Digiturk', p: 5,
      s: ['Türkiye’de etkileşimli TV için **2000’lerin başı** beklendi.',
          '**Digiturk** (**1999**): sayısal uydu platformu; farklı kamera açısı, farklı dil, oyun, bankacılık.',
          '**15** etkileşimli kanal. İşlem yapılanlar: **Halkbank, Bilyoner, Yemek Sepeti**.',
          '**534. kanal**: **İBB Trafik**: e-Devlet’e örnek.',
          'Etkileşimli TV **e-Devlet** için uygun platform sayılır.'],
      q: 'Digiturk’te e-Devlet uygulamasına örnek gösterilen kanal hangisidir?', a: 'İBB Trafik (534. kanal)',
      h: 'Digiturk 99, 15 kanal, 534 = trafik.' },
    { id: '14-dsmart', e: '📶', t: 'D-Smart, Teledünya, IPTV', p: 6,
      s: ['**D-Smart**: **4** etkileşimli kanal (yayın bilgisi, fal, bahis, oyun). e-Devlet **yok**.',
          '**Teledünya**: **2009** sonu, **Türksat**’ın sayısal kablosu. Mevcut kutular etkileşime **uyumsuz**.',
          'Türksat e-Devlet kapısını da işletir.',
          '**IPTV**: **2011** başı, **TTNet** (Türk Telekom). Geniş bant gerekir.',
          'IPTV’de Twitter, Flickr, Yemek Sepeti, mesajlaşma, nöbetçi eczane.'],
      q: 'IPTV hizmetini 2011’de hangi şirket sundu?', a: 'TTNet (Türk Telekom grubu)',
      h: 'D-Smart 4 kanal, Teledünya = Türksat kablo, IPTV = İnternet Protokolü TV = TTNet.' },
    { id: '14-uydu', e: '🌌', t: 'Video, DVD ve uydular', p: 6,
      s: ['**VCR** ve **DVD**: ekrandaki yüzlerle **istediğimiz zaman** buluşuruz; video kamerayla **kendi programımızı** yaparız.',
          'Sabit yörüngeli uydular bilim kurgu yazarı **Arthur C. Clarke**’ın fikriydi.',
          'Uydular **15 yılda** uluslararası görüşmelerin **üçte ikisinden** fazlasını taşıdı.',
          'Uydu **telefonu pahalı**: kullanıcıya özel kanal açılır.',
          'Uydu **TV ucuz**: milyonlarca izleyici maliyeti **paylaşır**.'],
      q: 'Sabit yörüngeli uydular kimin fikriydi?', a: 'Bilim kurgu yazarı Arthur C. Clarke',
      h: 'Clarke yazdı, uydu uçtu. Telefon yalnız = pahalı, TV kalabalık = ucuz.' },
    { id: '14-intranet', e: '🏢', t: 'Intranet ve extranet', p: 6,
      s: ['**Intranet**: sadece kurum içindeki bilgisayarları, **LAN** ve **WAN**’ı bağlayan **TCP/IP** tabanlı ağ.',
          'Kısaca **kurum içi internet**; çalışanlar **şifreyle** girer.',
          'Belge dağıtımı, insan kaynakları, eğitim, tele-konferans. İnternete **Firewall** üzerinden çıkar.',
          '**Extranet**: intranet mantığıyla, **izin verilen** dış kişiler: **müşteri, bayi, alıcı, satıcı**.'],
      q: 'Müşteri ve bayileri aynı ortamda buluşturan sistem hangisidir?', a: 'Extranet',
      h: 'INtranet = İÇeride, EXtranet = dışarıdaki dostlar (EX = dış).' },
    { id: '14-birlesen', e: '📲', t: 'Birleşen medya: cep telefonu', p: 7,
      s: ['Eskiden: fotoğraf makinesi, bilgisayar, telefon, kasetçalar **ayrı**ydı.',
          'Artık **en küçük cep telefonu** hepsini yapıyor.',
          'İnternetten **ücretsiz** uzun mesafe görüşme; ev ağındaki **MP3**.',
          '**Video-konferans**: TV + internet + telefon birleşimi; uzaktaki şirketlere eş zamanlı bağlanma.'],
      q: 'Video-konferans teknolojisi hangi araçları birleştirir?', a: 'Televizyon, internet ve telefonu',
      h: 'Dört alet bir cepte: Foto-Bilgisayar-Telefon-Müzik.' },
    { id: '14-eticaret', e: '🛒', t: 'E-ticaret ve dot.com', p: 7,
      s: ['İnternet ekonomisinde yeni aktörler: altyapı, erişim, içerik sağlayıcılar, e-ticaret girişimcileri.',
          '1990’ların ikinci yarısı: borsada internet şirketleri: “**dot.com patlaması**”, “**yeni ekonomi**”.',
          'Reklam bedelini **ziyaretçi sayısı** belirler; **hipermetin** reklamı anında alışverişe çevirir.',
          'Kredi kartı **güvenlik standartları** ve **şifreleme** ticareti kolaylaştırdı.',
          '**1999**: **28 milyon** kişi online alışveriş yaptı; 9 milyon ayda bir, 1 milyon haftada bir.'],
      q: '1990’ların ikinci yarısında internet şirketlerinin borsadaki başarısına ne ad verilir?', a: 'Dot.com patlaması',
      h: 'Nokta-kom patladı: yeni ekonomi. 1999’da 28 milyon alışverişçi.' },
    { id: '14-secondlife', e: '🎮', t: 'Online oyunlar: Second Life', p: 8,
      s: ['Oyunlar da **dijital kapitalizmin** parçası oldu.',
          '**Second Life**: görsel dünyalı online oyun; oyuncu kendini **avatar** ile temsil eder.',
          '**2008**: **10 milyon+** kullanıcı; ayda **1,5 milyon** giriş.',
          'Oyuncular **mülk** edinir, oyun parasını **dolara** çevirir.',
          'Her gün **1 milyon dolar** harcama.'],
      q: 'Second Life’ta oyuncular kendilerini neyle temsil eder?', a: 'Avatar ile',
      h: 'Second Life = ikinci hayat → ikinci ben = avatar. Günde 1 milyon dolar.' },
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
14|3|Yeni medya|Yeni medya analog medyayı neye çevirmiştir?|Dijital temsile|Basılı biçime|Sesli kayda|Fotoğrafa|Dijital veriler sayısız kez çoğaltılabilir.
14|3|Yeni medya|Yeni medyanın kökleri hangi dönemdeki tekniklerde bulunur?|19. yüzyılın sonunda|15. yüzyılda|21. yüzyılda|Antik çağda|Bu teknikler kültürel ürünlerin yeniden üretimini ve kitleselleşmesini sağladı.
14|3|Yeni medya|Yeni medyanın kültürel ve bilgisayar olmak üzere iki katmanı olduğunu söyleyen kimdir?|Manovich|Mayfield|McLuhan|Castells|Bilgisayarın mantığı medyanın kültürel mantığını da etkiler.
14|3|Yeni medya|Avrupa kültürel mirasına tek erişim noktasından çok dilli ulaşım sağlayan proje hangisidir?|Europeana|Minitel|Arte|Wikipedia|Europeana AB’nin dijital gündeminde yer alır.
14|3|Yeni medya|Kültürün bilgisayarlaşmasıyla ortaya çıkan yeni kültürel formlardan biri hangisidir?|Sanal dünyalar|Gölge oyunu|Avvisi|Pantelegraf|Bilgisayar oyunları ve web siteleri de yeni formlardır.
14|3|Yeni medya|Siber kültür kavramı akademik alanda ne zamandan beri kullanılır?|1990’ların ortasından|1960’lardan|1930’lardan|2010’dan|Yeni kültürel formlar siber kültür alanını doğurdu.
14|3|Sosyal medya|Sosyal medyayı insani özelliklerin internete yansıması olarak gören kimdir?|Mayfield|Manovich|Greenslade|Clarke|Bu yüzden sosyal medya çok hızlı yayıldı.
14|3|Sosyal medya|Nielsen’in Mayıs 2011 raporuna göre ABD’de kaç milyon YouTube kullanıcısı vardı?|128,2 milyon|800 milyon|555 milyon|1 milyar|YouTube’u her ay 800 milyondan fazla farklı kullanıcı ziyaret eder.
14|3|Sosyal medya|YouTube’a bir ayda yüklenen video süresi neyle karşılaştırılır?|ABD’nin üç büyük yayıncısının 60 yılda ürettiğinden fazladır|BBC’nin 10 yıllık arşiviyle aynıdır|Hollywood’un bir yıllık üretiminden azdır|TRT’nin tüm arşivine eşittir|Bu kullanıcı içeriğinin gücünü gösterir.
14|3|Sosyal medya|2012 verilerine göre 555 milyon kullanıcıyla Facebook’tan sonra ikinci sırada olan site hangisidir?|Twitter|YouTube|LinkedIn|Instagram|Kullanıcılar Twitter’da ayda ortalama 89 dakika geçiriyordu.
14|3|Sosyal medya|Kullanıcılar Facebook’ta aylık ortalama kaç dakika geçiriyordu?|405|89|700|20|Twitter 89 dakika ile üçüncü sıradaydı.
14|3|Sosyal medya|Facebook’ta her 20 dakikada kaç mesaj iletilir?|3 milyon|1 milyon|2 milyon|700 milyon|Ayrıca 1 milyon link ve 2 milyon arkadaşlık teklifi gönderilir.
14|3|Sosyal medya|Facebook kullanıcılarının yüzde kaçı her gün sayfasına giriş yapar?|%50|%10|%93|%75|Mayıs 2012’de ayda toplam 700 milyar dakika harcanıyordu.
14|3|Dönüşüm|1960’tan itibaren görsel-işitsel kitle iletişim araçlarında ilk olarak ne oldu?|Ülkelerin sınırları silikleşti|Radyo yasaklandı|Gazeteler kapandı|Sinema icat edildi|Telekom, bilgi işlem ve görsel-işitsel alanlar önce ayrı gelişmişti.
14|4|Dönüşüm|Telekomünikasyon gelirlerinin yüzde kaçı telefondan geliyordu?|%75|%25|%50|%90|Geri kalanı büyük ölçüde yazı ve veri aktarımından geliyordu.
14|4|Dönüşüm|Devletin müdahalesinin güçlü olduğu, sıkı düzenlenen sektör hangisidir?|Telekomünikasyon|Bilgi işlem|Sinema|Video oyunları|Bilgi işlem ise piyasa ekonomisi çerçevesinde gelişti.
14|4|Kitap|Kitap alanındaki en önemli yenilik olarak gösterilen ürün hangisidir?|Cep kitabı|Ansiklopedi|Sesli kitap|Çizgi roman|1930’larda İngiltere ve ABD’de çıktı, savaş sonrası dünyayı fethetti.
14|4|Kitap|1980’lerde ilk mikro bilgisayarlar neyin yerine geçti?|Daktiloların|Telefonların|Radyoların|Televizyonların|Apple gibi mikro bilgisayarlar basım tekniklerini de etkiledi.
14|4|Kitap|1990’ların başından itibaren basılı kitapla yarışa giren teknoloji hangisidir?|CD-ROM|Mikrofilm|Kaset|Teleks|CD-ROM ile kitap bilgisayar ortamına aktarıldı.
14|4|Kitap|Sesli e-kitapların en önemli katkısı nedir?|Görme engellilerin okuma sorununu büyük ölçüde rahatlatması|Kâğıt fiyatını artırması|Kütüphaneleri kapatması|Yazarlara telif ödemesi|E-kitap ayrıca düşük maliyet ve kolay saklama sağlar.
14|4|Sanal basın|Gazetecilerin dev şirketlerin küçük parçaları hâline geldiğini söyleyen kimdir?|Roy Greenslade|Manovich|Mayfield|Arthur C. Clarke|Medya patronları siyasi sınırların ötesine yatırım yapmaya başladı.
14|4|Sanal basın|New York Times’ın “interneti insanlaştırmak” için başlattığı uygulama hangisidir?|Abuzz|Handbag|Cleartype|Gyricon|Abuzz okurları sorularına göre uygun kaynaklara yönlendirdi.
14|4|Sanal basın|Times Mirror’ı devralan ve gazeteye 60 web sitesi veren şirket hangisidir?|Tribune|Financial Times|New York Times|Telegraph|Haber odalarına internet, TV ve radyo çıkışları yerleştirildi.
14|4|Sanal basın|Sanal ve basılı sürüm ekiplerini tek takımda toplayan gazete hangisidir?|Financial Times|The Telegraph|Chicago Tribune|The Sun|Tüm gazeteciler için aynı ödeme yapısı geçerli kılındı.
14|5|Sanal basın|Handbag.com hangi yayın kuruluşuna aittir?|The Telegraph|Associated Newspapers|Financial Times|New York Times|Associated Newspapers’ın sanal dergisi ise CharlotteStreet.com’du.
14|5|Sanal basın|Ekranda kâğıt kalitesini yakalamayı sağlayan Cleartype yazılımını kim geliştirdi?|Microsoft|Xerox|Apple|Barnes and Noble|Barnes and Noble ise internette kitap okuma yazılımı sundu.
14|5|Sanal basın|Xerox katlanabilen elektronik kâğıdı hangi maddeyle geliştirdi?|Gyricon|Silikon|Grafen|Selüloit|Bu kâğıt bilgisayar ekranının vasıflarını taşır.
14|5|Online radyo|Dijital İşitsel Yayın (DİY) için gerekli şartlar hangi yasayla kondu?|1996 Yayıncılık Yasası|1934 FCC Yasası|1994 RTÜK Yasası|2002 Radyo-TV Yasası|DİY CD kalitesinde ses ve daha fazla kanal sunar.
14|5|Online radyo|Aşağıdakilerden hangisi DİY’in avantajlarından biri değildir?|Yalnızca uzun dalgada yayın yapması|CD kalitesinde ses|Aynı bant genişliğinde daha fazla kanal|Ekran sayesinde bilgi aktarımı|DİY alıcılarına eklenen ekranla bilgi de aktarılır.
14|5|Online radyo|İlk ulusal ticari dijital radyo kanalı hangisidir?|Digital One|BBC Radio 1|Lig Radyo|Radio Stampa|Digital One Kasım 1999’da açıldı.
14|5|Online radyo|İnternet radyo yayıncılığı hangi açıdan yeni bir çığır açmıştır?|Tematik yayıncılık|Propaganda|Sansür|Kısa dalga|Bilgisayara takılan bir cihazla 3000 radyo-TV programına erişilebilir.
14|5|Online radyo|Radyonun ilk yıllarında “dinleyici” kimdi?|Radyo alıcısına sahip olan kişi|Radyoda konuşan kişi|Reklam veren kişi|Radyo mühendisi|Radyo alıcısına sahip olmak otomatik olarak dinleyici olmak demekti.
14|5|Etkileşimli TV|Türkiye’de çeşitli etkileşimli TV uygulamalarının yer aldığı, 1999’da kurulan sayısal uydu platformu hangisidir?|Digiturk|D-Smart|Teledünya|Tivibu|Digiturk’te 15 farklı etkileşimli kanal vardır.
14|5|Etkileşimli TV|Digiturk’te izleyicinin işlem yapabildiği kanallardan biri hangisidir?|Yemek Sepeti|TV Hava Durumu|İBB Trafik|Ajans Press|Halkbank, Bilyoner ve Müşteri Hizmetleri de işlem kanallarıdır.
14|5|Etkileşimli TV|Digiturk’ün 534 numaralı kanalı hangisidir?|İBB Trafik|Halkbank|Bilyoner|Süper Lig Bilgi Kanalı|Etkileşimli TV’nin e-Devlet için kullanılabileceğine örnektir.
14|6|Etkileşimli TV|D-Smart’ın kaç etkileşimli kanalı vardır?|4|15|534|1|Yayın bilgilendirme, fal, bahis ve oyun kanallarıdır.
14|6|Etkileşimli TV|Sayısal kablo platformu Teledünya’yı hangi kurum sağlar?|Türksat|TTNet|TRT|Digiturk|Teledünya 2009’un sonlarında yayına başladı.
14|6|Etkileşimli TV|IPTV hizmetini 2011’de sunmaya başlayan şirket hangisidir?|TTNet|Türksat|Digiturk|D-Smart|TTNet Türk Telekom grubuna bağlıdır.
14|6|Etkileşimli TV|IPTV hizmeti hangi hanelerde verilir?|Geniş bant internet erişimi olan hanelerde|Sadece çanak anteni olan hanelerde|Kablo TV aboneliği olan hanelerde|Radyosu olan hanelerde|Set üstü kutular yüksek tanımlı yayına da uygundur.
14|6|Uydular|Sabit yörüngeli uydular kimin fikriydi?|Arthur C. Clarke|Jules Verne|Marconi|Zworykin|Clarke bir bilim kurgu yazarıdır.
14|6|Uydular|Uydular 15 yıl içinde uluslararası görüşmelerin ne kadarını taşıdı?|Üçte ikisinden fazlasını|Yarısını|Onda birini|Tamamını|Uydular kısa sürede iletişim şeklimizi değiştirdi.
14|6|Uydular|Uydu telefonu neden pahalıdır?|Kullanıcı için özel bir uydu kanalı açıldığı için|Devlet vergisi yüksek olduğu için|Sadece askerlere satıldığı için|Ses kalitesi çok yüksek olduğu için|Uydu TV’de ise milyonlarca izleyici maliyeti paylaşır.
14|6|Uydular|Uydu televizyonu neden ucuzdur?|Milyonlarca izleyici uydunun maliyetini paylaştığı için|Uydular bedava olduğu için|Reklam olmadığı için|Devlet ödediği için|Her izleyici bu sayede düşük bedel öder.
14|6|Intranet|Sadece kurum içindeki bilgisayarları birbirine bağlayan TCP/IP tabanlı ağ hangisidir?|Intranet|Extranet|İnternet|Usenet|Intranet kurum içi internet olarak da tanımlanır.
14|7|Intranet|Intranetten internete çıkış hangi sistem üzerinden yapılır?|Firewall|Modem|Gopher|BBS|Firewall bazı emniyet tedbirleriyle internet çıkışı sağlar.
14|7|Intranet|Müşteri, bayi, alıcı ve satıcıları aynı ortamda buluşturan sistem hangisidir?|Extranet|Intranet|LAN|WAN|Extranete sadece tanımlanan ve izin verilen kişiler girebilir.
14|7|Birleşen medya|Eskiden ayrı olan fotoğraf makinesi, bilgisayar, telefon ve kasetçaların işini bugün ne yapar?|Cep telefonu|Televizyon|Radyo|Faks|Akıllı yazılımlar ve küçülen çipler cihazlar arasındaki farkı kaldırdı.
14|7|Birleşen medya|Televizyon, internet ve telefonu birleştiren teknoloji hangisidir?|Video-konferans|Teleks|Pantelegraf|Minitel|Uzaktaki şirketlere eş zamanlı bağlanmayı sağlar.
14|7|E-ticaret|1990’ların ikinci yarısında internet şirketlerinin borsadaki başarısına ne denir?|Dot.com patlaması|Büyük Buhran|Kara Perşembe|Sanayi Devrimi|Bu şirketlere yeni ekonomi şirketleri de denir.
14|7|E-ticaret|İnternet sitelerine verilen reklamın bedelini ne belirler?|Ziyaretçi sayısı|Sitenin yaşı|Sahibinin serveti|Sitenin rengi|Hipermetinler reklamı anında alışverişe dönüştürebilir.
14|8|E-ticaret|1999’da yaklaşık kaç kişi online alışveriş yaptı?|28 milyon|9 milyon|1 milyon|555 milyon|9 milyon kişi ayda bir, 1 milyon kişi haftada bir alışveriş yaptı.
14|8|Online oyunlar|Oyun ekonomisini açıklamak için örnek gösterilen online oyun hangisidir?|Second Life|Tetris|Pac-Man|Minecraft|Second Life görsel bir dünyayı içeren online oyundur.
14|8|Online oyunlar|Second Life’ta oyuncular kendilerini neyle temsil eder?|Avatar|Profil fotoğrafı|Takma ad|Ses kaydı|Oyuncular mülk edinip oyun parasını dolara çevirebilir.
14|8|Online oyunlar|2008’de Second Life’ın kaç kullanıcısı vardı?|10 milyondan fazla|1 milyon|100 bin|1 milyar|Ayda yaklaşık 1,5 milyon kişi giriş yapıyordu.
14|8|Online oyunlar|Second Life’ta her gün ne kadar harcama yapılır?|1 milyon dolar|1000 dolar|1 milyar dolar|100 dolar|Bu, sanal dünyada işleyen bir ekonomi olduğunu gösterir.
`;
