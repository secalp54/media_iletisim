// Ünite 11 · Din ve Toplum. Kaynak: sosyoloji/pdf/unite11.pdf ("p" = PDF sayfası).

export const unit = {
  n: 11,
  title: 'Din ve Toplum',
  short: 'Dinin öğeleri, türleri, işlevleri ve kuramlar',
  color: '#2E6E73',
  e: '🕊️',
  cards: [
    { id: '11-kurum', e: '🏛️', t: 'Din bir toplumsal kurumdur', p: 3,
      s: ['Dinsel davranışın **evrensel** olduğu düşünülür.',
          'Sosyoloji dinin **hakikatini aramaz**.',
          'Sosyoloji için din öncelikle bir **toplumsal kurumdur**.',
          '**Ölü gömme ayinleri** bütün dinlerin ortak unsurudur.',
          'Din hem toplumsal bir ürün hem de **toplumu dönüştüren** bir kurumdur.'],
      q: 'Sosyolojiye göre din öncelikle nedir?', a: 'Bir toplumsal kurum',
      h: 'Sosyoloji dine doğru mu diye değil, ne işe yarar diye bakar.' },
    { id: '11-turkiye', e: '🇹🇷', t: 'Türkiye’de din ve toplum', p: 3,
      s: ['Türkiye’de din **temel kurumlardan** biridir.',
          'Cumhuriyet kimliğini tanımlarken **laikliğe** özel vurgu yaptı.',
          'Din ve devletin alanları mümkün olduğunca **ayrıldı**.',
          'Cumhuriyet **akıl ve bilimi** yol gösterici kabul etti.',
          'Laik düzenin kurulmasında **yönetici elitler** öncülük etti.'],
      q: 'Cumhuriyet yol gösterici olarak neyi benimsedi?', a: 'Akıl ve bilimi',
      h: 'Cumhuriyet = laiklik + akıl + bilim.' },
    { id: '11-kutsal', e: '✨', t: 'Kutsal ve doğaüstü', p: 3,
      s: ['Bütün dinlerdeki ortak ilişki **kutsal sayılan** şeylerdir.',
          '**Kutsal** ile kutsal olmayan ayrımını **Durkheim** yaptı.',
          'Durkheim’e göre din toplumu **bir arada tutan** en önemli şeylerdendir.',
          '**Doğaüstü** güçler günlük yaşamın dışındaki güçlerdir.',
          '**Auguste Comte** dini kişiliği düzenleyen bir güç olarak gördü.'],
      x: ['Kutsal yer örnekleri:', 'Cami, Kâbe', 'Kudüs’te Mescid-i Aksa'],
      q: 'Kutsal ile kutsal olmayan ayrımını kim yapmıştır?', a: 'E. Durkheim',
      h: 'Durkheim: kutsal ve dindışı.' },
    { id: '11-oge', e: '🧩', t: 'Dinin temel öğeleri', p: 4,
      s: ['Kutsallığı **inançlar ve değerler** belirler.',
          'İnançlar cennet, cehennem, **nirvana** gibi doğaüstü şeyleri açıklar.',
          '**Ekoller**, yani tarikatlar, aynı dinin içindeki yapısal birimlerdir.',
          '**Mezhepler**, görüş ayrılıkları nedeniyle oluşan gruplardır.',
          'Dinsel önermeler olan **doğmalara** tartışılmadan inanılır.'],
      x: ['Ekol örnekleri: Roma Katolik Kilisesi, Ortodoks Kilisesi', 'Bilimin temeli akıl ve mantıktır.', 'Dinin temelinde inanç vardır.'],
      q: 'Dinsel normların dayanağı olan ve tartışılmadan inanılan önermelere ne denir?', a: 'Doğma',
      h: 'Bilim kanıt ister, din inanç ister.' },
    { id: '11-fetis', e: '🪨', t: 'Fetişizm ve totemizm', p: 5,
      s: ['**Fetişizm** dinin **en basit** biçimidir.',
          '**Fetiş**, esrarlı güce sahip olduğuna inanılan bir nesnedir.',
          'Fetişin özü, ilkel halkların “**Mana**” dediği güçtür.',
          '**Totem**, bütün klan ya da kabile için güce sahip ortak nesnedir.',
          'Fetiş **tek bir bireye**, totem ise **bütün gruba** aittir.'],
      x: ['Fetiş örnekleri: tavşan ayağı, boğa boynuzu, muska', 'Totem örnekleri: bir hayvan, gök kuşağı, yıldız'],
      q: 'Fetiş ile totem arasındaki temel fark nedir?', a: 'Fetiş bireye, totem bütün gruba aittir',
      h: 'Fetiş benim, totem bizim.' },
    { id: '11-animizm', e: '👻', t: 'Ruha tapma: animizm', p: 5,
      s: ['**Animizm**, insanları ve nesneleri **ruhların yönettiği** inancıdır.',
          'Ruhlar insanın içinde ya da dağlarda, **ağaçlarda** bulunur.',
          'Bunlar tanrı değildir ve tanrı gibi **tapılmaz**.',
          'Bu dine göre ölünce **ruh yaşamaya** devam eder.'],
      x: ['Halk arasındaki örnekler: kurşun dökme, büyü yapma'],
      q: 'İnsanların ve nesnelerin ruhlar tarafından yönetildiği inancına ne denir?', a: 'Animizm',
      h: 'Animizm = her şeyde bir ruh var.' },
    { id: '11-tanri', e: '🙏', t: 'Tanrılı dinler', p: 6,
      s: ['Tanrılı dinler **üçe** ayrılır.',
          '**Politeizm**, yani çok tanrılılıkta tanrılar arasında **iş bölümü** vardır.',
          '**Henoteizmde** her halk ya da kabile için **bir tanrı** vardır.',
          '**Monoteizm**, yani tek tanrılılıkta bütün insanlığın hâkimi **tek tanrıdır**.'],
      x: ['Politeizm örneği: Zeus tanrıların babası, Hermes ticaret tanrısı', 'Henoteizm örneği: Hindu dininde Brahma ve 330 milyon tanrı', 'Üç büyük tek tanrılı din: Hristiyanlık, Müslümanlık, Musevilik'],
      q: 'Her halk ya da kabile için bir tanrının bulunduğu inanç hangisidir?', a: 'Henoteizm',
      h: 'Çok tanrı, kabile tanrısı, tek tanrı.' },
    { id: '11-gorev', e: '🎁', t: 'Dinin görevleri', p: 6,
      s: ['Din tehlike ve belirsizlikte **teselli ve güven** sağlar.',
          '**Sapir**’e göre dinin genel görevi **gönül rahatlığı** sağlamaktır.',
          'Din yapılması gereken kurallarda **rehberlik** eder.',
          'Dinî kurumlar yardımlaşma, sanat ve **eğitim** hizmeti verir.',
          'Din ahlaki değerlerin **kaynağı ve yapıcısıdır**.'],
      q: 'Sapir’e göre dinin genel görevi nedir?', a: 'Bireylere gönül rahatlığı sağlamak',
      h: 'Huzur, rehberlik, refah, değer.' },
    { id: '11-durkheim', e: '🔗', t: 'Durkheim’e göre dinin dört görevi', p: 7,
      s: ['Din insanın kendini **disipline etmesine** yardım eder.',
          'Din bireyler arasında **birleşme ve dayanışma** sağlar.',
          'Din **geleneklerin sürekliliğini** sağlar ve kültürel mirası korur.',
          'Dinsel ayinler insanları kaygıdan uzaklaştırıp **mutlu kılar**.'],
      q: 'Durkheim’e göre dinsel ayinlerde bir arada bulunmak neyi sağlar?', a: 'Birleşme ve dayanışmayı',
      h: 'Disiplin, dayanışma, gelenek, mutluluk.' },
    { id: '11-islev', e: '👀', t: 'Dinin açık ve gizil işlevleri', p: 7,
      s: ['**Açık işlevler** doktrinler, ritüeller ve davranış normlarıdır.',
          '**Ritüeller**, yani törenler doktrinleri simgeler ve **hatırlatır**.',
          '**Gizil işlev**, yani gizli işlev, fark edilmeden gerçekleşen işlevdir.',
          'İbadet yerleri aynı zamanda **toplumsallaşma** yerleridir.'],
      x: ['Gizil işlev örnekleri:', 'Kilise gençlik grupları ve arkadaş seçme', 'Konser ve festivaller'],
      q: 'İbadet yerlerinin toplumsallaşma yeri olması dinin hangi işlevidir?', a: 'Gizil işlev',
      h: 'Açık = amaçlanan, gizil = yan etki.' },
    { id: '11-marx', e: '⚒️', t: 'Marx ve Engels: ideoloji olarak din', p: 8,
      s: ['Dine **beş** temel yaklaşım vardır.',
          '**Marx ve Engels** dini **üstyapıda** görür.',
          'Onlara göre din doğa güçlerinin zihindeki **yansımasıdır**.',
          'Din bir **yanılsamadır** ama gerçek sıkıntının da ifadesidir.',
          'Onlara göre din “**halkın afyonudur**”.'],
      x: ['Beş yaklaşım:', 'Tarihsel materyalist: Marx ve Engels', 'Sosyal psikolojik: Weber', 'Toplumsallık: Durkheim', 'Fenomenolojik: Eliade', 'İletişimsel: Pace'],
      q: '“Din halkın afyonudur” görüşü hangi yaklaşıma aittir?', a: 'Tarihsel materyalist yaklaşım',
      h: 'Marx: din afyon, yanılsama, ama bir inilti.' },
    { id: '11-weber', e: '📚', t: 'Weber: teodise olarak din', p: 8,
      s: ['**Weber** dini tanımlamadı ama dinlerin **vaatlerini** inceledi.',
          'Weber dinsel etik ile **ekonomik yaşam** ilişkisini inceledi.',
          'Weber’e göre **rasyonel düşünce** dünyanın büyüsünü bozdu.',
          'Weber peygamberliği **ikiye** ayırdı.'],
      x: ['Weber’in beş dünya dini: Konfüçyüsçülük, Hinduizm, Budizm, Hristiyanlık, İslam', 'Örnekleyici peygamberlik: Buda', 'Etik peygamberlik: Hz. Musa, Hz. Muhammed'],
      q: 'Weber’e göre Buda hangi peygamberlik türüne örnektir?', a: 'Örnekleyici peygamberlik',
      h: 'Weber: örnek yaşam ya da etik elçilik.' },
    { id: '11-yaklasim', e: '🔭', t: 'Durkheim, Eliade ve Pace', p: 9,
      s: ['**Durkheim** ateist olsa da dine **yanılsama** demedi, işlevlerine baktı.',
          'Durkheim toplumsal, Marx ise **sınıf** dayanışmasıyla ilgilendi.',
          '**Eliade** “**din olarak din**” der. Din başka bir şeye indirgenmemelidir.',
          'Eliade dinin düşünsel işlevini **hierophany** kavramıyla özetler.',
          '**Pace**’e göre peygamber bir “**evet, ama**” kişisidir.'],
      q: 'Peygamberi bir “evet, ama” kişisi olarak gören kimdir?', a: 'Pace',
      h: 'Durkheim işlev, Eliade öz, Pace iletişim.' },
    { id: '11-laik', e: '⚖️', t: 'Laiklik ve sekülerleşme', p: 10,
      s: ['Din sosyolojisi laiklik ve sekülerliği **birbirinin yerine** kullanmaz.',
          '**Laisizm**, din ile siyaseti **kesin olarak ayıran** bir doktrindir.',
          'Laiklik bir **politik ilkedir**, bir süreç değildir.',
          '**Sekülerleşme** ise dinin yaşam alanlarından **çekilme sürecidir**.',
          'Seküler kelimesi “**din etkisinden kurtulmuş**” diye karşılanabilir.'],
      x: ['Laikliğin esasları:', 'Vicdan, düşünce ve din özgürlüğü', 'Bütün vatandaşların eşit hakları', 'Devletin ve dinlerin özerkliği'],
      q: 'Laiklik ile sekülerleşme arasındaki temel fark nedir?', a: 'Laiklik bir ilke, sekülerleşme bir süreçtir',
      h: 'Laiklik = ilke. Sekülerleşme = süreç.' },
    { id: '11-ekonomi', e: '💰', t: 'Din ve ekonomi', p: 11,
      s: ['**Weber**’in sorusu: Kapitalizm neden Doğu’da değil de **Batı’da** doğdu?',
          'Modern kapitalizmin etiği **dürüstlük, dakiklik, çalışkanlık** ve tutumluluktur.',
          'Weber kapitalizmin ruhunun **Hristiyan çileciliğinden** doğmasını paradoks bulur.',
          'Weber dinsel etikten, **Marx** ise kapitalizmin kendisinden yola çıkar.'],
      q: 'Weber’in din ve ekonomi çalışmasındaki temel soru nedir?', a: 'Kapitalizm neden Batı’da ortaya çıktı?',
      h: 'Weber: çilecilik sermaye biriktirdi.' },
    { id: '11-siyaset', e: '👑', t: 'Din ve siyaset', p: 12,
      s: ['Weber’in **karizmatik otorite** kavramı din ve siyaset için merkezîdir.',
          '**Karizma**, birinin **olağanüstü yeteneği** demektir.',
          '“Sezar’ın hakkı Sezar’a” sözü Hristiyanlıktaki **kilise-devlet ayrımına** işaret eder.',
          '**Berger**, sekülerleşme teorisinin **İslam’ı kapsamadığını** belirtti.',
          'İslam ile seküler devletin ilk örneği **Türkiye’deki modeldir**.'],
      q: 'Sekülerleşme teorisinin İslam’ı kapsamadığını belirten kimdir?', a: 'Berger',
      h: 'Karizma Weber’den, İslam istisnası Berger’den.' },
    { id: '11-aile', e: '👪', t: 'Din ve aile', p: 12,
      s: ['Aile dini öğrendiğimiz **ilk kurumdur**.',
          '**Kehrer** din ve aile ilişkisi için **dört** başlık önerdi.',
          'Farklı dinlerden evlilikler din normlarının **gücünün azaldığını** gösterir.',
          'Katoliklerde **çocuk sayısı** her zaman Protestanlardan fazladır.',
          'Katoliklerde hukuki boşanma az, **terk** durumları fazladır.'],
      x: ['Endogami: aynı toplum içinden evlenmek', 'Egzogami: başka bir gruptan eş seçmek'],
      q: 'Din ve aile ilişkisi için dört başlık öneren kimdir?', a: 'Kehrer',
      h: 'Kehrer: içeriden evlilik, dışarıdan evlilik, çocuk, eğitim.' },
    { id: '11-degisme', e: '🔄', t: 'Din ve toplumsal değişme', p: 13,
      s: ['Din değişmeye **uyum, çatışma** ya da yenilenme ile tepki verir.',
          'Yüzyılımızda **İran**’da bir İslam devrimi yaşandı.',
          'Bu devrim Şii İslam’ın **Ayetullah** kavramıyla da ilgilidir.',
          '**Lambert**, modernliğin dinsel etkilerini **küçülme**, uyum ve yenilik olarak değerlendirir.'],
      q: 'Modernliğin dinsel etkilerini küçülme, uyum ve yenilik olarak değerlendiren kimdir?', a: 'Lambert',
      h: 'Din değişime uyar, çatışır ya da yenilenir.' }
  ],
  pairs: [
    ['Durkheim', 'Kutsal ve dindışı'], ['Comte', 'Kişiliği düzenleyen güç'], ['Fetiş', 'Bireye ait nesne'], ['Totem', 'Gruba ait nesne'],
    ['Animizm', 'Ruha tapma'], ['Henoteizm', 'Her kabileye bir tanrı'], ['Sapir', 'Gönül rahatlığı'], ['Marx ve Engels', 'Halkın afyonu'],
    ['Eliade', 'Hierophany'], ['Pace', 'Evet, ama'], ['Berger', 'İslam istisnası'], ['Kehrer', 'Din ve aile']
  ]
};

export const rows = `
11|3|Kurum|Sosyolojiye göre din öncelikle nedir?|Toplumsal bir kurum|Bir bilim dalı|Bir ekonomi modeli|Bir sanat türü|Din sosyoloji için toplumsal bir kurumdur.
11|3|Kurum|Dinin sosyolojik açıklaması neyi aramaz?|Dinin hakikatini|Dinin işlevlerini|Dinin kurumlarını|Dinin toplumla ilişkisini|Sosyoloji dinin hakikatini aramaz.
11|3|Kurum|Bütün dinlerin ortak unsuru olarak hangisi gösterilir?|Ölü gömme ayinleri|Zorunlu hac yolculuğu|Belirli bir ayda topluca tutulan oruç|Sabit bir ibadethaneye düzenli katılım|Ölü gömme ayinleri ortak unsurdur.|Merkezî bir din adamları hiyerarşisi
11|3|Kurum|Sekülerleşmenin sonucu genellikle nedir?|Din ve siyasetin ayrılması|Dinin güçlenmesi|Devletin dinleşmesi|Ailenin dağılması|Sekülerleşme din ve siyasetin ayrılmasıyla sonuçlanır.
11|3|Türkiye|Cumhuriyet kimliğini tanımlarken hangi konuya özel vurgu yaptı?|Laiklik|Tarikatlar|Monarşi|Feodalizm|Cumhuriyet laikliğe vurgu yaptı.
11|3|Türkiye|Cumhuriyet yol gösterici olarak neyi benimsedi?|Akıl ve bilimi|Gelenekleri|Tarikatları|Saray kurallarını|Cumhuriyet akıl ve bilimi benimsedi.
11|3|Kutsal|Kutsal ile kutsal olmayan ayrımını kim yaptı?|Durkheim|Marx|Weber|Comte|Bu ayrım Durkheim’e aittir.
11|3|Kutsal|Dini bireyin kişilik ve karakterini düzenleyen güç olarak gören kimdir?|Auguste Comte|Marx|Eliade|Pace|Comte dini böyle görmüştür.
11|4|Öğe|Kutsallığı ne belirler?|Değer ve inançlar|Para|Hukuk|Coğrafya|Kutsallığı değer ve inançlar belirler.
11|4|Öğe|Aynı dinin içindeki yapısal birimlere ne denir?|Ekoller|Mezhepler|Totemler|Fetişler|Bunlar ekoller, yani tarikatlardır.
11|4|Öğe|Aynı dine mensup olanların görüş ayrılıkları nedeniyle oluşturdukları gruplara ne denir?|Mezhep|Totem|Ekol|Fetiş|Bunlar mezheplerdir.
11|4|Öğe|Bilimin temeli nedir?|Akıl ve mantık|İnanç|Gelenek|Doğma|Bilimin temeli akıl ve mantıktır.
11|4|Öğe|Tartışılmadan ve kuşku duyulmadan inanılan dinsel önermelere ne denir?|Doğma|Hipotez|Teori|Deney|Bunlar doğmalardır.
11|5|Tür|Dinin en basit biçimi hangisidir?|Fetişizm|Monoteizm|Politeizm|Henoteizm|En basit biçim fetişizmdir.
11|5|Tür|Fetişin özünü oluşturan güce ilkel halklar ne der?|Mana|Totem|Nirvana|Karizma|Bu güce Mana denir.
11|5|Tür|Bütün klan ya da kabile için güce sahip olduğuna inanılan ortak nesneye ne denir?|Totem|Fetiş|Muska|Doğma|Bu totemdir.
11|5|Tür|İnsanları ve nesneleri ruhların yönettiği inancına ne denir?|Animizm|Totemizm|Fetişizm|Monoteizm|Bu animizmdir.
11|5|Tür|Kurşun dökme ve büyü yapma hangi inancın görüntüleridir?|Animizm|Monoteizm|Henoteizm|Politeizm|Bunlar animizmin görüntüleridir.
11|6|Tür|Tanrılı dinler kaça ayrılır?|Üç|İki|Dört|Beş|Tanrılı dinler üçe ayrılır.
11|6|Tür|Eski Yunan’da Zeus’un tanrıların babası olması hangi inanca örnektir?|Politeizm|Monoteizm|Animizm|Totemizm|Bu çok tanrılılığa örnektir.
11|6|Tür|Hermes eski Yunan’da hangi alanların tanrısıydı?|Ticaret, icat ve atletizm|Savaş, cesaret ve askerî düzen|Deniz, fırtına ve depremler|Hasat, tarım ve toprağın verimi|Hermes ticaret, icat ve atletizm tanrısıydı.|Ocak, aile yuvası ve konukseverlik
11|6|Tür|Hindu dininde Brahma ve 330 milyon tanrı hangi inanca örnektir?|Henoteizm|Monoteizm|Animizm|Fetişizm|Bu henoteizme örnektir.
11|6|Tür|Dünyadaki üç büyük tek tanrılı din hangileridir?|Hristiyanlık, Müslümanlık, Musevilik|Budizm, Hinduizm, Şintoizm|Taoizm, Budizm, İslam|Hinduizm, İslam, Musevilik|Üç büyük tek tanrılı din bunlardır.
11|6|Görev|Sapir’e göre dinin genel görevi nedir?|Gönül rahatlığı sağlamak|Ekonomiyi büyütmek|Savaş çıkarmak|Bilim üretmek|Sapir’e göre din gönül rahatlığı sağlar.
11|7|Görev|Durkheim’e göre dinin görevlerinden biri hangisidir?|Geleneklerin sürekliliğini sağlamak|Sınıf çatışması yaratmak|Bilimi geliştirmek|Devleti yönetmek|Din geleneklerin sürekliliğini sağlar.
11|7|İşlev|Doktrinleri simgeleyen ve hatırlatan şey nedir?|Ritüeller|Mezhepler|Fetişler|Totemler|Ritüeller doktrinleri simgeler.
11|7|İşlev|İbadet yerlerinin toplumsallaşma yeri olması dinin hangi işlevidir?|Gizil işlev|Açık işlev|Ekonomik işlev|Siyasi işlev|Bu gizil işlevdir.
11|8|Yaklaşım|Marx ve Engels’in din yaklaşımı hangisidir?|Tarihsel materyalist yaklaşım|Fenomenolojik yaklaşım|İletişimsel yaklaşım|Toplumsallık yaklaşımı|Marx ve Engels tarihsel materyalisttir.
11|8|Yaklaşım|Marx ve Engels dini nerede görür?|Üstyapıda|Altyapıda|Doğada|Bilimde|Marx ve Engels dini üstyapıda görür.
11|8|Yaklaşım|“Din halkın afyonudur” sözü hangi yaklaşıma aittir?|Marx ve Engels’in yaklaşımına|Weber’in yaklaşımına|Eliade’nin yaklaşımına|Pace’in yaklaşımına|Bu söz Marx ve Engels’in yaklaşımına aittir.
11|8|Yaklaşım|Weber’in yaklaşımı nasıl adlandırılır?|Teodise olarak din|İdeoloji olarak din|Arketip olarak din|İletişim olarak din|Weber’in yaklaşımı teodise olarak dindir.
11|8|Yaklaşım|Aşağıdakilerden hangisi Weber’in beş dünya dininden biridir?|Konfüçyüsçülük|Şintoizm|Animizm|Totemizm|Konfüçyüsçülük beş dünya dininden biridir.
11|9|Yaklaşım|Weber’e göre Hz. Musa ve Hz. Muhammed hangi peygamberlik türüne örnektir?|Etik peygamberlik|Örnekleyici peygamberlik|Karizmatik büyücülük|Mistik peygamberlik|Bunlar etik peygamberliğe örnektir.
11|9|Yaklaşım|Weber’e göre dünyanın büyüsünü ne bozdu?|Rasyonel düşünce|Din|Sanat|Savaş|Rasyonel düşünce dünyanın büyüsünü bozdu.
11|9|Yaklaşım|Durkheim’e göre hiçbir unsuru önceki bir dine dayanmayan din hangisidir?|İlkel din|Tek tanrılı din|Evrensel din|Seküler din|Bu ilkel dindir.
11|9|Yaklaşım|“Arketip olarak din” yaklaşımı kime aittir?|Eliade|Durkheim|Weber|Pace|Bu yaklaşım Eliade’ye aittir.
11|9|Yaklaşım|Eliade dinin düşünsel işlevini hangi kavramla özetler?|Hierophany|Teodise|Karizma|Mana|Eliade hierophany kavramını kullanır.
11|10|Yaklaşım|Peygamberi “evet, ama” kişisi olarak gören kimdir?|Pace|Eliade|Weber|Berger|Bu görüş Pace’e aittir.
11|10|Yaklaşım|Pace hangi düşünürün sistem teorisinden yola çıkar?|Luhmann|Marx|Durkheim|Comte|Pace Luhmann’dan yola çıkar.
11|10|Laiklik|Din ile siyaset arasında kesin ayrım yapan doktrine ne denir?|Laisizm|Animizm|Henoteizm|Fetişizm|Bu laisizmdir.
11|10|Laiklik|Dinin bütün yaşam alanlarından çekilme sürecine ne denir?|Sekülerleşme|Laikleştirme|Totemizm|Rasyonelleşme|Bu sekülerleşmedir.
11|10|Laiklik|Laiklik ile sekülerleşme arasındaki fark nedir?|Laiklik ilke, sekülerleşme süreçtir|İkisi aynıdır|Laiklik süreç, sekülerleşme ilkedir|İkisi de süreçtir|Laiklik ilke, sekülerleşme süreçtir.
11|11|Laiklik|Aşağıdakilerden hangisi laikliği var kılan esaslardandır?|Vicdan, düşünce ve din özgürlüğü|Resmî din|Din adamlarının yönetimi|Tek mezhep|Vicdan ve din özgürlüğü laikliğin esasıdır.
11|11|Ekonomi|Weber’in din ve ekonomi çalışmasındaki temel soru nedir?|Kapitalizm neden Batı’da ortaya çıktı?|Din neden doğdu?|Aile neden değişti?|Suç neden artar?|Weber kapitalizmin Batı’da doğuşunu sordu.
11|11|Ekonomi|Weber’e göre kapitalizmin ruhu nereden doğdu?|Hristiyan çileciliğinden|Doğu despotizminden|Feodalizmden|Animizmden|Kapitalizmin ruhu Hristiyan çileciliğinden doğdu.
11|11|Ekonomi|Weber’e göre modern kapitalizmin gereksinim duyduğu etik hangisidir?|Dürüstlük, dakiklik, çalışkanlık, tutumluluk|Savurganlık ve tembellik|Şans ve kumar|Güç ve şiddet|Bu etik dürüstlük ve çalışkanlıktır.
11|12|Siyaset|Din ile politik egemenlik ilişkisinde merkezî olan Weber kavramı hangisidir?|Karizmatik otorite|Teodise|Hierophany|Anomi|Bu karizmatik otoritedir.
11|12|Siyaset|“Sezar’ın hakkı Sezar’a” sözü neye işaret eder?|Kilise-devlet ayrımına|Dinin devlete hâkim olmasına|Sınıf çatışmasına|Ekonomik büyümeye|Bu söz kilise-devlet ayrımına işaret eder.
11|12|Siyaset|Sekülerleşme teorisinin İslam’ı kapsamadığını belirten kimdir?|Berger|Weber|Kehrer|Lambert|Bunu Berger belirtmiştir.
11|12|Aile|Din ve dinsel yaşantıyı öğrendiğimiz ilk kurum hangisidir?|Aile|Okul|Devlet|Medya|İlk kurum ailedir.
11|13|Aile|Aynı toplum içinden evlenmeye ne denir?|Endogami|Egzogami|Monogami|Poligami|Bu endogamidir.
11|13|Aile|Katoliklerde çocuk sayısı kimlere göre her zaman fazladır?|Protestanlara|Ortodokslara|Müslümanlara|Yahudilere|Katoliklerde çocuk sayısı Protestanlardan fazladır.
11|13|Değişme|Şii İslam’daki hangi kavram İran devrimiyle ilgilidir?|Ayetullah|Halife|Şeyhülislam|Papa|Bu kavram Ayetullah’tır.
11|13|Değişme|Modernliğin dinsel etkilerini küçülme, uyum ve yenilik olarak değerlendiren kimdir?|Lambert|Berger|Kehrer|Pace|Bu değerlendirme Lambert’e aittir.
`;
