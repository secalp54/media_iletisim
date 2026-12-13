// Ünite 4 · Modern Sosyolojinin Gelişimi. Kaynak: sosyoloji/pdf/mi105_unite4.pdf ("p" = PDF sayfası).

export const unit = {
  n: 4,
  title: 'Modern Sosyolojinin Gelişimi',
  short: 'Sosyolojik yaklaşımlar',
  color: '#3D5A99',
  e: '🧭',
  cards: [
    { id: '4-yaklasim', e: '🧭', t: 'Modern sosyolojinin yaklaşımları', p: 3,
      s: ['Modern sosyoloji, **Marx, Weber ve Durkheim**’ın teorileri üzerinde şekillendi.',
          'Bu teoriler **20. yüzyılın** daha karmaşık toplumlarını inceler.',
          'Bu yüzden klasik teorilerden **daha karmaşık** analizler sunar.'],
      x: ['Üç ana yaklaşım:', '1. **İşlevselcilik**', '2. Marxizm ve **çatışma** teorisi', '3. Sembolik etkileşimcilik', 'Ayrıca: feminist ve postmodern yaklaşımlar'],
      q: 'Modern sosyolojiyi temellendiren üç ana yaklaşım hangileridir?', a: 'İşlevselcilik, Marxizm ve çatışma teorisi, sembolik etkileşimcilik',
      h: 'İÇS: İşlev, Çatışma, Sembol.' },
    { id: '4-islev', e: '🫀', t: 'İşlevselcilik nedir?', p: 3,
      s: ['**İşlevselcilik** ilk olarak 19. yüzyılda **Durkheim**’ın çalışmalarında şekillendi.',
          'Temel fikri **biyolojiden** gelir.',
          'Vücuttaki organlar gibi toplumun parçaları da **birbiriyle ilişkilidir**.',
          'Her parça sistemin işleyişine **katkı** verir.',
          'Toplum, kendini koruyan ve **dengede** kalmaya çalışan bir sistemdir.'],
      x: ['Örnek: Kalp kanı pompalar, akciğer oksijen verir. Biri bozulursa tüm vücut etkilenir.', 'Toplumda da aile, okul, ekonomi birbirine bağlıdır.'],
      q: 'İşlevselciliğin temel düşüncesi hangi bilimden çıkmıştır?', a: 'Biyolojiden',
      h: 'İşlevselcilik = toplum bir vücuttur.' },
    { id: '4-islevtarih', e: '📈', t: 'İşlevselciliğin yükselişi ve düşüşü', p: 3,
      s: ['20. yüzyılda önce sosyal antropolojide **Radcliffe-Brown** ve **Malinowski** geliştirdi.',
          'Sonra Amerikan sosyolojisinde **Talcott Parsons** ve **Robert K. Merton** geliştirdi.',
          '**1940-1950** arasında sosyolojide **egemen** yaklaşımdı.',
          '**1960**’tan bu yana popülerliğini kaybetti.'],
      x: ['Düşüş nedenleri: ciddi eleştiriler, diğer yaklaşımların rekabeti, modadaki değişimler'],
      q: 'İşlevselcilik hangi yıllar arasında sosyolojide egemen yaklaşımdı?', a: '1940-1950 arasında',
      h: '1940’larda zirve, 1960’tan sonra düşüş.' },
    { id: '4-duzen', e: '⚖️', t: 'İşlevselcilik: düzen ve değerler', p: 4,
      s: ['İşlevselciler daha çok **düzen**, denge, uyum ve **istikrara** ilgi duyar.',
          'Onlara göre düzen, toplumun paylaştığı **merkezi bir değerler sisteminden** gelir.',
          'İşlevselcilik **eleştirildi**. Çünkü toplumu çatışmasız ve kusursuz uyumlu gösterdi.',
          'İşlevselcilik bireyselciliği ve aykırı davranışı **olumsuz** görür.'],
      q: 'İşlevselcilik neden eleştirilmiştir?', a: 'Toplumu çatışmanın neredeyse hiç olmadığı uyumlu bir sistem gibi sunduğu için',
      h: 'İşlevselcilik pembe gözlük takar: her şey uyumlu.' },
    { id: '4-parsons', e: '4️⃣', t: 'Parsons: dört işlevsel ön gereklilik', p: 5,
      s: ['**Talcott Parsons**, toplumun hayatta kalması için gereken ihtiyaçları sınıflandırdı.',
          'Bunlara **işlevsel ön gereklilikler** denir.',
          'Parsons bunları **dört** başlıkta topladı.',
          'Parsons büyük ölçekli, yani **makro-boy** bir teori kurdu.'],
      x: ['1. **Adaptasyon**, yani uyum', '2. Hedefe ulaşma', '3. **Bütünleşme**', '4. Gizilgüç'],
      q: 'Parsons’a göre aşağıdakilerden hangisi dört işlevsel ön gereklilikten biridir?', a: 'Adaptasyon',
      h: 'AHBG: Adaptasyon, Hedef, Bütünleşme, Gizilgüç.' },
    { id: '4-merton', e: '🔀', t: 'Merton: açık ve gizil işlev', p: 4,
      s: ['**Robert K. Merton**, **orta-boy** bir teori geliştirmek istedi.',
          'Merton’a göre toplum her zaman **işlevsel bir bütünlük** içinde işlemez.',
          'Bir öğenin olumlu işlevi kadar **bozuk**, yani olumsuz işlevi de olabilir.',
          '**Açık işlev**, bilinen ve amaçlanan işlevdir.',
          '**Gizil işlev**, bilinmeyen ve amaçlanmayan işlevdir.'],
      x: ['Bozuk işlev örneği: Din birlik yaratır. Ama din savaşlarıyla bölünme de yaratabilir.', 'Yağmur duası örneği:', 'Açık işlev: yağmurun yağmasını sağlamak', 'Gizil işlev: grup üyeleri arasında **dayanışma** yaratmak'],
      q: 'Yağmur duasının grup üyeleri arasında dayanışma yaratması Merton’a göre hangi işleve örnektir?', a: 'Gizil işleve',
      h: 'Açık = görünen amaç. Gizil = gizli yan etki.' },
    { id: '4-disfonksiyon', e: '⚠️', t: 'Disfonksiyon ve sapma', p: 5,
      s: ['**Disfonksiyon**, işlevsiz ya da olumsuz işlevli öğe demektir.',
          'Merton’a göre sistemin tüm parçalarının bütünleşmesi **asla kusursuz** olmaz.',
          'Değişen değerler arasındaki **çatışmalar** işlevsiz sonuçlar doğurabilir.',
          '**Sapma**, gerginlik ve gerilmeler dengeyi bozan işlevsiz öğelerdir.'],
      q: 'İşlevsiz ya da olumsuz işlevli öğelere ne denir?', a: 'Disfonksiyon',
      h: 'Dis = bozuk. Disfonksiyon = bozuk işlev.' },
    { id: '4-marx', e: '✊', t: 'Marxizm: eski ve yeni', p: 5,
      s: ['Marxist yaklaşım kendi içinde **birçok** teoriden oluşur.',
          '**Geleneksel Marxistler**, Marx’ın orijinal düşüncelerine sadık kalır.',
          '**Yeni Marxistler**, Marx’tan etkilenir ama bazı noktalarda ondan ayrılır.',
          'Yeni Marxistler, kapitalizmin tasfiye olacağı konusunda o kadar **iyimser değildir**.'],
      q: 'Marx’ın orijinal düşüncelerine sadık kalan Marxistlere ne denir?', a: 'Geleneksel Marxistler',
      h: 'Geleneksel = sadık. Yeni = esnek, farklı.' },
    { id: '4-gramsci', e: '👑', t: 'Gramsci ve hegemonya', p: 6,
      s: ['**Antonio Gramsci** yeni Marxistler arasında önemli bir yer tutar.',
          'Gramsci sadece alt yapının değil, **üst yapıların** da önemli olduğunu söyler.',
          'Özellikle **kültür** ve ideolojiyi vurgular.',
          'Ona göre yönetici sınıf, **hegemonyasını** kültür ve ideoloji yoluyla kurar.'],
      x: ['Hegemonya: Bir grubun zorla değil, rıza ile kurduğu üstünlük'],
      q: 'Gramsci’ye göre yönetici sınıf hegemonyasını hangi yolla kurar?', a: 'Kültürel ve ideolojik kontrolle, yani üst yapılar yoluyla',
      h: 'Gramsci: Patron sadece fabrikayla değil, kültürle de yönetir.' },
    { id: '4-althusser', e: '🏛️', t: 'Althusser: üç toplumsal yapı', p: 6,
      s: ['**Louis Althusser**, yapısalcı Marxizm teorisinin geliştiricisidir.',
          'Ona göre toplumda **üç temel** toplumsal yapı vardır.',
          'Bunlar **ekonomik, siyasal ve ideolojik** yapılardır.',
          'Althusser’e göre bu üç yapının her biri **görece bağımsızdır**.'],
      q: 'Althusser’e göre toplumdaki üç temel toplumsal yapı hangileridir?', a: 'Ekonomik, siyasal ve ideolojik',
      h: 'Althusser: Ekonomi, Siyaset, İdeoloji. Üçü de kendi ayağı üstünde.' },
    { id: '4-frankfurt', e: '🎬', t: 'Frankfurt Okulu ve eleştirel teori', p: 6,
      s: ['**Eleştirel teori** Frankfurt Okulu’na bağlı olarak **1923**’te ortaya çıktı.',
          '1980’lerde **Jürgen Habermas**’ın katkılarıyla yeni bir alan buldu.',
          'Eleştirel teori **kültür endüstrisini** eleştirir.',
          'Kültür endüstrisi, kültürü kitlesel olarak tüketilen eğlenceye **indirger**.',
          'Bireylerin bilinci **kitle kültürüyle** yönlendirilir. İnsanlar daha az düşünür.'],
      x: ['Frankfurt Okulu’nun isimleri: Max Horkheimer, Erich Fromm, Herbert Marcuse, T. W. Adorno'],
      q: 'Eleştirel teori hangi yıl Frankfurt Okulu’na bağlı olarak ortaya çıktı?', a: '1923',
      h: 'Frankfurt: Kültür bir fabrika olursa, insan düşünmeyi bırakır.' },
    { id: '4-catisma', e: '⚔️', t: 'Çatışma teorisi', p: 6,
      s: ['Çatışmacı sosyologlar toplumu sürekli bir **mücadele alanı** olarak görür.',
          'Çatışmalar **şiddet gerektirmez**.',
          'Sordukları soru: Kim **yarar** sağlıyor, kim acı çekiyor, kim **egemen**?',
          'Çoğu çatışmacıya göre çatışma **kaçınılmaz** ve süreklidir.'],
      x: ['Kadın ve erkek, ebeveyn ve çocuk, köylü ve kentli arasındaki çatışmalarla ilgilenirler.', 'Aile, din, eğitim ve medya gibi kurumları incelerler.'],
      q: 'Çatışmacı sosyologlar toplumu nasıl görür?', a: 'Sürekli bir mücadele alanı olarak',
      h: 'İşlevselcilik = uyum. Çatışma = mücadele.' },
    { id: '4-dahrendorf', e: '🎖️', t: 'Dahrendorf: güç ve otorite', p: 7,
      s: ['Çatışmacı teoriler içinde **Ralf Dahrendorf**’un teorisi önemlidir.',
          'Marx’a göre çatışmanın kaynağı **mülkiyetti**.',
          'Dahrendorf’a göre çatışmanın yeni kaynağı **güç**, yani otoritedir.'],
      q: 'Dahrendorf’a göre kapitalist toplumda çatışmanın yeni kaynağı nedir?', a: 'Güç, yani otorite',
      h: 'Marx: mülk kavgası. Dahrendorf: yetki kavgası.' },
    { id: '4-sembolik', e: '💬', t: 'Sembolik etkileşimcilik', p: 7,
      s: ['**Sembolik etkileşimcilik** sosyal psikolojiye yakın bir yaklaşımdır.',
          'Kurucusu **George Herbert Mead** kabul edilir.',
          'Gündelik yaşamla ilgilenir. Yani **mikro-sosyolojik** bir yaklaşımdır.',
          'Sembolleri, yani **şeylere verdiğimiz anlamları** toplumsal yaşamın temeli sayar.',
          'Bu teoriye göre **sözcükler** en önemli sembollerdir.'],
      x: ['Diğer katkı verenler: C. H. Cooley, W. I. Thomas, Herbert Blumer', 'Semboller: sözcükler, nesneler, jestler, mimikler'],
      q: 'Sembolik etkileşimciliğin kurucusu olarak kim kabul edilir?', a: 'George Herbert Mead',
      h: 'Sembolik = anlam. Mead = kurucu.' },
    { id: '4-anlamli', e: '👨‍👩‍👧', t: 'Anlamlı ötekiler', p: 7,
      s: ['Yedi yaşına kadar ortalama bir çocuk **8000 sözcüğe** hâkim olur.',
          'Çocukların ilk öğrendiği sözcükler ebeveyn ve aileyle ilgilidir.',
          'Bu kişilere **anlamlı ötekiler** denir.',
          'Sonra arkadaşlar, okul, iş çevresi ve **liderler** de anlamlı ötekilere katılır.'],
      q: 'Çocuğun ilk öğrendiği sözcüklerle ilgili olan ebeveyn ve aileye ne ad verilir?', a: 'Anlamlı ötekiler',
      h: 'Anlamlı öteki = senin için önemli olan insan.' },
    { id: '4-blumer', e: '🐍', t: 'Blumer’in üç önermesi', p: 8,
      s: ['Sembolik etkileşimciliğe göre anlamlar nesnelerin **içinde değildir**.',
          'Anlamlar **etkileşim** sırasında ortaya çıkar. Bu yüzden **değişebilir**.',
          'Bu yaklaşım bireyi toplumu kuran **aktif** bir özne olarak görür.',
          'Bu açıdan **Weber**’in yaklaşımına yakındır.'],
      x: ['Blumer’in üç önermesi:', '1. İnsanlar şeylere, onların ifade ettiği **anlama** göre tavır alır.', '2. Bu anlamlar başkalarıyla **etkileşimden** çıkar.', '3. Bu anlamlar yorumla **değişir**.', 'Yılan örneği: Biri için iğrenç bir sürüngen, doğa bilimci için doğanın dengesinin bir halkası'],
      q: 'Sembolik etkileşimciliğe göre anlamlar nasıl ortaya çıkar?', a: 'Etkileşim sürecinde',
      h: 'Yılan aynı yılan. Anlamı bakana göre değişir.' },
    { id: '4-feminist', e: '♀️', t: 'Feminist yaklaşım', p: 9,
      s: ['Feminizme göre sosyolojideki tüm teoriler **erkek bakış açısıyla** geliştirildi.',
          'Bu yüzden **kadın bakış açısından** teorilere ihtiyaç vardır.',
          'Feministler en eski eşitsizliği **kadın-erkek eşitsizliği** olarak görür.',
          'Bu eşitsizliği **toplumsal cinsiyet** gibi kavramlarla analiz ederler.',
          'Feministlere göre **pozitivizm**, erkek bakış açısıyla uyum içindedir.'],
      x: ['Öncü kadın sosyologlar:', '**Harriet Martineau**: Comte’un eserini İngilizceye çevirdi.', 'Charlotte Perkins Gilman: Kadın ve Ekonomi, 1898. Marksist-feminist yaklaşımın öncüsü.'],
      q: 'Feministlere göre en önemli ve en eski eşitsizlik biçimi hangisidir?', a: 'Kadınlar ile erkekler arasındaki eşitsizlik',
      h: 'Feminizm: Sosyolojiyi bir de kadının gözünden yaz.' },
    { id: '4-postmodern', e: '🌀', t: 'Postmodern yaklaşım', p: 9,
      s: ['**Postmodernizm**, modernizme **karşıt** olarak gelişti.',
          'Modernizm 18. yüzyılda **Aydınlanma** ile doğdu. Bilime ve ilerlemeye inanır.',
          'Postmodernistlere göre **akılcı düşünceye** dayalı bilim anlayışı **iflas etti**.',
          'Onlara göre **tüm tasvirler eşit** derecede geçerlidir.',
          'Araştırma sonuçlarının **tarafsız** sunulmasını reddederler.'],
      x: ['Postmodernizm sadece sosyolojide değil sanat, müzik, edebiyat ve kültürde de etkilidir.', 'Araştırmacının açıklaması sıradan bir kişininkinden ne üstün ne de aşağıdır.'],
      q: 'Postmodernizm hangi düşünce akımına karşıt olarak gelişmiştir?', a: 'Modernizme',
      h: 'Modern = bilim kurtarır. Postmodern = hayır, kurtarmaz.' }
  ],
  pairs: [
    ['İşlevselcilik', 'Toplum bir vücut'], ['Parsons', 'Dört işlevsel ön gereklilik'], ['Merton', 'Açık ve gizil işlev'], ['Gramsci', 'Hegemonya'],
    ['Althusser', 'Yapısalcı Marxizm'], ['Dahrendorf', 'Güç, otorite'], ['Mead', 'Sembolik etkileşimcilik'], ['Frankfurt Okulu', 'Kültür endüstrisi'],
    ['Feminizm', 'Toplumsal cinsiyet'], ['Postmodernizm', 'Modernizme karşıt']
  ]
};

export const rows = `
4|3|Yaklaşımlar|Modern sosyolojideki teoriler hangi düşünürlerin teorileri üzerinde şekillendi?|Marx, Weber ve Durkheim|Comte, Spencer ve Simon|Mead, Blumer ve Cooley|Gramsci, Althusser ve Habermas|Modern teoriler klasik sosyolojinin mimarları Marx, Weber ve Durkheim üzerine kuruldu.
4|3|Yaklaşımlar|Aşağıdakilerden hangisi modern sosyolojinin üç ana yaklaşımından biri değildir?|Pozitivist üç hal yasası|İşlevselcilik|Çatışma teorisi|Sembolik etkileşimcilik|Üç ana yaklaşım işlevselcilik, Marxizm ve çatışma teorisi, sembolik etkileşimciliktir.
4|3|İşlevselcilik|İşlevselcilik ilk olarak kimin çalışmalarında şekillendi?|Durkheim|Marx|Mead|Gramsci|İşlevselcilik 19. yüzyılda Durkheim’ın çalışmalarında şekillendi.
4|3|İşlevselcilik|İşlevselciliğin temel noktası hangi bilimden çıkmıştır?|Biyoloji|Fizik|Kimya|Astronomi|Temel nokta biyolojiden çıkmıştır.
4|3|İşlevselcilik|Sosyal antropolojide işlevselciliği geliştiren isimler kimlerdir?|Radcliffe-Brown ve Malinowski|Parsons ve Merton|Gramsci ve Althusser|Mead ve Blumer|Sosyal antropolojide Radcliffe-Brown ve Malinowski geliştirdi.
4|3|İşlevselcilik|Amerikan sosyolojisinde işlevselciliği geliştiren isimler kimlerdir?|Talcott Parsons ve Robert K. Merton|Marx ve Engels|Horkheimer ve Adorno|Cooley ve Thomas|Amerikan sosyolojisinde Parsons ve Merton geliştirdi.
4|3|İşlevselcilik|İşlevselcilik hangi yıllarda sosyolojide egemen yaklaşımdı?|1940-1950|1890-1900|1970-1980|2000-2010|1940-1950 arasında egemen yaklaşımdı.
4|3|İşlevselcilik|İşlevselcilik hangi tarihten bu yana popülerliğini kaybetmiştir?|1960|1920|1990|1940|İşlevselcilik 1960’tan bu yana popülerliğini kaybetmiştir.
4|4|İşlevselcilik|İşlevselci sosyologlar daha çok hangi öğelere ilgi duyar?|Düzen, denge ve uyum|Çatışma ve mücadele|Semboller ve anlamlar|Kadın-erkek eşitsizliği|İşlevselciler düzen, denge, uyum ve istikrarla ilgilenir.
4|4|İşlevselcilik|İşlevselciliğe göre toplumdaki düzen nereden kaynaklanır?|Merkezi bir değerler sisteminden|Sınıf çatışmasından|Bireysel çıkarlardan|Savaşlardan|Düzen, toplumun paylaştığı merkezi değerler sisteminden gelir.
4|4|Merton|Orta-boy bir teori geliştirmeyi amaçlayan düşünür kimdir?|Robert K. Merton|Talcott Parsons|Durkheim|Marx|Merton orta-boy teori geliştirmeyi amaçladı.
4|4|Merton|Merton’a göre bir öğenin bireylerce bilinmeyen ve amaçlanmayan işlevine ne denir?|Gizil işlev|Açık işlev|Disfonksiyon|Adaptasyon|Bilinmeyen ve amaçlanmayan işlev gizil işlevdir.
4|4|Merton|Yağmur duasının yağmur yağdırmayı amaçlaması hangi işleve örnektir?|Açık işlev|Gizil işlev|Bozuk işlev|Hiçbiri|Bilinen ve amaçlanan işlev açık işlevdir.
4|4|Merton|Dinin din savaşlarıyla bölünme yaratması Merton’a göre neye örnektir?|Bozuk, yani olumsuz işleve|Açık işleve|Gizil işleve|Adaptasyona|Bir öğenin olumlu işlevi kadar bozuk işlevi de olabilir.
4|5|Parsons|Parsons işlevsel ön gereklilikleri kaç başlıkta toplamıştır?|Dört|Üç|Beş|Yedi|Parsons bunları dört başlıkta topladı.
4|5|Parsons|Aşağıdakilerden hangisi Parsons’un işlevsel ön gerekliliklerinden biri değildir?|Sınıf çatışması|Adaptasyon|Hedefe ulaşma|Bütünleşme|Dört gereklilik adaptasyon, hedefe ulaşma, bütünleşme ve gizilgüçtür.
4|5|Disfonksiyon|İşlevsiz ya da olumsuz işlevli öğelere ne denir?|Disfonksiyon|Adaptasyon|Hegemonya|Sembol|Bunlara disfonksiyon denir.
4|5|İşlevselcilik|İşlevselci yaklaşım bireyselciliği ve aykırı davranışları nasıl niteler?|Olumsuz|Olumlu|Tarafsız|Zorunlu|İşlevselcilik bunları toplumsal sistem açısından olumsuz görür.
4|5|Marxizm|Marx’ın orijinal düşüncelerine sadık kalan teorilere ne denir?|Geleneksel Marxist teoriler|Yeni Marxist teoriler|İşlevselci teoriler|Postmodern teoriler|Bunlar geleneksel Marxist teorilerdir.
4|6|Gramsci|Toplum analizinde üst yapıların, özellikle kültür ve ideolojinin önemini vurgulayan yeni Marxist kimdir?|Antonio Gramsci|Ralf Dahrendorf|Talcott Parsons|George Herbert Mead|Gramsci üst yapıların önemini vurgular.
4|6|Gramsci|Gramsci’ye göre yönetici sınıf yönetilenler üzerinde neyi kurar?|Hegemonya|Demokrasi|Anarşi|Eşitlik|Yönetici sınıf kültürel ve ideolojik kontrolle hegemonya kurar.
4|6|Althusser|Yapısalcı Marxizmin geliştiricisi kimdir?|Louis Althusser|Antonio Gramsci|Max Weber|Erich Fromm|Yapısalcı Marxizmin geliştiricisi Louis Althusser’dir.
4|6|Althusser|Althusser’e göre toplumdaki üç temel yapı hangileridir?|Ekonomik, siyasal ve ideolojik|Aile, okul ve din|Köy, kasaba ve kent|Teolojik, metafizik ve pozitif|Althusser ekonomik, siyasal ve ideolojik yapılardan söz eder.
4|6|Frankfurt|Eleştirel teori hangi okula bağlıdır?|Frankfurt Okulu|Chicago Okulu|Viyana Okulu|Paris Okulu|Eleştirel teori Frankfurt Okulu’na bağlıdır.
4|6|Frankfurt|Eleştirel teori hangi yıl ortaya çıkmıştır?|1923|1898|1950|1980|Eleştirel teori 1923’te ortaya çıktı.
4|6|Frankfurt|Eleştirel teoriye 1980’lerde katkı veren düşünür kimdir?|Jürgen Habermas|Antonio Gramsci|Talcott Parsons|Herbert Blumer|Habermas’ın katkılarıyla eleştirel teori 1980’lerde yeni bir alan buldu.
4|6|Frankfurt|Eleştirel teorinin kapitalizmde kültürü kitlesel eğlenceye indirgeyen yapıya verdiği ad nedir?|Kültür endüstrisi|Hegemonya|Anlamlı öteki|Disfonksiyon|Eleştirel teori kültür endüstrisini eleştirir.
4|6|Çatışma|Çatışmacı sosyologlar toplumsal dünyayı nasıl görür?|Sürekli bir mücadele alanı|Kusursuz bir uyum|Biyolojik bir organizma|Sembollerden oluşan bir oyun|Çatışmacılar toplumu sürekli bir mücadele alanı olarak görür.
4|6|Çatışma|Çatışmacı teoriye göre çatışmalar şiddet gerektirir mi?|Hayır, gerektirmez|Evet, ancak bütün taraflar birbirine denkse|Evet, ancak toplumda yazılı hukuk varsa|Evet, çatışma şiddet ortaya çıkmadıkça toplumsal sayılamaz|Çatışmalar şiddet gerektirmez.|Hayır, ama yalnızca tek bir kişi söz konusuysa
4|7|Çatışma|Çatışmacı teorilerin çoğuna göre çatışma nasıldır?|Kaçınılmaz ve süreklidir|Kısa süre sonra biter|Hiç yoktur|Sadece ekonomiktir|Çoğu çatışmacıya göre çatışma kaçınılmaz ve süreklidir.
4|7|Dahrendorf|Dahrendorf’a göre çatışmanın yeni kaynağı nedir?|Güç, yani otorite|Mülkiyet|Din|İklim|Dahrendorf’a göre çatışmanın kaynağı mülkiyetten güce kaymıştır.
4|7|Sembolik|Sembolik etkileşimciliğin kurucusu kim kabul edilir?|George Herbert Mead|Herbert Spencer|Talcott Parsons|Louis Althusser|Kurucu olarak George Herbert Mead kabul edilir.
4|7|Sembolik|Sembolik etkileşimcilik nasıl bir yönelime sahiptir?|Mikro-sosyolojik|Makro-sosyolojik|Biyolojik|Ekonomik|Gündelik yaşamla ilgilendiği için mikro-sosyolojiktir.
4|7|Sembolik|Sembolik etkileşimcilere göre en önemli semboller hangileridir?|Sözcükler|Paralar|Binalar|Bayraklar|Bu teoriye göre sözcükler en önemli sembollerdir.
4|7|Sembolik|Yedi yaşına kadar ortalama bir çocuk kaç sözcüğe hâkim olur?|8000|800|2000|20000|Ortalama bir çocuk yedi yaşına kadar 8000 sözcüğe hâkim olur.
4|7|Sembolik|Çocuğun ilk öğrendiği sözcüklerle ilgili ebeveyn ve aileye ne denir?|Anlamlı ötekiler|Yabancılar|Referans grubu|Kitle|Bunlara anlamlı ötekiler denir.
4|8|Sembolik|Sembolik etkileşimciliğe göre anlamlar nerede ortaya çıkar?|Etkileşim sürecinde|Nesnelerin içinde|Genlerde|Kanunlarda|Anlamlar nesnelerin içinde değil, etkileşimde ortaya çıkar.
4|8|Sembolik|Sembolik etkileşimciliğin üç önermesini kim ortaya koymuştur?|Herbert Blumer|Max Weber|Karl Marx|Emile Durkheim|Üç önerme Blumer’e aittir.
4|8|Sembolik|Sembolik etkileşimcilik hangi düşünürün yaklaşımına daha yakındır?|Weber|Marx|Spencer|Comte|Bu yaklaşım eylemin anlamını yorumlayan Weber’e yakındır.
4|9|Feminizm|Feminizme göre sosyolojideki teoriler hangi bakış açısıyla geliştirilmiştir?|Erkek bakış açısıyla|Kadın bakış açısıyla|Çocuk bakış açısıyla|Tarafsız bakışla|Feministlere göre teoriler erkek bakış açısıyla geliştirilmiştir.
4|9|Feminizm|Feministler kadın-erkek eşitsizliğini hangi kavramla analiz eder?|Toplumsal cinsiyet|Kültür endüstrisi|Hegemonya|Disfonksiyon|Feministler toplumsal cinsiyet kavramını kullanır.
4|9|Feminizm|Comte’un Pozitif Felsefe Dersleri’ni İngilizceye çeviren öncü kadın sosyolog kimdir?|Harriet Martineau|Charlotte Perkins Gilman|Simone de Beauvoir|Virginia Woolf|Bu çeviriyi Harriet Martineau yapmıştır.
4|9|Feminizm|Kadın ve Ekonomi adlı eseriyle Marksist-feminist yaklaşımın öncüsü sayılan kimdir?|Charlotte Perkins Gilman|Harriet Martineau|Rosa Luxemburg|Hannah Arendt|Bu eser Charlotte Perkins Gilman’a aittir.
4|9|Postmodern|Postmodernizm hangi akıma karşıt olarak gelişmiştir?|Modernizm|Feminizm|İşlevselcilik|Marxizm|Postmodernizm modernizme karşıt olarak gelişmiştir.
4|10|Postmodern|Postmodernistlere göre araştırma sonuçları nasıl sunulmalıdır?|Tarafsız sunumu reddederler|Sadece nesnel ve yorumdan arındırılmış sonuçlar verilmeli|Araştırmacının konumunu yok sayan tek geçerli yorum kullanılmalı|Bütün bulgular tarafsız tek bir anlatıya indirgenmeli|Postmodernistler sonuçların tarafsız sunulmasını reddeder.|Yalnız nicel veri sunulup farklı yorumlar dışlanmalı
4|10|Postmodern|Postmodernistlere göre tüm tasvirler nasıldır?|Eşit şekilde geçerlidir|Bilim insanınınki daha üstündür|Hiçbiri geçerli değildir|Sadece istatistiksel olanlar geçerlidir|Postmodernizme göre tüm tasvirler eşit şekilde geçerlidir.
`;
