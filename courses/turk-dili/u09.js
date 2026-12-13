// Ünite 9 · Türk Dilinin Genel Fonolojik Özellikleri. Kaynak: turk-dili/pdf/tdi101_unite9.pdf ("p" = PDF sayfası).

export const unit = {
  n: 9,
  title: 'Fonoloji: Ses Bilgisi',
  short: 'Ses uyumları',
  color: '#B0413E',
  e: '🔊',
  cards: [
    { id: '9-fonoloji', e: '👂', t: 'Fonoloji: ses bilimi', p: 4,
      s: ['GTS’ye göre **fonoloji**, dildeki sesleri **işlevlerine göre** inceleyen dil bilimi koludur.',
          'Fonoloji, **ses bilgisi** ya da ses bilimi demektir.',
          'Bu ünitede Türkiye Türkçesinin **beş temel ses özelliği** anlatılır.'],
      q: 'Dildeki sesleri işlevleri açısından inceleyen dil bilimi koluna ne denir?', a: 'Fonoloji',
      h: 'Fon = ses (telefon, megafon). Fonoloji = ses bilimi.' },
    { id: '9-diftong', e: '🎶', t: '1. özellik: Türkçede diftong yoktur', p: 4,
      s: ['**Diftong**, iki ünlünün **yan yana** gelip art arda söylenmesidir.',
          '**Türkçede diftong yoktur.** Ama bu kural **yazı dili** için geçerlidir.',
          'Diftonglu kelimeler **Türkçe kökenli değildir**. Örneğin **reis**.',
          '**Konuşma dilinde** diftong oluşabilir. Bu en çok ğ sesi iki ünlü arasında kalınca olur.',
          'Örneğin **soğuk** kelimesi konuşurken **souk** gibi söylenir.'],
      x: ['Diftonglu kelime: **reis**. Burada e ile i yan yanadır. Türkçe kökenli değildir.', 'Konuşmada: so**ğ**uk kelimesi **souk** gibi söylenir.'],
      q: 'İki ünlünün yan yana gelip birbirini takiben söylenmesine ne denir?', a: 'Diftong',
      h: 'Di = iki, ftong = ses. İki ünlü yan yana = yabancı (re-is). Türkçe ünlüler yan yana oturmaz.' },
    { id: '9-uyum', e: '🎵', t: '2. özellik: Ses uyumları', p: 4,
      s: ['Türkçede **kökler ile ekler arasında** ses uyumları vardır.',
          'Ses uyumları hem **ünlüler** hem **ünsüzler** için geçerlidir.',
          'Ünlü uyumları ikiye ayrılır.',
          '**Büyük ünlü uyumu** kalınlık ve incelikle ilgilidir.',
          '**Küçük ünlü uyumu** düzlük ve yuvarlaklıkla ilgilidir.'],
      q: 'Ünlü uyumları hangi iki başlık altında incelenir?', a: 'Büyük ünlü uyumu ve küçük ünlü uyumu',
      h: 'BÜYÜK = kalın ya da ince (ağır mı hafif mi). KÜÇÜK = düz ya da yuvarlak (dudak şekli).' },
    { id: '9-buyuk', e: '⚖️', t: 'Büyük ünlü uyumu', p: 4,
      s: ['**Büyük ünlü uyumu**, bir kelimedeki ünlülerin **kalınlık ve incelik** bakımından uyumlu olmasıdır.',
          '**Kalın ünlüler** şunlardır: a, ı, o, u.',
          '**İnce ünlüler** şunlardır: e, i, ö, ü.',
          'Bu kural Türkçe için **çok temeldir**. Ama bazı **ekler** bu uyuma uymaz.'],
      x: ['✅ **kapılar**: a, ı, a. Hepsi kalın.', '✅ **gözlükler**: ö, ü, e. Hepsi ince.', '❌ **kitap**: i ve a uymaz. Arapça kökenlidir.'],
      q: 'Büyük ünlü uyumu ünlülerin hangi özelliğiyle ilgilidir?', a: 'Kalınlık-incelik',
      h: 'Kalın: “a-ı-o-u”, yani “AIOU, kalın ses.” İnce: “e-i-ö-ü”, yani “Eİ ÖÜ, ince süt.”' },
    { id: '9-aykiri', e: '🚫', t: 'Büyük ünlü uyumuna uymayan ekler', p: 5,
      s: ['Üç ek büyük ünlü uyumuna uymaz.',
          'Birincisi **-yor**’dur. Şimdiki zaman ekidir. Eskiden **yorı-** biçiminde bir fiildi. Örneğin kalkıyorum, geliyorum.',
          'İkincisi **-ki**’dir. Aitlik ekidir. Eskiden **kalın biçimleri** de vardı. Örneğin benimki, akşamki.',
          'Üçüncüsü **-ken**’dir. Zarf-fiil ekidir. Eskiden **iken** biçiminde ayrı bir kelimeydi.',
          'Bu ekler eskiden ayrı kelimeydi ya da başka biçimdeydi. Bu yüzden uyuma girmez.'],
      x: ['gel**iyor**: e, i, o. İnce kelimeye kalın ek geldi.', 'akşam**ki**: a, a, i. Kalın kelimeye ince ek geldi.', 'okul**ken**: o, u, e. Uyum bozuldu.'],
      q: 'Şimdiki zaman eki -yor’un büyük ünlü uyumuna uymamasının sebebi nedir?', a: 'Eskiden yorı- biçiminde ayrı bir fiil olması',
      h: 'YOR-Kİ-KEN: “YORgun Kİzim KEN”di. Üçü de inatçı, uyuma uymaz.' },
    { id: '9-kucuk', e: '👄', t: 'Küçük ünlü uyumu', p: 5,
      s: ['**Küçük ünlü uyumu**, ünlülerin **düzlük ve yuvarlaklık** bakımından uyumudur.',
          'Düz ünlüyle başlayan kelime **düz** ünlülerle devam eder.',
          'Yuvarlak ünlüyle başlayan kelime iki türlü devam eder: **düz-geniş** ya da **dar-yuvarlak** ünlülerle.',
          'Bu uyumun geçmişi **çok eski değildir**. **Eski Anadolu Türkçesinde yoktur**.',
          'Batı Türkçesinde bu uyum **Osmanlıcanın son dönemlerinde** yerleşti.',
          'Bugünkü lehçelerde her zaman görülmez. **Kazakça** ve Kırgızcada ünlüleri yuvarlaklaştırma eğilimi vardır.'],
      x: ['✅ **okulu**: o ve u. Yuvarlakla devam eder.', '✅ **kapıyı**: a ve ı. Düzle devam eder.', '✅ **gözler**: ö ve e. Yuvarlaktan sonra düz-geniş gelebilir.'],
      q: 'Küçük ünlü uyumu ünlülerin hangi özelliğiyle ilgilidir?', a: 'Düzlük-yuvarlaklık',
      h: 'Dudağın şekli: düz (gülümse) ya da yuvarlak (öp). Küçük uyum “küçük yaşta” (Osmanlı sonu) gelir.' },
    { id: '9-otumlu', e: '🎤', t: 'Ötümlü ve ötümsüz sesler', p: 5,
      s: ['Bazı sesler çıkarken **ses tellerini titretir**. Bu seslere **ötümlü** denir.',
          'Ses tellerini titretmeyen seslere **ötümsüz** denir.',
          '**Ünlülerin hepsi ötümlüdür.**',
          'Ünsüzlerin bir kısmı ötümlü, bir kısmı ötümsüzdür.'],
      x: ['Ötümlü: **b, c, d, g**. Boğazına dokun, titrer.', 'Ötümsüz: **p, ç, t, k**. Titremez.'],
      q: 'Ses tellerini titreştirerek çıkan seslere ne denir?', a: 'Ötümlü sesler',
      h: 'Elini boğazına koy: titriyorsa ÖTÜYOR, yani ötümlü. “Fıstıkçı Şahap” sesleri titremez, yani ötümsüz.' },
    { id: '9-bas', e: '🚪', t: '3. özellik: Kelime başında bulunamayan sesler', p: 5,
      s: ['Türkçe kelimelerin başında bazı sesler bulunamaz.',
          'Bu sesler ekteki kutudadır.',
          'Bu seslerle başlayan kelimeler **Türkçe kökenli değildir**. Örneğin can, **limon**, mandalina, pırasa, Rize, şanlı, vize, harf.',
          'Ama bu kuralın istisnası vardır: **yansıma kelimeler** ve **çocuk diline** ait kelimeler.',
          'Örneğin meme, fısıltı, vızırtı ve zırıltı.'],
      x: ['Başta bulunamayan sesler: c, ğ, l, m, p, r, ş, v, z, h, f ve art ünlülü g.', '**limon, pırasa, vize**: başta l, p, v var. Türkçe kökenli değildir.', 'İstisna: **vızır, fısıltı** yansımadır. **meme** çocuk dilidir.'],
      q: 'Kelime başında bulunamayan seslerle ilgili kural hangi kelimelerde geçerli değildir?', a: 'Yansıma kelimelerde ve çocuk diline ait kelimelerde',
      h: 'Kapıdaki bekçi: “L-M-R-Z ile başlayan giremez!” Ama vızz, fıss (yansıma) ve mama (çocuk) torpilli.' },
    { id: '9-han', e: '👑', t: 'Kan > han, katun > hatun', p: 6,
      s: ['Türkçe kelimeler **h sesiyle** başlayamaz.',
          'Ama eski **kan** ve **katun** kelimeleri zamanla han ve hatun oldu.',
          'Bu yüzden şunu diyemeyiz: “h ile başlıyor, öyleyse Türkçe değil.”',
          'Dil **canlı** bir varlıktır. Bu yüzden sürekli **değişir**.'],
      q: '“Han” ve “hatun” kelimeleri eski Türkçede hangi biçimdeydi?', a: 'Kan ve katun',
      h: 'Kağan, Kan, Han. Katun, Hatun. K yumuşadı, H oldu.' },
    { id: '9-son', e: '🔚', t: '4. özellik: Kelime sonunda bulunamayan sesler', p: 6,
      s: ['Türkçe kelimelerin sonunda şu sesler bulunamaz: **b, c, d, g**, ġ ve j.',
          'Bu seslerle biten kelimeler dilimize girince onları **değiştiririz**.',
          'Eski Türkçede bazı kelimelerin sonunda **b** vardı. Örneğin eb ve sab. Bu b zamanla **v** oldu.',
          'Eski Türkçede sondaki **d** zamanla **y** oldu. Örneğin kod- fiili koy- oldu.',
          '3. ve 4. özellikler **her kelime için** doğru sonuç vermeyebilir.',
          'Bu özellikler **Türkiye Türkçesi** için geçerlidir.'],
      x: ['**derd** kelimesi **dert** oldu. **aheng** kelimesi **ahenk** oldu.', '**eb** kelimesi **ev** oldu. **sab** kelimesi **sav** oldu.', '**kod-** fiili **koy-** oldu.'],
      q: '“Derd > dert, aheng > ahenk” örnekleri hangi kuralı gösterir?', a: 'Türkçede kelime sonunda b, c, d, g bulunamaz',
      h: 'Sonda yumuşak durmaz, sertleşir: d, t olur. g, k olur. “Derdin sonu dert.”' },
    { id: '9-yan', e: '🔗', t: '5. özellik: Köklerde ünsüzler yan yana', p: 6,
      s: ['Türkçede kelime **köklerinde** sadece **bazı ünsüzler** yan yana gelebilir.',
          'Yani her ünsüz çifti Türkçe bir kökte bulunmaz.',
          'Özet: Türkiye Türkçesinin beş ses özelliği vardır.'],
      x: ['1. **Diftong yoktur.**', '2. **Ses uyumları** vardır.', '3. Bazı sesler kelime başında bulunamaz.', '4. Bazı sesler kelime sonunda bulunamaz.', '5. Köklerde sadece bazı ünsüzler yan yana gelir.'],
      q: 'Türkçede kelime köklerinde ünsüzlerin yan yana gelmesiyle ilgili hangisi doğrudur?', a: 'Yalnızca bazı ünsüzler yan yana bulunabilir',
      h: 'Beş kural: D-U-B-S-Y. “Dondurma Uzun Bekletilirse Sulanır, Yazık.”' }
  ],
  timeline: [],
  pairs: [
    ['Diftong', 'İki ünlü yan yana'], ['Kalın ünlüler', 'a, ı, o, u'], ['İnce ünlüler', 'e, i, ö, ü'],
    ['-yor', 'Eskiden yorı- fiili'], ['-ken', 'Eskiden iken'], ['Ötümlü', 'Ses tellerini titreten'],
    ['kan > han', 'h ile başlayan Türkçe kelime'], ['derd > dert', 'Sonda d bulunmaz'], ['kod- > koy-', 'Sondaki d > y'],
    ['soğuk > souk', 'Konuşma dilinde diftong'],
  ],
};

export const rows = `
9|4|Fonoloji|GTS’ye göre fonoloji nedir?|Dildeki sesleri işlevleri açısından inceleyen dil bilimi kolu|Kelimelerin yapısını inceleyen bilim|Anlamı inceleyen bilim|Cümle yapısını inceleyen bilim|Fonoloji sesleri işlevleri açısından inceler.
9|4|Diftong|Dillerde iki ünlünün yan yana gelip birbirini takiben söylenmesine ne ad verilir?|Diftong|Ünlü uyumu|Hece|Ötümlülük|İki ünlünün yan yana söylenmesi diftongdur.
9|4|Diftong|Türkçede diftong ile ilgili hangisi doğrudur?|Yazı dilinde diftong yoktur|Türkçe diftongla doludur|Diftong yalnız Türkçe kelimelerde görülür|Diftong sadece yazı dilinde görülür|Türkçede diftong yoktur; bu kural yazı dili için geçerlidir.
9|4|Diftong|Ünitede diftonglu, Türkçe kökenli olmayan kelimeye hangi örnek verilir?|Reis|Soğuk|Kalem|Dağ|Reis kelimesi diftongludur ve Türkçe kökenli değildir.
9|4|Diftong|Konuşma dilinde diftong hangi durumda oluşabilir?|/ğ/ sesi iki ünlü arasında kaldığında|Kelime sonunda b bulunduğunda|Yansıma kelimelerde|Kelime başında h olduğunda|soğuk > souk örneğinde olduğu gibi ğ iki ünlü arasında kalınca diftong oluşabilir.
9|4|Ses uyumları|Türkçede ses uyumları nerede görülür?|Kökler ile köklere eklenen ekler arasında|Bir cümledeki özne ve yüklem arasında|Birbirinden bağımsız iki sözcük arasında|Birleşik cümledeki temel ve yan yargılar arasında|Ses uyumları kök ve ekler arasındadır.|Kökler ile ayrı yazılan bağlaçlar arasında
9|4|Ses uyumları|Ses uyumları hangi sesler için geçerlidir?|Hem ünlüler hem ünsüzler|Ünlüler; ünsüzler uyum dışında kalır|Ünsüzler; ünlüler uyum dışında kalır|Yalnız kelime başındaki ünlü ve ünsüzler|Ünite ses uyumlarının ünlüler ve ünsüzler için geçerli olduğunu söyler.|Yalnız birleşik kelimelerdeki kısa ünlüler
9|4|Büyük ünlü uyumu|Büyük ünlü uyumu hangi özellikle ilgilidir?|Kalınlık-incelik|Düzlük-yuvarlaklık|Ötümlülük-ötümsüzlük|Uzunluk-kısalık|Büyük ünlü uyumu kalınlık-incelik uyumudur.
9|4|Büyük ünlü uyumu|Kalın ünlüler hangileridir?|a, ı, o, u|e, i, ö, ü|a, e, ı, i|o, ö, u, ü|Kalın ünlüler a, ı, o, u’dur.
9|4|Büyük ünlü uyumu|İnce ünlüler hangileridir?|e, i, ö, ü|a, ı, o, u|a, e, o, ö|ı, i, u, ü|İnce ünlüler e, i, ö, ü’dür.
9|5|Büyük ünlü uyumu|Aşağıdakilerden hangisi büyük ünlü uyumuna uymayan eklerden biridir?|-yor|-lar|-da|-mış|Uymayan ekler: -yor, -ki, -ken.
9|5|Büyük ünlü uyumu|-yor ekinin büyük ünlü uyumuna uymamasının sebebi nedir?|Eskiden yorı- biçiminde bir fiil olması|Arapçadan gelmesi|Çok yeni bir ek olması|Yalnızca konuşma dilinde kullanılması|-yor eskiden yorı- biçiminde bir fiildi.
9|5|Büyük ünlü uyumu|-ken ekinin büyük ünlü uyumuna uymamasının sebebi nedir?|Eskiden iken biçiminde müstakil bir kelime olması|Farsça bir ek olması|Hiç kullanılmaması|Kalın sıralı olması|-ken eskiden iken biçiminde ayrı bir kelimeydi.
9|5|Büyük ünlü uyumu|“Benimki, akşamki” örneklerinde büyük ünlü uyumuna uymayan ek hangisidir?|-ki|-im|-am|-ken|Aitlik eki -ki eskiden kalın şekilleri olsa da bugün uyuma uymaz.
9|5|Küçük ünlü uyumu|Küçük ünlü uyumu hangi özellikle ilgilidir?|Düzlük-yuvarlaklık|Kalınlık-incelik|Ötümlülük-ötümsüzlük|Uzunluk-kısalık|Küçük ünlü uyumu düzlük-yuvarlaklık uyumudur.
9|5|Küçük ünlü uyumu|Küçük ünlü uyumuna göre yuvarlak ünlüyle başlayan kelime nasıl devam eder?|Düz-geniş ya da dar-yuvarlak ünlülerle|Yalnızca düz-dar ünlülerle|Yalnızca geniş-yuvarlak ünlülerle|Herhangi bir ünlüyle|Yuvarlak ünlüden sonra düz-geniş veya dar-yuvarlak ünlü gelir.
9|5|Küçük ünlü uyumu|Küçük ünlü uyumu hangi dönemde bulunmaz?|Eski Anadolu Türkçesi|Türkiye Türkçesi|Osmanlıcanın son dönemi|Günümüz yazı dili|Eski Anadolu Türkçesinde küçük ünlü uyumu yoktur.
9|5|Küçük ünlü uyumu|Küçük ünlü uyumu Batı Türkçesinde ne zaman yerleşmeye başlamıştır?|Osmanlıcanın son dönemlerinde|Orhun Yazıtları döneminde|Karahanlı döneminde|Eski Anadolu Türkçesinde|Bu uyum Osmanlıcanın son dönemlerinde yerleşmeye başlamıştır.
9|5|Küçük ünlü uyumu|Hangi lehçelerde ünlüleri yuvarlaklaştırma eğilimi vardır?|Kazakça ve Kırgızca|Türkmence ve Azerice|Gagavuzca ve Özbekçe|Tatarca ve Başkurtça|Kazakça ve Kırgızcada yuvarlaklaştırma eğilimi vardır.
9|5|Ötümlülük|Çıkışı sırasında ses tellerini titreştiren seslere ne denir?|Ötümlü sesler|Ötümsüz sesler|Diftong|Kalın sesler|Ses tellerini titreştiren sesler ötümlüdür.
9|5|Ötümlülük|Ünlülerle ilgili hangisi doğrudur?|Ünlülerin tamamı ötümlüdür|Ünlülerin tamamı ötümsüzdür|Ünlülerin yarısı ötümlüdür|Ünlülerde ötümlülük yoktur|Ünite: ünlülerin tamamı ötümlüdür.
9|5|Ötümlülük|Ses tellerini titreştirmeden çıkan seslere ne denir?|Ötümsüz sesler|Ötümlü sesler|Ünlüler|Diftonglar|Titreştirmeyen sesler ötümsüzdür.
9|5|Kelime başı|Aşağıdakilerden hangisi Türkçede kelime başında bulunamayan seslerden biri değildir?|t|l|r|m|Bulunamayanlar: c, ğ, l, m, p, r, ş, v, z, h, f, g (art ünlülü).
9|5|Kelime başı|“Limon, pırasa, Rize, vize” kelimeleri hangi kurala örnek olarak verilmiştir?|Türkçede bazı sesler kelime başında bulunamaz|Türkçede diftong yoktur|Kelime sonunda b, c, d bulunmaz|Büyük ünlü uyumu|Bu kelimeler Türkçe kelime başında bulunmayan seslerle başlar.
9|5|Kelime başı|Kelime başında bulunamayan seslerle ilgili kural hangi kelimelerde geçerli değildir?|Yansıma kelimelerde ve çocuk diline ait kelimelerde|Bütün Türkçe kelimelerde|Fiillerde|Sayılarda|Yansıma (fısıltı, vızırtı) ve çocuk dili (meme) kelimeleri istisnadır.
9|6|Kelime başı|Türkçede kelime başında /h/ bulunmamasına rağmen “han, hatun” kelimeleri neden Türkçedir?|Eskiden kan, katun biçiminde olup zamanla değişmişlerdir|Arapçadan alınmışlardır|Çocuk diline aittirler|Yansıma kelimelerdir|kan ve katun zamanla han ve hatun olmuştur.
9|6|Kelime başı|Ünitede “h ile başlıyorsa Türkçe değildir” denemeyeceği neyle açıklanır?|Dilin canlı bir varlık olup sürekli dönüşmesiyle|Dilin hiç değişmemesiyle|Alfabenin değişmesiyle|Yazım kurallarıyla|Dil canlıdır, sürekli dönüşür; bu yüzden istisnalar vardır.
9|6|Kelime sonu|Türkçede kelime sonunda bulunamayan sesler hangileridir?|b, c, d, g, ġ, j|p, ç, t, k|l, m, n, r|a, e, ı, i|Kelime sonunda b, c, d, g, ġ, j bulunamaz.
9|6|Kelime sonu|“derd > dert, aheng > ahenk” örnekleri neyi gösterir?|Bu seslerle biten yabancı kelimelerin dilimizde değiştirilmesini|Ses türemesini|Ünlü düşmesini|Diftong oluşmasını|Sonda d ve g bulunamadığı için t ve k’ye çevrilmiştir.
9|6|Kelime sonu|Eski Türkçede kelime sonundaki /b/ sesi zamanla hangi sese dönüşmüştür?|/v/|/p/|/m/|/y/|eb ve sab örneklerinde b zamanla v olmuştur.
9|6|Kelime sonu|Eski Türkçede hece ve kelime sonunda bulunabilen /d/ sesi zamanla hangi sese dönüşmüştür?|/y/|/t/|/v/|/z/|kod- > koy- örneğinde d, y olmuştur.
9|6|Kelime sonu|Ünitede verilen fonetik özellikler hangi Türkçe için geçerlidir?|Türkiye Türkçesi|Eski Türkçe|Kazakça|Bütün Türk lehçeleri|Sıralanan özellikler Türkiye Türkçesi için geçerlidir.
9|6|Kelime sonu|Ünitede hangi maddelerin her kelime için doğru sonuca götürmeyebileceği belirtilir?|3. ve 4. maddeler (kelime başı ve sonu kuralları)|1. ve 2. maddeler (ilk iki ölçüt)|2. ve 3. maddeler (ikinci ve üçüncü ölçüt)|4. ve 5. maddeler (son iki ölçüt)|Kelime başı ve sonu kuralları her kelimede bizi doğru sonuca götürmeyebilir.|1. ve 5. maddeler (ilk ve son ölçüt)
9|6|Ünsüzler|Türkçede kelime köklerinde ünsüzlerle ilgili hangisi doğrudur?|Yalnızca bazı ünsüzler yan yana bulunabilir|Bütün ünsüzler yan yana bulunabilir|Hiçbir ünsüz yan yana gelemez|Ünsüzler sadece ekte bulunur|Beşinci madde: köklerde yalnızca bazı ünsüzler yan yana bulunabilir.
`;
