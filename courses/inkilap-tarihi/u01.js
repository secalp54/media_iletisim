// Ünite 1 · Türk İnkılâp Tarihi ve Atatürkçülük Dersini Okumanın Amacı. Kaynak: inkilap-tarihi/pdf/ati101_unite1.pdf (sunum, "p" = PDF sayfası).

export const unit = {
  n: 1,
  title: 'Dersin Amacı ve İnkılâp Kavramları',
  short: 'Amaç ve kavramlar',
  color: '#8C2F39',
  e: '🧭',
  cards: [
    { id: '1-tarih', e: '📜', t: 'Tarih nedir?', p: 2,
      s: ['Tarih, geçmişte yaşamış insanların ilişkilerini **yer ve zaman** göstererek **sebep-sonuç** ilişkisi içinde inceleyen bilimdir.',
          'Geçmişi inceler ama **bugüne ışık tutar**; bu yüzden **toplumların hafızasıdır**.',
          'Bir olayın sonucu, sonraki olayların **sebebi** olabilir.',
          'İnsanlar toplumları, toplumlar da **devletleri** kurar.',
          'Devletlerin **siyasi, iktisadi, sosyal ve kültürel** ilişkileri de tarihin konusudur.'],
      x: ['Sebep: **Fransız İnkılabı** milliyetçiliği yaydı',
          'Sonuç: Osmanlı’da **azınlık isyanları** başladı → bu sonuç da sonraki olayların **sebebi** oldu'],
      q: 'Tarih neden “toplumların hafızası” sayılır?', a: 'Geçmişi inceleyip bugüne ışık tuttuğu için',
      h: 'Tarih = YZS: Yer, Zaman, Sebep-sonuç. Hafıza gibi: dünü hatırlar, bugünü aydınlatır.' },
    { id: '1-osmanli', e: '🏚️', t: 'Osmanlı neden dağıldı?', p: 3,
      s: ['18. yüzyıl sonunda **Sanayi İnkılabı** ve **Fransız İnkılabı** yeni kavramlar getirdi.',
          'Bu kavramlar önce **Avrupa’yı**, sonra bütün dünyayı etkiledi.',
          'Osmanlı bu kavramlara göre kendini **ıslah etmeye** (düzeltmeye) çalıştı ama **istenen sonucu alamadı**.',
          'Devlet hızla dağıldı; ilk **küresel savaşa** katıldı ve grubuyla birlikte **yenik** çıktı.'],
      q: 'Dünyayı etkileyen yeni kavramları getiren iki inkılap hangileridir?', a: 'Sanayi İnkılabı ve Fransız İnkılabı',
      h: 'Fabrika + Bastil: Sanayi ve Fransız inkılabı. Osmanlı tamir etmeye çalıştı, tutmadı.' },
    { id: '1-neden', e: '🇹🇷', t: 'Bu dersi neden okuyoruz?', p: 3,
      s: ['Temel neden: **Atatürk önderliğinde** Türk Milleti’nin **Milli Mücadele** hareketini gerçekleştirmesidir.',
          'Bu hareketin **askerî aksiyonu zaferle** sonuçlandı.',
          'Sonra Osmanlı’nın siyasi varlığı **resmen sona erdirildi**.',
          'Yerine **demokratik, laik, modern** kurumlardan oluşan **Türkiye Cumhuriyeti** kuruldu.'],
      q: 'Atatürk İlkeleri ve İnkılap Tarihi dersini okumanın temel nedeni nedir?', a: 'Atatürk önderliğinde Milli Mücadele’nin gerçekleştirilmiş olması',
      h: 'Mücadele → Zafer → Osmanlı biter → Cumhuriyet başlar. Dört basamak.' },
    { id: '1-amac', e: '🎯', t: 'Dersin amacı', p: 4,
      s: ['Türk Milleti için **tarihin kırılma noktaları** olan gelişmeleri anlamak.',
          'Atatürk’ün milletin kaderini belirlemede ve **modern cumhuriyetin** kurulmasında nasıl etkili olduğunu görmek.',
          'Cumhuriyetin **sonsuza kadar yaşaması** için neler yapılması gerektiğini ortaya koymak.',
          'Gençleri ilke ve inkılapları **içselleştirmiş**, çağdaş, aydın, ülkesini seven bireyler olarak yetiştirmek.'],
      q: 'Dersin gençlerle ilgili hedefi nedir?', a: 'Atatürk ilke ve inkılaplarını içselleştirmiş, çağdaş ve aydın bireyler yetiştirmek',
      h: 'Kırılma noktası → Atatürk’ün rolü → Cumhuriyeti yaşatmak → Genç yetiştirmek.' },
    { id: '1-ilkders', e: '⚖️', t: '2547 ve “İhtilaller Tarihi”', p: 4,
      s: ['**2547 sayılı Yükseköğretim Kanunu**’na göre bu ders üniversitelerde **zorunludur**.',
          '**Ankara Hukuk Fakültesi**’nin açılışında kurucular **Mahmut Esat Bozkurt** ve **Cemil Bilsel** yeni bir ders koymaya karar verdi.',
          'Dersin adı: **“İhtilaller Tarihi”**.',
          'Amaç: Türk İnkılabını hazırlayan sebepleri ve diğer inkılaplarla **benzer ve farklı** yönlerini göstermek.'],
      q: 'Ankara Hukuk Fakültesi’nde konulan ilk dersin adı nedir?', a: 'İhtilaller Tarihi',
      h: '2547 = zorunlu. Ankara Hukuk’ta ilk ad “İhtilaller Tarihi”. Mahmut + Cemil = M&C.' },
    { id: '1-dortkisi', e: '👥', t: 'İstanbul Üniversitesi ve dört hoca', p: 5,
      s: ['Üniversite reformuyla açılan **İstanbul Üniversitesi**’nde **İnkılâp Tarihi Enstitüsü** kuruldu.',
          'İnkılap Tarihi dersi **ilk kez** üniversite öğrencilerine burada okutuldu.',
          'İlk yıl dersleri dört önemli kişi verdi:',
          '**Siyasi Tarih → Yusuf Hikmet Bayur**, **Hukuk → Mahmut Esat Bozkurt**',
          '**Ekonomi → Yusuf Kemal Tengirşek**, **Askerî → Recep Peker**'],
      q: 'İstanbul Üniversitesi’nde ilk yıl dersin askerî kısmını kim verdi?', a: 'Recep Peker',
      h: 'S-H-E-A: Siyasi=Bayur, Hukuk=Bozkurt, Ekonomi=Tengirşek, Askerî=Peker. “Bayur Bozkurt Tengirşek’e Peki dedi.”' },
    { id: '1-isimler', e: '🏷️', t: 'Dersin adı nasıl değişti?', p: 5,
      s: ['**15 Nisan 1942:** DTCF’ye bağlı **Türk İnkılâp Tarihi Enstitüsü** kuruldu; ders adı **“İnkılâp Tarihi ve Türkiye Cumhuriyeti Rejimi”** oldu.',
          '**27 Mayıs 1960** darbesiyle ders **tüm fakülte ve yüksekokullarda** okutulmaya başlandı.',
          '**1968:** dersin adı **“Türk Devrim Tarihi”** oldu.',
          '**12 Eylül 1980** darbesiyle “devrim” kelimesi çıkarıldı, ad yeniden **“Türk İnkılâp Tarihi”** oldu.'],
      x: ['1942 → **İnkılâp Tarihi ve Türkiye Cumhuriyeti Rejimi**',
          '1968 → Türk **Devrim** Tarihi',
          '1980 sonrası → Türk **İnkılâp** Tarihi'],
      q: 'Dersin adı 1968’de ne olarak değiştirildi?', a: 'Türk Devrim Tarihi',
      h: '42 Rejim → 60 herkese → 68 Devrim → 80 İnkılap. “Devrim 68’de girdi, 80’de çıktı.”' },
    { id: '1-kitap', e: '📗', t: '1980 sonrası ders kitabı', p: 6,
      s: ['1980 sonrası kurulan **özel komisyon**, dersin içeriğinde bazı değişiklikler yaptı.',
          'Yeni müfredat **“Atatürk İlkeleri ve İnkılâp Tarihi”** ders kitabı olarak basıldı.',
          'Bugün üniversitelerde okutulan dersin **ana kaynağı** o tarihte hazırlanan bu kitaptır.'],
      q: 'Bugün üniversitelerde okutulan dersin ana kaynağı nedir?', a: '1980 sonrası komisyonun hazırladığı Atatürk İlkeleri ve İnkılâp Tarihi ders kitabı',
      h: '1980 → komisyon → kitap → bugünkü ders. Kitap hâlâ ana kaynak.' },
    { id: '1-darbe', e: '🪖', t: 'Hükümet darbesi', p: 7,
      s: ['**Mevcut iktidara** karşı yapılan harekettir.',
          'Devletin resmi bir organı (**ordu, emniyet** vb.) iktidarı uzaklaştırıp yönetimi ele alır.',
          'Darbe **sadece iktidarı** ele geçirmeyi hedefler; **yalnız yönetenler** değişir.',
          'Toplumun **sosyal, siyasal ve ekonomik yapısı değişmez**.',
          'Başarılı olursa darbeciler **meşruluk** kazanır, başarısız olursa **cezalandırılır**.'],
      x: ['✅ Darbede **yalnız yönetenler** değişir',
          '❌ Darbede toplumun **sosyal ve ekonomik yapısı** da değişir'],
      q: 'Hükümet darbesinde ne değişir?', a: 'Sadece ülkeyi yönetenler değişir, toplumun yapısı değişmez',
      h: 'Darbe = sadece şoför değişir, araba aynı kalır.' },
    { id: '1-islahat', e: '🔧', t: 'Islahat (reform)', p: 7,
      s: ['Arapça **“sulh”** kelimesinin çoğulu olarak kullanılır.',
          'Anlamı: **iyileştirme, düzeltme**, eksikleri giderme, tamamlama.',
          'Osmanlı’da batıdaki **“reform”** kelimesinin karşılığı oldu.',
          'Reform: ihtiyaca cevap vermeyen kurumların **çağın seviyesine göre yeniden düzenlenmesidir**.'],
      x: ['Islahat = **düzeltme, iyileştirme** (reform)',
          'Kurum **kalır**, sadece **çağa göre yeniden düzenlenir**'],
      q: '“Islahat” kelimesi Osmanlı’da hangi batı kavramının karşılığıdır?', a: 'Reform',
      h: 'Islah = tamir. Eski evi yıkmadan boyayıp onarmak.' },
    { id: '1-tanzimat', e: '📯', t: 'Tanzimat', p: 8,
      s: ['**Tanzim** kelimesinin çoğuludur; **düzenleme, düzene koyma** demektir.',
          'Türk tarihine **özgü** bir kavramdır.',
          '**3 Kasım 1839**’da ilan edilen **Gülhane Hatt-ı Hümayunu** fermanının adıdır.',
          'Aynı zamanda 1839’dan **I. Meşrutiyet**’e kadar olan dönemin adıdır: **Tanzimat Dönemi 1839-1876**.'],
      x: ['Tanzimat (ferman) = **3 Kasım 1839** Gülhane Hatt-ı Hümayunu',
          'Tanzimat Dönemi = **1839-1876** arası'],
      q: 'Tanzimat Dönemi hangi yılları kapsar?', a: '1839-1876',
      h: 'Tanzim = düzen. 39’da başlar, 76’da Meşrutiyet’le biter. “Gül(hane) 39 yaşında açtı.”' },
    { id: '1-ronesans', e: '🎨', t: 'Rönesans', p: 8,
      s: ['Kelime anlamı: **“yeniden doğmak”**.',
          '**16. yüzyılda** Avrupa’da bilim, sanat, fikir ve edebiyattaki yeniden doğuşu anlatır.',
          'Amaç: Ortaçağın **skolastik** (kiliseye bağlı, katı) düşüncesinden kurtulmak.',
          'Avrupa, kendi kökü saydığı **Antik Yunan ve Roma** anlayışını yeniden canlandırdı.',
          'Özetle Rönesans, **batılıların batılılaşma hareketidir**.'],
      x: ['Rönesans = **yeniden doğmak**',
          'Avrupa’nın döndüğü kök: **Antik Yunan ve Roma**'],
      q: 'Ünitede Rönesans kısaca nasıl özetlenir?', a: 'Batılıların batılılaşma hareketi',
      h: 'Rönesans = re (yeniden) + doğuş. Avrupa eski Yunan-Roma’ya geri döndü.' },
    { id: '1-tekamul', e: '🌱', t: 'Tekâmül (evrim)', p: 9,
      s: ['Arapça **“kâmil olma, olgunlaşma”** kelimesinden gelir; ilerleme, gelişme demektir.',
          'Bugün dilimizde **“evrim”** kelimesine karşılık gelir.',
          '**Çok yavaş** ilerleyen bir süreçtir; toplum iyiye, ideale doğru **doğal yolla** gelişir.',
          'Kurumların **yavaş yavaş, aşama aşama, kendiliğinden, olumlu** yönde değişmesidir.'],
      x: ['✅ Tekâmül: **yavaş, aşama aşama, kendiliğinden** değişim',
          '❌ Tekâmül: **zorla ve bir anda** değişim'],
      q: 'Kurumların kendiliğinden, yavaş yavaş ve olumlu yönde değişmesine ne denir?', a: 'Tekâmül (evrim)',
      h: 'Tekâmül = kaplumbağa: yavaş ama hep ileri, kimse zorlamaz.' },
    { id: '1-isyan', e: '✊', t: 'İsyan', p: 9,
      s: ['Kelime anlamı: **başkaldırı**, emre boyun eğmeme, **ayaklanma**.',
          'Kavram olarak: bir grubun hedefi için **devlete veya otoriteye başkaldırmasıdır**.',
          'İsyan da ihtilal gibi inkılabın bir **ön aşamasıdır**.',
          'İsyan **başarılı olursa ihtilale dönüşür**; **Fransız Devrimi**’nde böyle olmuştur.'],
      x: ['İsyan = **başkaldırı, ayaklanma**',
          'İsyan **başarılı** olursa → **ihtilale** dönüşür (Fransız Devrimi)'],
      q: 'Başarılı olan bir isyan neye dönüşür?', a: 'İhtilale',
      h: 'Merdiven: İsyan → İhtilal → İnkılap. Fransa bu merdiveni çıktı.' },
    { id: '1-ihtilal', e: '🔥', t: 'İhtilal', p: 10,
      s: ['Arapça **“hall”** kökünden gelir; **bozukluk, karışıklık, düzensizlik** demektir.',
          'Devletin siyasi teşkilatını **kanuni şekillere uymadan**, **zor kullanarak** değiştiren **geniş halk hareketidir**.',
          'Temel amaç **mevcut düzeni yıkmaktır**.',
          'İhtilal, inkılabın **bir evresidir** ve **kısa bir dönemi** kapsar.'],
      x: ['✅ İhtilal **kanuni şekillere uymadan, zorla** yapılır',
          '❌ İhtilal **yavaş ve kendiliğinden** olur'],
      q: 'İhtilalin temel amacı nedir?', a: 'Mevcut (işlemeyen) düzeni yıkmak',
      h: 'İhtilal = yıkım anı. Kısa sürer; yenisini kurmak inkılabın işidir.' },
    { id: '1-inkilap', e: '🔄', t: 'İnkılâp (devrim)', p: 10,
      s: ['Arapça **“kalp”** kelimesinden gelir; çoğulu **“inkılâbât”**tır.',
          'Kelime anlamı: **bir halden başka bir hale geçiş**.',
          'Geniş anlam: siyasi, sosyal, askerî kurumların **devlet eliyle**, makul ve ölçülü yöntemlerle **köklü** biçimde yenilenmesi.',
          'Halk hareketi olarak: eski düzeni **yıkıp yerine yenisini koymak**.',
          'Kavram dünyaya **Fransa**’dan yayıldı; adı **“révolution”**dır.'],
      x: ['Sıra: **isyan → ihtilal → inkılap**',
          'İhtilal **yıkar**; inkılap yıkıp **yerine yenisini koyar**'],
      q: '“İnkılâp” kelimesinin kökü nedir?', a: 'Arapça “kalp” kelimesi',
      h: 'Kalp = dönmek, çevirmek. İnkılap = ülkeyi ters yüz edip yeniden kurmak.' },
    { id: '1-ataturk', e: '☀️', t: 'Atatürk’e göre inkılâp', p: 11,
      s: ['Atatürk’e göre Türk inkılabı, **ihtilal** anlamından **daha geniş** bir değişikliktir.',
          'Tanımı: Mevcut kurumları **zorla değiştirmek**.',
          'Milleti geri bırakan kurumları **yıkıp** yerine **en yüksek uygar gereklere** göre yeni kurumlar koymak.',
          '“Devrim **güneş kadar parlak, güneş kadar sıcak** ve güneş kadar bizden uzaktır.” Yönünü hep o güneşe bakarak belirler.'],
      q: 'Atatürk’e göre inkılap ile ihtilal arasındaki fark nedir?', a: 'İnkılap, ihtilalden daha geniş bir değişikliği ifade eder',
      h: 'Güneş pusulası: Atatürk yönünü devrim güneşine bakarak bulur. İhtilal kapı, inkılap koca ev.' },
  ],
  timeline: [
    [1839, '3 Kasım 1839', 'Gülhane Hatt-ı Hümayunu (Tanzimat) ilan edildi'],
    [1876, '1876', 'I. Meşrutiyet: Tanzimat Dönemi sona erdi'],
    [1942, '15 Nisan 1942', 'DTCF’de Türk İnkılâp Tarihi Enstitüsü kuruldu'],
    [1960, '27 Mayıs 1960', 'Ders tüm fakülte ve yüksekokullarda okutulmaya başlandı'],
    [1968, '1968', 'Dersin adı “Türk Devrim Tarihi” oldu'],
    [1980, '12 Eylül 1980', '“Devrim” çıkarıldı, ad yine “Türk İnkılâp Tarihi” oldu'],
  ],
  pairs: [
    ['Hükümet darbesi', 'Sadece yönetenler değişir'], ['Islahat', 'Reform, iyileştirme'], ['Tanzimat', 'Düzene koyma'],
    ['Rönesans', 'Yeniden doğuş'], ['Tekâmül', 'Evrim, yavaş gelişme'], ['İsyan', 'Başkaldırı'],
    ['İhtilal', 'Mevcut düzeni zorla yıkma'], ['İnkılâp', 'Bir halden diğer hale geçiş'],
  ],
};

export const rows = `
1|2|Tarih|Ünitede tarih nasıl tanımlanır?|Geçmişteki insan ilişkilerini yer ve zaman göstererek sebep-sonuç içinde inceleyen bilim|Sadece savaşları anlatan bilim|Geleceği tahmin eden bilim|Sadece kralların hayatını anlatan bilim|Tarihin üç ölçüsü: yer, zaman, sebep-sonuç.
1|2|Tarih|Tarih neden “toplumların hafızası” sayılır?|Geçmişi inceleyip bugüne ışık tuttuğu için|Sadece yazılı belgeleri sakladığı için|Geleceği belirlediği için|Okullarda okutulduğu için|Tarih geçmişi inceler ama bugüne ışık tutar.
1|2|Tarih|Aşağıdakilerden hangisi devletlerin tarihin konusu olan ilişki alanlarından biri değildir?|Biyolojik|Siyasi|İktisadi|Kültürel|Sunumda siyasi, iktisadi, sosyal ve kültürel alanlar sayılır.
1|3|Osmanlı|18. yüzyıl sonunda dünyaya yeni kavramlar getiren iki gelişme hangisidir?|Sanayi İnkılabı ve Fransız İnkılabı|Rönesans ve Reform|Coğrafi Keşifler ve Haçlı Seferleri|Tanzimat ve Islahat|Sanayi ve Fransız İnkılabı önce Avrupa’yı sonra dünyayı etkiledi.
1|3|Osmanlı|Osmanlı Devleti yeni kavramlar karşısında ne yapmaya çalıştı?|Kendini ıslah etmeye|Avrupa’ya savaş açmaya|Sınırlarını kapatmaya|Yeni bir din benimsemeye|Osmanlı kendini ıslah etmeye çalıştı ama istenen sonucu alamadı.
1|3|Amaç|Atatürk İlkeleri ve İnkılap Tarihi dersini okumanın temel nedeni nedir?|Atatürk önderliğinde Milli Mücadele’nin gerçekleştirilmiş olması|Osmanlı padişahlarını tanımak|Avrupa tarihini öğrenmek|Yabancı dil öğrenmek|Temel neden Atatürk önderliğindeki Milli Mücadele’dir.
1|3|Amaç|Milli Mücadele’den sonra kurulan devletin kurumları nasıl tanımlanır?|Demokratik, laik ve modern|Teokratik ve mutlakiyetçi|Feodal ve geleneksel|Sömürgeci ve merkeziyetçi|Türkiye Cumhuriyeti demokratik, laik, modern kurumlardan oluştu.
1|4|Amaç|Aşağıdakilerden hangisi dersin amaçlarından biri değildir?|Osmanlı saray hayatını ayrıntılı öğretmek|Tarihin kırılma noktalarını anlamak|Atatürk’ün cumhuriyetin kuruluşundaki rolünü anlamak|Cumhuriyetin yaşaması için yapılması gerekenleri ortaya koymak|Saray hayatı dersin amaçları arasında sayılmaz.
1|4|Amaç|Dersin gençlerle ilgili hedefi nedir?|Atatürk ilke ve inkılaplarını içselleştirmiş, çağdaş ve aydın bireyler yetiştirmek|Gençleri askerî eğitime hazırlamak|Gençlere yabancı dil öğretmek|Gençleri sadece sınava hazırlamak|Amaç çağdaş, aydın, ülkesini seven bireyler yetiştirmektir.
1|4|Gelişim|Atatürk İlkeleri ve İnkılap Tarihi dersi hangi kanuna göre üniversitelerde zorunludur?|2547 sayılı Yükseköğretim Kanunu|1739 sayılı Milli Eğitim Temel Kanunu|Tevhid-i Tedrisat Kanunu|Teşkilat-ı Esasiye Kanunu|2547 sayılı kanuna göre ders zorunludur.
1|4|Gelişim|Ankara Hukuk Fakültesi’nin açılışında konulan dersin adı nedir?|İhtilaller Tarihi|Türk Devrim Tarihi|Cumhuriyet Rejimi|Osmanlı Tarihi|Mahmut Esat Bozkurt ve Cemil Bilsel “İhtilaller Tarihi” dersini koydu.
1|4|Gelişim|“İhtilaller Tarihi” dersini koymaya karar veren kurucular kimlerdir?|Mahmut Esat Bozkurt ve Cemil Bilsel|Recep Peker ve Yusuf Hikmet Bayur|Yusuf Kemal Tengirşek ve Recep Peker|Cemil Bilsel ve Yusuf Hikmet Bayur|Ankara Hukuk Fakültesi kurucuları Bozkurt ve Bilsel’dir.
1|4|Gelişim|“İhtilaller Tarihi” dersiyle ne amaçlanmıştır?|Türk İnkılabının sebeplerini ve diğer inkılaplarla benzer-farklı yönlerini ortaya koymak|Sadece Fransız İhtilali’ni anlatmak|Askerî strateji öğretmek|Osmanlı hukukunu anlatmak|Ders, Türk İnkılabını diğer inkılaplarla karşılaştırmayı amaçladı.
1|5|Gelişim|İnkılap Tarihi dersi ilk kez üniversite öğrencilerine nerede okutuldu?|İstanbul Üniversitesi İnkılâp Tarihi Enstitüsü’nde|Ankara Üniversitesi Siyasal Bilgiler’de|Gazi Eğitim Enstitüsü’nde|Harbiye’de|Üniversite reformuyla açılan İstanbul Üniversitesi’nde okutuldu.
1|5|Gelişim|İstanbul Üniversitesi’nde ilk yıl siyasi tarih derslerini kim verdi?|Yusuf Hikmet Bayur|Recep Peker|Mahmut Esat Bozkurt|Yusuf Kemal Tengirşek|Siyasi Tarih: Yusuf Hikmet Bayur.
1|5|Gelişim|İstanbul Üniversitesi’nde ilk yıl hukuk derslerini kim verdi?|Mahmut Esat Bozkurt|Recep Peker|Yusuf Hikmet Bayur|Cemil Bilsel|Hukuk: Mahmut Esat Bozkurt.
1|5|Gelişim|İstanbul Üniversitesi’nde ilk yıl ekonomi derslerini kim verdi?|Yusuf Kemal Tengirşek|Recep Peker|Yusuf Hikmet Bayur|Mahmut Esat Bozkurt|Ekonomi: Yusuf Kemal Tengirşek.
1|5|Gelişim|İstanbul Üniversitesi’nde ilk yıl askerî konuları kim anlattı?|Recep Peker|Yusuf Kemal Tengirşek|Mahmut Esat Bozkurt|Yusuf Hikmet Bayur|Askerî: Recep Peker.
1|5|Gelişim|DTCF’ye bağlı Türk İnkılâp Tarihi Enstitüsü hangi tarihte kuruldu?|15 Nisan 1942|29 Ekim 1923|27 Mayıs 1960|12 Eylül 1980|Enstitü 15 Nisan 1942’de kuruldu.
1|5|Gelişim|1942’de dersin adı ne olarak değiştirildi?|İnkılâp Tarihi ve Türkiye Cumhuriyeti Rejimi|Türk Devrim Tarihi|İhtilaller Tarihi|Atatürk İlkeleri|1942’de ad “İnkılâp Tarihi ve Türkiye Cumhuriyeti Rejimi” oldu.
1|5|Gelişim|Dersin tüm fakülte ve yüksekokullarda okutulmasına hangi olaydan sonra karar verildi?|27 Mayıs 1960 askerî darbesi|12 Eylül 1980 askerî darbesi|Cumhuriyetin ilanı|1968 öğrenci olayları|27 Mayıs 1960 darbesiyle ders her yerde okutuldu.
1|5|Gelişim|Dersin adı 1968’de ne olarak değiştirildi?|Türk Devrim Tarihi|Türk İnkılâp Tarihi|İhtilaller Tarihi|Cumhuriyet Tarihi|1968’de ad “Türk Devrim Tarihi” oldu.
1|6|Gelişim|12 Eylül 1980 darbesinden sonra dersin adında ne değişti?|“Devrim” kelimesi çıkarılıp ad yeniden Türk İnkılâp Tarihi oldu|Ders kaldırıldı|“İnkılap” kelimesi çıkarıldı|Ders isteğe bağlı oldu|1980’de “devrim” çıkarıldı, ad Türk İnkılâp Tarihi oldu.
1|6|Gelişim|Bugün üniversitelerde okutulan dersin ana kaynağı nedir?|1980 sonrası komisyonun hazırladığı ders kitabı|1942 enstitüsünün notları|Nutuk|Ankara Hukuk Fakültesi notları|Komisyonun hazırladığı Atatürk İlkeleri ve İnkılâp Tarihi kitabı ana kaynaktır.
1|7|Kavramlar|Hükümet darbesinde ne değişir?|Sadece ülkeyi yönetenler|Toplumun bütün sosyal yapısı|Ekonomik düzen|Devletin dini|Darbe toplumun yapısını değil, yalnız yönetenleri değiştirir.
1|7|Kavramlar|Başarısız olan bir darbe girişiminde darbecilere ne olur?|Cezalandırılırlar|Meşruluk kazanırlar|İktidarı paylaşırlar|Ödüllendirilirler|Başarılı darbeciler meşruluk kazanır, başarısızlar cezalandırılır.
1|7|Kavramlar|“Islahat” kelimesinin anlamı nedir?|İyileştirme, düzeltme|Yıkma|Başkaldırma|Yeniden doğma|Islahat iyileştirme ve eksikleri giderme demektir.
1|7|Kavramlar|“Islahat” Osmanlı’da hangi batı kavramının karşılığıdır?|Reform|Rönesans|Revolution|Evolution|Islahat, batıdaki reform kelimesinin karşılığıdır.
1|8|Kavramlar|Tanzimat Fermanı’nın diğer adı nedir?|Gülhane Hatt-ı Hümayunu|Islahat Fermanı|Kanun-ı Esasi|Sened-i İttifak|3 Kasım 1839 fermanının adı Gülhane Hatt-ı Hümayunu’dur.
1|8|Kavramlar|Tanzimat Dönemi hangi yılları kapsar?|1839-1876|1789-1839|1876-1908|1908-1918|Dönem 1839’dan I. Meşrutiyet’e (1876) kadar sürer.
1|8|Kavramlar|“Rönesans” kelimesinin anlamı nedir?|Yeniden doğmak|Düzene koymak|Başkaldırmak|Olgunlaşmak|Rönesans yeniden doğuş demektir.
1|8|Kavramlar|Rönesans hangi yüzyılda Avrupa’daki yeniden doğuşu ifade eder?|16. yüzyıl|12. yüzyıl|18. yüzyıl|19. yüzyıl|Rönesans 16. yüzyıl Avrupa’sındaki yeniden doğuştur.
1|8|Kavramlar|Rönesans’ta Avrupa hangi uygarlıkların anlayışını yeniden canlandırdı?|Antik Yunan ve Roma|Mısır ve Mezopotamya|Çin ve Hint|Bizans ve Osmanlı|Avrupa kendine ait gördüğü Antik Yunan ve Roma’yı ihya etti.
1|8|Kavramlar|Sunumda Rönesans kısaca nasıl özetlenir?|Batılıların batılılaşma hareketi|Doğuluların batılılaşma hareketi|Bir askerî darbe|Bir dinî ayaklanma|Rönesans, batılıların batılılaşma hareketidir.
1|9|Kavramlar|Kurumların kendiliğinden, yavaş yavaş ve olumlu yönde değişmesine ne denir?|Tekâmül|İhtilal|Darbe|İsyan|Tekâmül (evrim) yavaş ve doğal gelişmedir.
1|9|Kavramlar|“Tekâmül” kelimesi bugün dilimizde hangi kelimeye karşılık gelir?|Evrim|Devrim|Reform|Düzen|Tekâmül evrim demektir.
1|9|Kavramlar|Başarılı olan bir isyan neye dönüşür?|İhtilale|Darbeye|Tekâmüle|Islahata|İsyan başarılı olursa ihtilale dönüşür.
1|9|Kavramlar|Sunumda isyanın ihtilale dönüştüğü örnek olarak hangisi verilir?|Fransız Devrimi|Rus Devrimi|Amerikan Bağımsızlık Savaşı|Sanayi İnkılabı|Fransız Devrimi’nde isyan ihtilale dönüşmüştür.
1|10|Kavramlar|“İhtilal” kelimesi hangi kökten gelir ve ne anlama gelir?|“Hall” kökünden; bozukluk, karışıklık|“Kalp” kökünden; dönüşüm|“Sulh” kökünden; düzeltme|“Kâmil” kökünden; olgunlaşma|İhtilal “hall” kökünden gelir, düzensizlik demektir.
1|10|Kavramlar|İhtilalin temel amacı nedir?|Mevcut düzeni yıkmak|Yönetenleri seçimle değiştirmek|Kurumları yavaşça geliştirmek|Eski düzeni korumak|İhtilalin esas gayesi işlemeyen düzeni yıkmaktır.
1|10|Kavramlar|“İnkılâp” kelimesi hangi kelimeden türetilmiştir?|Arapça “kalp”|Arapça “hall”|Arapça “sulh”|Fransızca “révolution”|İnkılap Arapça kalp kelimesinden türetilmiştir.
1|10|Kavramlar|“İnkılâp” kelimesinin sözlük anlamı nedir?|Bir halden diğer bir hale geçiş|Bozukluk, karışıklık|Yeniden doğmak|Düzene koymak|İnkılap bir halden başka hale geçiştir.
1|11|Kavramlar|İnkılap kavramı dünyaya hangi ülkeden yayılmıştır?|Fransa|İngiltere|Almanya|Rusya|Kavram Fransa’dan “révolution” adıyla yayıldı.
1|11|Kavramlar|Atatürk’e göre Türk inkılabı ile ihtilal arasındaki fark nedir?|İnkılap ihtilalden daha geniş bir değişikliktir|İkisi tamamen aynıdır|İhtilal inkılaptan daha geniştir|İnkılap sadece askerî bir harekettir|Atatürk inkılabın ihtilal anlamından daha geniş olduğunu söyler.
1|12|Kavramlar|Atatürk’ün tanımıyla inkılap nedir?|Milleti geri bırakan kurumları yıkıp yerine uygar gereklere uygun yeni kurumlar koymak|Sadece yöneticileri değiştirmek|Kurumları kendi haline bırakmak|Eski kurumları onarmak|Atatürk inkılabı mevcut kurumları zorla değiştirmek olarak tanımlar.
1|12|Kavramlar|Atatürk devrimi hangi benzetmeyle anlatır?|Güneş|Deniz|Dağ|Yıldız|“Devrim güneş kadar parlak, güneş kadar sıcak ve güneş kadar bizden uzaktır.”
`;
