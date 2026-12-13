// Ünite 12 · Sendika Yönetimi İlişkisi. Kaynak: insan-kaynaklari/pdf/mip113_sunump_unite12.pdf (sunum, "p" = PDF sayfası).

export const unit = {
  n: 12,
  title: 'Sendika Yönetimi İlişkisi',
  short: 'Sendikalar, toplu pazarlık ve Türkiye’de sendikacılık',
  color: '#5B4B8A',
  e: '✊',
  cards: [
    { id: '12-giris', e: '🏭', t: 'Sendikalar ve bilgi çağı', p: 3,
      s: ['Sendikalar demokrasinin en önemli **sivil toplum kuruluşlarındandır**.',
          'Sendikalar gücünü sanayi işçisi olan **mavi yakalılardan** alır.',
          '**Beyaz yakalı** ve **altın yakalı** çalışanların artışı sendikalar için tehdittir.',
          'Sendikalaştıkça **İK yönetimi** daha karmaşık hâle gelir.'],
      q: 'Sendikalar gücünü temel olarak kimden alır?', a: 'Mavi yakalı sanayi işçisinden',
      h: 'Mavi yaka güç, beyaz yaka tehdit.' },
    { id: '12-anayasa', e: '📜', t: '1982 Anayasası ve çalışma hayatı', p: 7,
      s: ['**18. madde**: Kimse zorla çalıştırılamaz. **Angarya**, yani zorla karşılıksız iş yasaktır.',
          '**49. madde**: Çalışma herkes için hem hak hem **görevdir**.',
          '**50. madde**: Kimse yaşına ve gücüne uymayan işte çalıştırılamaz.',
          '**54. madde** grev ve lokavt haklarını düzenler.'],
      x: ['51. ve 52. madde: sendikal haklar', '53. madde: toplu iş sözleşmesi', '55. madde: ücret emeğin karşılığıdır', '56. madde: sağlıklı çevre', '61. madde: sosyal güvenlik hakkı'],
      q: '1982 Anayasası’nda angaryayı yasaklayan madde hangisidir?', a: '18. madde',
      h: '18 angarya, 49 hak, 54 grev.' },
    { id: '12-kanun', e: '⚖️', t: 'Çalışma hayatı kanunları', p: 9,
      s: ['**1475** sayılı İş Kanunu çalışma hayatını düzenler.',
          '**506** sayılı Sosyal Sigortalar Kanunu da bu kanunlardandır.',
          '**2821** sayılı kanun **Sendikalar Kanunudur**.',
          '**2822** sayılı kanun toplu iş sözleşmesi, **grev ve lokavtı** düzenler.'],
      q: '2821 sayılı kanun hangi kanundur?', a: 'Sendikalar Kanunu',
      h: '2821 sendika, 2822 grev.' },
    { id: '12-sendika', e: '✊', t: 'Sendika nedir?', p: 10,
      s: ['**Sendika**, işçilerin ekonomik ve sosyal haklarını koruyan **mesleki örgüttür**.',
          'Sendikalar **endüstri devriminin** yarattığı koşullar sonucu doğdu.',
          'Sendikacılık ilk kez **İngiltere**’de ortaya çıktı.',
          'İlk işçi örgütü **1792**’de bir ayakkabıcının kurduğu **Londra Yazışma Derneğidir**.',
          'Dernek **1799**’da kapatıldı. **1800**’de her türlü örgütlenme yasaklandı.'],
      q: 'İlk işçi örgütü hangisidir?', a: '1792’de kurulan Londra Yazışma Derneği',
      h: 'İngiltere, 1792, bir ayakkabıcı.' },
    { id: '12-neden', e: '🙋', t: 'İşçiler neden sendikaya katılır?', p: 14,
      s: ['**Ekonomik yarar**: Sendikalılar genellikle **daha yüksek ücret** alır.',
          '**İş güvencesi**: Sendika işten çıkarmayı zorlaştıran hükümler koydurur.',
          '**Yönetime karşı güvence**: Çalışan haksız tutumlara **itiraz edebilir**.',
          '**Sosyal ihtiyaç**: Sendika statü ve bir gruba **ait olma** imkânı verir.',
          'Sendika ayrıca **hukuki yardım**, kreş ve düşük faizli kredi gibi hizmetler sunar.'],
      q: 'İşçilerin sendikaya katılmasının ekonomik yararı nedir?', a: 'Genellikle daha yüksek ücret ve sosyal haklar',
      h: 'Para, güvence, koruma, aidiyet.' },
    { id: '12-tur', e: '🗂️', t: 'Sendika türleri', p: 17,
      s: ['**İşyeri sendikası**, aynı işyerindeki işçileri toplar. **ABD ve Japonya**’da yaygındır.',
          '**Meslek sendikası**, aynı meslekteki işçileri toplar.',
          '**İşkolu sendikası**, bir işkolunda çalışanların **tümünü** toplar.',
          'İşkolu sendikası **Avrupa**’da çok yaygındır.'],
      x: ['Meslek sendikası örnekleri: Elektrikçiler, Marangozlar', 'İşkolu örnekleri: metal, tekstil, ulaşım, maden'],
      q: 'İşyeri sendikacılığı hangi ülkelerde yaygındır?', a: 'ABD ve Japonya',
      h: 'Yer, meslek, işkolu.' },
    { id: '12-ust', e: '🏛️', t: 'Üst örgütler', p: 19,
      s: ['**Birlik**, bir bölgede farklı işkollarındaki sendikaların üst örgütüdür.',
          'Birlik modeli **Fransa**’da önemlidir.',
          '**Federasyon**, aynı meslek ya da işkolundaki sendikaların üst örgütüdür.',
          '**Konfederasyon**, **en üst** sendikal örgütlenme modelidir.',
          'Konfederasyon farklı işkollarındaki sendikaları birleştirir.'],
      q: 'En üst sendikal örgütlenme modeli hangisidir?', a: 'Konfederasyon',
      h: 'Birlik bölge, federasyon işkolu, konfederasyon en tepe.' },
    { id: '12-ozgurluk', e: '🗽', t: 'Sendika özgürlüğü', p: 21,
      s: ['Sendika hakkı **uluslararası sözleşmelerle** de güvence altındadır.',
          '**Bireysel sendika özgürlüğü**: İzin almadan sendika kurmak, üye olmak ve **ayrılmak**.',
          '**Kolektif sendika özgürlüğü**: Sendikanın devlete ve işverene karşı **korunmasıdır**.'],
      q: 'İzin almadan sendikaya üye olma ve ayrılma hakkı hangi özgürlüktür?', a: 'Bireysel sendika özgürlüğü',
      h: 'Bireysel = kişi, kolektif = sendika.' },
    { id: '12-pazarlik', e: '🤝', t: 'Toplu pazarlık', p: 23,
      s: ['**Toplu pazarlık**, işçi örgütü ile işveren arasındaki **çalışma koşulları** görüşmesidir.',
          'Kavramı ilk kez **Sidney ve Beatrice Webb** **1891**’de İngiltere’de ortaya attı.',
          '**Toplu iş sözleşmesi**, pazarlık sonunda imzalanan **yazılı belgedir**.',
          'Toplu pazarlık süreci **üç** aşamadan oluşur.'],
      x: ['1. Hazırlık ve taleplerin belirlenmesi', '2. Görüşmeye çağrı', '3. Toplu görüşme'],
      q: 'Toplu pazarlık kavramını ilk kez ortaya atanlar kimlerdir?', a: 'Sidney ve Beatrice Webb, 1891',
      h: 'Webb’ler, 1891, İngiltere.' },
    { id: '12-uyusmazlik', e: '⚡', t: 'Toplu iş uyuşmazlıkları', p: 27,
      s: ['Anlaşma olmazsa **toplu iş uyuşmazlığı** çıkar.',
          '**Çıkar uyuşmazlığı**, yeni bir hak elde etmek için çıkar.',
          '**Hak uyuşmazlığı**, var olan haklarla ilgili anlaşmazlıktır.',
          'Hak uyuşmazlığında grev genellikle **yasaktır**. Çözüm yeri **iş mahkemesidir**.'],
      q: 'Hak uyuşmazlıklarının çözüm yeri neresidir?', a: 'İş mahkemeleri',
      h: 'Yeni hak isteği çıkar, var olan hak kavgası hak uyuşmazlığı.' },
    { id: '12-cozum', e: '🕊️', t: 'Barışçı çözüm yolları', p: 28,
      s: ['**Uzlaştırma**: Üçüncü bir kişi taraflara **yardımcı olur**.',
          '**Arabuluculuk**: Arabulucu bir **uzlaşma formülü** hazırlayıp tavsiye eder.',
          'Taraflar arabulucunun tavsiyesine uymakta **serbesttir**.',
          '**Hakemlik**: Hakem **karar verici** bir organdır.',
          'Hakemliğin **zorunlu** ve **gönüllü** iki şekli vardır.'],
      q: 'Toplu iş uyuşmazlıklarında karar verici organ hangisidir?', a: 'Hakem',
      h: 'Uzlaştırıcı yardım eder, arabulucu önerir, hakem karar verir.' },
    { id: '12-grev', e: '🪧', t: 'Grev ve lokavt', p: 31,
      s: ['Grev ve lokavt **mücadeleci** çözüm yollarıdır.',
          '**Grev**, işçilerin anlaşarak topluca **çalışmayı reddetmesidir**.',
          '**Lokavt**, işverenin işçileri topluca **işten uzaklaştırmasıdır**.',
          'Taraflar **kayıplar** ile elde edilecek **kazançları** karşılaştırarak karar verir.'],
      q: 'İşverenin işçileri topluca işten uzaklaştırmasına ne denir?', a: 'Lokavt',
      h: 'Grev işçinin, lokavt işverenin silahı.' },
    { id: '12-osmanli', e: '🕰️', t: 'Osmanlı döneminde sendikacılık', p: 33,
      s: ['Sanayileşmenin gelişmemesi sendikacılığı **geciktirdi**.',
          'İlk fabrikalar **1839 Tanzimat** reformlarıyla kuruldu.',
          'Bilinen ilk işçi örgütü **1871**’de kurulan **Ameleperver Cemiyetidir**.',
          '**1908** II. Meşrutiyet’in ilanıyla grevler ortaya çıktı.',
          '**1909 Tatil-i Eşgal** Kanunu grevleri yasakladı.'],
      x: ['1894: Tophane işçileri Osmanlı Amele Cemiyeti’ni kurdu. Bir yıl sonra kapatıldı.'],
      q: 'Osmanlı’da bilinen ilk işçi örgütü hangisidir?', a: '1871’de kurulan Ameleperver Cemiyeti',
      h: '1871 Ameleperver, 1909 grev yasağı.' },
    { id: '12-cumhuriyet', e: '🇹🇷', t: 'Cumhuriyet döneminde sendikacılık', p: 35,
      s: ['**1936**’da **3008** sayılı İş Kanunu çıkarıldı.',
          '**1938** Cemiyetler Kanunu sınıf esaslı örgütlenmeyi **yasakladı**.',
          '**1947**’de ilk Sendikalar Kanunu çıktı ama **grevi yasakladı**.',
          '**1961 Anayasası** grev ve toplu sözleşme hakkını tanıdı. Bu bir **dönüm noktasıdır**.',
          '**1983**’te 2821 ve 2822 sayılı kanunlar yürürlüğe girdi.'],
      x: ['1948: 73 işçi sendikası kuruldu.', '1980’e kadar sendika sayısı 750’ye yaklaştı.', 'Konfederasyonlar: Türk-İş, DİSK, Hak-İş'],
      q: 'Türk endüstri ilişkilerinde dönüm noktası sayılan anayasa hangisidir?', a: '1961 Anayasası',
      h: '1947 ilk kanun, 1961 grev hakkı, 1983 yeni kanunlar.' },
    { id: '12-temsilci', e: '🧑‍💼', t: 'Türkiye’de sendikal yapı', p: 40,
      s: ['2821 sayılı kanun **işkolu esasına** göre sendikalaşmayı benimser.',
          'Konfederasyon en az **5 sendika** ile kurulur.',
          'İşkolu sayısı **28** ile sınırlıdır.',
          '**İşyeri sendika temsilcisi**, yönetim ile sendika arasında **köprüdür**.',
          'Toplu iş sözleşmesi **1 yıldan az, 3 yıldan uzun** olamaz.'],
      x: ['50 işçiye kadar 1 temsilci', '2000’den fazla işçide en çok 8 temsilci', 'Sendikasız işçi dayanışma aidatı öderse sözleşmeden yararlanır.'],
      q: '2821 sayılı kanuna göre konfederasyon en az kaç sendika ile kurulur?', a: '5',
      h: 'İşkolu 28, konfederasyon 5, sözleşme 1 ile 3 yıl.' }
  ],
  timeline: [
    [1792, '1792', 'İngiltere’de ilk işçi örgütü Londra Yazışma Derneği kuruldu'],
    [1800, '1800', 'İngiltere’de birleşme kanunuyla örgütlenme yasaklandı'],
    [1871, '1871', 'Osmanlı’da ilk işçi örgütü Ameleperver Cemiyeti kuruldu'],
    [1891, '1891', 'Webb’ler toplu pazarlık kavramını ortaya attı'],
    [1909, '1909', 'Tatil-i Eşgal Kanunu grevleri yasakladı'],
    [1936, '1936', '3008 sayılı İş Kanunu çıkarıldı'],
    [1947, '1947', 'İlk Sendikalar Kanunu yürürlüğe girdi'],
    [1961, '1961', 'Anayasa grev ve toplu sözleşme hakkını tanıdı'],
    [1983, '1983', '2821 ve 2822 sayılı kanunlar yürürlüğe girdi']
  ],
  pairs: [
    ['18. madde', 'Angarya yasağı'], ['54. madde', 'Grev ve lokavt'], ['2821', 'Sendikalar Kanunu'], ['2822', 'TİS, grev ve lokavt'],
    ['1792', 'Londra Yazışma Derneği'], ['Webb’ler', 'Toplu pazarlık'], ['Hakem', 'Karar verir'], ['Lokavt', 'İşverenin uzaklaştırması'],
    ['Ameleperver Cemiyeti', '1871'], ['1961 Anayasası', 'Dönüm noktası'], ['Konfederasyon', 'En üst örgüt']
  ]
};

export const rows = `
12|3|Giriş|Sendikalar hangi kuruluşların en önemlilerinden biridir?|Sivil toplum kuruluşları|Kamu iktisadi kuruluşları|Siyasi partiler|Bankalar|Sendikalar en önemli sivil toplum kuruluşlarındandır.
12|4|Giriş|Sendikalar gücünü temel olarak kimden alır?|Mavi yakalı sanayi işçisinden|Beyaz yakalılardan|Altın yakalılardan|Yöneticilerden|Sendikaların gücü mavi yakalılardan gelir.
12|4|Giriş|Hangi çalışanların artışı sendikalar için tehdit oluşturur?|Beyaz ve altın yakalılar|Mavi yakalılar|Tarım işçileri|Madenciler|Beyaz ve altın yakalıların artışı tehdittir.
12|6|Giriş|İşçiler sendikalaştıkça İK yönetimi nasıl bir hâl alır?|Daha karmaşık|Daha basit|Gereksiz|Değişmez|Sendikalaşma İK yönetimini karmaşıklaştırır.
12|7|Anayasa|1982 Anayasası’nda angaryanın yasak olduğu madde hangisidir?|18. madde|49. madde|54. madde|61. madde|Angarya 18. maddede yasaklanır.
12|7|Anayasa|Çalışmanın herkes için hem hak hem görev olduğunu belirten madde hangisidir?|49. madde|18. madde|50. madde|55. madde|Bu 49. maddedir.
12|8|Anayasa|Grev ve lokavt haklarına yer veren madde hangisidir?|54. madde|53. madde|51. madde|56. madde|Grev ve lokavt 54. maddededir.
12|8|Anayasa|Ücretin emeğin karşılığı olduğunu belirten madde hangisidir?|55. madde|61. madde|49. madde|18. madde|Bu 55. maddedir.
12|8|Anayasa|Herkesin sosyal güvenlik hakkına sahip olduğunu belirten madde hangisidir?|61. madde|56. madde|50. madde|53. madde|Bu 61. maddedir.
12|9|Kanun|2821 sayılı kanun hangi kanundur?|Sendikalar Kanunu|İş Kanunu|Sosyal Sigortalar Kanunu|Borçlar Kanunu|2821 Sendikalar Kanunudur.
12|9|Kanun|2822 sayılı kanun neyi düzenler?|Toplu iş sözleşmesi, grev ve lokavtı|Bireysel iş sözleşmesinin ve kıdem tazminatının esaslarını|İş sağlığı ve güvenliği yükümlülüklerini|Sosyal sigortalar ve genel sağlık sigortasını|2822 TİS, grev ve lokavtı düzenler.|Mesleki eğitim ve çıraklık koşullarını
12|9|Kanun|506 sayılı kanun hangisidir?|Sosyal Sigortalar Kanunu|İş Kanunu|Sendikalar Kanunu|Cemiyetler Kanunu|506 Sosyal Sigortalar Kanunudur.
12|10|Sendika|İşçilerin ekonomik ve sosyal haklarını korumak için kurulan mesleki örgütlere ne denir?|Sendika|Kooperatif|Vakıf|Holding|Bunlar sendikalardır.
12|11|Sendika|Sendikalar neyin sonucu olarak ortaya çıktı?|Endüstri devriminin|Rönesans’ın|Reformun|Coğrafi keşiflerin|Sendikalar endüstri devriminin sonucudur.
12|12|Sendika|Sendikacılık hareketi ilk kez hangi ülkede ortaya çıktı?|İngiltere|Fransa|Almanya|ABD|Sendikacılık İngiltere’de doğdu.
12|12|Sendika|İlk işçi örgütü hangi yıl kuruldu?|1792|1871|1800|1891|İlk işçi örgütü 1792’de kuruldu.
12|12|Sendika|İlk işçi örgütünün adı nedir?|Londra Yazışma Derneği|Ameleperver Cemiyeti|Türk-İş|DİSK|İlk örgüt Londra Yazışma Derneğidir.
12|12|Sendika|İngiltere’de her türlü örgütlenme hangi yıl yasaklandı?|1800|1792|1799|1871|1800’de birleşme kanunuyla yasaklandı.
12|14|Neden|İşçilerin sendikaya katılmasının ekonomik yararı nedir?|Daha yüksek ücret ve sosyal haklar|Daha uzun mesai|Daha az izin|Daha düşük ücret|Sendikalılar genellikle daha yüksek ücret alır.
12|14|Neden|Sendikaların toplu sözleşmeye işten çıkarmayı zorlaştıran hüküm koydurması hangi yarardır?|İş güvencesi|Sosyal ihtiyaç|Hukuki yardım|Ekonomik yarar|Bu iş güvencesidir.
12|15|Neden|Sendikanın statü ve gruba ait olma imkânı vermesi hangi yarardır?|Sosyal ihtiyaçları karşılama|İş güvencesi|Ekonomik yarar|Yönetime karşı güvence|Bu sosyal ihtiyaçları karşılamadır.
12|17|Tür|Sendikalar hangi esaslara göre örgütlenir?|Meslek, işyeri ve işkolu|Yaş ve cinsiyet|Şehir ve köy|Din ve dil|Sendikalar meslek, işyeri ve işkoluna göre örgütlenir.
12|17|Tür|İşyeri sendikacılığı hangi ülkelerde yaygındır?|ABD ve Japonya|Fransa ve İtalya|Türkiye ve İran|Almanya ve İsveç|İşyeri sendikacılığı ABD ve Japonya’da yaygındır.
12|18|Tür|Elektrikçiler sendikası hangi sendika türüne örnektir?|Meslek sendikası|İşkolu sendikası|İşyeri sendikası|Konfederasyon|Bu meslek sendikasıdır.
12|18|Tür|Metal ve tekstil sendikaları hangi türe örnektir?|İşkolu sendikası|Meslek sendikası|İşyeri sendikası|Birlik|Bunlar işkolu sendikalarıdır.
12|18|Tür|İşkolu sendikası hangi bölgede çok yaygındır?|Avrupa|Asya|Afrika|Okyanusya|İşkolu sendikası Avrupa’da yaygındır.
12|19|Üst|Bir bölgede farklı işkollarındaki sendikaların kurduğu üst örgüte ne denir?|Birlik|Federasyon|Konfederasyon|Dernek|Bu birliktir.
12|19|Üst|Birlik modeli hangi ülkede önem taşır?|Fransa|ABD|Japonya|Türkiye|Birlik modeli Fransa’da önemlidir.
12|19|Üst|Aynı işkolundaki sendikaların kurduğu üst örgüte ne denir?|Federasyon|Birlik|Konfederasyon|Kooperatif|Bu federasyondur.
12|20|Üst|En üst sendikal örgütlenme modeli hangisidir?|Konfederasyon|Federasyon|Birlik|İşyeri sendikası|En üst model konfederasyondur.
12|22|Özgürlük|İzin almadan sendika kurma, üye olma ve ayrılma hakkı hangi özgürlüktür?|Bireysel sendika özgürlüğü|Kolektif sendika özgürlüğü|Grev hakkı|Lokavt hakkı|Bu bireysel sendika özgürlüğüdür.
12|22|Özgürlük|Sendikaların devlete ve işverene karşı korunması hangi özgürlüktür?|Kolektif sendika özgürlüğü|Bireysel sendika özgürlüğü|Basın özgürlüğü|Seyahat özgürlüğü|Bu kolektif sendika özgürlüğüdür.
12|23|Pazarlık|Toplu pazarlık kavramını ilk kez kimler ortaya attı?|Sidney ve Beatrice Webb|Marx ve Engels|Taylor ve Fayol|Owen ve Smith|Kavramı Webb’ler ortaya attı.
12|23|Pazarlık|Toplu pazarlık kavramı hangi yıl ortaya atıldı?|1891|1792|1871|1936|Kavram 1891’de ortaya atıldı.
12|23|Pazarlık|Toplu pazarlık sonunda tarafların haklarını düzenleyen yazılı belgeye ne denir?|Toplu iş sözleşmesi|Bordro|İş ilanı|Disiplin yönetmeliği|Bu toplu iş sözleşmesidir.
12|24|Pazarlık|Toplu pazarlık süreci kaç aşamadan oluşur?|Üç|İki|Dört|Beş|Süreç üç aşamalıdır.
12|27|Uyuşmazlık|Yeni bir hak elde etmek için çıkan uyuşmazlığa ne denir?|Çıkar uyuşmazlığı|Hak uyuşmazlığı|Lokavt|Arabuluculuk|Bu çıkar uyuşmazlığıdır.
12|27|Uyuşmazlık|Hak uyuşmazlıklarının çözüm yeri neresidir?|İş mahkemeleri|Sendika genel merkezi|Belediye|Meclis|Hak uyuşmazlığı iş mahkemesinde çözülür.
12|28|Çözüm|Üçüncü bir kişinin taraflara yardımcı olduğu barışçı çözüm yolu hangisidir?|Uzlaştırma|Grev|Lokavt|Hakem|Bu uzlaştırmadır.
12|29|Çözüm|Arabulucunun tavsiyeleri için ne söylenebilir?|Taraflar kabul etmekte serbesttir|Taraflar uymak zorundadır|Mahkeme kararıdır|Yasaktır|Taraflar tavsiyeye uymakta serbesttir.
12|30|Çözüm|Toplu iş uyuşmazlıklarında karar verici organ hangisidir?|Hakem|Arabulucu|Uzlaştırıcı|Sendika temsilcisi|Hakem karar verici organdır.
12|30|Çözüm|Grev ve lokavtın yasak olduğu durumlarda kesin kararı kim verir?|Zorunlu hakem|Arabulucu|Sendika|İşveren|Bu durumda zorunlu hakem karar verir.
12|31|Grev|İşçilerin anlaşarak topluca çalışmayı reddetmesine ne denir?|Grev|Lokavt|Arabuluculuk|Uzlaştırma|Bu grevdir.
12|31|Grev|İşverenin işçileri topluca işten uzaklaştırmasına ne denir?|Lokavt|Grev|Hakemlik|Rotasyon|Bu lokavttır.
12|33|Osmanlı|Osmanlı’da ilk fabrikalar hangi reformlarla kuruldu?|1839 Tanzimat reformları|1908 Meşrutiyet|1923 Cumhuriyet|1876 Kanun-i Esasi|İlk fabrikalar Tanzimat döneminde kuruldu.
12|34|Osmanlı|Osmanlı’da bilinen ilk işçi örgütü hangisidir?|Ameleperver Cemiyeti|Osmanlı Amele Cemiyeti|Türk-İş|Londra Yazışma Derneği|İlk örgüt Ameleperver Cemiyetidir.
12|34|Osmanlı|Ameleperver Cemiyeti hangi yıl kuruldu?|1871|1894|1908|1909|Ameleperver Cemiyeti 1871’de kuruldu.
12|34|Osmanlı|Osmanlı Amele Cemiyeti’ni kimler kurdu?|Tophane Fabrikaları işçileri|Liman işçileri|Madenciler|Matbaacılar|Tophane işçileri kurdu.
12|34|Osmanlı|Grevleri yasaklayan 1909 tarihli kanun hangisidir?|Tatil-i Eşgal Kanunu|Takrir-i Sükûn Kanunu|Cemiyetler Kanunu|İş Kanunu|Bu Tatil-i Eşgal Kanunudur.
12|35|Cumhuriyet|1925’te sendikal girişimleri durduran kanun hangisidir?|Takrir-i Sükûn Kanunu|Tatil-i Eşgal Kanunu|Sendikalar Kanunu|İş Kanunu|Bu Takrir-i Sükûn Kanunudur.
12|35|Cumhuriyet|1936’da çıkarılan 3008 sayılı kanun hangisidir?|İş Kanunu|Sendikalar Kanunu|Cemiyetler Kanunu|Sosyal Sigortalar Kanunu|3008 sayılı kanun İş Kanunudur.
12|35|Cumhuriyet|1938 Cemiyetler Kanunu neyi yasakladı?|Sınıf esasına dayalı cemiyetleri|Spor kulüplerini|Okulları|Bankaları|Sınıf esaslı cemiyetler yasaklandı.
12|36|Cumhuriyet|Türkiye’de ilk Sendikalar Kanunu hangi yıl yürürlüğe girdi?|1947|1936|1961|1983|İlk Sendikalar Kanunu 1947’dedir.
12|37|Cumhuriyet|1948 yılında kaç işçi sendikası kuruldu?|73|750|28|5|1948’de 73 işçi sendikası kuruldu.
12|38|Cumhuriyet|Türk endüstri ilişkilerinde dönüm noktası olan anayasa hangisidir?|1961 Anayasası|1924 Anayasası|1982 Anayasası|1876 Kanun-i Esasi|Dönüm noktası 1961 Anayasasıdır.
12|38|Cumhuriyet|1980’e kadar sendika sayısı kaça yaklaştı?|750|73|28|1000|Sendika sayısı 750’ye yaklaştı.
12|39|Cumhuriyet|2821 ve 2822 sayılı kanunlar hangi yıl yürürlüğe girdi?|1983|1961|1947|1980|Bu kanunlar 1983’te yürürlüğe girdi.
12|40|Yapı|2821 sayılı kanuna göre konfederasyon en az kaç sendika ile kurulur?|5|3|10|28|Konfederasyon en az 5 sendika ile kurulur.
12|41|Yapı|Sendikalar Kanunu’nda işkolu sayısı kaç ile sınırlıdır?|28|5|50|73|İşkolu sayısı 28’dir.
12|45|Yapı|50 işçiye kadar olan işyerlerinde kaç sendika temsilcisi atanabilir?|1|2|3|8|50’ye kadar 1 temsilci atanır.
12|48|Yapı|Türkiye’de toplu iş sözleşmelerinin süresi ne kadardır?|1 yıldan az, 3 yıldan uzun olamaz|6 aydan az, 2 yıldan uzun olamaz|2 yıldan az, 5 yıldan uzun olamaz|Süre için hiçbir alt veya üst sınır yoktur|Süre 1 ile 3 yıl arasıdır.|Her durumda tam 3 yıl olmak zorundadır
12|48|Yapı|Sendikaya üye olmayan işçi toplu sözleşmeden nasıl yararlanır?|Dayanışma aidatı ödeyerek|Hiç yararlanamaz|Grev yaparak|Dilekçe vererek|Dayanışma aidatı ödeyerek yararlanır.
`;
