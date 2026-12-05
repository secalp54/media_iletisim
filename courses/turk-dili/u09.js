// Ünite 9 · Türk Dilinin Genel Fonolojik Özellikleri. Kaynak: turk-dili/pdf/tdi101_unite9.pdf ("p" = PDF sayfası).

export const unit = {
  n: 9,
  title: 'Fonoloji: Ses Bilgisi',
  short: 'Ses uyumları',
  color: '#B0413E',
  e: '🔊',
  cards: [
    { id: '9-fonoloji', e: '👂', t: 'Fonoloji (ses bilimi)', p: 4,
      s: ['GTS tanımı: “**Dildeki sesleri işlevleri açısından** inceleyen dil bilimi kolu.”',
          'Fonoloji = **ses bilgisi / ses bilimi**.',
          'Bu ünitede Türkiye Türkçesinin **beş temel ses özelliği** anlatılır.'],
      q: 'Dildeki sesleri işlevleri açısından inceleyen dil bilimi koluna ne denir?', a: 'Fonoloji',
      h: 'Fon = ses (telefon, megafon). Fonoloji = ses bilimi.' },
    { id: '9-diftong', e: '🎶', t: '1) Türkçede diftong yoktur', p: 4,
      s: ['**Diftong:** iki ünlünün **yan yana** gelip birbirini takiben söylenmesi.',
          '**Türkçede diftong yoktur**; ama bu kural **yazı dili** için geçerlidir.',
          'Diftonglu kelimeler **Türkçe kökenli değildir**: **reis**.',
          '**Konuşma dilinde**, özellikle **/ğ/** iki ünlü arasında kalınca diftong oluşabilir: **soğuk > souk**.'],
      x: ['Diftonglu kelime (Türkçe kökenli değil): **reis** → e ile i yan yana',
          'Konuşmada: so**ğ**uk → **souk**'],
      q: 'İki ünlünün yan yana gelip birbirini takiben söylenmesine ne denir?', a: 'Diftong',
      h: 'Di = iki, ftong = ses. İki ünlü yan yana = yabancı (re-is). Türkçe ünlüler yan yana oturmaz.' },
    { id: '9-uyum', e: '🎵', t: '2) Ses uyumları', p: 4,
      s: ['Türkçede **kökler ile ekler arasında** ses uyumları vardır.',
          'Ses uyumları hem **ünlüler** hem **ünsüzler** için geçerlidir.',
          'Ünlü uyumları iki başlıktır: **büyük ünlü uyumu** (kalınlık-incelik) ve **küçük ünlü uyumu** (düzlük-yuvarlaklık).'],
      q: 'Ünlü uyumları hangi iki başlık altında incelenir?', a: 'Büyük ünlü uyumu ve küçük ünlü uyumu',
      h: 'BÜYÜK = kalın/ince (ağır mı hafif mi). KÜÇÜK = düz/yuvarlak (dudak şekli).' },
    { id: '9-buyuk', e: '⚖️', t: 'Büyük ünlü uyumu', p: 4,
      s: ['Bir kelimedeki ünlülerin **kalınlık-incelik** bakımından uyumlu olmasıdır.',
          '**Kalın ünlüler: a, ı, o, u**',
          '**İnce ünlüler: e, i, ö, ü**',
          'Türkçe için **çok temel** bir kuraldır; ama bazı **ekler** bu uyuma **aykırıdır**.'],
      x: ['✅ **kapı-lar** (a-ı-a: hepsi kalın)',
          '✅ **gözlük-ler** (ö-ü-e: hepsi ince)',
          '❌ **kitap** (i-a: uymaz → Arapça kökenli)'],
      q: 'Büyük ünlü uyumu ünlülerin hangi özelliğiyle ilgilidir?', a: 'Kalınlık-incelik',
      h: 'Kalın: “a-ı-o-u” → “AIOU, kalın ses.” İnce: “e-i-ö-ü” → “Eİ ÖÜ, ince süt.”' },
    { id: '9-aykiri', e: '🚫', t: 'Büyük ünlü uyumuna uymayan ekler', p: 5,
      s: ['**-yor:** şimdiki zaman eki. Eskiden **yorı-** biçiminde bir **fiildi**. (kalkıyorum, geliyorum)',
          '**-ki:** aitlik eki. Eskiden **kalın şekilleri** de vardı. (benimki, akşamki)',
          '**-ken:** zarf-fiil eki. Eskiden **iken** biçiminde ayrı bir kelimeydi.',
          'Bu ekler eskiden ayrı kelime ya da farklı şekilli oldukları için uyuma girmez.'],
      x: ['gel**iyor** → e-i-**o**: ince kelimeye kalın ek',
          'akşam**ki** → a-a-**i**: kalın kelimeye ince ek',
          'okul**ken** → o-u-**e**: uyum bozuldu'],
      q: 'Şimdiki zaman eki -yor’un büyük ünlü uyumuna uymamasının sebebi nedir?', a: 'Eskiden yorı- biçiminde ayrı bir fiil olması',
      h: 'YOR-Kİ-KEN → “YORgun Kİzim KEN”di. Üçü de inatçı, uyuma uymaz.' },
    { id: '9-kucuk', e: '👄', t: 'Küçük ünlü uyumu', p: 5,
      s: ['Ünlülerin **düzlük-yuvarlaklık** bakımından uyumu.',
          'Düz ünlüyle başlayan kelime **düz** ünlülerle devam eder.',
          'Yuvarlak ünlüyle başlayan kelime **düz-geniş** ya da **dar-yuvarlak** ünlülerle devam eder.',
          'Geçmişi **çok eski değildir**: **Eski Anadolu Türkçesinde yoktur**; Batı Türkçesinde **Osmanlıcanın son dönemlerinde** yerleşir.',
          'Çağdaş lehçelerde her zaman görülmez: **Kazakça ve Kırgızca**da ünlüleri **yuvarlaklaştırma** eğilimi vardır.'],
      x: ['✅ **okul-u** (o → u: yuvarlak devam)',
          '✅ **kapı-yı** (a → ı: düz devam)',
          '✅ **göz-ler** (ö → e: yuvarlaktan sonra düz-geniş olabilir)'],
      q: 'Küçük ünlü uyumu ünlülerin hangi özelliğiyle ilgilidir?', a: 'Düzlük-yuvarlaklık',
      h: 'Dudağın şekli: düz (gülümse) / yuvarlak (öp). Küçük uyum “küçük yaşta” (Osmanlı sonu) gelir.' },
    { id: '9-otumlu', e: '🎤', t: 'Ötümlü ve ötümsüz sesler', p: 5,
      s: ['Çıkarken **ses tellerini titreştiren** seslere **ötümlü** denir.',
          'Titreştirmeyenlere **ötümsüz** denir.',
          '**Ünlülerin tamamı ötümlüdür.**',
          'Ünsüzlerde hem ötümlü hem ötümsüz sesler vardır.'],
      x: ['Ötümlü: **b, c, d, g** (boğazına dokun, titrer)',
          'Ötümsüz: **p, ç, t, k** (titremez)'],
      q: 'Ses tellerini titreştirerek çıkan seslere ne denir?', a: 'Ötümlü sesler',
      h: 'Elini boğazına koy: titriyorsa ÖTÜYOR → ötümlü. “Fıstıkçı Şahap” sesleri titremez → ötümsüz.' },
    { id: '9-bas', e: '🚪', t: '3) Kelime başında bulunamayan sesler', p: 5,
      s: ['Türkçe kelimelerin başında şu sesler bulunamaz: **c, ğ, l, m, p, r, ş, v, z, h, f, g (art ünlülü)**.',
          'Örnekler (Türkçe kökenli değil): **can, limon, mandalina, pırasa, Rize, şanlı, vize, harf**.',
          'İstisna: **yansıma kelimeler** ve **çocuk diline** ait kelimeler: **meme, fısıltı, vızırtı, zırıltı**.'],
      x: ['**limon, pırasa, vize** → başta l, p, v: Türkçe kökenli değil',
          'İstisna: **vızır, fısıltı** (yansıma) · **meme** (çocuk dili)'],
      q: 'Kelime başında bulunamayan seslerle ilgili kural hangi kelimelerde geçerli değildir?', a: 'Yansıma kelimelerde ve çocuk diline ait kelimelerde',
      h: 'Kapıdaki bekçi: “L-M-R-Z ile başlayan giremez!” Ama vızz, fıss (yansıma) ve mama (çocuk) torpilli.' },
    { id: '9-han', e: '👑', t: 'Kan > han, katun > hatun', p: 6,
      s: ['Türkçe kelimeler **/h/** sesiyle başlayamaz.',
          'Ama eski dönemdeki **kan, katun** kelimeleri zamanla **han, hatun** olmuştur.',
          'Bu yüzden “h ile başlıyor, öyleyse Türkçe değil” demek **mümkün değildir**.',
          'Dil **canlı** bir varlık olduğu için sürekli **dönüşür**.'],
      q: '“Han” ve “hatun” kelimeleri eski Türkçede hangi biçimdeydi?', a: 'Kan ve katun',
      h: 'Kağan → Kan → Han. Katun → Hatun. K yumuşadı, H oldu.' },
    { id: '9-son', e: '🔚', t: '4) Kelime sonunda bulunamayan sesler', p: 6,
      s: ['Türkçe kelimelerin sonunda bulunamayanlar: **b, c, d, g, ġ, j**.',
          'Bu seslerle biten kelimeler dilimize girince **değiştiririz**: **derd > dert**, **aheng > ahenk**.',
          'Eski Türkçede bazı kelimelerin sonunda **/b/** vardı (**eb, sab**); zamanla **/v/** oldu (ev, sav).',
          'Eski Türkçedeki sondaki **/d/** zamanla **/y/** oldu: **kod- > koy-**.',
          '3. ve 4. maddeler **her kelime için** doğru sonuca götürmeyebilir; bu özellikler **Türkiye Türkçesi** için geçerlidir.'],
      x: ['**derd** → dert · **aheng** → ahenk (sondaki d, g sertleşti)',
          '**eb** → ev · **kod-** → koy-'],
      q: '“Derd > dert, aheng > ahenk” örnekleri hangi kuralı gösterir?', a: 'Türkçede kelime sonunda b, c, d, g bulunamaz',
      h: 'Sonda yumuşak durmaz, sertleşir: d→t, g→k. “Derdin sonu dert.”' },
    { id: '9-yan', e: '🔗', t: '5) Köklerde ünsüzler yan yana', p: 6,
      s: ['Türkçede kelime **köklerinde** yalnızca **bazı ünsüzler** yan yana bulunabilir.',
          'Yani her ünsüz çifti Türkçe bir kökte bulunmaz.',
          'Özet: Türkiye Türkçesinin beş ses özelliği → **diftong yok**, **ses uyumları**, **başta yasak sesler**, **sonda yasak sesler**, **köklerde sınırlı ünsüz yan yanalığı**.'],
      q: 'Türkçede kelime köklerinde ünsüzlerin yan yana gelmesiyle ilgili hangisi doğrudur?', a: 'Yalnızca bazı ünsüzler yan yana bulunabilir',
      h: 'Beş kural: D-U-B-S-Y → “Dondurma Uzun Bekletilirse Sulanır, Yazık.”' },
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
9|4|Ses uyumları|Türkçede ses uyumları nerede görülür?|Kökler ile köklere eklenen ekler arasında|Yalnızca cümleler arasında|Yalnızca yabancı kelimelerde|Sadece noktalama işaretlerinde|Ses uyumları kök ve ekler arasındadır.
9|4|Ses uyumları|Ses uyumları hangi sesler için geçerlidir?|Hem ünlüler hem ünsüzler|Yalnız ünlüler|Yalnız ünsüzler|Yalnız yabancı sesler|Ünite ses uyumlarının ünlüler ve ünsüzler için geçerli olduğunu söyler.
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
9|6|Kelime sonu|Ünitede hangi maddelerin her kelime için doğru sonuca götürmeyebileceği belirtilir?|3. ve 4. maddeler (kelime başı ve sonu kuralları)|1. ve 2. maddeler|Yalnız 5. madde|Hiçbiri|Kelime başı ve sonu kuralları her kelimede bizi doğru sonuca götürmeyebilir.
9|6|Ünsüzler|Türkçede kelime köklerinde ünsüzlerle ilgili hangisi doğrudur?|Yalnızca bazı ünsüzler yan yana bulunabilir|Bütün ünsüzler yan yana bulunabilir|Hiçbir ünsüz yan yana gelemez|Ünsüzler sadece ekte bulunur|Beşinci madde: köklerde yalnızca bazı ünsüzler yan yana bulunabilir.
`;
