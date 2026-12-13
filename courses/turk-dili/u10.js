// Ünite 10 · Ses Olayları, Türkçenin Söz Varlığı I. Kaynak: turk-dili/pdf/tdi101_unite10.pdf ("p" = PDF sayfası).

export const unit = {
  n: 10,
  title: 'Ses Olayları ve Söz Varlığı I',
  short: '14 ses olayı',
  color: '#2F7F8F',
  e: '🔄',
  cards: [
    { id: '10-neden', e: '🤔', t: 'Ses olayları neden olur?', p: 4,
      s: ['Dillerde zamanla **fonetik**, yani ses değişiklikleri olur.',
          'Bunun üç sebebi vardır. Birincisi **en az çaba kanunudur**. Yani insanlar kolay söylemek ister.',
          'İkincisi **modadır**. Üçüncüsü, kelimelerin dilin **ses kurallarına** uydurulmasıdır.',
          'Türk dilinde birçok ses olayı vardır. Ünitede **14 tanesi** anlatılır.'],
      q: 'Ses olaylarının sebepleri arasında hangisi sayılır?', a: 'En az çaba kanunu, moda, dilin fonetik kurallarına uydurma',
      h: 'Tembellik (en az çaba) + Moda + Kurala uydurma. “Tembel Modacı Kuralcı.”' },
    { id: '10-nobet', e: '🔁', t: 'Nöbetleşe kullanım, ikizleşme, tekleşme', p: 4,
      s: ['**1. Nöbetleşe kullanım**: Bir kelime **iki biçimde** kullanılır.',
          'Örneğin makine ve makina. Menemen ve melemen. Meyve ve meyva.',
          '**2. İkizleşme**: Bir ünsüz zamanla **ikiye katlanır**.',
          'Örneğin çulık kelimesi çulluk oldu. İsiz kelimesi ıssız oldu. Elig kelimesi elli oldu.',
          '**3. Tekleşme**: Çift olan ünsüz **teke** iner.',
          'Örneğin zann kelimesi zan oldu. Hiss kelimesi his oldu. Hassasiyyet kelimesi hassasiyet oldu.'],
      x: ['Nöbetleşe: **makine** ve **makina**. İkisi de duyulur.', 'İkizleşme: **elig** kelimesi **elli** oldu.', 'Tekleşme: **hiss** kelimesi **his** oldu.'],
      q: '“Zann > zan, hiss > his” örneklerinde hangi ses olayı vardır?', a: 'Tekleşme',
      h: 'Nöbetleşe = iki şekil nöbet tutar. İkizleşme = l, ll olur (elli). Tekleşme = ss, s olur (his).' },
    { id: '10-benzetme', e: '🪞', t: 'Benzetme ve göçüşme', p: 4,
      s: ['**4. Benzetme**: Bir ses, yanındaki sesi **kendine benzetir**.',
          'Örneğin ög+süz **öksüz** oldu. Ötümsüz s sesi, g sesini de ötümsüz yaptı. Böylece g, k oldu.',
          'Basturma kelimesi **pastırma** oldu. s ve t sesleri b’yi de ötümsüz yaptı.',
          '**5. Göçüşme**: Kelimedeki sesler **yer değiştirir**.',
          'Örneğin ekşi ve eşki. Kirpik ve kiprik. Kibrit ve kirbit. **Toprak ve torpak**. Köprü ve körpü.'],
      x: ['Benzetme: **ög + süz**, yani **öksüz**. s sesi g’yi k yaptı.', 'Göçüşme: **toprak** ve **torpak**. r ile p yer değiştirdi.'],
      q: '“Toprak x torpak, köprü x körpü” örneklerinde hangi ses olayı vardır?', a: 'Göçüşme',
      h: 'Göçüşme = sesler göç eder, yer değiştirir (kirpik ↔ kiprik). Benzetme = ses komşusuna benzer (ög-süz, öksüz).' },
    { id: '10-kaynasma', e: '🫠', t: 'Ünsüz kaynaşması, erime, toplaşma', p: 4,
      s: ['**6. Ünsüz kaynaşması**: Yan yana iki ünsüz **tek ünsüze** dönüşür.',
          'Örneğin ben+ge önce benge, sonra **bana** oldu. Karanguluk önce karaŋuluk, sonra **karanlık** oldu.',
          '**7. Erime**: Önceki ünlü açıksa bazı ünsüzler **erir**. Yani kaybolur.',
          'Örneğin sahlep **salep** oldu. Sağlam **salam** oldu. Yağmur yamur oldu.',
          '8. Toplaşma: Yan yana iki ünlü **tek ünlü** olur. Bu olay **yabancı** kelimelerde görülür.',
          'Örneğin maniak **manyak** oldu. Boreas önce boryas, sonra **poyraz** oldu.'],
      x: ['Kaynaşma: **ben + ge**, sonunda **bana**', 'Erime: **yağmur**, yani **yamur**. ğ eridi.', 'Toplaşma: **maniak**, yani **manyak**'],
      q: '“Yağmur > yamur, sağlam > salam” örneklerinde hangi ses olayı vardır?', a: 'Erime',
      h: 'Erime = ğ ve h kar gibi erir (yağmur, yamur). Toplaşma = iki ünlü toplanır (boreas, poyraz).' },
    { id: '10-gecisme', e: '🔀', t: 'Geçişme ve hece tekleşmesi', p: 4,
      s: ['**9. Geçişme**: Hep birlikte kullanılan iki kelime **iç içe geçer**. Tek kelime olur.',
          'Bunun bir şartı vardır: İlk kelime **ünlüyle bitmeli**. İkinci kelime **ünlüyle başlamalı**.',
          'Örneğin ne üçün **niçin** oldu. Ne asıl **nasıl** oldu. Bu ile böyle oldu.',
          'Kahve altı **kahvaltı** oldu. Sütlü aş sütlaç oldu.',
          '**10. Hece tekleşmesi**: Art arda gelen **aynı ya da benzer iki heceden biri** düşer.',
          'Örneğin pazar ertesi **pazartesi** oldu. Gegibüze **Gebze** oldu. Ota+taçı otacı oldu.'],
      x: ['Geçişme: **ne + asıl**, yani **nasıl**', 'Geçişme: **kahve altı**, yani **kahvaltı**', 'Hece tekleşmesi: **pazar ertesi**, yani **pazartesi**'],
      q: 'Geçişme olabilmesi için hangi şart gerekir?', a: 'İlk sözcük ünlüyle bitmeli, ikinci sözcük ünlüyle başlamalı',
      h: 'Geçişme: ünlü + ünlü kucaklaşır (kahve + altı = kahvaltı). Hece tekleşmesi: “er-er” iki hece, biri gider (pazartesi).' },
    { id: '10-daralma', e: '📉', t: 'Daralma, ses düşmesi, ses türemesi', p: 5,
      s: ['11. Daralma: Hecedeki ünlü **daralır**. Örneğin gel-me-yor **gelmiyor** oldu.',
          '**12. Ses düşmesi**: Bir ünlü ya da ünsüz **düşer**.',
          'Örneğin bir **bi** oldu. Geliyor **geliyo** oldu. Umutlu mutlu oldu. Isıcak sıcak oldu. Isıtma sıtma oldu.',
          '**13. Ses türemesi**: Önceden olmayan bir ses **ortaya çıkar**.',
          'Örneğin stavros **istavroz** oldu. Station **istasyon** oldu. Fikr fikir oldu. Şehr şehir oldu.',
          'Aşlama **haşlama** oldu. Örgüç hörgüç oldu. Öyük höyük oldu.'],
      x: ['Daralma: gel-**me**-yor, yani gel**mi**yor', 'Ses düşmesi: gel**iyor**, yani gel**iyo**', 'Ses türemesi: **station**, yani **istasyon**. Başa i türedi.'],
      q: '“Station > istasyon, fikr > fikir” örneklerinde hangi ses olayı vardır?', a: 'Ses türemesi',
      h: 'Türeme = ses EKLENİR (i-stasyon, h-örgüç). Düşme = ses GİDER (ı-sıcak, sıcak). Daralma = e, i olur (gelmiyor).' },
    { id: '10-ornekseme', e: '🧬', t: 'Örnekseme', p: 5,
      s: ['**14. Örnekseme**: Bir kelime **örnek alınır**. Ona benzeyen yeni kelimeler türetilir.',
          '**Mekanizasyon** örnek alındı. Böylece **uydurmasyon** ve atmasyon türedi.',
          '**Alkolik** örnek alındı. Böylece **işkolik**, çaykolik ve aşkolik türedi.'],
      x: ['**uydurmasyon**: “mekanizasyon” kelimesine benzetildi.', '**işkolik**: “alkolik” kelimesine benzetildi.'],
      q: '“Alkolik” örneğinden “işkolik, çaykolik” kelimelerinin türetilmesi hangi ses olayıdır?', a: 'Örnekseme',
      h: 'Örnekseme = kalıbı kopyala: alko-LİK, iş-KOLİK. “Bir örnek, çok kopya.”' },
    { id: '10-sozvarligi', e: '📖', t: 'Söz varlığı nedir?', p: 5,
      s: ['GTS’ye göre söz varlığı, **bir dildeki sözlerin bütünüdür**.',
          '**Yaman**’a göre Türkçenin söz varlığı, Türkçe konuşanların anladığı **bütün söz ve yapılardır**.',
          'Yaman’a göre kelimenin nereden geldiğine bakılmaz.',
          'Söz varlığı sadece **yazı dili** değildir. **Konuşma dilini** ve ağızları da içerir.',
          'Zaman da önemlidir. Türkçenin **genel** söz varlığını bulmak çok zordur.',
          'Ama **Türkiye Türkçesinin** söz varlığını bulmak aşağı yukarı mümkündür.'],
      x: ['Söz varlığının diğer adları: söz hazinesi, söz dağarcığı, kelime hazinesi, vokabüler.'],
      q: 'Yaman’a göre Türkçenin söz varlığı neyden oluşur?', a: 'Kökenine bakılmaksızın Türkçe konuşanların anladığı bütün söz ve yapılardan',
      h: 'Söz varlığı = dilin kumbarası. Yaman: “Nereden geldiği önemli değil, anlıyorsak bizimdir.”' },
    { id: '10-unsurlar', e: '🧺', t: 'Söz varlığının unsurları', p: 5,
      s: ['Bir dilin söz varlığında şunlar vardır: **deyimler**, **atasözleri**, ikilemeler, eş dizimlilikler ve terimler.',
          'Bir de **temel söz varlığı** vardır.',
          'Temel söz varlığı şunlardır: organ adları, akrabalık adları, sayı adları ve temel fiiller.',
          'Bunların dışında başka unsurlar da vardır.'],
      x: ['Deyim: **göz atmak**', 'Atasözü: **Damlaya damlaya göl olur.**', 'İkileme: **yavaş yavaş**', 'Eş dizim: **karar vermek**'],
      q: 'Organ adları, akrabalık adları ve sayı adları söz varlığının hangi bölümüne girer?', a: 'Temel söz varlığı',
      h: 'D-A-İ-E-T + Temel: “Dedem Akşam İkindide Ekmek Tuttu.” Temel = el, anne, bir, gel-.' },
    { id: '10-zengin', e: '💎', t: 'Türkçe neden zengindir?', p: 6,
      s: ['Türkçenin söz varlığı **çok zengindir**.',
          'Bunun temel sebebi **sınırsız türetme yeteneğidir**. Çünkü Türkçe **eklemeli** bir dildir.',
          'Örneğin tek bir kökten birçok kelime türer: göz, gözcü, gözcülük, gözlük, gözsüz, gözlü, gözük-, gözle-, gözlem.',
          'Damak kelimesinden damaksıl, var kelimesinden varsıl, yok kelimesinden yoksul türedi.',
          '**Gözsül** kelimesi henüz yok. Ama **kurallara uygundur**.',
          'Bunlar **müstakbel**, yani gelecekteki kelimelerimizdir. Bugün olmamaları, hiç olmayacakları anlamına gelmez.'],
      x: ['**var**, yani **varsıl**: zengin', '**yok**, yani **yoksul**', '**gözsül**: henüz yok ama kurala uygun. Bir gün kullanılabilir.'],
      q: 'Türkçenin söz varlığının zengin olmasının temel sebebi nedir?', a: 'Sınırsız türetme yeteneği (eklemeli olması)',
      h: 'Kök + ek = sınırsız Lego. “gözsül” bugün yok, yarın olabilir: müstakbel kelime.' }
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
10|5|Ses olayları|Ses düşmesinde düşen ses için hangisi doğrudur?|Ünlü ya da ünsüz olabilir|Her zaman sözcüğün ilk ünlüsüdür|Kural olarak sözcüğün son ünsüzüdür|Ünlü düşebilir, ancak ünsüz yalnız değişebilir|Düşen ses ünlü ya da ünsüz olabilir.|Ünsüz düşebilir, ancak ünlü yalnız daralabilir
10|5|Ses olayları|“Stavros > istavroz, station > istasyon, şehr > şehir” örneklerinde hangi ses olayı vardır?|Ses türemesi|Ses düşmesi|Göçüşme|Örnekseme|Kelimede önceden olmayan bir ses türemiştir.
10|5|Ses olayları|“Aşlama > haşlama, örgüç > hörgüç” örneklerinde hangi ses türemiştir?|h|ş|ç|a|Kelime başında h sesi türemiştir.
10|5|Ses olayları|Bir kelimenin örnek alınarak başka kelimelerin türetilmesine ne denir?|Örnekseme|Benzetme|Geçişme|Nöbetleşe kullanım|Bu olaya örnekseme denir.
10|5|Ses olayları|“Mekanizasyon > uydurmasyon, atmasyon” örneği hangi ses olayıdır?|Örnekseme|Ses türemesi|Göçüşme|Toplaşma|mekanizasyon örnek alınarak yeni kelimeler türetilmiştir.
10|5|Söz varlığı|GTS’ye göre söz varlığı nedir?|Bir dildeki sözlerin bütünü|Bir dilin ses sistemi|Bir dilin ekleri|Bir dilin yazım kuralları|Söz varlığı bir dildeki sözlerin bütünüdür.
10|5|Söz varlığı|Aşağıdakilerden hangisi söz varlığının eş anlamlılarından biri değildir?|Biçimbirim|Söz dağarcığı|Kelime hazinesi|Vokabüler|GTS’de söz hazinesi, söz dağarcığı, kelime hazinesi, vokabüler gibi karşılıklar verilir.
10|5|Söz varlığı|Yaman’a göre Türkçenin söz varlığı neleri kapsar?|Kökenine bakılmaksızın Türkçe konuşanların anladığı bütün söz ve yapıları|Bir sözlüğün madde başı yaptığı tek sözcükler|Yalnızca Türkçe köklerden türeyen ve yazı dilinde olan sözcükler|Dilde kullanılsa da yalnızca yabancı kökenli söz ve yapılar|Yaman kökeni dikkate almaz; anlaşılan bütün sözleri sayar.|Sözcük kökenine bakılmaksızın yalnızca resmî yazışmada bulunan yapılar
10|5|Söz varlığı|“Bir dildeki sözlerin bütünü” tanımı söz varlığının neyi de içerdiğini düşündürür?|Konuşma dilini ve ağızları|Yalnızca yazı dili ve resmî kullanımlarını|Sözlü dili değil, yazılı edebiyatı ve bilimsel terimleri|Yalnızca yazılı eserlerde kullanılan deyimleri ve kalıpları|Söz varlığı yazı diliyle sınırlı değildir; konuşma dili ve ağızlar da girer.|Yalnızca sözlükte standart biçim olarak verilen kelimeleri
10|5|Söz varlığı|Ünitede hangisinin tespit edilmesinin aşağı yukarı mümkün olduğu söylenir?|Türkiye Türkçesinin söz varlığı|Türkçenin genel söz varlığı|Bütün dillerin söz varlığı|Ana Altaycanın söz varlığı|Türkçenin genelini tespit zordur; Türkiye Türkçesininki aşağı yukarı mümkündür.
10|5|Söz varlığı|Organ adları, akrabalık adları, sayı adları ve temel fiiller söz varlığının hangi kısmını oluşturur?|Temel söz varlığı|Terimler|Deyimler|Eş dizimlilikler|Bunlar temel söz varlığıdır.
10|5|Söz varlığı|Türkçenin söz varlığı bakımından zengin olmasının temel sebebi nedir?|Sınırsız türetme yeteneği|Yabancı kelime sayısının çokluğu|Alfabesinin uzunluğu|Çok eski olması|Zenginliğin temel sebebi sınırsız türetme yeteneğidir.
10|6|Söz varlığı|“Gözsül” kelimesi için ünitede ne söylenir?|Morfolojik olarak doğrudur, gelecekte bir anlam alanına karşılık gelebilir|Yanlış türetilmiş bir kelimedir|Arapça kökenlidir|Çok kullanılan bir kelimedir|gözsül henüz yok ama morfolojik olarak doğru bir müstakbel kelimedir.
10|6|Söz varlığı|“Var > varsıl, yok > yoksul” örnekleri neyi gösterir?|Türkçenin kök ve yapım ekleriyle türetme yeteneğini|Ses düşmesini|Göçüşmeyi|Yabancı kelime alıntısını|Bu örnekler Türkçenin türetme yeteneğini gösterir.
`;
