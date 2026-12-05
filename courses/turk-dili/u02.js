// Ünite 2 · Dillerin Doğuşu. Kaynak: turk-dili/pdf/tdi101_unite2.pdf ("p" = PDF sayfası).
// 4. ve 5. sayfadaki kuramlar PDF’de resim içindedir; buradaki kartlar o resimlerden yazıldı.

export const unit = {
  n: 2,
  title: 'Dillerin Doğuşu',
  short: 'İlk dil nasıl doğdu?',
  color: '#8A4F2F',
  e: '🌅',
  cards: [
    { id: '2-iki', e: '🌳', t: 'İki ana görüş: tek kaynak mı, çok kaynak mı?', p: 4,
      s: ['“İlk dil hangisidir?” sorusuna farklı cevaplar verilmiştir.',
          'Bütün görüşler **iki ana başlıkta** toplanır.',
          '**Monojenist** görüş: bütün diller **tek bir kaynak dilden** çıkmıştır.',
          '**Polijenist** görüş: diller **ayrı ayrı** oluşmuştur.'],
      q: 'Bütün dillerin tek bir kaynak dilden çıktığını savunan görüş hangisidir?', a: 'Monojenist görüş',
      h: 'MONO = tek (monolog: tek kişi konuşur). POLİ = çok (poliklinik: çok bölüm).' },
    { id: '2-yansima', e: '🌊', t: 'Yansıma Kuramı', p: 4,
      s: ['Dil, **doğadaki seslerin yansımalarıyla** ortaya çıkmıştır.',
          'Bu görüş **19. yüzyılın sonlarında** ortaya atılmıştır.',
          'Önce doğadaki sesler taklit edilerek **yansıma kelimeler** oluşmuş, sonra diğer dil ögeleri gelmiştir.',
          '**Eleştiri:** Dillerdeki yansıma kelime sayısı, diğer ögelere göre **çok azdır**; bu yüzden kurama soru işaretiyle bakılır.'],
      q: 'Dilin doğadaki seslerin taklidiyle doğduğunu söyleyen kuram hangisidir?', a: 'Yansıma Kuramı',
      h: 'Şırıl şırıl, hav hav, miyav: doğanın sesi aynada yansır gibi dile geçer. Ama bu kelimeler az → kuram zayıf.' },
    { id: '2-unlem', e: '📢', t: 'Ünlem Kuramı', p: 4,
      s: ['İnsanların çeşitli durumlar karşısında çıkardıkları **ünlemler**, zamanla **sözcüklere** dönüşmüştür.',
          '“Ah!, of!, vay!” gibi sesler, kelimelerin başlangıcı sayılır.',
          '**Eleştiri:** Dillerde ünlem temelli kelime sayısı da yansımalar gibi **azdır**; kurama şüpheyle yaklaşılmalıdır.'],
      q: 'Ünlemlerin zamanla sözcüklere dönüştüğünü savunan kuram hangisidir?', a: 'Ünlem Kuramı',
      h: 'Ünlem = “Ah! Of! Vay!”. Yansıma ve Ünlem aynı dertte: ikisinin de kelimesi az.' },
    { id: '2-is', e: '👷', t: 'İş Kuramı', p: 4,
      s: ['**19. yüzyılın sonlarında** ortaya atılmıştır.',
          'İnsanların **ortak çalışması** dilin oluşumunda etkili olmuştur; ilk sesler ortak çalışmayla oluşmuştur.',
          'Toplu iş yaparken işi kolaylaştırmak için **ritmik sesler** çıkarılır: ağır bir yük kaldırırken “**hey hop**” gibi.',
          'Bu görüşü **Doğan Aksan** aktarır.',
          '**Eleştiri:** Karmaşık dil yapılarının “hey hop” gibi seslerden doğması **pek olası değildir**.'],
      q: 'Dilin, ortak çalışırken çıkarılan ritmik seslerden doğduğunu savunan kuram hangisidir?', a: 'İş Kuramı',
      h: 'İşçiler yük kaldırır: “Hey… hop!” İş Kuramı = imece sesi.' },
    { id: '2-ruh', e: '🧠', t: 'Ruhbilimsel Kuram: Wundt ve Cassirer', p: 5,
      s: ['Alman bilgin **Wilhelm Wundt** ortaya atmıştır.',
          'Wundt, “**söyleyiş**” denen şeyi ağızdaki bir dizi **mimik hareket** olarak düşünür.',
          'Görüşünü geliştiren **Cassirer**, dilin ortaya çıkışını **üç basamakla** açıklar:',
          '1) **Mimik** basamağı, 2) **Benzetme** basamağı, 3) **Sembolik** basamak.',
          'Yani dil, **içgüdüsel hareketlerden ve reflekslerden** doğmuştur.'],
      q: 'Ruhbilimsel Kuram’ı ortaya atan Alman bilgin kimdir?', a: 'Wilhelm Wundt',
      h: 'Wundt = Ruh (psikoloji). Cassirer’in 3 basamağı M-B-S: “Mimikle Başla, Sembolle bitir.”' },
    { id: '2-kultur', e: '🏺', t: 'Kültürel Senaryo', p: 5,
      s: ['İnsan **eşya ürettikçe** bu eşyalara **isim vermeye** ihtiyaç duymuştur.',
          'Başlangıçta **tekerlek** gibi ilkel eşyaların isimlendirilmesi söz konusuydu.',
          'Bugün de **her yeni icat** için aynısı yapılır.'],
      q: 'İnsanın ürettiği eşyalara isim vermesiyle dilin geliştiğini söyleyen görüş hangisidir?', a: 'Kültürel Senaryo',
      h: 'Kültür = üretim. Tekerlek icat ettin → adı lazım. Bugün: telefon, bilgisayar.' },
    { id: '2-biyo', e: '👶', t: 'Biyolojik Senaryo', p: 5,
      s: ['Bu görüşe göre dil, **insanın gelişimine ve evrimine paralel** olarak doğmuş ve gelişmiştir.',
          'İnsan biyolojik olarak geliştikçe dili de gelişmiştir.'],
      q: 'Dilin, insanın evrimine paralel olarak geliştiğini söyleyen görüş hangisidir?', a: 'Biyolojik Senaryo',
      h: 'Biyo = hayat, beden. Bebek büyüdükçe konuşur; insanlık da büyüdükçe konuştu.' },
    { id: '2-hepsi', e: '🧩', t: 'Hiçbiri tek başına doğru değil', p: 5,
      s: ['Kuramların her birinin **kabul edilebilir** ve **eleştirilebilir** yanları vardır.',
          '**Hiçbiri tek başına doğru değildir**; ama **hepsinin birleşimi** dilin doğuşuna dair fikir verir.',
          'Bunların dışında **dinî kitaplara** dayanan görüşler de vardır.',
          'Dinî kitaplar **dünyadaki en eski kitaplar** olduğu için dili anlamada önemlidir.'],
      q: 'Dilin doğuşuyla ilgili kuramlar hakkında ünitenin vardığı sonuç nedir?', a: 'Hiçbiri tek başına doğru değil, birleşimleri fikir verir',
      h: 'Yapboz: tek parça resmi göstermez, parçalar birleşince resim çıkar. Kuramlar = yapboz parçaları.' },
    { id: '2-tevrat', e: '📜', t: 'Tevrat’a göre dilin doğuşu', p: 5,
      s: ['Allah, Adam’ın yalnız kalmasını doğru bulmamış ve **diğer canlıları** yaratmıştır.',
          'Sonra bu canlılara **ad vermesi** için Adam’ı çağırmıştır.',
          'Yani **varlıklara isim veren Hz. Âdem**’dir.',
          'Hz. Âdem kadını görünce **isch** (insan) kelimesinden yapılmış **ischa** kelimesini söylemiştir.',
          'Bu **İbranice** kelimeden **Ayşe** adı doğmuştur.'],
      q: 'Tevrat’a göre varlıklara isim veren kimdir?', a: 'Hz. Âdem',
      h: 'isch → ischa → Ayşe. “İş-iş-Ayşe”: Âdem ilk ismi Ayşe’ye verdi.' },
    { id: '2-incil', e: '✝️', t: 'İncil: Ahd-i Kadim', p: 6,
      s: ['**Hristiyan din bilimciler**, dilin oluşumu konusunda **Tevrat**’ı temel alır.',
          'Tevrat’a **Ahd-i Kadim** derler.',
          'Yani İncil’e dayalı görüş, Tevrat’taki anlatıyla **aynıdır**.'],
      q: 'Hristiyan din bilimcilerin dilin oluşumunda temel aldığı Ahd-i Kadim hangisidir?', a: 'Tevrat',
      h: 'Ahd-i Kadim = Eski Ahit = Tevrat. “Kadim” = eski.' },
    { id: '2-kuran', e: '📖', t: 'Kur’an’a göre dilin doğuşu', p: 6,
      s: ['Kur’an’da “Ve (Allah) **Âdem’e isimlerin tümünü öğretti**.” cümlesi geçer.',
          'Buradan, varlıklara **Allah’ın isim koyduğu** ve Âdem’e öğrettiği düşünülebilir. Ama farklı görüşler vardır:',
          '1) Allah Âdem’e **ihtiyacı kadarını**, sonraki peygamberlere de ihtiyaçları kadarını, **Hz. Muhammed’e hepsini** öğretmiştir.',
          '2) İnsan dili **Allah’ın verdiği ilimle** üretmiştir; başlangıçta gereken kadarını öğreten yine Allah’tır.',
          '3) Varlığa **insanoğlu isim vermiştir**.'],
      q: 'Kur’an’daki ilgili cümleye göre Allah Âdem’e neyi öğretmiştir?', a: 'İsimlerin tümünü',
      h: 'Üç görüş: Allah öğretti (parça parça) → Allah ilim verdi, insan üretti → İnsan koydu. Sıra: Allah, ikisi, İnsan.' },
    { id: '2-ruhlen', e: '❓', t: 'Cevapsız sorular ve Ruhlen', p: 6,
      s: ['Tek bir ana dil varsa: **Hangisiydi? Kimler konuşuyordu? Nerede?** Bu sorular **henüz net cevaplanamamıştır**.',
          '**Polijenist görüş** de bu sorulara cevap verememektedir.',
          'Sebep: dilin “**temeli bilinmeyen dönemlerde atılmış**” bir yapı olması.',
          '**Merritt Ruhlen**’e göre Avrupalı bilginlerin tek kaynak dile itirazının arkasında **şoven bir kendini beğenmişlik** vardır.',
          'Bu tutum **Hint-Avrupa** ile diğer aileler arasında bağlantı kurmayı engellemiştir.'],
      q: 'Avrupalı bilginlerin tek kaynak dil fikrine itirazını “şoven kendini beğenmişlik” ile açıklayan kimdir?', a: 'Merritt Ruhlen',
      h: 'Ruhlen → “Ruh”u tek kökene inanır. Avrupa’yı “kendini beğenmişlikle” eleştirir.' },
  ],
  timeline: [],
  pairs: [
    ['Monojenist', 'Tek kaynak dil'], ['Polijenist', 'Diller ayrı ayrı doğdu'], ['Wilhelm Wundt', 'Ruhbilimsel Kuram'],
    ['Cassirer', 'Mimik, benzetme, sembolik'], ['İş Kuramı', 'Hey hop sesleri'], ['Yansıma Kuramı', 'Doğadaki sesler'],
    ['Ahd-i Kadim', 'Tevrat'], ['Merritt Ruhlen', 'Şoven kendini beğenmişlik'], ['Kültürel Senaryo', 'Eşyaya isim verme'],
  ],
};

export const rows = `
2|4|İki ana görüş|Bütün dillerin tek bir kaynak dilden çıktığını savunan görüş hangisidir?|Monojenist görüş|Polijenist görüş|Biyolojik senaryo|Ünlem kuramı|Mono tek demektir; monojenist görüş tek kaynak dili savunur.
2|4|İki ana görüş|Dillerin ayrı ayrı oluştuğunu savunan görüş hangisidir?|Polijenist görüş|Monojenist görüş|Yansıma kuramı|Ruhbilimsel kuram|Poli çok demektir; polijenist görüşe göre diller ayrı ayrı doğmuştur.
2|4|İki ana görüş|“İlk dil hangisidir?” sorusuna verilen cevaplar kaç ana başlık altında toplanır?|İki|Üç|Dört|Altı|Monojenist ve polijenist olmak üzere iki ana başlık vardır.
2|4|Yansıma Kuramı|Dilin doğadaki seslerin yansımalarıyla ortaya çıktığını savunan kuram hangisidir?|Yansıma Kuramı|Ünlem Kuramı|İş Kuramı|Kültürel Senaryo|Yansıma kuramına göre önce doğadaki sesler taklit edildi.
2|4|Yansıma Kuramı|Yansıma Kuramı ne zaman ortaya atılmıştır?|19. yüzyılın sonlarında|15. yüzyılda|8. yüzyılda|21. yüzyılda|Ünitedeki tabloya göre bu görüş 19. yüzyılın sonlarında ortaya atılmıştır.
2|4|Yansıma Kuramı|Yansıma Kuramı’na yöneltilen eleştiri nedir?|Dillerdeki yansıma kelime sayısının diğer ögelere göre az olması|Yansıma kelimelerin hiç bulunmaması|Kuramın dinî kitaplara dayanması|Kuramın tek bir dile dayanması|Yansıma kelimeler az olduğu için kurama soru işaretiyle bakılır.
2|4|Ünlem Kuramı|İnsanların çeşitli durumlarda çıkardığı ünlemlerin sözcüklere dönüştüğünü savunan kuram hangisidir?|Ünlem Kuramı|Yansıma Kuramı|İş Kuramı|Biyolojik Senaryo|Ünlem kuramı, ünlemlerin zamanla sözcük olduğunu söyler.
2|4|Ünlem Kuramı|Ünlem Kuramı’na neden şüpheyle yaklaşılması gerektiği söylenir?|Ünlem temelli kelimelerin sayısı az olduğu için|Ünlemler yazıya geçirilemediği için|Kuram Wundt’a ait olduğu için|Ünlemler yalnız Türkçede bulunduğu için|Yansıma kuramındaki gibi ünlem temelli kelimeler de azdır.
2|4|İş Kuramı|İnsanların ortak çalışmasının dilin oluşumunda etkili olduğunu savunan kuram hangisidir?|İş Kuramı|Ünlem Kuramı|Kültürel Senaryo|Ruhbilimsel Kuram|İş kuramı, ilk seslerin ortak çalışmayla oluştuğunu söyler.
2|4|İş Kuramı|İş Kuramı’nda verilen örnek seslere ne denir?|Ağır bir yükü kaldırırken çıkarılan “hey hop” gibi ritmik sesler|Kuş ve su sesleri|Ağlama ve gülme sesleri|Dua ve ilahiler|Toplu iş yaparken işi kolaylaştıran ritmik sesler çıkarılır.
2|4|İş Kuramı|İş Kuramı’na yöneltilen eleştiri hangisidir?|Karmaşık dil yapılarının “hey hop” gibi seslerden doğmasının pek olası olmaması|Kuramın Kur’an’a dayanması|Kuramın 8. yüzyılda ortaya atılması|Kuramın yalnız hayvan seslerini incelemesi|Birçok araştırmacıya göre karmaşık dil hey hop seslerinden doğmuş olamaz.
2|4|İş Kuramı|İş Kuramı’na ilişkin açıklama ünitede hangi araştırmacıdan alıntılanmıştır?|Doğan Aksan|Muharrem Ergin|Merritt Ruhlen|Wilhelm Wundt|Alıntı Aksan, 2009: 97 olarak verilmiştir.
2|5|Ruhbilimsel Kuram|Ruhbilimsel Kuram’ı ortaya atan bilgin kimdir?|Wilhelm Wundt|Cassirer|Merritt Ruhlen|Strahlenberg|Kuramı Alman bilgin Wilhelm Wundt ortaya atmıştır.
2|5|Ruhbilimsel Kuram|Wundt “söyleyiş”i nasıl düşünür?|Ağızdaki bir dizi mimik hareket olarak|Doğadaki seslerin taklidi olarak|Ortak çalışmanın ürünü olarak|Allah’ın öğrettiği isimler olarak|Wundt söyleyişi ağzın mimik hareketleri olarak görür.
2|5|Ruhbilimsel Kuram|Wundt’un görüşünü geliştiren ve dilin oluşumunu üç basamakla açıklayan kimdir?|Cassirer|Aksan|Ergin|Ruhlen|Cassirer, Wundt’un görüşünü üç basamakla geliştirmiştir.
2|5|Ruhbilimsel Kuram|Cassirer’e göre dilin oluşumundaki üç basamak hangisidir?|Mimik, benzetme, sembolik|Ses, ek, kelime|Yansıma, ünlem, iş|Kök, gövde, ek|Cassirer: mimik basamağı, benzetme basamağı, sembolik basamak.
2|5|Ruhbilimsel Kuram|Ruhbilimsel Kuram’a göre dil neyden doğmuştur?|İçgüdüsel hareketlerden ve reflekslerden|Doğadaki seslerden|Dinî metinlerden|Eşyalara verilen isimlerden|Kurama göre dil içgüdüsel hareket ve reflekslerden doğmuştur.
2|5|Kültürel Senaryo|İnsanın eşya ürettikçe bu eşyalara isim vermeye ihtiyaç duyduğunu söyleyen görüş hangisidir?|Kültürel Senaryo|Biyolojik Senaryo|Yansıma Kuramı|Ünlem Kuramı|Kültürel senaryoda dil, ürettiğimiz eşyaları adlandırarak gelişir.
2|5|Kültürel Senaryo|Kültürel Senaryo’da başlangıçta isimlendirilen ilkel eşyaya hangi örnek verilir?|Tekerlek|Bilgisayar|Telefon|Matbaa|Başlangıçta tekerlek gibi ilkel eşyalar isimlendirilmiştir.
2|5|Biyolojik Senaryo|Dilin insanın gelişimine ve evrimine paralel olarak doğduğunu savunan görüş hangisidir?|Biyolojik Senaryo|Kültürel Senaryo|İş Kuramı|Monojenist görüş|Biyolojik senaryo dili insanın evrimine bağlar.
2|5|Kuramlar|Ünite, dilin doğuşuyla ilgili kuramlar hakkında hangi sonuca varır?|Hiçbiri tek başına doğru değildir ama birleşimleri fikir verir|Yalnızca Yansıma Kuramı doğrudur|Yalnızca İş Kuramı doğrudur|Hepsi tamamen yanlıştır|Her kuramın kabul edilebilir ve eleştirilebilir yanları vardır.
2|5|Dinî kitaplar|Dinî kitapların dilin doğuşunu anlamada önemli olmasının sebebi nedir?|Dünyadaki en eski kitaplar olmaları|En kalın kitaplar olmaları|Hepsinin Türkçe yazılmış olması|Dil bilgisi kitabı olmaları|Dinî kitaplar en eski kitaplar olduğu için önemlidir.
2|5|Tevrat|Tevrat’a göre varlıklara isim veren kimdir?|Hz. Âdem|Hz. Muhammed|Hz. Musa|Hz. İsa|Tevrat’a göre Allah canlıları yaratıp ad vermesi için Âdem’i çağırmıştır.
2|5|Tevrat|Tevrat’taki anlatıya göre Hz. Âdem’in kadını görünce söylediği “ischa” kelimesinden hangi ad doğmuştur?|Ayşe|Ayten|Havva|Asya|İbranice ischa kelimesinden Ayşe adı meydana gelmiştir.
2|5|Tevrat|“isch” kelimesinin anlamı nedir?|İnsan|Kadın|Ağaç|Tanrı|isch insan, ischa insandan yapılmış olan demektir.
2|6|İncil|Hristiyan din bilimciler dilin oluşumu konusunda hangi kitabı temel alır?|Tevrat|Kur’an|Zebur|Kutadgu Bilig|Hristiyan din bilimciler Ahd-i Kadim dedikleri Tevrat’ı temel alır.
2|6|İncil|Hristiyan din bilimcilerin Tevrat için kullandığı ad hangisidir?|Ahd-i Kadim|Ahd-i Cedid|Divan|Siyasetname|Tevrat’a Ahd-i Kadim (Eski Ahit) denir.
2|6|Kur’an|Kur’an’da dilin doğuşuyla ilgili geçen cümle hangisidir?|“Ve (Allah) Âdem’e isimlerin tümünü öğretti.”|“Âdem varlıklara isim verdi.”|“Diller ayrı ayrı yaratıldı.”|“İlk dil İbranicedir.”|Kur’an’da Allah’ın Âdem’e isimlerin tümünü öğrettiği geçer.
2|6|Kur’an|Kur’an’a dayalı görüşlerden birine göre bütün isimleri öğrenen peygamber kimdir?|Hz. Muhammed|Hz. Âdem|Hz. Nuh|Hz. İbrahim|Birinci görüş: Allah her peygambere ihtiyacı kadarını, Hz. Muhammed’e hepsini öğretmiştir.
2|6|Kur’an|Kur’an’a dayalı üçüncü görüşe göre varlıklara kim isim vermiştir?|İnsanoğlu|Melekler|Hz. Muhammed|Hiç kimse|Üçüncü görüş: varlığa insanoğlu isim vermiştir.
2|6|Ana dil sorunu|Tek bir ana dil kabul edildiğinde hangi soru henüz net cevaplanamamıştır?|Bu dili kimlerin, nerede konuştuğu|Türkçenin kaç ünlüsü olduğu|Orhun Yazıtlarının tarihi|Kutadgu Bilig’in yazarı|Ana dilin hangisi olduğu, konuşurları ve coğrafyası henüz cevaplanamamıştır.
2|6|Ruhlen|Avrupalı birçok bilginin tek kaynak dil fikrine itirazını şoven bir kendini beğenmişliğe bağlayan kimdir?|Merritt Ruhlen|Wilhelm Wundt|Doğan Aksan|Holger Pedersen|Ruhlen, bu itirazın şoven bir kendini beğenmişlikten cesaret aldığını söyler.
2|6|Ruhlen|Ruhlen’e göre Avrupalı bilginlerin tutumu hangi bağlantıyı kurmayı engellemiştir?|Hint-Avrupa ile diğer dil aileleri arasındaki bağlantıyı|Türkçe ile Moğolca arasındaki bağlantıyı|Tevrat ile İncil arasındaki bağlantıyı|Yazı ile konuşma arasındaki bağlantıyı|Ruhlen, Hint-Avrupa ile diğer aileler arasındaki uzun menzilli karşılaştırmanın engellendiğini söyler.
`;
