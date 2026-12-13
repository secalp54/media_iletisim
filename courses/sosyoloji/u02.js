// Ünite 2 · Sosyolojinin Gelişimi. Kaynak: sosyoloji/pdf/mi105_unite2.pdf ("p" = PDF sayfası).

export const unit = {
  n: 2,
  title: 'Sosyolojinin Gelişimi',
  short: 'Öncüler ve klasikler',
  color: '#8E3B8E',
  e: '🏛️',
  cards: [
    { id: '2-giris', e: '📅', t: 'Bağımsız bir bilim olarak sosyoloji', p: 3,
      s: ['Toplumsal yaşamın bağımsız bir bilim olarak incelenmesi **19. yüzyıla** dayanır.',
          'Bu ünite, sosyolojinin gelişmesine katkı veren düşünürleri anlatır.',
          'Önce **ilk dönem** düşünürleri gelir: İbni Haldun, Saint Simon, Comte ve Spencer.',
          'Sonra **klasik dönem** gelir: Marx, Durkheim ve Weber.'],
      q: 'Toplumsal yaşamın bağımsız bir akademik disiplin olarak ele alınması hangi yüzyıla dayanır?', a: '19. yüzyıla',
      h: 'İlk dönem 4 kişi, klasik dönem 3 kişi.' },
    { id: '2-haldun', e: '📜', t: 'İbni Haldun ve Mukaddime', p: 3,
      s: ['Ünitede sosyolojinin **öncüsü ve kurucusu** olarak **İbni Haldun** gösterilir. Yaşamı: 1332-1406.',
          '1332’de Tunus’ta doğdu.',
          '14. yüzyılda **Mukaddime** adlı eserini yazdı.',
          'Mukaddime, bunalımların ve bozulmanın arttığı bir çağın ürünüdür.',
          'Onun düşüncesinde **deneyim ve gözlem** önemlidir.'],
      q: 'İbni Haldun’un 14. yüzyılda yazdığı eserin adı nedir?', a: 'Mukaddime',
      h: 'İbni Haldun, Tunus, 1332, Mukaddime: sosyolojinin ilk tohumu.' },
    { id: '2-umran', e: '🏕️', t: 'Ümran bilimi', p: 3,
      s: ['**Ümran bilimi**, İbni Haldun’un **icadıdır**.',
          'Konusu, topluluk hâlinde yaşayan insanların sosyal koşulları ve **uygarlıktır**.',
          'İbni Haldun **göçebe** ve **yerleşik** uygarlıkları inceledi.',
          'Toplumu **tarihle** iç içe ele aldı.',
          'Ümran bilimi bugün sosyolojinin konularını da kapsayan geniş bir bilimdir.'],
      x: ['Ümran biliminin alanları: devlet, din, ahlak, aile, ekonomi, kent ve kentleşme, nüfus, iklim ve insan ilişkisi'],
      q: 'İbni Haldun’un icadı olan ve uygarlığı inceleyen bilim hangisidir?', a: 'Ümran bilimi',
      h: 'Ümran = uygarlık. Göçebe çadırdan kente uzanan bilim.' },
    { id: '2-simon', e: '🏭', t: 'Saint Simon', p: 4,
      s: ['**Saint Simon** **endüstri toplumu** kavramını ilk ortaya atan sosyologdur. Yaşamı: 1760-1825.',
          'Bir süre Comte ile yaklaşık **yedi yıl** çalıştı.',
          '**Durkheim**, pozitivizmin ve sosyolojinin kurucusu olarak Comte’tan çok Saint Simon’u görür.',
          'Simon’a göre toplumlar **feodal** toplumdan **sanayi** toplumuna doğru gelişir.',
          'Bu yüzden ilk sosyolog ve **ilk sosyalist** olarak nitelendirilir.'],
      x: ['Simon’un yeni bilimine verdiği ad: **sosyal fizik**', 'Pozitif aşama: tüm sınıfların işbirliği yaptığı sanayi toplumu'],
      q: '“Endüstri toplumu” kavramını ilk ortaya atan sosyolog kimdir?', a: 'Saint Simon',
      h: 'Simon: Sanayi + Sosyalizm + Sosyal fizik. Üç S.' },
    { id: '2-comte', e: '🔬', t: 'Auguste Comte ve pozitivizm', p: 4,
      s: ['**Auguste Comte** sosyoloji kavramını **icat etti**. Yaşamı: 1789-1857.',
          'Sosyolojide **pozitivist** geleneği kurdu. Bu yüzden sosyolojinin kurucusu sayılır.',
          'Ona göre toplumsal yaşamın da doğa gibi **nesnel** bir gerçekliği vardır.',
          'Fizik dünyası gibi toplumda da **yasalar** vardır. Bu yasalar doğa bilimlerinin yöntemleriyle bulunabilir.'],
      q: 'Sosyolojide pozitivist geleneği kuran ve sosyolojinin kurucusu kabul edilen düşünür kimdir?', a: 'Auguste Comte',
      h: 'Comte: toplum da fizik gibi yasalarla çalışır.' },
    { id: '2-uchal', e: '3️⃣', t: 'Comte’un üç hal yasası', p: 5,
      s: ['Comte’a göre insan bilgisi **üç aşamadan** geçerek ilerler.',
          '**1. Teolojik aşama:** Olaylar doğaüstü güçlerle açıklanır.',
          '**2. Metafizik aşama:** Soyut kavramlar ve özler egemendir.',
          '**3. Pozitif aşama:** Gözlem ve **deneyle** yasalar aranır.',
          'Comte’a göre **sosyoloji**, pozitif aşamaya **en son** giren bilimdir.'],
      x: ['Teolojik aşamanın üç dönemi: **fetişizm**, çoktanrıcılık, tektanrıcılık', 'Örnek: Şimşek çakar.', 'Teolojik: “Tanrılar kızdı.”', 'Metafizik: “Doğanın bir özü var.”', 'Pozitif: “Elektrik yükü boşaldı.”'],
      q: 'Comte’un üç hal yasasının aşamaları hangileridir?', a: 'Teolojik, metafizik ve pozitif',
      h: 'TMP: Tanrı, Mana, Pozitif bilim.' },
    { id: '2-spencer', e: '🦎', t: 'Herbert Spencer', p: 5,
      s: ['Comte’un pozitivizmini **İngiltere**’de **Spencer** geliştirdi. Yaşamı: 1820-1903.',
          'Spencer **organizmacı** bir toplum modeli benimser.',
          'Darwin’in evrim teorisine benzeyen bir toplumsal gelişme teorisi kurdu.',
          'Ona göre toplumlar **basit homojen** yapıdan **karmaşık heterojen** yapıya doğru evrilir.',
          'Uyum sağlayan toplumlar yaşar. Sağlayamayanlar **yok olur**. Buna doğal seleksiyon denir.'],
      x: ['Homojen: birbirine benzeyen, tek tip', 'Heterojen: farklı parçalardan oluşan'],
      q: 'Spencer’a göre toplumsal değişme hangi yönde ilerler?', a: 'Basit homojen toplumlardan karmaşık heterojen toplumlara doğru',
      h: 'Spencer = sosyolojinin Darwin’i. Uyum sağlayan yaşar.' },
    { id: '2-klasik', e: '🏛️', t: 'Klasik dönemin üç büyük düşünürü', p: 6,
      s: ['Klasik dönem sosyolojisinin üç büyük düşünürü vardır.',
          'Bunlar **Karl Marx**, **Emile Durkheim** ve Max Weber’dir.'],
      x: ['Marx: tarihsel materyalizm, sınıf çatışması', 'Durkheim: toplumsal olgu, dayanışma', 'Weber: toplumsal eylem, bürokrasi'],
      q: 'Klasik dönem sosyolojisinin üç büyük düşünürü kimlerdir?', a: 'Karl Marx, Emile Durkheim ve Max Weber',
      h: 'MDW: Marx, Durkheim, Weber. “Makine Dayanışma Weber.”' },
    { id: '2-marx', e: '⚒️', t: 'Karl Marx ve tarihsel materyalizm', p: 6,
      s: ['**Karl Marx**’ın teorisine **tarihsel materyalizm** denir. Yaşamı: 1818-1883.',
          'Marx, görünenin ardındaki toplumsal dinamikleri açığa çıkarmak ister. Buna **eleştirel** bilim denir.',
          'Ona göre insan yiyecek ve barınak gibi şeyleri **toplumsal emekle** üretir.',
          'Marx’a göre insanların **bilinci** varlıklarını belirlemez. **Toplumsal varlıkları** bilinçlerini belirler.'],
      q: 'Marx tarafından geliştirilen teorinin adı nedir?', a: 'Tarihsel materyalizm',
      h: 'Marx: Önce karın doyar, sonra fikir doğar. Varlık bilinci belirler.' },
    { id: '2-uretim', e: '🏗️', t: 'Üretim ilişkileri ve sınıflar', p: 6,
      s: ['Üretime katılan insanlar arasında ilişkiler gelişir. Marx bunlara **üretim ilişkileri** der.',
          'Bu ilişkiler iki sınıfı ortaya çıkarır: **üretim araçlarına sahip olanlar** ve olmayanlar.',
          'Bu iki sınıfın çıkarları **karşıttır**. Aralarında çıkar çatışması olur.'],
      x: ['Örnek: Fabrika sahibi üretim aracına sahiptir.', 'İşçi ise sadece emeğine sahiptir.'],
      q: 'Marx’a göre üretim ilişkileri hangi iki sınıf ilişkisi şeklinde belirginleşir?', a: 'Üretim araçlarına sahip olanlar ve olmayanlar',
      h: 'Fabrikası olan ve olmayan: iki sınıf, bir çatışma.' },
    { id: '2-altyapi', e: '🏚️', t: 'Alt yapı, üst yapı ve yanlış bilinç', p: 6,
      s: ['Marx toplumu ikiye ayırır: **alt yapı** ve **üst yapı**.',
          'Alt yapı **ekonomik** yapıdır. Üst yapı ise hukuk, siyaset, din, aile ve ideolojilerdir.',
          'Ekonomik alt yapı, üst yapı üzerinde **belirleyicidir**.',
          'Egemen sınıf üst yapıyı kendi gücünü haklı göstermek için kullanır.',
          'Bu yüzden bireyler gerçeklik hakkında **yanlış bilince** sahiptir.'],
      q: 'Marx’a göre ekonomik yapı toplumun hangi katmanını oluşturur?', a: 'Alt yapıyı',
      h: 'Alt yapı = binanın temeli, ekonomi. Üst yapı = katlar, din, hukuk, siyaset.' },
    { id: '2-diyalektik', e: '⚡', t: 'Marx’ta toplumsal değişme', p: 6,
      s: ['Marx’ta toplumsal değişme **diyalektik** bir süreçtir.',
          'Toplumsal tarih **çelişkiler** taşır.',
          'Her üretim biçimi, içindeki çelişkiler yüzünden başka bir üretim biçimine **dönüşür**.'],
      q: 'Marx’a göre bir üretim biçimini başka bir üretim biçimine dönüştüren nedir?', a: 'Kendi içinde taşıdığı çelişkiler',
      h: 'Diyalektik = çelişki motoru. Çelişki büyür, düzen değişir.' },
    { id: '2-durkheim', e: '🧬', t: 'Emile Durkheim ve toplumsal olgu', p: 7,
      s: ['**Durkheim**, sosyolojinin en önemli kurucularından biridir. Yaşamı: 1858-1917.',
          'Durkheim toplumu **biyolojik bir organizmaya** benzetir.',
          'Ona göre toplumun bireylerden **bağımsız** ve onların **üstünde** bir gerçekliği vardır.',
          'Toplumsal olgular bireyler üzerinde **baskıcı** bir güce sahiptir.',
          'Toplumsal olgular **nesneler gibi** ele alınmalıdır. Bu yüzden pozitivist bir yöntem benimser.'],
      x: ['Durkheim’a göre belli bir düzeyi aşmamak şartıyla **suç ve ceza** bile işlevseldir.', 'Çünkü kabul edilebilir davranışın sınırını belirler.'],
      q: 'Durkheim sosyolojinin çalışma nesnesi olarak neyi tanımlar?', a: 'Toplumsal olguları',
      h: 'Durkheim: Toplumsal olguyu bir taş gibi incele.' },
    { id: '2-dayanisma', e: '🤝', t: 'Mekanik ve organik dayanışma', p: 7,
      s: ['Durkheim’a göre düzen ve dayanışmanın kaynağı **iş bölümü** ve uzmanlaşmadır.',
          '**Mekanik dayanışma**, benzerliğe dayalı basit iş bölümünün olduğu **geleneksel** toplumlarda görülür.',
          'Mekanik dayanışmada **kolektif bilinç** bireysel bilinçten daha güçlüdür.',
          '**Organik dayanışma**, farklılaşmaya dayalı karmaşık iş bölümünün olduğu **modern** toplumlarda görülür.'],
      x: ['Mekanik: Köyde herkes aynı işi yapar. Benzerlik bağlar.', 'Organik: Şehirde herkes farklı işi yapar. Doktor fırıncıya, fırıncı doktora muhtaçtır.'],
      q: 'Farklılaşmaya dayalı karmaşık iş bölümünün olduğu modern toplumlarda hangi dayanışma görülür?', a: 'Organik dayanışma',
      h: 'Mekanik = benzerlik, köy. Organik = farklılık, şehir, organlar gibi.' },
    { id: '2-intihar', e: '🕯️', t: 'Durkheim, intihar ve din', p: 7,
      s: ['Durkheim, modern toplumlarda artan **intihar** oranlarıyla ilgilendi.',
          'Ona göre bunun en önemli nedeni **kolektif bilincin zayıflamasıdır**.',
          'Kolektif bilinç, bireyselleşme ve farklılaşma yüzünden zayıflar.',
          'Durkheim’a göre **din**, toplumsal dayanışma üreten en önemli olgulardan biridir.'],
      q: 'Durkheim’a göre modern toplumlarda intiharın artmasının en önemli nedeni nedir?', a: 'Kolektif bilincin zayıflaması',
      h: 'Bağ gevşer, intihar artar. Din bağı güçlendirir.' },
    { id: '2-weber', e: '🎓', t: 'Max Weber ve toplumsal eylem', p: 8,
      s: ['**Max Weber** pozitivizme **eleştirel** bakar. Yaşamı: 1864-1920.',
          'Sosyolojinin merkezine **toplumsal eylemi** ve etkileşimi koyar.',
          'Doğa bilimlerinin yöntemlerinin sosyolojide kullanılmasına **karşı çıkar**.',
          'Ona göre insan, başkalarını hesaba katarak hareket eden **kültürel** bir varlıktır.',
          'Bu yüzden önce eylemin taşıdığı **anlam** anlaşılmalıdır.'],
      q: 'Weber sosyolojinin merkezine neyi koyar?', a: 'Toplumsal eylemi ve etkileşimi',
      h: 'Weber: “Ne yaptın?” değil, “Neden ve ne anlamla yaptın?”' },
    { id: '2-weberMarx', e: '🔀', t: 'Weber’in çoğulcu yaklaşımı', p: 8,
      s: ['Weber, Marx’ın görüşlerinin önemli bir bölümüne de karşı çıkar.',
          'Marx ekonomiye ve **sınıf çatışmasına** öncelik verir. Weber bunu eleştirir.',
          'Weber’e göre değişmede ekonomik olan ve olmayan **pek çok faktör** birlikte rol oynar.',
          'Bu yaklaşıma **çoğulcu**, yani **plüralist** yaklaşım denir.'],
      q: 'Weber’in toplumsal değişmede pek çok faktörün birlikte rol oynadığını savunan yaklaşımına ne denir?', a: 'Çoğulcu, yani plüralist yaklaşım',
      h: 'Marx: tek neden ekonomi. Weber: çok neden, çoğulcu.' },
    { id: '2-burokrasi', e: '🗄️', t: 'Din, kapitalizm ve bürokrasi', p: 8,
      s: ['Birçok kişi dinin toplumsal değişmeyi **engellediğini** düşünüyordu.',
          'Weber ise **endüstriyel kapitalizmin** gelişmesinde dinsel düşüncelerin önemli rol oynadığını söyledi.',
          'Bu görüş yoğun tartışmalara yol açtı.',
          'Weber’in **ideal tipleri**, özellikle **bürokrasi** tipi, modern örgütleri anlamaya büyük katkı sağladı.'],
      q: 'Weber’in geliştirdiği ideal tiplerden hangisi modern örgütsel yapının anlaşılmasına önemli katkı sağlamıştır?', a: 'Bürokrasi tipi',
      h: 'Weber: din kapitalizmi yeşertti, bürokrasi örgütü anlattı.' },
    { id: '2-tonnies', e: '🇩🇪', t: 'Tönnies ve Simmel', p: 8,
      s: ['**Ferdinand Tönnies** ve **Georg Simmel** de Alman sosyolojisi geleneğindendir.',
          'Weber kadar etkili olmadılar.',
          'Bireyler arasındaki **etkileşime** odaklandılar.',
          '**Hümanist** ve **pozitivizm karşıtı** bir yaklaşım benimsediler.'],
      x: ['Tönnies: 1855-1936', 'Simmel: 1858-1918'],
      q: 'Tönnies ve Simmel nasıl bir sosyolojik yaklaşım benimsemiştir?', a: 'Hümanist ve anti-pozitivist',
      h: 'Weber’in iki Alman arkadaşı: etkileşim ve insan odaklı.' }
  ],
  timeline: [
    [1332, '1332', 'İbni Haldun doğdu'],
    [1760, '1760', 'Saint Simon doğdu'],
    [1789, '1789', 'Auguste Comte doğdu'],
    [1818, '1818', 'Karl Marx doğdu'],
    [1820, '1820', 'Herbert Spencer doğdu'],
    [1858, '1858', 'Emile Durkheim doğdu'],
    [1864, '1864', 'Max Weber doğdu']
  ],
  pairs: [
    ['İbni Haldun', 'Ümran bilimi'], ['Saint Simon', 'Endüstri toplumu kavramı'], ['Comte', 'Üç hal yasası'], ['Spencer', 'Organizmacı model'],
    ['Marx', 'Tarihsel materyalizm'], ['Durkheim', 'Mekanik ve organik dayanışma'], ['Weber', 'Toplumsal eylem'], ['Alt yapı', 'Ekonomik yapı'],
    ['Pozitif aşama', 'Gözlem ve deney'], ['Weber’in ideal tipi', 'Bürokrasi']
  ]
};

export const rows = `
2|3|Giriş|Toplumsal yaşamın bağımsız bir akademik disiplin olarak ele alınması hangi yüzyıla dayanır?|19. yüzyıl|14. yüzyıl|17. yüzyıl|21. yüzyıl|Bu ele alış 19. yüzyıla dayanır.
2|3|İbni Haldun|Ünitede sosyolojinin öncüsü ve kurucusu olarak gösterilen düşünür kimdir?|İbni Haldun|Saint Simon|Spencer|Tönnies|Ünitede sosyolojinin onun düşünce sistemiyle başladığı söylenir.
2|3|İbni Haldun|İbni Haldun’un 14. yüzyılda yazdığı eser hangisidir?|Mukaddime|Kapital|Toplumsal İş Bölümü|Pozitif Felsefe|İbni Haldun Mukaddime’yi yazmıştır.
2|3|İbni Haldun|İbni Haldun nerede doğmuştur?|Tunus|Paris|Londra|Berlin|1332 Tunus doğumludur.
2|3|İbni Haldun|İbni Haldun’un icadı olan bilim hangisidir?|Ümran bilimi|Sosyal fizik|Pozitivizm|Tarihsel materyalizm|Ümran bilimi onun icadıdır.
2|3|İbni Haldun|İbni Haldun’un düşüncesinde ne önemlidir?|Deneyim ve gözlem|Mitoloji|Kehanet|Rüyalar|Onun düşüncesinde deneyim ve gözlemler önemlidir.
2|3|İbni Haldun|İbni Haldun toplumun gerçeğini hangi alanla açıklamıştır?|Tarihsel alanla|Biyolojik alanla|Astronomiyle|Kimyayla|Toplumun gerçeğini tarihsel alanla açıklamış, tarihi sosyolojiyle iç içe ele almıştır.
2|4|Saint Simon|“Endüstri toplumu” kavramını ilk ortaya atan sosyolog kimdir?|Saint Simon|Comte|Marx|Weber|Endüstri toplumu kavramını ilk ortaya atan Saint Simon’dur.
2|4|Saint Simon|Saint Simon kiminle yaklaşık yedi yıl birlikte çalışmıştır?|Auguste Comte|Karl Marx|Max Weber|Spencer|Simon ile Comte yaklaşık yedi yıl birlikte çalışmıştır.
2|4|Saint Simon|Durkheim pozitivizmin ve sosyolojinin kurucusu olarak kimi görür?|Saint Simon|Comte|Spencer|Weber|Durkheim, Comte’tan çok Saint Simon’u kurucu olarak görür.
2|4|Saint Simon|Saint Simon’a göre toplumlar hangi yönde gelişir?|Feodal toplumdan sanayi toplumuna|Sanayiden feodale|Kentten köye|Modernden geleneksele|Simon’a göre gelişme feodalden sanayi toplumuna doğrudur.
2|4|Saint Simon|Saint Simon’un toplumsal sorunları aşacağını düşündüğü bilimin adı nedir?|Sosyal fizik|Ümran|Teoloji|Metafizik|Simon bu pozitif bilime sosyal fizik adını vermiştir.
2|4|Saint Simon|Saint Simon hangi iki nitelemeyle anılır?|İlk sosyolog ve ilk sosyalist|İlk tarihçi ve ilk filozof|İlk ekonomist ve ilk hukukçu|İlk biyolog ve ilk kimyager|Bu nedenle ilk sosyolog, ilk sosyalist olarak nitelendirilir.
2|4|Comte|Sosyoloji kavramını icat eden ve pozitivist geleneği kuran düşünür kimdir?|Auguste Comte|Saint Simon|Spencer|Durkheim|Comte sosyoloji kavramını icat etmiş ve pozitivist geleneği kurmuştur.
2|5|Comte|Comte’a göre toplumsal dünyadaki yasalar nasıl keşfedilebilir?|Doğa bilimsel yöntemlerle|Kehanetle|Rüyalarla|Dinsel metinlerle|Comte bu yasaların doğa bilimsel yöntemlerle keşfedilebileceğini savunur.
2|5|Comte|Comte’un evrim teorisinin adı nedir?|Üç hal yasası|Doğal seleksiyon|Diyalektik|Ümran|Comte’un evrim teorisi üç hal yasası olarak bilinir.
2|5|Comte|Olayların doğaüstü güçlerle açıklandığı aşama hangisidir?|Teolojik aşama|Metafizik aşama|Pozitif aşama|Endüstriyel aşama|Teolojik aşamada olaylar doğaüstü güçlerle açıklanır.
2|5|Comte|Teolojik aşamanın üç dönemi hangileridir?|Fetişizm, çoktanrıcılık, tektanrıcılık|Feodalizm, kapitalizm, sosyalizm|Avcılık, tarım, sanayi|Teoloji, metafizik, pozitif|Teolojik aşama fetişizm, çoktanrıcılık ve tektanrıcılıktan oluşur.
2|5|Comte|Soyut kavramların ve özlerin egemen olduğu aşama hangisidir?|Metafizik aşama|Teolojik aşama|Pozitif aşama|Fetişist aşama|Metafizik aşamada soyut kavramlar egemendir.
2|5|Comte|Gözlem ve deneyle yasaların arandığı aşama hangisidir?|Pozitif aşama|Teolojik aşama|Metafizik aşama|Çoktanrıcı aşama|Pozitif aşamada gözlem ve deney yöntemleri kullanılır.
2|5|Comte|Comte’a göre pozitif aşamaya en son giren bilim hangisidir?|Sosyoloji|Matematik|Fizik|Astronomi|Comte sosyolojiyi pozitif aşamaya en son giren bilim olarak görür.
2|5|Spencer|Comte’un pozitivizmini İngiltere’de geliştiren düşünür kimdir?|Herbert Spencer|Karl Marx|Max Weber|Georg Simmel|Comte’un pozitivizmini İngiltere’de Spencer geliştirmiştir.
2|5|Spencer|Spencer nasıl bir toplum modeli benimser?|Organizmacı|Çatışmacı|Sembolik|Bürokratik|Spencer organizmacı bir toplum modeli benimser.
2|5|Spencer|Spencer’ın toplumsal gelişme teorisi kimin teorisine benzer?|Darwin’in evrim teorisine|Marx’ın sınıf teorisine|Weber’in eylem teorisine|Haldun’un ümran bilimine|Spencer, Darwin’in evrim teorisine benzeyen bir teori geliştirir.
2|5|Spencer|Spencer’a göre toplumsal değişme hangi yöndedir?|Basit homojenden karmaşık heterojene|Karmaşıktan basite|Heterojenden homojene|Kentten köye|Değişme basit homojen toplumlardan karmaşık heterojen toplumlara doğrudur.
2|6|Klasik|Aşağıdakilerden hangisi klasik dönem sosyolojinin üç büyük düşünüründen biri değildir?|Herbert Spencer|Karl Marx|Emile Durkheim|Max Weber|Klasik dönemin üç büyük düşünürü Marx, Durkheim ve Weber’dir.
2|6|Marx|Marx tarafından geliştirilen teori hangisidir?|Tarihsel materyalizm|Pozitivizm|Organizmacılık|Sembolik etkileşim|Marx’ın teorisi tarihsel materyalizm olarak bilinir.
2|6|Marx|Marx’a göre insanların bilincini ne belirler?|Toplumsal varlıkları|Rüyaları|Dinleri|Genleri|Marx’a göre toplumsal varlık bilinci belirler.
2|6|Marx|Marx’ın üretim sürecinde insanlar arasında gelişen ilişkilere verdiği ad nedir?|Üretim ilişkileri|Toplumsal olgu|İdeal tip|Kolektif bilinç|Marx bunlara üretim ilişkileri adını verir.
2|6|Marx|Marx’a göre alt yapı neden oluşur?|Ekonomik yapıdan|Dinden|Hukuktan|Aileden|Alt yapı ekonomik yapıdır.
2|6|Marx|Aşağıdakilerden hangisi Marx’a göre üst yapıda yer almaz?|Ekonomik yapı|Hukuk|Din|Siyaset|Üst yapı hukuk, siyaset, din, aile ve ideolojilerden oluşur.
2|6|Marx|Marx’a göre bireylerin gerçekliğin asıl doğası hakkında sahip olduğu çarpıtılmış bilince ne denir?|Yanlış bilinç|Kolektif bilinç|Pozitif bilinç|Sınıf bilinci|Marx bireylerin yanlış bilince sahip olduğunu düşünür.
2|6|Marx|Marx’ta toplumsal değişme nasıl bir süreç izler?|Diyalektik|Durağan|Döngüsel|Rastlantısal|Marx’ta toplumsal değişme diyalektik bir süreçtir.
2|7|Durkheim|Durkheim toplumu neye benzetir?|Biyolojik bir organizmaya|Bir makineye|Bir tiyatroya|Bir pazara|Durkheim toplumu farklı işlevler üstlenmiş parçalardan oluşan bir organizmaya benzetir.
2|7|Durkheim|Durkheim sosyolojinin çalışma nesnesi olarak neyi tanımlar?|Toplumsal olguları|Bireysel duyguları|Doğa olaylarını|Rüyaları|Durkheim toplumsal olguları sosyolojinin çalışma nesnesi olarak tanımlar.
2|7|Durkheim|Durkheim’a göre toplumsal olgular nasıl ele alınmalıdır?|Nesneler gibi|Duygular gibi|Hayaller gibi|Masallar gibi|Toplumsal olgular fiziksel nesneler gibi ele alınmalıdır.
2|7|Durkheim|Durkheim’a göre toplumda düzen ve dayanışmanın kaynağı nedir?|İş bölümü ve uzmanlaşma|Savaş|Göç|Teknoloji|Düzen ve dayanışmanın kaynağı iş bölümü ve uzmanlaşmadır.
2|7|Durkheim|Benzeşmeye dayalı basit iş bölümünün olduğu geleneksel toplumlarda hangi dayanışma görülür?|Mekanik dayanışma|Organik dayanışma|Bürokratik dayanışma|Sınıfsal dayanışma|Geleneksel toplumlarda mekanik dayanışma görülür.
2|7|Durkheim|Farklılaşmaya dayalı karmaşık iş bölümünün olduğu modern toplumlarda hangi dayanışma görülür?|Organik dayanışma|Mekanik dayanışma|Teolojik dayanışma|Feodal dayanışma|Modern toplumlarda organik dayanışma görülür.
2|7|Durkheim|Durkheim’a göre modern toplumda intiharın artmasının en önemli nedeni nedir?|Kolektif bilincin zayıflaması|Nüfusun azalması|Teknolojinin gelişmesi|Ücretlerin düşmesi|Kolektif bilincin zayıflaması en önemli nedendir.
2|7|Durkheim|Durkheim’a göre toplumsal dayanışma üreten en önemli olgulardan biri hangisidir?|Din|Moda|Spor|Ticaret|Durkheim’a göre din dayanışma üreten en önemli olgulardandır.
2|8|Weber|Weber sosyolojinin merkezine neyi koyar?|Toplumsal eylemi|Toplumsal olguyu|Üretim ilişkilerini|Doğal seleksiyonu|Weber sosyolojinin merkezine toplumsal eylem ve etkileşimi koyar.
2|8|Weber|Weber’in pozitivizme bakışı nasıldır?|Eleştireldir|Tamamen destekleyicidir|İlgisizdir|Kurucusudur|Weber pozitivizme eleştirel bakar.
2|8|Weber|Weber’in toplumsal değişmede birçok faktörün rol oynadığını savunan yaklaşımı nedir?|Çoğulcu, yani plüralist|Tekçi|Ekonomik belirlenimci|Biyolojik|Weber çoğulcu, yani plüralist bir yaklaşım benimser.
2|8|Weber|Weber’e göre endüstriyel kapitalizmin gelişmesinde ne önemli rol oynamıştır?|Dinsel düşünceler|Avrupa’nın iklim koşulları|Yalnız nüfusun bölgelere göre dağılışı|Sadece savaş maliyetlerinin yükselmesi|Weber kapitalizmin gelişmesinde dinsel düşüncelerin önemli rol oynadığını öne sürer.|Tek başına devletlerin dış ticaret düzenlemeleri
2|8|Weber|Weber’in ideal tiplerinden hangisi modern örgütlerin anlaşılmasına önemli katkı sağlamıştır?|Bürokrasi tipi|Mekanik dayanışma|Üç hal yasası|Ümran|Bürokrasi tipi modern örgütsel yapının anlaşılmasına katkı sağlamıştır.
2|8|Alman sosyolojisi|Tönnies ve Simmel nasıl bir yaklaşım benimsemiştir?|Hümanist ve anti-pozitivist|Pozitivist ve evrimci|Organizmacı|Çatışmacı ve materyalist|Tönnies ve Simmel hümanist ve anti-pozitivist bir yaklaşım benimsemiştir.
`;
