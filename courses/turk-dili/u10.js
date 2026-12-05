// Ünite 10 · Ses Olayları, Türkçenin Söz Varlığı I. Kaynak: turk-dili/pdf/tdi101_unite10.pdf ("p" = PDF sayfası).

export const unit = {
  n: 10,
  title: 'Ses Olayları ve Söz Varlığı I',
  short: '14 ses olayı',
  color: '#2F7F8F',
  e: '🔄',
  cards: [
    { id: '10-neden', e: '🤔', t: 'Ses olayları neden olur?', p: 4,
      s: ['Dillerde zamanla **fonetik (ses) değişiklikleri** olur.',
          'Sebepleri: **en az çaba kanunu**, **moda**, ve kelimelerin dilin **fonetik kurallarına uydurulması**.',
          'Türk dilinde birçok ses olayı görülür; ünitede **14 tanesi** anlatılır.'],
      q: 'Ses olaylarının sebepleri arasında hangisi sayılır?', a: 'En az çaba kanunu, moda, dilin fonetik kurallarına uydurma',
      h: 'Tembellik (en az çaba) + Moda + Kurala uydurma. “Tembel Modacı Kuralcı.”' },
    { id: '10-nobet', e: '🔁', t: 'Nöbetleşe kullanım, ikizleşme, tekleşme', p: 4,
      s: ['**1) Nöbetleşe kullanım:** kelimenin **çift şekilli** kullanılması → makine-makina, menemen-melemen, meyve-meyva.',
          '**2) İkizleşme:** ünsüzün zamanla **ikizleşmesi** → çulık>çulluk, isiz>ıssız, elig>elli.',
          '**3) Tekleşme:** başta **çift olan** ünsüzün **tekleşmesi** → zann>zan, hiss>his, hassasiyyet>hassasiyet.'],
      x: ['Nöbetleşe: **makine / makina** (ikisi de duyulur)',
          'İkizleşme: **elig → elli**',
          'Tekleşme: **hiss → his**'],
      q: '“Zann > zan, hiss > his” örneklerinde hangi ses olayı vardır?', a: 'Tekleşme',
      h: 'Nöbetleşe = iki şekil nöbet tutar. İkizleşme = l → ll (elli). Tekleşme = ss → s (his).' },
    { id: '10-benzetme', e: '🪞', t: 'Benzetme ve göçüşme', p: 4,
      s: ['**4) Benzetme:** bir sesin diğerini **kendine benzetmesi**.',
          'ög+süz > **öksüz** (ötümsüz s, g’yi ötümsüzleştirip k yapmış). basturma > **pastırma** (s ve t’nin etkisiyle b de ötümsüzleşmiş).',
          '**5) Göçüşme:** kelimedeki seslerin **yer değiştirmesi**.',
          'ekşi x eşki, kirpik x kiprik, kibrit x kirbit, toprak x torpak, köprü x körpü.'],
      x: ['Benzetme: **ög + süz → öksüz** (s, g’yi k yaptı)',
          'Göçüşme: **toprak → torpak** (r ile p yer değiştirdi)'],
      q: '“Toprak x torpak, köprü x körpü” örneklerinde hangi ses olayı vardır?', a: 'Göçüşme',
      h: 'Göçüşme = sesler göç eder, yer değiştirir (kirpik ↔ kiprik). Benzetme = ses komşusuna benzer (ög-süz → öksüz).' },
    { id: '10-kaynasma', e: '🫠', t: 'Ünsüz kaynaşması, erime, toplaşma', p: 4,
      s: ['**6) Ünsüz kaynaşması:** yan yana iki ünsüzün **tek ünsüze** dönüşmesi → ben+ge>benge>**bana**, karanguluk>karaŋuluk>**karanlık**.',
          '**7) Erime:** önceki ünlü açık ise bazı ünsüzlerin **erimesi** → sahlep>**salep**, sağlam>**salam**, yağmur>**yamur**.',
          '**8) Toplaşma:** yan yana iki ünlünün **tek ünlü** olması; **yabancı** kelimelerde görülür → maniak>**manyak**, boreas>boryas>**poyraz**.'],
      x: ['Kaynaşma: **ben + ge → bana**',
          'Erime: **yağmur → yamur** (ğ eridi)',
          'Toplaşma: **maniak → manyak**'],
      q: '“Yağmur > yamur, sağlam > salam” örneklerinde hangi ses olayı vardır?', a: 'Erime',
      h: 'Erime = ğ/h kar gibi erir (yağmur → yamur). Toplaşma = iki ünlü toplanır (boreas → poyraz).' },
    { id: '10-gecisme', e: '🔀', t: 'Geçişme ve hece tekleşmesi', p: 4,
      s: ['**9) Geçişme:** sürekli birlikte kullanılan sözcüklerin **iç içe geçip** tek sözcük olması.',
          'Şart: ilk sözcük **ünlüyle bitmeli**, ikinci sözcük **ünlüyle başlamalı**.',
          'ne üçün>**niçin**, ne asıl>**nasıl**, bu ile>**böyle**, kahve altı>**kahvaltı**, sütlü aş>**sütlaç**.',
          '**10) Hece tekleşmesi:** peş peşe gelen **aynı/benzer iki heceden birinin düşmesi** → pazar ertesi>**pazartesi**, Gegibüze>**Gebze**, ota+taçı>**otacı**.'],
      x: ['Geçişme: **ne + asıl → nasıl** · **kahve altı → kahvaltı**',
          'Hece tekleşmesi: **pazar ertesi → pazartesi**'],
      q: 'Geçişme olabilmesi için hangi şart gerekir?', a: 'İlk sözcük ünlüyle bitmeli, ikinci sözcük ünlüyle başlamalı',
      h: 'Geçişme: ünlü + ünlü kucaklaşır (kahve + altı = kahvaltı). Hece tekleşmesi: “er-er” iki hece, biri gider (pazartesi).' },
    { id: '10-daralma', e: '📉', t: 'Daralma, ses düşmesi, ses türemesi', p: 5,
      s: ['**11) Daralma:** hecedeki ünlünün **daralması** → gel-me-yor>**gelmiyor**.',
          '**12) Ses düşmesi:** bir sesin **düşmesi** (ünlü ya da ünsüz) → bir>**bi**, geliyor>**geliyo**, umutlu>**mutlu**, ısıcak>**sıcak**, ısıtma>**sıtma**.',
          '**13) Ses türemesi:** önceden olmayan bir sesin **türemesi** → stavros>**istavroz**, station>**istasyon**, fikr>**fikir**, şehr>**şehir**, aşlama>**haşlama**, örgüç>**hörgüç**, öyük>**höyük**.'],
      x: ['Daralma: gel-**me**-yor → gel**mi**yor',
          'Ses düşmesi: gel**iyor** → gel**iyo**',
          'Ses türemesi: **station → istasyon** (başa i türedi)'],
      q: '“Station > istasyon, fikr > fikir” örneklerinde hangi ses olayı vardır?', a: 'Ses türemesi',
      h: 'Türeme = ses EKLENİR (i-stasyon, h-örgüç). Düşme = ses GİDER (ı-sıcak → sıcak). Daralma = e → i (gelmiyor).' },
    { id: '10-ornekseme', e: '🧬', t: 'Örnekseme', p: 5,
      s: ['**14) Örnekseme:** bir kelime **örnek alınarak** başka kelimeler türetilmesi.',
          'mekanizasyon > **uydurmasyon, atmasyon**',
          'alkolik > **işkolik, çaykolik, aşkolik**'],
      x: ['**uydurmasyon**: “mekanizasyon”a benzetildi',
          '**işkolik**: “alkolik”e benzetildi'],
      q: '“Alkolik” örneğinden “işkolik, çaykolik” kelimelerinin türetilmesi hangi ses olayıdır?', a: 'Örnekseme',
      h: 'Örnekseme = kalıbı kopyala: alko-LİK → iş-KOLİK. “Bir örnek, çok kopya.”' },
    { id: '10-sozvarligi', e: '📖', t: 'Söz varlığı nedir?', p: 5,
      s: ['GTS: “**Bir dildeki sözlerin bütünü**; söz hazinesi, söz dağarcığı, kelime hazinesi, vokabüler.”',
          '**Yaman**’a göre Türkçenin söz varlığı, **kökenine bakılmaksızın** Türkçe konuşanların anladığı **bütün söz ve yapılardır**.',
          'Söz varlığı yalnız **yazı diliyle** sınırlı değildir; **konuşma dili ve ağızları** da içerir.',
          'Zaman da bir ölçüttür: Türkçenin **genel** söz varlığını tespit etmek çok zor, **Türkiye Türkçesininkini** tespit etmek aşağı yukarı mümkündür.'],
      q: 'Yaman’a göre Türkçenin söz varlığı neyden oluşur?', a: 'Kökenine bakılmaksızın Türkçe konuşanların anladığı bütün söz ve yapılardan',
      h: 'Söz varlığı = dilin kumbarası. Yaman: “Nereden geldiği önemli değil, anlıyorsak bizimdir.”' },
    { id: '10-unsurlar', e: '🧺', t: 'Söz varlığının unsurları', p: 5,
      s: ['Bir dilin söz varlığı şunlardan oluşur:',
          '**Deyimler, atasözleri, ikilemeler, eş dizimlilikler, terimler**,',
          '**Temel söz varlığı:** organ adları, akrabalık adları, sayı adları, temel fiiller…',
          've diğerleri.'],
      x: ['Deyim: **göz atmak** · Atasözü: **Damlaya damlaya göl olur.**',
          'İkileme: **yavaş yavaş** · Eş dizim: **karar vermek**'],
      q: 'Organ adları, akrabalık adları ve sayı adları söz varlığının hangi bölümüne girer?', a: 'Temel söz varlığı',
      h: 'D-A-İ-E-T + Temel → “Dedem Akşam İkindide Ekmek Tuttu.” Temel = el, anne, bir, gel-.' },
    { id: '10-zengin', e: '💎', t: 'Türkçe neden zengindir?', p: 6,
      s: ['Türkçe söz varlığı bakımından **çok zengindir**.',
          'Temel sebep: **sınırsız türetme yeteneği**. Türkçe **eklemeli** bir dildir.',
          'Örnek: göz, gözcü, gözcülük, gözlük, gözsüz, gözlü, gözük-, gözle-, gözlem.',
          'damak > damaksıl, var > varsıl, yok > yoksul… **gözsül** henüz yok ama **morfolojik olarak doğrudur**.',
          'Bunlar **müstakbel (gelecekteki) kelimelerimizdir**: bugün olmamaları, hiç olmayacakları anlamına gelmez.'],
      x: ['**var → varsıl** (zengin) · **yok → yoksul**',
          '**gözsül**: henüz yok ama kurala uygun; bir gün kullanılabilir.'],
      q: 'Türkçenin söz varlığının zengin olmasının temel sebebi nedir?', a: 'Sınırsız türetme yeteneği (eklemeli olması)',
      h: 'Kök + ek = sınırsız Lego. “gözsül” bugün yok, yarın olabilir: müstakbel kelime.' },
  ],
  timeline: [],
  pairs: [
    ['makine-makina', 'Nöbetleşe kullanım'], ['elig > elli', 'İkizleşme'], ['hiss > his', 'Tekleşme'],
    ['ög+süz > öksüz', 'Benzetme'], ['kirpik x kiprik', 'Göçüşme'], ['ben+ge > bana', 'Ünsüz kaynaşması'],
    ['yağmur > yamur', 'Erime'], ['boreas > poyraz', 'Toplaşma'], ['kahve altı > kahvaltı', 'Geçişme'],
    ['pazar ertesi > pazartesi', 'Hece tekleşmesi'], ['gelmeyor > gelmiyor', 'Daralma'], ['ısıcak > sıcak', 'Ses düşmesi'],
    ['şehr > şehir', 'Ses türemesi'], ['alkolik > işkolik', 'Örnekseme'],
  ],
};

export const rows = `
10|4|Ses olayları|Ünitede ses olaylarının sebepleri arasında hangisi sayılmaz?|Alfabe değişikliği|En az çaba kanunu|Moda|Sözcüklerin dilin fonetik kurallarına uydurulması|Sebepler: en az çaba kanunu, moda ve fonetik kurallara uydurma.
10|4|Ses olayları|Bir kelimenin çift şekilli olarak kullanılmasına ne ad verilir?|Nöbetleşe kullanım|Göçüşme|Tekleşme|Örnekseme|Nöbetleşe kullanımda kelime iki şekilde kullanılır.
10|4|Ses olayları|“Makine-makina, menemen-melemen, meyve-meyva” hangi ses olayına örnektir?|Nöbetleşe kullanım|İkizleşme|Erime|Geçişme|Bunlar çift şekilli kullanılan kelimelerdir.
10|4|Ses olayları|“Çulık > çulluk, isiz > ıssız, elig > elli” örneklerinde hangi ses olayı vardır?|İkizleşme|Tekleşme|Göçüşme|Benzetme|Kelime içindeki ünsüz zamanla ikizleşmiştir.
10|4|Ses olayları|“Zann > zan, hiss > his, hassasiyyet > hassasiyet” örneklerinde hangi ses olayı vardır?|Tekleşme|İkizleşme|Erime|Ses düşmesi|Başta çift olan ünsüzler tekleşmiştir.
10|4|Ses olayları|Kelime içindeki bir sesin diğerini kendisine benzetmesine ne denir?|Benzetme|Göçüşme|Toplaşma|Örnekseme|Bu olaya benzetme denir.
10|4|Ses olayları|“ög+süz > öksüz” örneğinde ne olmuştur?|Ötümsüz s, g’yi ötümsüzleştirip k yapmıştır|Bir ses düşmüştür|Bir ünlü türemiştir|Sesler yer değiştirmiştir|Benzetme: ötümsüz s, g’yi k’ye çevirmiştir.
10|4|Ses olayları|“Basturma > pastırma” örneği hangi ses olayıdır?|Benzetme|Göçüşme|Ses türemesi|Nöbetleşe kullanım|s ve t’nin etkisiyle b de ötümsüzleşip p olmuştur.
10|4|Ses olayları|Kelime içindeki seslerin yer değiştirmesine ne denir?|Göçüşme|Benzetme|Geçişme|Erime|Seslerin yer değiştirmesi göçüşmedir.
10|4|Ses olayları|“Kirpik x kiprik, kibrit x kirbit, köprü x körpü” örnekleri hangi ses olayına aittir?|Göçüşme|Tekleşme|Toplaşma|Daralma|Seslerin yer değiştirmesi göçüşmedir.
10|4|Ses olayları|“Ben+ge > benge > bana” örneğinde hangi ses olayı vardır?|Ünsüz kaynaşması|Erime|Toplaşma|Hece tekleşmesi|Yan yana iki ünsüz zamanla tek ünsüze dönüşmüştür.
10|4|Ses olayları|“Karanguluk > karaŋuluk > karanlık” örneği hangi ses olayını gösterir?|Ünsüz kaynaşması|İkizleşme|Örnekseme|Geçişme|ng ünsüzleri kaynaşarak tek sese dönüşmüştür.
10|4|Ses olayları|“Sahlep > salep, sağlam > salam, yağmur > yamur” örneklerinde hangi ses olayı vardır?|Erime|Ses türemesi|Tekleşme|Toplaşma|Önceki ünlünün açıklık değeri fazla olduğu için ünsüzler erimiştir.
10|4|Ses olayları|Erime ses olayı hangi durumda gerçekleşir?|Ünsüzden önce gelen ünlünün açıklık değeri fazlaysa|Kelime yabancı kökenliyse|Kelime iki heceliyse|Kelime ünlüyle başlıyorsa|Önceki ünlünün açıklık değeri fazlaysa bazı ünsüzler erir.
10|4|Ses olayları|Yan yana iki ünlünün zamanla tek ünlü hâline gelmesine ne denir?|Toplaşma|Geçişme|Erime|Daralma|Bu olaya toplaşma denir.
10|4|Ses olayları|Toplaşma ses olayı hangi tür sözcüklerde görülür?|Yabancı soylu sözcüklerde|Yalnız Türkçe sözcüklerde|Yansıma sözcüklerde|Çocuk dilinde|Toplaşma yabancı soylu sözcüklerde görülür.
10|4|Ses olayları|“Maniak > manyak, boreas > boryas > poyraz” hangi ses olayına örnektir?|Toplaşma|Göçüşme|Erime|İkizleşme|Yan yana ünlüler tek ünlüye dönüşmüştür.
10|4|Ses olayları|Sürekli bir arada kullanılan sözcüklerin iç içe girerek tek sözcük olmasına ne denir?|Geçişme|Toplaşma|Ünsüz kaynaşması|Örnekseme|Bu olaya geçişme denir.
10|4|Ses olayları|Geçişme olabilmesi için gereken şart nedir?|İlk sözcüğün ünlüyle bitmesi, ikinci sözcüğün ünlüyle başlaması|İki sözcüğün de ünsüzle bitmesi|Sözcüklerin yabancı olması|Sözcüklerin tek heceli olması|Geçişme için ilk sözcük ünlüyle bitmeli, ikincisi ünlüyle başlamalıdır.
10|4|Ses olayları|“Kahve altı > kahvaltı, sütlü aş > sütlaç, ne asıl > nasıl” örnekleri hangi ses olayıdır?|Geçişme|Hece tekleşmesi|Göçüşme|Ses türemesi|Sözcükler birbirinin içine girerek tek sözcük olmuştur.
10|4|Ses olayları|“Pazar ertesi > pazartesi, Gegibüze > Gebze” örneklerinde hangi ses olayı vardır?|Hece tekleşmesi|Geçişme|Tekleşme|Daralma|Peş peşe gelen benzer iki heceden biri düşmüştür.
10|5|Ses olayları|“Gel-me-yor > gelmiyor” örneğinde hangi ses olayı vardır?|Daralma|Erime|Ses düşmesi|Benzetme|Hecedeki e ünlüsü daralarak i olmuştur.
10|5|Ses olayları|“Bir > bi, geliyor > geliyo, ısıcak > sıcak” örneklerinde hangi ses olayı vardır?|Ses düşmesi|Ses türemesi|Daralma|Toplaşma|Kelime içindeki bir ses düşmüştür.
10|5|Ses olayları|Ses düşmesinde düşen ses için hangisi doğrudur?|Ünlü ya da ünsüz olabilir|Yalnızca ünlü olabilir|Yalnızca ünsüz olabilir|Yalnızca h sesi olabilir|Düşen ses ünlü ya da ünsüz olabilir.
10|5|Ses olayları|“Stavros > istavroz, station > istasyon, şehr > şehir” örneklerinde hangi ses olayı vardır?|Ses türemesi|Ses düşmesi|Göçüşme|Örnekseme|Kelimede önceden olmayan bir ses türemiştir.
10|5|Ses olayları|“Aşlama > haşlama, örgüç > hörgüç” örneklerinde hangi ses türemiştir?|h|ş|ç|a|Kelime başında h sesi türemiştir.
10|5|Ses olayları|Bir kelimenin örnek alınarak başka kelimelerin türetilmesine ne denir?|Örnekseme|Benzetme|Geçişme|Nöbetleşe kullanım|Bu olaya örnekseme denir.
10|5|Ses olayları|“Mekanizasyon > uydurmasyon, atmasyon” örneği hangi ses olayıdır?|Örnekseme|Ses türemesi|Göçüşme|Toplaşma|mekanizasyon örnek alınarak yeni kelimeler türetilmiştir.
10|5|Söz varlığı|GTS’ye göre söz varlığı nedir?|Bir dildeki sözlerin bütünü|Bir dilin ses sistemi|Bir dilin ekleri|Bir dilin yazım kuralları|Söz varlığı bir dildeki sözlerin bütünüdür.
10|5|Söz varlığı|Aşağıdakilerden hangisi söz varlığının eş anlamlılarından biri değildir?|Biçimbirim|Söz dağarcığı|Kelime hazinesi|Vokabüler|GTS’de söz hazinesi, söz dağarcığı, kelime hazinesi, vokabüler gibi karşılıklar verilir.
10|5|Söz varlığı|Yaman’a göre Türkçenin söz varlığı neleri kapsar?|Kökenine bakılmaksızın Türkçe konuşanların anladığı bütün söz ve yapıları|Yalnızca Türkçe kökenli kelimeleri|Sadece sözlükteki kelimeleri|Yalnızca yazı dilindeki kelimeleri|Yaman kökeni dikkate almaz; anlaşılan bütün sözleri sayar.
10|5|Söz varlığı|“Bir dildeki sözlerin bütünü” tanımı söz varlığının neyi de içerdiğini düşündürür?|Konuşma dilini ve ağızları|Yalnızca yazı dilini|Yalnızca eski metinleri|Sadece terimleri|Söz varlığı yazı diliyle sınırlı değildir; konuşma dili ve ağızlar da girer.
10|5|Söz varlığı|Ünitede hangisinin tespit edilmesinin aşağı yukarı mümkün olduğu söylenir?|Türkiye Türkçesinin söz varlığı|Türkçenin genel söz varlığı|Bütün dillerin söz varlığı|Ana Altaycanın söz varlığı|Türkçenin genelini tespit zordur; Türkiye Türkçesininki aşağı yukarı mümkündür.
10|5|Söz varlığı|Organ adları, akrabalık adları, sayı adları ve temel fiiller söz varlığının hangi kısmını oluşturur?|Temel söz varlığı|Terimler|Deyimler|Eş dizimlilikler|Bunlar temel söz varlığıdır.
10|5|Söz varlığı|Türkçenin söz varlığı bakımından zengin olmasının temel sebebi nedir?|Sınırsız türetme yeteneği|Yabancı kelime sayısının çokluğu|Alfabesinin uzunluğu|Çok eski olması|Zenginliğin temel sebebi sınırsız türetme yeteneğidir.
10|6|Söz varlığı|“Gözsül” kelimesi için ünitede ne söylenir?|Morfolojik olarak doğrudur, gelecekte bir anlam alanına karşılık gelebilir|Yanlış türetilmiş bir kelimedir|Arapça kökenlidir|Çok kullanılan bir kelimedir|gözsül henüz yok ama morfolojik olarak doğru bir müstakbel kelimedir.
10|6|Söz varlığı|“Var > varsıl, yok > yoksul” örnekleri neyi gösterir?|Türkçenin kök ve yapım ekleriyle türetme yeteneğini|Ses düşmesini|Göçüşmeyi|Yabancı kelime alıntısını|Bu örnekler Türkçenin türetme yeteneğini gösterir.
`;
