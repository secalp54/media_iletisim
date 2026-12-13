// Ünite 10 · Haberde Yer Alan Temel Öğeler. Kaynak: temel-gazetecilik/pdf/unite10.pdf ("p" = PDF sayfası).

export const unit = {
  n: 10,
  title: 'Haberde Yer Alan Temel Öğeler',
  short: 'Haber değerleri: zamanlılık, yakınlık, sonuç',
  color: '#7A5C2E',
  e: '💎',
  cards: [
    { id: '10-deger', e: '💎', t: 'Haber değeri nedir?', p: 3,
      s: ['**Haber değeri**, bir olayın kitleye ulaşması için taşıması gereken **özelliktir**.',
          'İngilizcede **news values** denir.',
          'Birçok olay “haber değeri yok” denerek **engellenir** ya da ertelenir.',
          'Haber değeri habercinin kişisel yakıştırması değil, **profesyonel kodlardır**.',
          'Bu değerler zamana ve **topluma** göre değişir.'],
      x: ['Batı’daki yaygın anlayış:', 'Köpek adamı ısırırsa haber değildir.', 'Adam köpeği ısırırsa **haberdir**.'],
      q: 'Bir olayın hedef kitleye ulaşması için içermesi gereken özelliğe ne denir?', a: 'Haber değeri',
      h: 'Adam köpeği ısırdı: işte haber değeri.' },
    { id: '10-sezgi', e: '👃', t: 'Haber sezilir mi?', p: 3,
      s: ['Batı anlayışına göre haber **tanımlanamaz** ama **sezilebilir**.',
          'Bu yüzden “haber içgüdüsü”, “**haber kokusu**”, “haber gözü” kavramları yaygınlaştı.',
          'Haber değeri endüstrileşmiş haber kuruluşlarının kullandığı bir **formattır**.'],
      q: 'Batı anlayışına göre haber için ne söylenir?', a: 'Tanımlanamaz ama sezilebilir',
      h: 'Gazetecinin burnu haberi koklar.' },
    { id: '10-bes', e: '5️⃣', t: 'Beş temel haber değeri', p: 3,
      s: ['Haber değerleri **beş** ana kümede toplanır.',
          'Bazı yazarlar başka değerler de ekler.',
          'Ek değerler arasında **anlaşmazlık**, kuşku ve **gariplik** vardır.'],
      x: ['1. Zamanlılık: immediacy', '2. Yakınlık: proximity', '3. Önemlilik: prominence', '4. Sonuç: consequence', '5. İnsanın ilgisini çekme: human interest'],
      q: 'Önemlilik haber değerinin İngilizce karşılığı nedir?', a: 'Prominence',
      h: 'Zaman, yer, önem, sonuç, insan.' },
    { id: '10-zaman', e: '⏱️', t: 'Zamanlılık', p: 3,
      s: ['Günümüzde haber çok hızlı verilir ve **önemini çabuk yitirir**.',
          '**Curtis McDougal**: “**Dünkü gazeteden** daha ölmüş bir şey yoktur.”',
          'Zamanlılık “**ne zaman** ortaya çıktı?” sorusuna yanıt verir.',
          'Telefon, telgraf ve **uydular** dünyayı küçülttü.',
          '“Dün, bugün, bir saat önce” gibi zarflar olayın **zamanını** gösterir.'],
      q: '“Dünkü gazeteden daha ölmüş bir şey yoktur” diyen Amerikalı yazar kimdir?', a: 'Curtis McDougal',
      h: 'Haber de süt gibi: tarihi geçer.' },
    { id: '10-bileske', e: '🧩', t: 'Zamanlılığın üç bileşkesi', p: 4,
      s: ['Zamanlılığın **üç** bileşkesi vardır.',
          '**Yenilik**, olayın yeni olması değil, yeni olarak **bildirilmesidir**.',
          'Unutulmuş bir bilgiyi gün ışığına çıkarmak da ona **yenilik** kazandırır.',
          'Radyo için **yenilik ve anilik** öndedir.',
          'Gazete için **geçerlilik** öndedir. Çünkü gazete hazırlamak **uzun zaman** alır.'],
      x: ['1. Yenilik: recency', '2. Anilik: immediacy', '3. Geçerlilik: currency'],
      q: 'Gazeteler için zamanlılığın hangi bileşkesi ön plandadır?', a: 'Geçerlilik',
      h: 'Radyo: yeni ve anlık. Gazete: geçerli.' },
    { id: '10-yakin', e: '📍', t: 'Yakınlık', p: 4,
      s: ['**Yakınlık**, “**nerede**” sorusuna işaret eder.',
          'İnsanlar **yakın çevrelerindeki** olaylarla ilgilenir.',
          'İzleyiciler **aşina oldukları** yerlere ve adlara ilgi duyar.',
          'Yakınlık **göreli** olarak değerlendirilir.',
          'Yerel medya ulusal haberlere **yerel bir açıdan** yaklaşır.'],
      x: ['Örnek: Mahalledeki yangın', 'Örnek: Tanınmış bir artistin o bölgeyi ziyareti'],
      q: 'Yakınlık haber değeri hangi soruya işaret eder?', a: 'Nerede?',
      h: 'Yakındaki küçük olay, uzaktaki büyük olaydan ilginç olabilir.' },
    { id: '10-sonuc', e: '💥', t: 'Sonuç', p: 5,
      s: ['Haberi **haber yapan** asıl öğe **sonuçtur**.',
          '**“Ne”** sorusu sonuç ilkesini verir.',
          'Sonuç çatışma, gelişme ya da **kazalardan** ileri gelir.',
          'Sonuç habere ne kadar **yer ve zaman** ayrılacağını belirler.',
          'Sonucu iyi değerlendirmek doğru hüküm vermeyi, yani **news judgement**’ı sağlar.'],
      q: 'Haberi haber yapan asıl öğe hangisidir?', a: 'Sonuç',
      h: 'Ne oldu? Ne kadar büyük?' },
    { id: '10-onem', e: '⭐', t: 'Önemlilik', p: 5,
      s: ['Önemli kişiler, sayılar, garip olaylar ve **zıtlıklar** haberi önemli yapar.',
          'İnsan **tanınmış kişiler** hakkındaki haberleri merakla izler.',
          'McDougal’a göre bazı insanlar habere konu olmada **daha önemlidir**.',
          'Önemliliği belirleyen sorular “**nasıl**” ve “**neden**” sorularıdır.',
          'Bu sorular **açıklayıcı ve yorumlayıcı** haberin temelidir.'],
      q: 'Haberin önemliliğini belirleyen sorular hangileridir?', a: 'Nasıl ve neden',
      h: 'Kim? Ünlüyse önemli. Neden? Açıklarsan önemli.' },
    { id: '10-insan', e: '❤️', t: 'İnsanın ilgisini çekme', p: 5,
      s: ['**Human interest**, herkesi ilgilendiren olaylara duyulan ilgidir.',
          'Bu öğe **diğer bütün ilkeleri** tamamlar.',
          'İnsanın ilgisini çeken haberleri boşlamak **büyük bir gaftır**.',
          '**Kuşku** ve **çatışma** duyuları uyandırmak için kullanılır.'],
      x: ['İlgi çeken konular:', 'Olağandışılık, macera, heyecan, aşk', 'Çocuklar ve hayvanlar', 'Örnek: Cami kapısına bırakılmış çocuk', 'Örnek: Su arabasının atının ayağının kırılması'],
      q: 'Diğer bütün haber ilkelerini tamamlayan öğe hangisidir?', a: 'İnsanın ilgisini çekme',
      h: 'İnsan, insanı merak eder.' },
    { id: '10-cinsiyet', e: '👫', t: 'Cinsiyet ve ilgi', p: 6,
      s: ['Kadın ve erkek arasındaki farklar ilgi çeken konulara **ayrılık** getirir.',
          'Kadınlar çoğu kez **aşk**, evlilik ve boşanma haberlerini okur.',
          'Erkekler **cinayet**, politika ve **spor** haberlerini tercih eder.',
          'İnsanın ilgisini çeken haberler bizi bir **gökkuşağı** gibi sarar.'],
      q: 'Ünitede erkeklerin tercih ettiği haberler hangileridir?', a: 'Cinayet, politika ve spor',
      h: 'Herkesin ilgisi farklı, ama herkesin bir ilgisi var.' }
  ],
  pairs: [
    ['Zamanlılık', 'Immediacy'], ['Yakınlık', 'Proximity'], ['Önemlilik', 'Prominence'], ['Sonuç', 'Consequence'],
    ['İnsanın ilgisi', 'Human interest'], ['Yenilik', 'Recency'], ['Geçerlilik', 'Currency'], ['Curtis McDougal', 'Dünkü gazete'],
    ['News judgement', 'Doğru hüküm verme']
  ]
};

export const rows = `
10|3|Değer|Haber değerinin İngilizce karşılığı nedir?|News values|News beats|Breaking news|Hard news|Haber değerlerine news values denir.
10|3|Değer|Batı’daki yaygın anlayışa göre hangisi haberdir?|Bir adamın köpeği ısırması|Bir köpeğin adamı ısırması|Güneşin doğması|Trafiğin akması|Adam köpeği ısırırsa haberdir.
10|3|Değer|Batı anlayışına göre haber için ne söylenir?|Tanımlanamaz ama sezilebilir|Bir tek ölçütle kesin biçimde tanımlanır|Teknik kurala göre ölçülür, sezgiye gerek yoktur|Tanımı yapılır ancak hiçbir durumda sezilemez|Haber tanımlanamaz ama sezilebilir.|Hem tanımlaması hem sezilmesi olanaksızdır
10|3|Değer|Aşağıdakilerden hangisi haber sezgisiyle ilgili bir kavramdır?|Haber kokusu|Haber pazarı|Haber bütçesi|Haber binası|Haber kokusu alma yaygın bir kavramdır.
10|3|Değer|Haber değeri nedir?|Kitle iletişim yetkililerinin kullandığı profesyonel kodlar|Habercinin kişisel yakıştırması|Gazetenin fiyatı|Reklam geliri|Haber değeri profesyonel kodlardır.
10|3|Değer|Haber değerleri kaç ana kümede toplanır?|Beş|Üç|Dört|Yedi|Haber değerleri beş ana kümede toplanır.
10|3|Değer|Proximity hangi haber değerinin karşılığıdır?|Yakınlık|Zamanlılık|Sonuç|Önemlilik|Proximity yakınlıktır.
10|3|Değer|Consequence hangi haber değerinin karşılığıdır?|Sonuç|Yakınlık|Önemlilik|Zamanlılık|Consequence sonuçtur.
10|3|Değer|Bazı yazarların eklediği haber değerlerinden biri hangisidir?|Gariplik|Uzunluk|Pahalılık|Sessizlik|Gariplik ek değerlerdendir.
10|3|Zaman|“Dünkü gazeteden daha ölmüş bir şey yoktur” sözü kime aittir?|Curtis McDougal|Wilbur Schramm|Walter Lippmann|Pulitzer|Bu söz Curtis McDougal’a aittir.
10|4|Zaman|Zamanlılık hangi soruya yanıt verir?|Ne zaman ortaya çıktı?|Nerede oldu?|Kim yaptı?|Neden oldu?|Zamanlılık ne zaman sorusuna yanıt verir.
10|4|Zaman|Haberlerdeki “dün, bugün, bir saat önce” gibi zarflar neyi gösterir?|Olayın ne kadar önce olduğunu|Olayın yerini|Olayın kişisini|Olayın nedenini|Bu zarflar zamanı gösterir.
10|4|Zaman|Zamanlılığın üç bileşkesi hangileridir?|Yenilik, anilik, geçerlilik|Yer, kişi, neden|Sonuç, önem, ilgi|Başlık, giriş, gövde|Üç bileşke yenilik, anilik ve geçerliliktir.
10|4|Zaman|Yenilik bileşkesi neye işaret eder?|Olayın yeni olarak bildirilmesine|Olayın yeni oluşmasına|Olayın eski olmasına|Olayın yerine|Yenilik olayın yeni olarak bildirilmesidir.
10|4|Zaman|Radyo için zamanlılığın hangi bileşkeleri ön plandadır?|Yenilik ve anilik|Sadece geçerlilik|Yakınlık|Sonuç|Radyoda yenilik ve anilik öndedir.
10|4|Zaman|Gazeteler için zamanlılığın hangi bileşkesi ön plandadır?|Geçerlilik|Anilik|Yenilik|Yakınlık|Gazetelerde geçerlilik öndedir.
10|4|Zaman|Gazetelerde geçerliliğin ön plana çıkmasının nedeni nedir?|Gazetenin hazırlanmasının uzun zaman alması|Gazetenin ucuz olması|Gazetenin renkli olması|Gazetenin az okunması|Gazete hazırlamak uzun zaman alır.
10|4|Yakınlık|“Nerede” sorusu hangi haber değerine işaret eder?|Yakınlık|Zamanlılık|Sonuç|Önemlilik|Nerede sorusu yakınlığa işaret eder.
10|4|Yakınlık|İzleyiciler birinci derecede neye ilgi duyar?|Aşina oldukları yerlere ve adlara|Konuşma dilinden uzak resmî kurum kataloglarına|Hayatlarıyla ilgisi olmayan anonim olaylara|Yalnız uluslararası ajansların tanıttığı yabancı adlara|İzleyiciler aşina oldukları yerlere ilgi duyar.|Yer ve kişi bilgisi verilmeden aktarılan soyut verilere
10|5|Yakınlık|Yerel medya ulusal haberlere nasıl yaklaşır?|Yerel bir açıdan|Hiç yer vermeyerek|Uluslararası bir açıdan|Sadece başlık atarak|Yerel medya ulusal haberlere yerel açıdan yaklaşır.
10|5|Sonuç|Haberi haber yapan asıl öğe nedir?|Sonuç|Yakınlık|Zamanlılık|Fotoğraf|Haberi haber yapan asıl öğe sonuçtur.
10|5|Sonuç|Sonuç ilkesini hangi soru verir?|Ne|Nerede|Ne zaman|Kim|Ne sorusu sonuç ilkesini verir.
10|5|Sonuç|Sonuç değerlendirmesi habere ne kadar ne ayrılacağını belirler?|Yer ve zaman|Para|Muhabir|Fotoğrafçı|Sonuç habere ayrılacak yer ve zamanı belirler.
10|5|Sonuç|Haber üzerinde doğru hüküm vermenin İngilizce adı nedir?|News judgement|News values|News beats|News room|Bu news judgement’tır.
10|5|Önem|Haberin önemliliğini belirleyen sorular hangileridir?|Nasıl ve neden|Ne zaman ve nerede|Kim ve ne|Kaç ve hangi|Önemliliği nasıl ve neden soruları belirler.
10|5|Önem|Nasıl ve neden sorularına yanıt aramak hangi haber yazımının temelidir?|Açıklayıcı ve yorumlayıcı haber|Kısa haber|Spot haber|Magazin haberi|Bu sorular açıklayıcı ve yorumlayıcı haberin temelidir.
10|5|Önem|Aşağıdakilerden hangisi haberi önemli yapan etkenlerdendir?|Önemli kişiler|Kâğıt kalitesi|Yazı tipi|Sayfa rengi|Önemli kişiler haberi önemli yapar.
10|5|İnsan|Human interest hangi haber değerinin karşılığıdır?|İnsanın ilgisini çekme|Yakınlık|Sonuç|Zamanlılık|Human interest insanın ilgisini çekmedir.
10|5|İnsan|Diğer bütün haber ilkelerini tamamlayan öğe hangisidir?|İnsanın ilgisini çekme|Zamanlılık|Yakınlık|Önemlilik|İnsanın ilgisini çekme diğer ilkeleri tamamlar.
10|5|İnsan|İnsanın ilgisini çeken haberleri boşlamak nedir?|Büyük bir gaftır|Doğru bir tercihtir|Zorunludur|Önemsizdir|Bunları boşlamak büyük bir gaftır.
10|6|İnsan|Kuşku ve çatışma haberde ne için kullanılır?|Duyuları uyandırmak için|Haberi kısaltmak için|Haberi gizlemek için|Reklam için|Kuşku ve çatışma duyuları uyandırır.
10|6|İnsan|Aşağıdakilerden hangisi insanın ilgisini çeken konulardandır?|Çocuklar ve hayvanlar|Vergi tabloları|Teknik şartnameler|İç yönetmelikler|Çocuklar ve hayvanlar ilgi çeken konulardır.
10|6|İnsan|Ünitede kadınların çoğu kez okuduğu haberler hangileridir?|Aşk, evlilik ve boşanma haberleri|Spor haberleri|Cinayet haberleri|Politika haberleri|Kadınlar çoğu kez aşk ve evlilik haberlerini okur.
10|6|İnsan|Ünitede erkeklerin tercih ettiği haberler hangileridir?|Cinayet, politika ve spor|Aşk ve evlilik|Moda ve güzellik|Yemek tarifleri|Erkekler cinayet, politika ve spor haberlerini tercih eder.
`;
