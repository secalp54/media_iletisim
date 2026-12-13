// Ünite 14 · Küreselleşme. Kaynak: sosyoloji/pdf/unite14.pdf ("p" = PDF sayfası).

export const unit = {
  n: 14,
  title: 'Küreselleşme',
  short: 'Görüşler, tarihsel aşamalar, faktörler ve boyutlar',
  color: '#2E6E73',
  e: '🌍',
  cards: [
    { id: '14-gorus', e: '🌍', t: 'Küreselleşmeye üç bakış', p: 3,
      s: ['Küreselleşme çalışmaları **üç** grupta toplanır.',
          '**Kuşkucular** küreselleşme düşüncesinin **yeni olmadığını** söyler.',
          'Kuşkuculara göre asıl üzerinde durulması gereken **bölgeselleşmedir**.',
          '**Aşırı küreselleşmeciler** pazarların güç kazandığını ve ulus-devletin zayıfladığını söyler.',
          '**Dönüşümcüler** iki gruba da mesafelidir. Ulus-devlet gücünü korur.'],
      x: ['Kuşkucular: ticaret üç bölgede toplandı. Avrupa, Asya-Pasifik, Kuzey Amerika', 'Dönüşümcüler: değişimin arkasındaki esas güç küreselleşmedir.'],
      q: 'Küreselleşme düşüncesinin yeni olmadığını savunan grup hangisidir?', a: 'Kuşkucular',
      h: 'Kuşkucu, aşırı, dönüşümcü.' },
    { id: '14-robertson', e: '🗺️', t: 'Robertson’un beş aşaması', p: 3,
      s: ['**Robertson**’a göre küreselleşme **15. yüzyılda** ortaya çıktı.',
          '**Oluşum** aşamasında coğrafya ve takvim doğdu, **hümanizm** önem kazandı.',
          '**Başlangıç** aşamasında uluslararası ilişkiler **formelleşti**.',
          '**Kalkış** aşamasında olimpiyat ve **Nobel** gibi küresel organizasyonlar başladı.',
          '**Belirsizlik** aşamasında dünya vatandaşlığı ve insan hakları gelişti.'],
      x: ['1. Oluşum: 1400-1750', '2. Başlangıç: 1750-1802', '3. Kalkış: 1870-1920', '4. Hegemonya mücadelesi: 1920-1960, küresel savaşlar', '5. Belirsizlik: 1960-1990'],
      q: 'Robertson’a göre küreselleşme hangi yüzyılda ortaya çıktı?', a: '15. yüzyıl',
      h: 'Oluşum, başlangıç, kalkış, hegemonya, belirsizlik.' },
    { id: '14-teknoloji', e: '💻', t: 'Teknolojik faktörler', p: 4,
      s: ['Küreselleşmeyi doğuran faktörler **teknoloji, ideoloji ve ekonomidir**.',
          '**1980**’lerden itibaren enformasyon teknolojisi **mesafe** kavramını değiştirdi.',
          'Teknoloji yeterli koşul değildir ama **olmazsa olmaz** koşuldur.',
          '1945’ten beri transatlantik telefon bedelleri **%99** geriledi.',
          'New York-Londra 3 dakikalık görüşme **1930**’da **245 dolar**, 1998’de 35 cent idi.'],
      q: 'Teknoloji küreselleşme için nasıl bir koşuldur?', a: 'Yeterli değil ama olmazsa olmaz',
      h: 'Teknoloji şart ama tek başına yetmez.' },
    { id: '14-ideoloji', e: '🧱', t: 'İdeolojik ve ekonomik faktörler', p: 4,
      s: ['**Doğu bloğunun** yıkılması liberal piyasaya güveni artırdı.',
          'ABD, **DTÖ, Dünya Bankası** ve IMF küreselleşmeye öncülük etti.',
          'Buna tepki olarak **anti-küreselci** akımlar doğdu.',
          '**1970**’lerdeki **petrol krizi** sonrası dış piyasa arayışı arttı.',
          'Bugün iç sorunlar ile dış sorunlar arasındaki sınır **silikleşiyor**.'],
      x: ['Örnek: Tayland’da başlayan kriz bütün Asya’yı ve bizi etkileyebilir.', 'Örnek: Rusya’daki kriz Türk ihracatçılarını kapatabilir.'],
      q: 'Hangi olay liberal piyasa ekonomisine güveni artırdı?', a: 'Doğu bloğunun yıkılması',
      h: 'Duvar yıkıldı, piyasa yayıldı.' },
    { id: '14-uc', e: '3️⃣', t: 'Başkaya: üç küreselleşme', p: 5,
      s: ['**Başkaya** 1980 sonrasını **üçüncü küreselleşme** olarak tanımlar.',
          'Birinci küreselleşme **Amerika**’nın keşfiyle başlayan yayılmadır.',
          'İkinci küreselleşmenin başlangıcı **sanayi devrimidir**.',
          '1980 sonrası ekonomi politikasına **neoliberalizm** denir.',
          'Neoliberalizm serbest piyasa ve **özelleştirme** demektir.'],
      x: ['Ulus ötesi şirket örnekleri: Unilever, Coca-Cola', 'Etkili örgütler: IMF, Dünya Bankası, Birleşmiş Milletler'],
      q: 'Başkaya’ya göre ikinci küreselleşmenin başlangıcı nedir?', a: 'Sanayi devrimi',
      h: 'Keşif, sanayi, neoliberalizm.' },
    { id: '14-ulus', e: '🏛️', t: 'Ulus-devlet tartışması', p: 6,
      s: ['Bir görüşe göre ulus-devlet 1980 sonrası **ekonomik hâkimiyetini** yitirdi.',
          'Bu görüşe göre devlet daha çok **idari bir birime** dönüştü.',
          'Ama artan **milliyetçi ve etnik** hareketler sınırların güçlendiğini gösterir.'],
      q: 'Artan milliyetçi ve etnik hareketler neyin işareti olarak görülür?', a: 'Ulusal sınırların güçlendiğinin',
      h: 'Sınırlar silinmiyor, güçleniyor.' },
    { id: '14-giddens', e: '📘', t: 'Giddens: dört boyut', p: 6,
      s: ['**Giddens** küreselleşmeyi “**Modernliğin Sonuçları**” kitabında inceler.',
          'Ulus ötesi şirketlerin bütçesi birkaç ülke dışında **bütün uluslardan** büyüktür.',
          'Ama şirketler **toprak bütünlüğü** ve **şiddet araçlarında** devletle yarışamaz.',
          'Devletin özerkliği sınırlarının **diğer devletlerce tanınmasıyla** onaylanır.',
          'İkinci Dünya Savaşı’ndan beri **Yeni Sanayileşen Ülkeler** çıktı.'],
      x: ['1. Kapitalist dünya ekonomisi', '2. Ulus devlet sistemi', '3. Askeri dünya düzeni', '4. Uluslararası işbölümü'],
      q: 'Giddens küreselleşmenin boyutlarını hangi kitabında inceler?', a: 'Modernliğin Sonuçları',
      h: 'Ekonomi, devlet, ordu, işbölümü.' },
    { id: '14-karsit', e: '✊', t: 'Küreselleşme karşıtı hareketler', p: 7,
      s: ['Yeni toplumsal hareketler **kimlik politikalarına** dayanır.',
          'Bu hareketler **internet** sayesinde küresel olarak örgütlenir.',
          'Hareket **1999**’da **Seattle**’daki DTÖ toplantısını protesto etti.',
          'Sloganları “**Başka Bir Dünya Mümkün**” idi.',
          '**Dünya Sosyal Forumu** ilk toplantısını **2001**’de yaptı.'],
      x: ['Katılanlar: yeşiller, sosyalistler, feministler, anarşistler, savaş karşıtları', 'Ortak nokta: küresel kapitalizme karşı olmak'],
      q: 'Küreselleşme karşıtı hareket 1999’da hangi şehirdeki DTÖ toplantısını protesto etti?', a: 'Seattle',
      h: 'Seattle 1999, Forum 2001.' }
  ],
  timeline: [
    [1400, '1400-1750', 'Oluşum aşaması'],
    [1750, '1750-1802', 'Başlangıç aşaması'],
    [1870, '1870-1920', 'Kalkış aşaması'],
    [1920, '1920-1960', 'Hegemonya mücadele aşaması'],
    [1960, '1960-1990', 'Belirsizlik aşaması'],
    [1999, '1999', 'Seattle’da DTÖ toplantısı protesto edildi'],
    [2001, '2001', 'Dünya Sosyal Forumu ilk toplantısını yaptı']
  ],
  pairs: [
    ['Kuşkucular', 'Bölgeselleşme'], ['Aşırı küreselleşmeciler', 'Pazarın gücü'], ['Dönüşümcüler', 'Ulus-devlet korunur'], ['Robertson', 'Beş aşama'],
    ['Kalkış aşaması', 'Olimpiyat ve Nobel'], ['Başkaya', 'Üçüncü küreselleşme'], ['Neoliberalizm', 'Özelleştirme'], ['Giddens', 'Modernliğin Sonuçları'],
    ['Seattle', '1999'], ['Dünya Sosyal Forumu', '2001']
  ]
};

export const rows = `
14|3|Görüş|Küreselleşme çalışmaları kaç grupta toplanır?|Üç|İki|Dört|Beş|Kuşkucular, aşırı küreselleşmeciler ve dönüşümcüler.
14|3|Görüş|Küreselleşme düşüncelerinin yeni olmadığını savunan grup hangisidir?|Kuşkucular|Aşırı küreselleşmeciler|Dönüşümcüler|Neoliberaller|Bunu kuşkucular savunur.
14|3|Görüş|Kuşkuculara göre asıl hangi süreç üzerinde durulmalıdır?|Bölgeselleşme|Küreselleşme|Kentleşme|Sanayileşme|Kuşkucular bölgeselleşmeyi öne çıkarır.
14|3|Görüş|Kuşkuculara göre ticaret yoğunluğu kaç bölgede toplanmıştır?|Üç|İki|Beş|Yedi|Avrupa, Asya-Pasifik ve Kuzey Amerika.
14|3|Görüş|Küreselleşmeyi pazarların güç kazandığı süreç olarak gören grup hangisidir?|Aşırı küreselleşmeciler|Kuşkucular|Dönüşümcüler|Anti-küreselciler|Bu aşırı küreselleşmecilerin görüşüdür.
14|3|Görüş|Ulus-devletlerin gücünü korumaya devam ettiğini söyleyen grup hangisidir?|Dönüşümcüler|Aşırı küreselleşmeciler|Kuşkucular|Neoliberaller|Dönüşümcüler bunu söyler.
14|3|Tarih|Robertson’a göre küreselleşme hangi yüzyılda ortaya çıktı?|15. yüzyıl|18. yüzyıl|19. yüzyıl|20. yüzyıl|Robertson 15. yüzyılı başlangıç alır.
14|3|Tarih|Robertson küreselleşmeyi kaç aşamada açıklar?|Beş|Üç|Dört|Altı|Beş aşama vardır.
14|3|Tarih|Oluşum aşaması hangi yılları kapsar?|1400-1750|1750-1802|1870-1920|1960-1990|Oluşum 1400-1750’dir.
14|3|Tarih|Hümanizmin önem kazandığı aşama hangisidir?|Oluşum|Kalkış|Belirsizlik|Hegemonya|Oluşum aşamasında hümanizm önem kazandı.
14|3|Tarih|Uluslararası ilişkilerin formelleşmeye başladığı aşama hangisidir?|Başlangıç|Oluşum|Kalkış|Belirsizlik|Bu başlangıç aşamasıdır.
14|4|Tarih|Olimpiyat ve Nobel gibi organizasyonların başladığı aşama hangisidir?|Kalkış|Oluşum|Başlangıç|Belirsizlik|Bu kalkış aşamasıdır.
14|4|Tarih|Küresel savaş ve çatışmaların yaşandığı aşama hangisidir?|Hegemonya mücadele aşaması|Kalkış|Oluşum|Başlangıç|Bu hegemonya mücadelesidir.
14|4|Tarih|Belirsizlik aşaması hangi yılları kapsar?|1960-1990|1920-1960|1870-1920|1400-1750|Belirsizlik 1960-1990’dır.
14|4|Faktör|Küreselleşmeyi ortaya çıkaran üç faktör hangileridir?|Teknoloji, ideoloji ve ekonomi|Din, aile ve eğitim|İklim, nüfus ve göç|Spor, sanat ve müzik|Üç faktör teknoloji, ideoloji ve ekonomidir.
14|4|Faktör|Enformasyon teknolojileri hangi yıllardan itibaren yaygınlaştı?|1980’li yıllardan|1930’lu yıllardan|1950’li yıllardan|2010’lu yıllardan|1980’lerden itibaren yaygınlaştı.
14|4|Faktör|Teknoloji küreselleşmede nasıl bir koşuldur?|Yeterli değil ama olmazsa olmaz|Tek ve yeterli koşul|Gereksiz|Engel|Teknoloji olmazsa olmazdır.
14|4|Faktör|1945’ten beri transatlantik telefon bedelleri yüzde kaç geriledi?|%99|%50|%80|%10|Telefon bedeli %99 geriledi.
14|4|Faktör|1945’ten beri hava taşımacılığı maliyetleri yüzde kaç geriledi?|%80|%50|%99|%20|Hava taşımacılığı %80 ucuzladı.
14|4|Faktör|1930’da New York-Londra üç dakikalık görüşme kaç dolardı?|245 dolar|35 dolar|1000 dolar|5 dolar|Görüşme 245 dolardı.
14|4|Faktör|Hangi olay liberal piyasa ekonomisine güveni artırdı?|Doğu bloğunun yıkılması|Sanayi devrimi|Amerika’nın keşfi|Petrol krizi|Doğu bloğunun yıkılması güveni artırdı.
14|5|Faktör|Küreselleşmenin anti-tezi olarak ne ortaya çıktı?|Anti-küreselci akımlar|Neoliberalizm|IMF|DTÖ|Anti-küreselci akımlar ortaya çıktı.
14|5|Faktör|Dış piyasa arayışı hangi krizden sonra arttı?|1970’lerdeki petrol krizi|1929 krizi|2008 krizi|Asya krizi|Petrol krizi sonrası arttı.
14|5|Faktör|Çok uluslu firmalar üretimi hangi çerçevede yaydı?|Yeni uluslararası iş bölümü|Feodal düzen|Kast sistemi|Lonca sistemi|Yeni uluslararası iş bölümüyle yaydılar.
14|5|Faktör|Kaynakta hangi ülkede başlayan krizin bütün Asya’yı etkilediği örneği verilir?|Tayland|Japonya|Çin|Hindistan|Örnek Tayland’dır.
14|5|Ekonomi|1980 sonrası kapitalist gelişmeyi üçüncü küreselleşme olarak tanımlayan kimdir?|Başkaya|Giddens|Robertson|Bozkurt|Bu tanım Başkaya’nındır.
14|5|Ekonomi|Başkaya’ya göre birinci küreselleşme neyle başladı?|Amerika’nın keşfiyle|Sanayi devrimiyle|İnternetle|Neoliberalizmle|Birinci küreselleşme Amerika’nın keşfidir.
14|5|Ekonomi|Başkaya’ya göre ikinci küreselleşmenin başlangıcı nedir?|Sanayi devrimi|Amerika’nın keşfi|1980|Soğuk Savaş|İkinci küreselleşme sanayi devrimiyle başladı.
14|5|Ekonomi|1980 sonrası uygulanan ekonomi politikasına ne denir?|Neoliberalizm|Merkantilizm|Feodalizm|Korumacılık|Bu neoliberalizmdir.
14|5|Ekonomi|Neoliberalizm neyi kapsar?|Piyasaların serbest bırakılması ve özelleştirme|Devletin her şeyi yönetmesi|Dış ticaretin yasaklanması|Sendikaların güçlenmesi|Neoliberalizm serbest piyasa ve özelleştirmedir.
14|6|Ekonomi|Kaynakta ulus ötesi şirkete örnek olarak hangisi verilir?|Coca-Cola|NATO|UNESCO|Kızılay|Coca-Cola örnek verilir.
14|6|Ekonomi|Artan milliyetçi ve etnik hareketler neyin işareti olarak görülür?|Ulusal sınırların güçlendiğinin|Sınırların kalktığının|Devletin yok olduğunun|Küreselleşmenin bittiğinin|Bunlar sınırların güçlendiğini gösterir.
14|6|Boyut|Giddens küreselleşmenin boyutlarını hangi kitabında inceler?|Modernliğin Sonuçları|Sosyoloji|Yalnız Kalabalık|Kapital|Kitap Modernliğin Sonuçları’dır.
14|6|Boyut|Giddens küreselleşmeyi kaç boyutta inceler?|Dört|Üç|Beş|İki|Dört boyut vardır.
14|6|Boyut|Aşağıdakilerden hangisi Giddens’ın boyutlarından biridir?|Askeri dünya düzeni|Kast sistemi|Dinsel düzen|Aile düzeni|Askeri dünya düzeni bir boyuttur.
14|6|Boyut|Ulus ötesi şirketler hangi noktada devletlerle rekabet edemez?|Toprak bütünlüğü ve şiddet araçları|Bütçe ve yatırım sermayesi|Pazarlama ve tüketiciye erişim|Teknoloji ve yeni ürün geliştirme|Bu iki noktada devlet üstündür.|Küresel üretim zinciri ve ticari ağlar
14|6|Boyut|Devletin özerklik savı neyle onaylanır?|Sınırlarının diğer devletlerce tanınmasıyla|Ordusunun büyüklüğüyle|Nüfusuyla|Zenginliğiyle|Sınırlar başka devletlerce tanınmalıdır.
14|7|Boyut|Küreselleşmenin dördüncü boyutu neyle ilgilidir?|Endüstriyel gelişme ve uluslararası işbölümü|Ulus-devletlerin uluslararası siyasal ilişkileriyle|Dünya kapitalist ekonomisindeki sermaye dolaşımıyla|Dünya askerî düzenindeki ittifak ve silahlanmayla|Dördüncü boyut uluslararası işbölümüdür.|Dünya iletişim ağlarında mesaj dolaşımıyla
14|7|Boyut|İkinci Dünya Savaşı’ndan sonra Üçüncü Dünya’da hangi ülkeler çıktı?|Yeni Sanayileşen Ülkeler|Feodal ülkeler|Sömürge ülkeler|Tarım ülkeleri|Yeni Sanayileşen Ülkeler çıktı.
14|7|Karşıt|Yeni toplumsal hareketler hangi politikalara dayanır?|Kimlik politikalarına|Sınıf politikalarına|Feodal politikalara|Askeri politikalara|Bunlar kimlik politikalarına dayanır.
14|7|Karşıt|Küreselleşme karşıtı hareket 1999’da hangi şehirdeki toplantıyı protesto etti?|Seattle|New York|Londra|Paris|Protesto Seattle’daydı.
14|7|Karşıt|Seattle’da protesto edilen toplantı hangi örgüte aitti?|Dünya Ticaret Örgütü|IMF|NATO|Birleşmiş Milletler|Toplantı DTÖ’nündü.
14|7|Karşıt|Küreselleşme karşıtı hareketin sloganı nedir?|Başka Bir Dünya Mümkün|Herkes İçin Piyasa|Sınırsız Ticaret|Tek Dünya Tek Pazar|Slogan Başka Bir Dünya Mümkün’dür.
14|7|Karşıt|Dünya Sosyal Forumu ilk toplantısını hangi yıl yaptı?|2001|1999|1989|2011|İlk toplantı 2001’dedir.
`;
