// Ünite 2 · Kitle İletişim. Kaynak: temel-gazetecilik/pdf/MI103_unite2.pdf ("p" = PDF sayfası).

export const unit = {
  n: 2,
  title: 'Kitle İletişim',
  short: 'Kitle iletişimi',
  color: '#2F6FDB',
  e: '📢',
  cards: [
    { id: '2-ikiye', e: '✌️', t: 'İletişimin iki türü', p: 3,
      s: ['İletişim genel olarak ikiye ayrılır: **kişisel** iletişim ve **toplumsal** iletişim.',
          'Toplumsal iletişime **kitle iletişimi** de denir.',
          'Kişisel iletişim, kişinin iç dünyasıyla ilgili **psikolojik** bir olaydır.',
          'Yemek vücut için neyse iletişim de insan psikolojisi için odur.',
          'Yalnız yaşayan kişi bile iletişim içindedir. Bu süreç onun **düşünme** eylemidir.'],
      q: 'Kişinin iç dünyasını ilgilendiren psikolojik iletişim türü hangisidir?', a: 'Kişisel iletişim',
      h: 'Kişisel = içimde. Kitle = dışarıda, herkese.' },
    { id: '2-kitle', e: '📻', t: 'Kitle iletişimi nedir?', p: 3,
      s: ['Kitle iletişimi, iletilerin **kitle iletişim araçlarıyla** yığınlara ulaştırılmasıdır.',
          'Kitle iletişimi **tek yönlüdür**. Geri döndürülmesi olanaksızdır.',
          'İzleyicinin **anında yanıt** vermesi fiilen mümkün değildir.',
          'Başka bir tanım: Kitle iletişimi, enformasyonun geniş bir kitleye **teknik aygıtlarla** iletilmesidir.'],
      x: ['Kişisel iletişim: Arkadaşınla konuşursun. Hemen cevap verir.', 'Kitle iletişimi: Televizyonda haber izlersin. Spikere anında cevap veremezsin.'],
      q: 'Kitle iletişimini kişisel iletişimden ayıran temel özellik nedir?', a: 'Tek yönlü olması, izleyicinin anında yanıt verememesi',
      h: 'Kitle iletişimi tek yönlü yol: geri dönüş yok.' },
    { id: '2-kitlekavram', e: '👥', t: 'Kitle ve kitle iletişim araçları', p: 3,
      s: ['Tek tek bireylerin **tanınmadığı** geniş insan yığınlarına **kitle** denir.',
          'Kitle iletişim araçları, kitle iletişimini gerçekleştiren **teknolojik araçlardır**.',
          'Bu araçlar **büyük sermaye** gerektirir.',
          'Bu araçları kullanmak da **uzmanlık** ister.'],
      q: 'Kitle iletişim araçlarının iki özelliği nedir?', a: 'Büyük sermaye gerektirir ve kullanılması uzmanlık ister',
      h: 'Televizyon kanalı kurmak: çok para + çok uzman.' },
    { id: '2-tarih', e: '🇬🇧', t: 'Kitle iletişim araçları nasıl doğdu?', p: 3,
      s: ['Kitle iletişimi, egemen **materyal ve ideolojik** pratikleri destekler ve yeniden üretir.',
          'Çağdaş kitle iletişim araçları ilk kez **18. yüzyılda İngiltere**’de ortaya çıktı.',
          'O dönemde İngiltere **tarımsal kapitalist** topluma dönüşüyordu.',
          'İlk kez orada **sanat ürünü bir mal** oldu.',
          '**Burjuva sınıfının** yükselişi yeni kitle iletişim araçlarını getirdi.'],
      x: ['O dönemde ortaya çıkanlar: kitaplar, gazeteler, dergiler, kitapçılar, kütüphaneler, eleştirmenler, **en çok satanlar**, yani best seller kitaplar'],
      q: 'Kitle iletişim araçlarının çağdaş biçimleri ilk kez nerede ve ne zaman ortaya çıktı?', a: '18. yüzyılda İngiltere’de',
      h: '18. yüzyıl İngiltere: sanat mal oldu, burjuva yükseldi.' },
    { id: '2-tekelci', e: '🏭', t: 'İleri tekelci kapitalizm', p: 3,
      s: ['İletişim araçları kapitalizmin farklı dönemlerinde gelişti.',
          '**İleri tekelci kapitalizm** döneminde çağdaş kitle iletişim araçları büyük ölçüde çoğaldı.',
          'Bu araçlar **kültürün** üretiminde ve dağıtımında önde gelen kanallar oldu.',
          'Sonra iş ve üretim sürecinin **kalbine** girdiler. Geniş çaplı kitle örgütlerinden biri oldular.'],
      q: 'Çağdaş kitle iletişim araçları hangi dönemde büyük ölçüde gelişip çoğaldı?', a: 'İleri tekelci kapitalizm döneminde',
      h: 'Tarımsal kapitalizm doğurdu, tekelci kapitalizm büyüttü.' },
    { id: '2-macbride', e: '📑', t: 'MacBride Raporu: sekiz işlev', p: 3,
      s: ['**MacBride Raporu** iletişimin işlevlerini **sekiz** başlıkta toplar.',
          'Bu işlevler ülkeden ülkeye farklı yollarla yerine getirilir.',
          'Ama sekiz işlevin hepsi her ülkede görülür.'],
      x: ['1. Haber ve bilgi sağlama', '2. Toplumsallaştırma', '3. Güdüleme', '4. Tartışma ortamı hazırlama', '5. Eğitim', '6. Kültürün gelişmesine katkı', '7. Eğlendirme', '8. Bütünleştirme'],
      q: 'MacBride Raporu’nda iletişimin işlevleri kaç başlık altında toplanmıştır?', a: 'Sekiz',
      h: 'MacBride’ın 8’i: Haber, Toplum, Güdü, Tartışma, Eğitim, Kültür, Eğlence, Bütünlük.' },
    { id: '2-haber', e: '🗞️', t: 'Haber ve bilgi sağlama', p: 3,
      s: ['Kitle iletişim araçları olaylar hakkında **haber ve bilgi** aktarır.',
          'Böylece yerel, ulusal ve uluslararası gelişmeler anlaşılır.',
          'Birey ve kitleler bu gelişmelere **bilerek tepki** verebilir.',
          'Bu işlev haberlerin, verilerin, görüşlerin ve yorumların **toplanmasını** ve işlenmesini içerir.'],
      q: 'Bireylerin gelişmelere bilerek tepki vermesini sağlayan işlev hangisidir?', a: 'Haber ve bilgi sağlama',
      h: 'Önce bilgi, sonra bilinçli tepki.' },
    { id: '2-toplum', e: '🤝', t: 'Toplumsallaştırma ve güdüleme', p: 3,
      s: ['**Toplumsallaştırma:** Birey, toplumun bilgi ve değerlerini öğrenir. Toplumsal yaşamın bir parçası olur.',
          '**Güdüleme:** Araçlar toplumun amaçlarını açıklar. Bireyleri bu amaçları **sahiplenmeye** özendirir.',
          'Güdüleme, motive etmek, yani harekete geçirmek demektir.'],
      x: ['Güdüleme örneği: Bir kamu spotu “Ağaç dik, geleceği yeşert” der. İnsanları ağaç kampanyasına katılmaya özendirir.'],
      q: 'Toplumun amaçlarını açıklayıp bireyleri bu amaçlara katılmaya özendiren işlev hangisidir?', a: 'Güdüleme',
      h: 'Güdü = motor. Güdüleme insanı harekete geçirir.' },
    { id: '2-tartisma', e: '💬', t: 'Tartışma ortamı ve eğitim', p: 4,
      s: ['**Tartışma ortamı hazırlama:** Araçlar bir tartışma ortamı hazırlar.',
          'Böylece toplumsal değer ve amaçlar **açıklık** kazanır ve gelişir.',
          '**Eğitim:** Araçlar bilgi aktarırken toplumun bilgi düzeyini **yükseltir**.',
          'İnsanların yetenek ve becerilerinin gelişmesine de yardım eder.'],
      q: 'Toplum üyelerinin bilgi düzeylerini ve becerilerini yükseltmeye yardım eden işlev hangisidir?', a: 'Eğitim',
      h: 'Tartışma netleştirir, eğitim yükseltir.' },
    { id: '2-kultur', e: '🎭', t: 'Kültür, eğlence ve bütünleştirme', p: 4,
      s: ['**Kültüre katkı:** Araçlar kültürü tanıtır, geliştirir ve **kültür mirasını** korur.',
          '**Eğlendirme:** Bunalan bireylere ucuz ve çeşitli **dinlenme** olanakları sunar.',
          '**Bütünleştirme:** Bireyler ve gruplar birbirini tanır ve anlar.',
          'Diğer işlevler yerine gelince bütünleştirme işlevi de kendiliğinden ortaya çıkar.'],
      q: 'Bireylerin ve grupların birbirini tanıyıp anlamasını sağlayan işlev hangisidir?', a: 'Bütünleştirme',
      h: 'Bütünleştirme = yapıştırıcı. Toplumu bir arada tutar.' },
    { id: '2-malzeme', e: '🧰', t: 'Haber ve öteki malzemeler', p: 4,
      s: ['Kitle iletişim araçları sadece **haber** kullanmaz.',
          'Söyleşiler ve **röportajlardan** da yararlanır.',
          'Köşe yazarlarının, sunucuların ve yorumcuların **analizlerini** de kullanır.',
          'Bunları fotoğraf, görüntü, grafik ve tablo gibi **görsellerle** destekler.',
          'Böylece toplumda **ortak kanaatler**, duygular ve talepler oluşur.'],
      q: 'Ünitede kitle iletişim araçlarının uzun dönemde bireye ve topluma ne yaptığı söylenir?', a: 'Bireyi ve toplumu eğitir, yaşamın bir parçası hâline getirir',
      h: 'Haber + röportaj + köşe yazısı + fotoğraf = ortak kanaat.' },
    { id: '2-araclar', e: '📺', t: 'Kitle iletişim araçları ve mass media', p: 4,
      s: ['Kitle iletişimini sağlayan araçlara **kitle iletişim araçları** denir.',
          'Bu terim İngilizce **mass media** teriminin Türkçe karşılığıdır.',
          'Yazılı, görüntülü ve sözlü basını kapsar.',
          'Medyanın temel işlevi, kişilere **haber vermek**, yani onları **bilgilendirmektir**.'],
      x: ['Kitle iletişim araçları: gazete, kitap, radyo, televizyon, bilgisayar, sinema, dergi, afiş'],
      q: '“Mass media” teriminin Türkçe karşılığı nedir?', a: 'Kitle iletişim araçları',
      h: 'Mass = kitle, media = araçlar.' },
    { id: '2-orgut', e: '🏢', t: 'Kitle iletişimi örgütleri ve ürünleri', p: 4,
      s: ['**Kitle iletişimi örgütleri**, kitle iletişim ürünü üreten şirket ve kurumlardır.',
          'Kitle iletişiminin ürünü okuduğumuz kitap, izlediğimiz film ya da dinlediğimiz müzik olabilir.',
          'Kitle iletişiminin **para ödeyen müşterisi** de vardır.',
          'Bunlar gazete ve kitap satın alan, sinemaya **bilet** alan insanlardır.'],
      q: 'Kitle iletişiminin para ödeyen müşterisi kimdir?', a: 'Gazeteyi, kitabı satın alan, sinemaya bilet alan insanlar',
      h: 'Örgüt üretir, ürün satılır, müşteri öder.' }
  ],
  pairs: [
    ['Kişisel iletişim', 'İç dünya, düşünme'], ['Kitle iletişimi', 'Tek yönlü, yığınlara'], ['Mass media', 'Kitle iletişim araçları'],
    ['MacBride Raporu', 'Sekiz işlev'], ['Güdüleme', 'Amaçları sahiplenmeye özendirme'], ['Bütünleştirme', 'Birbirini tanıma ve anlama'],
    ['18. yüzyıl İngiltere', 'Çağdaş kitle iletişim araçlarının doğuşu'], ['Kitle', 'Tanınmayan geniş insan yığını']
  ]
};

export const rows = `
2|3|Türler|İletişim genel anlamda hangi iki türe ayrılır?|Kişisel ve toplumsal|Sözlü ve yazılı|Yerel ve ulusal|Hızlı ve yavaş|İletişim kişisel ve toplumsal, yani kitle iletişimi olarak ikiye ayrılır.
2|3|Kişisel|Kişinin iç dünyasını ilgilendiren psikolojik olay hangi iletişim türüdür?|Kişisel iletişim|Kitle iletişimi|Örgütsel iletişim|Siyasal iletişim|Kişisel iletişim psikolojik bir olaydır.
2|3|Kişisel|Yalnız yaşayan kişinin de içinde bulunduğu iletişim süreci nedir?|Düşünme eylemi|Gazete okuma|Televizyon izleme|Telefonla konuşma|Yalnız yaşayan kişi bile düşünme eylemiyle iletişim sürecindedir.
2|3|Kitle|Kitle iletişiminin en yalın tanımı nedir?|İletilerin kitle iletişim araçlarıyla yığınlara ulaştırılması|İki kişinin yüz yüze konuşması|Kişinin kendi kendine düşünmesi|Mektuplaşma|Kitle iletişimi iletilerin araçlarla yığınlara ulaştırılmasıdır.
2|3|Kitle|Kitle iletişimini kişisel iletişimden ayıran özellik hangisidir?|Tek yönlü olması|İki yönlü olması|Yüz yüze olması|Anında yanıt alınması|Kitle iletişiminde iletişim geri döndürülemez biçimde tek yönlüdür.
2|3|Kitle|Tek tek bireylerin tanınmadığı geniş insan yığınlarına ne denir?|Kitle|Grup|Aile|Ekip|Bu yığınlar “kitle” kavramını oluşturur.
2|3|Araçlar|Aşağıdakilerden hangisi kitle iletişim araçlarının özelliklerinden biridir?|Büyük sermaye gerektirir|Hiç uzmanlık istemez|Çok ucuzdur|Tek kişiye seslenir|Bu araçlar büyük sermaye ve uzmanlık gerektirir.
2|3|Tarih|Kitle iletişim araçlarının çağdaş biçimleri ilk kez hangi ülkede ortaya çıktı?|İngiltere|Fransa|Almanya|Amerika|18. yüzyılda İngiltere’de ortaya çıktı.
2|3|Tarih|Kitle iletişim araçlarının çağdaş biçimleri hangi yüzyılda ortaya çıktı?|18. yüzyıl|15. yüzyıl|16. yüzyıl|20. yüzyıl|18. yüzyılda İngiltere’nin tarımsal kapitalist topluma dönüşmesiyle ortaya çıktı.
2|3|Tarih|Yeni kitle iletişim araçlarını hangi sınıfın yükselişi getirdi?|Burjuva sınıfı|Soylular|Köylüler|Din adamları|Burjuva sınıfının yükselişi yeni kitle iletişim araçlarını birlikte getirdi.
2|3|Tarih|Çağdaş kitle iletişim araçları hangi dönemde büyük ölçüde gelişti ve çoğaldı?|İleri tekelci kapitalizm|Feodalizm|Köleci dönem|Avcı toplayıcı dönem|İleri tekelci kapitalizm döneminde büyük ölçüde gelişti.
2|3|İşlevler|İletişimin işlevlerini sekiz başlık altında toplayan rapor hangisidir?|MacBride Raporu|Brundtland Raporu|Kinsey Raporu|Beveridge Raporu|İşlevler MacBride Raporu’nda sekiz başlıkta toplanır.
2|3|İşlevler|MacBride Raporu’nda iletişimin işlevleri kaç başlıkta toplanmıştır?|Sekiz|Beş|Üç|On iki|İşlevler sekiz başlık altında toplanmıştır.
2|3|İşlevler|Aşağıdakilerden hangisi MacBride Raporu’ndaki işlevlerden biri değildir?|Vergi toplama|Eğlendirme|Eğitim|Bütünleştirme|Vergi toplama iletişimin işlevlerinden biri değildir.
2|3|İşlevler|Bireylerin toplumun bilgi ve değerlerini edinip toplumsal yaşamın parçası olmasını sağlayan işlev hangisidir?|Toplumsallaştırma|Eğlendirme|Güdüleme|Tartışma ortamı|Bu, toplumsallaştırma işlevidir.
2|4|İşlevler|Toplumun amaçlarını açıklayıp bireyleri bu amaçları sahiplenmeye özendiren işlev hangisidir?|Güdüleme|Eğlendirme|Kültüre katkı|Eğitim|Bu, güdüleme işlevidir.
2|4|İşlevler|Toplumsal değer ve amaçlara açıklık kazandıran işlev hangisidir?|Tartışma ortamı hazırlama|Eğlendirme|Toplumsallaştırma|Bütünleştirme|Tartışma ortamı değer ve amaçlara açıklık kazandırır.
2|4|İşlevler|Kültür mirasının korunmasıyla ilgili işlev hangisidir?|Kültürün gelişmesine katkı|Eğlendirme|Güdüleme|Haber sağlama|Kültürün tanıtımı, geliştirilmesi ve mirasın korunması bu işleve girer.
2|4|İşlevler|Bunalan bireylere ucuz ve çeşitli dinlenme olanakları sunan işlev hangisidir?|Eğlendirme|Eğitim|Güdüleme|Bütünleştirme|Bu, eğlendirme işlevidir.
2|4|İşlevler|Bireylerin ve grupların birbirini tanıyıp anlamasını sağlayan işlev hangisidir?|Bütünleştirme|Eğlendirme|Güdüleme|Haber sağlama|Diğer işlevler yerine geldikçe bütünleştirme işlevi ortaya çıkar.
2|4|Malzemeler|Kitle iletişim araçları haber dışında hangi malzemeleri kullanır?|Söyleşi, röportaj ve köşe yazıları|Basın bültenleri ve ham haber notları|Yalnız ilan ve reklam spotları|Haber başlıkları, ara başlıklar ve manşetler|Söyleşi, röportaj, köşe yazıları, yorumlar ve görseller de kullanılır.|Ham telefon kayıtları ve ajans dosya kodları
2|4|Malzemeler|Kitle iletişim araçlarının kullandığı görsel tasarımlar arasında hangisi sayılır?|Grafikler|Şarkılar|Kokular|Tatlar|Fotoğraf, görüntü, grafik ve tablo gibi görseller kullanılır.
2|4|Araçlar|“Mass media” teriminin Türkçe karşılığı nedir?|Kitle iletişim araçları|Kişisel iletişim|Basın özgürlüğü|Halkla ilişkiler|Mass media Türkçeye kitle iletişim araçları olarak çevrilir.
2|4|Araçlar|Medyanın temel işlevi nedir?|Kişilere haber vererek onları bilgilendirmek|Ürün satmak|Vergi toplamak|Yasa yapmak|Medyanın temel işlevi kişileri bilgilendirmektir.
2|4|Örgütler|Kitle iletişim ürünü üreten şirket veya kurumlara ne denir?|Kitle iletişimi örgütleri|Sendikalar|Dernekler|Vakıflar|Bunlar kitle iletişimi örgütleridir.
2|4|Örgütler|Kitle iletişiminin para ödeyen müşterisi kimdir?|Gazete, kitap ya da sinema bileti alan insanlar|Gazeteciler|Reklam ajansları|Devlet|Para ödeyen müşteri, ürünü satın alan insanlardır.
`;
