// Ünite 5 · Birey ve Toplum. Kaynak: sosyoloji/pdf/unite5.pdf ("p" = PDF sayfası).

export const unit = {
  n: 5,
  title: 'Birey ve Toplum',
  short: 'Toplumsallaşma ve yaşam evreleri',
  color: '#2E6E73',
  e: '👶',
  cards: [
    { id: '5-birey', e: '🧍', t: 'Birey mi, toplum mu?', p: 3,
      s: ['Sosyologlar genelde **toplumun birey üzerindeki** etkisine odaklanır.',
          'Bu yaklaşım özellikle **pozitivist** gelenekte güçlüdür.',
          '**Sembolik etkileşimciler** ise bireye ve küçük gruplara öncelik verir.',
          'Toplumsal etkinin önemini anlamak için **Durkheim**’ın **İntihar** adlı eseri çok önemlidir.'],
      x: ['**M. Thatcher**, 1979: “Toplum diye bir şey yoktur, sadece bireyler vardır.”', 'Mills: Bireysel görünen birçok sorunun toplumsal bir temeli vardır.'],
      q: '“Toplum diye bir şey yoktur, sadece bireyler vardır” sözü kime aittir?', a: 'Margaret Thatcher',
      h: 'Thatcher: sadece birey. Sosyolog: toplum da var.' },
    { id: '5-toplumsallasma', e: '🌱', t: 'Toplumsallaşma nedir?', p: 3,
      s: ['İnsan yavrusu memeliler içinde **yardıma en çok ihtiyaç duyandır**.',
          'En az ilk **dört ya da beş yıl** yardım olmadan yaşayamaz.',
          '**Toplumsallaşma**, bebeğin kültürünün becerilerini öğrenip bilinçli bir kişi olmasıdır.',
          'Toplumsallaşma edilgin bir **kültürel programlama** değildir.',
          'Çocuk en başından **etkin bir varlıktır**.'],
      x: ['Edilgin: sadece etkilenen, kendisi bir şey yapmayan'],
      q: 'Toplumsallaşma neden bir “kültürel programlama” değildir?', a: 'Çünkü çocuk en başından etkin bir varlıktır',
      h: 'Bebek boş disk değil. İstekleriyle çevresini de etkiler.' },
    { id: '5-kusak', e: '👨‍👩‍👧', t: 'Toplumsallaşma kuşakları bağlar', p: 4,
      s: ['Toplumsallaşma **farklı kuşakları** birbirine bağlar.',
          'Çocuğun doğuşu, onu yetiştirenlerin yaşamını da **değiştirir**.',
          'Kültürel öğrenme en yoğun **bebeklik ve çocuklukta** olur.',
          'Ama öğrenme ve uyum **bütün yaşam boyu** sürer.'],
      q: 'Kültürel öğrenme hangi dönemde en yoğundur?', a: 'Bebeklik ve çocuklukta',
      h: 'Öğrenme en hızlı başta, ama hiç bitmez.' },
    { id: '5-algi', e: '👀', t: 'Algısal gelişim', p: 4,
      s: ['**William James**, bebeğin her şeyi tek bir **kafa karışıklığı** olarak duyduğunu söyledi.',
          'Bugün bu görüş doğru kabul edilmez. Yeni doğan bile **seçici** tepki verir.',
          'Bir haftalık bebek, **biçimli** yüzeylere düz yüzeyden daha sık bakar.',
          'Bir aylıktan küçük bebek için **30 cm**’den uzak görüntüler bulanıktır.',
          'Yaklaşık **dört aylık** bebek odada dolaşan birini gözüyle izleyebilir.'],
      x: ['Dokunmaya duyarlılık ve sıcaklıktan keyif almak **doğuştan** vardır.'],
      q: 'Bebek yaklaşık kaç aylıkken odada dolaşan birini gözleriyle izleyebilir?', a: 'Dört aylık',
      h: '1 hafta: desen. 1 ay: 30 cm. 4 ay: göz takibi.' },
    { id: '5-aglama', e: '😢', t: 'Ağlama ve kültür', p: 4,
      s: ['Yetişkinler **ağlamayı** açlık ya da rahatsızlık olarak yorumlar.',
          '**Gülümseme** ise hoşnutluk olarak görülür.',
          'Bebeğin anneden **ayrı** durduğu kültürlerde ağlama, ilgi isteyen bir uyarıdır.',
          'Bebeğin annenin bedenine **bağlı** taşındığı kültürlerde esas uyarı **kıvranmadır**.'],
      q: 'Bebeğin kundakta annesinin bedenine bağlı taşındığı kültürlerde esas uyarı nedir?', a: 'Bebeğin kıvranma biçimindeki hareketleri',
      h: 'Aynı bebek, farklı kültür: ağlama ya da kıpırdama.' },
    { id: '5-gulumseme', e: '😊', t: 'Gülümseme doğuştandır', p: 5,
      s: ['Bebekler **bir ay ya da altı haftadan** itibaren gülümser.',
          'Gülümseme **öğrenilmeyen**, doğuştan gelen bir tepkidir.',
          'Kanıtı: **Kör doğan** çocuklar da görenlerle aynı yaşta gülümser.',
          'Ama gülümsemenin **nerede ve ne zaman** uygun olduğu öğrenilir.'],
      x: ['Örnek: **Çinliler** kamusal ortamda, örneğin bir yabancıyı selamlarken, Batılılardan daha az gülümser.'],
      q: 'Gülümsemenin doğuştan olduğunun kanıtı nedir?', a: 'Kör doğan çocukların da görenlerle aynı yaşta gülümsemeye başlaması',
      h: 'Gülmeyi öğrenmeyiz. Nerede güleceğimizi öğreniriz.' },
    { id: '5-bakici', e: '🤱', t: 'Bebekler ve bakıcıları', p: 5,
      s: ['Bebek **üç haftalık** gibi erken bir yaşta annesini başkalarından ayırt edebilir.',
          'Ama onu kişi olarak değil, göz, ses ve kucağa alınma gibi **özelliklerden** tanır.',
          'Bakıcıya sıkı **bağlanma** yaklaşık **yedi aydan** sonra olur.',
          'Bu yaşta bebek herkese değil, sadece **kimi insanlara** gülümser.'],
      x: ['**Ainsworth**, Uganda: Sarılma ve öpüşme enderdir. Sevinçte el çırpmak Avrupa’dan çok daha yaygındır.'],
      q: 'Bebeğin bakıcısına sıkı bağlanması yaklaşık kaç aylıktan sonra olur?', a: 'Yedi aylıktan sonra',
      h: '3 hafta: annesini ayırır. 7 ay: sıkıca bağlanır.' },
    { id: '5-nesne', e: '👓', t: 'Nesne sürekliliği', p: 6,
      s: ['Bebek, annesi yanında yokken de onun **var olduğunu** fark eder.',
          'Bu, **zaman deneyiminin** başlangıcıdır. Bebek annesinin dönüşünü bekler.',
          '**Sekiz ya da dokuz aylık** bebek gizlenmiş nesneleri arar.',
          '**Selma Fraiberg** bu aşamayı **gözlük** örneğiyle anlatır.'],
      x: ['6-7 aylık: Gözlüğü saklarsın, aramaz. Görmediği şey yoktur.', '9 aylık: Yastığı kaldırır, gözlüğü bulur.', 'İki yere saklarsan: Hâlâ sadece ilk yere bakar.'],
      q: 'Bebeğin davranışındaki bu aşamayı gözlük örneğiyle anlatan kimdir?', a: 'Selma Fraiberg',
      h: 'Gözden ırak olan, 9 aydan sonra artık yok değildir.' },
    { id: '5-bag', e: '❤️', t: 'Bağlanma: toplumsallaşmanın eşiği', p: 7,
      s: ['İlk aylar **anne için de** bir öğrenme dönemidir.',
          'Bakıcılar bebeğin işaretlerini anlamayı ve **uygun yanıt** vermeyi öğrenir.',
          'Anneler çoğu zaman **kendi özelliklerini** bebeğe yansıtır.',
          'Belli kişilere **bağlanma**, toplumsallaşmada temel bir **eşiktir**.'],
      q: 'Toplumsallaşmada temel bir eşik olan gelişme hangisidir?', a: 'Belirli bireylere bağlanmanın oluşması',
      h: 'Önce bağ, sonra öğrenme.' },
    { id: '5-cocukluk', e: '🧒', t: 'Çocukluk kavramı yenidir', p: 7,
      s: ['Çocukluk, bebeklik ile ergenlik arasındaki dönemdir.',
          'Çocukluk kavramı sadece son **iki ya da üç yüzyılda** ortaya çıktı.',
          '**Philippe Aries**’e göre ortaçağda ayrı bir **çocukluk** aşaması yoktu.',
          'Ortaçağ resimlerinde çocuklar **küçük yetişkinler** gibi gösterilirdi.',
          '20. yüzyıl başına kadar Batı’da çocuklar **yedi-sekiz** yaşında çalıştırılırdı.'],
      q: 'Ortaçağda ayrı bir çocukluk aşaması olmadığını ileri süren tarihçi kimdir?', a: 'Philippe Aries',
      h: 'Aries: ortaçağ çocuğu = küçük yetişkin.' },
    { id: '5-cocukmerkez', e: '🎈', t: 'Çocuk merkezli toplum', p: 8,
      s: ['Bugünkü toplumlar geleneksel toplumlardan daha **çocuk merkezlidir**.',
          'Çünkü çocukluk dönemi artık **uzun** sürer.',
          'Ama çocuk merkezli toplum, her çocuğun sevgi gördüğü toplum **değildir**.',
          'Bugün çocukluk yeniden **özgün konumunu** yitiriyor olabilir.'],
      x: ['Neden: Küçük çocuklar bile yetişkinlerle aynı televizyon programlarını izler.', 'Bu yüzden yetişkin dünyasını erken öğrenirler.'],
      q: 'Bazı gözlemcilere göre çocukluk neden yeniden özgün konumunu yitiriyor?', a: 'Çocuklar çok hızlı büyüyor, örneğin yetişkinlerle aynı TV programlarını izliyor',
      h: 'Çocukluk icat edildi, şimdi yine kısalıyor.' },
    { id: '5-ergenlik', e: '🧑‍🎓', t: 'Ergenlik', p: 8,
      s: ['**Yeniyetme** kavramı görece yenidir.',
          'Ergenlikteki **biyolojik** değişmeler evrenseldir.',
          'Geleneksel toplumlarda ergenler daha az “**öğrendiğini unutma**” yaşar.',
          'Bugünkü yeniyetmeler **çocukluk ile yetişkinlik arasına** sıkışmıştır.'],
      x: ['Öğrendiğini unutma: Oyuncakları ve çocukça uğraşları bırakmak zorunda kalmak', 'Yeniyetmelik, çocuk hakları ve **biçimsel eğitim** ile yakından ilişkilidir.'],
      q: 'Ünitede bugünkü yeniyetmelerin konumu nasıl anlatılır?', a: 'Çocukluk ile yetişkinlik arasına sıkışmışlardır',
      h: 'Yeniyetme: yetişkin gibi olmak ister, çocuk sayılır.' },
    { id: '5-yetiskin', e: '🧑‍💼', t: 'Genç ve olgun yetişkinlik', p: 8,
      s: ['Yirmili yaşlarındaki gençler keşfetmek için **mola** verir. Buna **moratoryum** denir.',
          'Uzayan **eğitim** dönemi bu molayı artırır.',
          'Bugün eş seçimi aileden çok **bireysel seçime** dayanır.',
          'Bu daha çok **özgürlük** demektir. Ama artan sorumluluk gerilim de yaratır.',
          'Orta yaştaki pek çok insan için **orta yaş bunalımı** gerçektir.'],
      x: ['Moratoryum: erteleme, mola dönemi'],
      q: 'Yirmili yaşlardaki gençlerin keşfetmek için verdiği molaya ne denir?', a: 'Moratoryum',
      h: 'Moratoryum = hayata kısa bir mola.' },
    { id: '5-yasli', e: '👴', t: 'Yaşlılık', p: 9,
      s: ['Eski toplumlarda yaşlılara büyük **saygı** gösterilirdi.',
          '**Sanayi** toplumlarında ise yaşlılar **yetkeden yoksundur**.',
          'Emekli oldukları için önceki dönemlerinden **daha yoksuldurlar**.',
          'Emekliler kendilerini **üçüncü çağ** denen dönemde yenileyebilir.'],
      x: ['İngiltere 1900: Otuz kişiden biri 65 yaş üstündeydi.', 'Bugün: Beş kişiden biri 65 yaş üstünde'],
      q: 'Çocukluk ve yetişkinliğin ardından gelen ve yeni bir eğitim aşamasının başladığı döneme ne denir?', a: 'Üçüncü çağ',
      h: 'Eskiden yaşlı = en yüksek konum. Bugün = emekli ve yetkisiz.' },
    { id: '5-olum', e: '🕯️', t: 'Ölüm ve Kübler-Ross', p: 10,
      s: ['Bugün Batı’da ölüm, kuşak yenilenmesi değil, **bireysel yaşamın sonu** olarak görülür.',
          '**Elisabeth Kübler-Ross**’a göre ölüme uyum **sıkıştırılmış bir toplumsallaşmadır**.',
          'Bu süreç **beş** aşamadan oluşur.',
          'Geleneksel kültürlerde ölüm, **kuşakların ardışıklığı** ile daha açık bağlanır.'],
      x: ['1. **Yadsıma**: Kabul etmemek', '2. Kızgınlık', '3. Pazarlık: “Düğünü görürsem huzurla ölürüm.”', '4. Çöküntü', '5. **Kabullenme**'],
      q: 'Kübler-Ross’a göre ölümün yakınlığına uyumun ilk aşaması hangisidir?', a: 'Yadsıma',
      h: 'Y-K-P-Ç-K: Yadsı, Kız, Pazarlık, Çök, Kabul et.' },
    { id: '5-cocuksos', e: '🧸', t: 'Çocukluk toplumsallaşması', p: 11,
      s: ['İlk evrede bebek bütün aileyle değil, sadece **annesiyle** etkileşir.',
          'Sonra kendi bakımını kısmen üstlenir. Örnek: **tuvalet eğitimi**.',
          '**Üç-dört** yaşından itibaren çocuk bütün aile sisteminin üyesidir.',
          'Aileler kız ve erkek çocukları **farklı yönlere** yönlendirir.'],
      x: ['**Parsons**’a göre özdeşleşmenin iki yolu:', '1. Sosyal rolle: Erkek çocuk babası ve erkek kardeşiyle bağ kurar.', '2. Sosyal grupla: Erkek çocuk bütün ailesiyle bağ kurar.'],
      q: 'Parsons’a göre özdeşleşme hangi iki şekilde olur?', a: 'Bir sosyal rolle ve bir sosyal grupla',
      h: 'Parsons: rolle özdeşleş, grupla özdeşleş.' },
    { id: '5-ergensos', e: '🎧', t: 'Ergenlik toplumsallaşması', p: 11,
      s: ['Gençler anne-baba **kontrolünden** yavaş yavaş çıkar.',
          'Daha çok **bağımsızlık** isteği gerilim yaratır.',
          'Sosyolojide yetişkin, kendini **ekonomik** olarak idare edebilen kişidir.',
          'Ergen bedence olgundur ama ailesinden **bağımsız değildir**. Bu, sorun yaratabilir.',
          'Artık ailenin **dışındaki** güçler ergenin dünyasını şekillendirir.'],
      x: ['Dış güçler: okul, akran grupları, basın yayın, tüketim, moda'],
      q: 'Sosyolojik olarak yetişkinlik nasıl tanımlanır?', a: 'Bireyin kendini ekonomik açıdan idare edebilmesi',
      h: 'Beden büyüdü ama cüzdan hâlâ ailede: ergenlik gerilimi.' },
    { id: '5-birincil', e: '🔁', t: 'Birincil ve ikincil sosyalizasyon', p: 12,
      s: ['Çocukluk ve ergenlikteki sosyalizasyona **birincil sosyalizasyon** denir.',
          'Bu dönemde aile, okul arkadaşları ve basın yayın etkilidir.',
          'Yetişkinlikteki sosyalizasyona **ikincil sosyalizasyon** denir.',
          'Bu dönemde iş, evlilik ve emeklilik çevresi etkilidir.',
          'Çocuklar esnektir. Yetişkinlerin birikimleri ise değişime **direnç** gösterir.'],
      x: ['Sosyalizasyon: toplumsallaşma'],
      q: 'Yetişkinlik dönemindeki sosyalizasyona ne denir?', a: 'İkincil sosyalizasyon',
      h: 'Birincil = çocuk + ergen. İkincil = yetişkin.' }
  ],
  timeline: [
    [1900, '1900', 'İngiltere’de otuz kişiden biri 65 yaş üstünde'],
    [1955, '1955', 'Parsons: çocukluk toplumsallaşmasında özdeşleşme'],
    [1973, '1973', 'Aries: ortaçağda çocukluk yoktu'],
    [1979, '1979', 'Thatcher: “Toplum diye bir şey yoktur.”'],
    [2000, 'Bugün', 'İngiltere’de beş kişiden biri 65 yaş üstünde']
  ],
  pairs: [
    ['Thatcher', 'Toplum diye bir şey yok'], ['William James', 'Bebeğin kafa karışıklığı'], ['Ainsworth', 'Uganda araştırması'], ['Selma Fraiberg', 'Gözlük örneği'],
    ['Philippe Aries', 'Küçük yetişkinler'], ['Kübler-Ross', 'Ölüme uyumun beş aşaması'], ['Parsons', 'İki tür özdeşleşme'], ['Durkheim', 'İntihar'],
    ['Birincil sosyalizasyon', 'Çocukluk ve ergenlik'], ['İkincil sosyalizasyon', 'Yetişkinlik']
  ]
};

export const rows = `
5|3|Birey|Toplumun birey üzerindeki etkisine öncelik verme eğilimi en çok hangi gelenekte görülür?|Pozitivist gelenek|Sembolik etkileşimcilik|Fenomenoloji|Romantizm|Bu eğilim özellikle pozitivist gelenek için geçerlidir.
5|3|Birey|Toplumdan çok bireye ve küçük gruplara öncelik veren yaklaşım hangisidir?|Sembolik etkileşimcilik|Pozitivizm|İşlevselcilik|Marksizm|Sembolik etkileşimciler bireye ve küçük gruplara öncelik verir.
5|3|Birey|“Toplum diye bir şey yoktur, sadece bireyler vardır” diyen kimdir?|Margaret Thatcher|Durkheim|Mills|Giddens|Bu söz İngiltere başbakanı Thatcher’a aittir.
5|3|Birey|Toplumsal faktörlerin birey üzerindeki etkisini anlamak için önemli olan eser hangisidir?|Durkheim’ın İntihar’ı|Marx’ın Kapital’i|Weber’in Protestan Ahlakı|Comte’un Pozitif Felsefesi|Durkheim’ın İntihar adlı eseri bu konuda çok önemlidir.
5|3|Toplumsallaşma|Memeliler içinde yardıma en çok ihtiyaç duyan yavru hangisidir?|İnsan yavrusu|Kedi yavrusu|At yavrusu|Böcek|İnsan yavrusu yardıma en çok ihtiyaç duyandır.
5|3|Toplumsallaşma|İnsan yavrusu en az ilk kaç yıl yardım olmadan yaşamını sürdüremez?|Dört ya da beş|Bir|On|On beş|İlk dört ya da beş yıl yardım olmadan yaşayamaz.
5|3|Toplumsallaşma|Bebeğin kültürünün becerilerini edinerek bilinçli bir kişi hâline gelmesi sürecine ne denir?|Toplumsallaşma|Kültürleşme|Moratoryum|Göç|Bu süreç toplumsallaşmadır.
5|4|Toplumsallaşma|Toplumsallaşma ile ilgili hangisi doğrudur?|Çocuk en başından etkin bir varlıktır|Çocuk tamamen edilgindir|Sadece okulda olur|Yetişkinlikte biter|Toplumsallaşma kültürel programlama değildir, çocuk etkindir.
5|4|Toplumsallaşma|Kültürel öğrenme hangi dönemde en yoğundur?|Bebeklik ve çocukluk|Yaşlılık|Orta yaş|Emeklilik|Kültürel öğrenme bebeklik ve çocuklukta en yoğundur.
5|4|Algı|Bebeğin her şeyi tek bir kafa karışıklığı olarak duyumsadığını yazan kimdir?|William James|Selma Fraiberg|Ainsworth|Aries|Bu gözlem William James’e aittir.
5|4|Algı|Bir aylıktan küçük bebek için kaç santimetreden uzak görüntüler bulanıktır?|30|10|100|5|30 cm’den uzak görüntüler bulanıktır.
5|4|Algı|Bebek yaklaşık kaç aylıkken odada dolaşan birini gözleriyle izleyebilir?|Dört|Bir|On iki|Yedi|Yaklaşık dört aylık bebek bunu yapabilir.
5|4|Ağlama|Bebeğin anneden ayrı durduğu kültürlerde ağlama neyi gösterir?|Annenin ilgisine ihtiyacı olduğunu|Mutluluğu|Uykuyu|Oyunu|Ağlama, annenin ilgisine ihtiyaç duyulduğunu gösteren uyarıdır.
5|5|Gülümseme|Bebekler yaklaşık ne zamandan itibaren gülümser?|Bir ay ya da altı hafta|Bir yıl|Bir gün|Üç yıl|Bebekler bir ay ya da altı haftadan itibaren gülümser.
5|5|Gülümseme|Gülümsemenin doğuştan olduğunu gösteren kanıt nedir?|Kör doğan çocukların da aynı yaşta gülümsemesi|Bebeklerin taklit etmesi|Annelerin öğretmesi|Televizyon|Kör doğanlar da görenlerle aynı yaşta gülümser.
5|5|Gülümseme|Ünitede kamusal ortamda Batılılara göre daha az gülümsediği söylenen toplum hangisidir?|Çinliler|Ugandalılar|İngilizler|Fransızlar|Çinliler kamusal ortamda daha ender gülümser.
5|5|Bakıcı|Bebek kaç haftalık gibi erken bir yaşta annesini başkalarından ayırt edebilir?|Üç|On|Yirmi|Elli|Bebek üç haftalıkken annesini ayırt edebilir.
5|5|Bakıcı|Uganda kültürü üzerine çalışma yapan araştırmacı kimdir?|Ainsworth|Aries|Parsons|Kübler-Ross|Uganda çalışması Ainsworth’a aittir.
5|5|Bakıcı|Bebeğin bakıcısına sıkı bağlanması yaklaşık kaç aydan sonra olur?|Yedi|İki|On iki|Yirmi dört|Sıkı bağlanma yaklaşık yedi aydan sonra olur.
5|6|Nesne|Sekiz ya da dokuz aylık bebekler ne yapabilmeye başlar?|Gizlenmiş nesneleri aramaya|Konuşmaya|Yürümeye|Okumaya|Bu yaşta gizlenmiş nesneleri arayabilirler.
5|6|Nesne|Bebeğin gelişimini gözlük örneğiyle anlatan kimdir?|Selma Fraiberg|William James|Aries|Giddens|Gözlük örneği Selma Fraiberg’e aittir.
5|6|Nesne|Bebeğin annesinin yanında olmadığında da var olduğunu fark etmesi neyin başlangıcıdır?|Zaman deneyiminin|Konuşmanın|Yürümenin|Okulun|Bu, zaman deneyiminin başlangıcıdır.
5|7|Bağ|Toplumsallaşmada temel bir eşik nedir?|Belirli bireylere bağlanma|Okula başlama|Evlenme|Emeklilik|Belirli bireylere bağlanma temel bir eşiktir.
5|7|Çocukluk|Çocukluk kavramı ne zaman ortaya çıkmıştır?|Son iki ya da üç yüzyılda|Antik çağda|Taş devrinde|Son on yılda|Çocukluk kavramı son iki ya da üç yüzyılda ortaya çıkmıştır.
5|7|Çocukluk|Ortaçağda ayrı bir çocukluk aşaması olmadığını ileri süren kimdir?|Philippe Aries|William James|Parsons|Thatcher|Bunu Fransız tarihçi Philippe Aries ileri sürmüştür.
5|7|Çocukluk|Ortaçağ resimlerinde çocuklar nasıl gösterilirdi?|Küçük yetişkinler olarak|Melek olarak|Hayvan olarak|Hiç gösterilmezdi|Çocuklar küçük yetişkinler olarak gösterilirdi.
5|7|Çocukluk|20. yüzyıl başına kadar Batı’da çocuklar kaç yaşında çalıştırılırdı?|Yedi-sekiz|On beş|On sekiz|Üç|Çocuklar yedi-sekiz yaşlarında çalıştırılırdı.
5|8|Çocukluk|Bugünkü toplumlar geleneksel toplumlara göre nasıldır?|Daha çocuk merkezli|Daha yaşlı merkezli|Hiç çocuk yok|Daha az çocuk merkezli|Uzun çocukluk dönemi yüzünden bugünkü toplumlar daha çocuk merkezlidir.
5|8|Ergenlik|Geleneksel toplumlardaki ergenler çağdaşlarına göre hangi süreci daha az yaşar?|Öğrendiğini unutma|Okula gitme|Büyüme|Konuşma|Değişim yavaş olduğu için öğrendiğini unutmayı daha az yaşarlar.
5|8|Ergenlik|Bugünkü yeniyetmelerin özgünlüğü neyle ilişkilidir?|Çocuk hakları ve biçimsel eğitim|Askerlik|Tarım|Savaş|Yeniyetmelik, çocuk hakları ve biçimsel eğitimle yakından ilişkilidir.
5|9|Yetişkin|Yirmili yaşlardaki gençlerin keşfetmek için verdikleri molaya ne denir?|Moratoryum|Emeklilik|Üçüncü çağ|Yadsıma|Bu mola moratoryumdur.
5|9|Yetişkin|Orta yaşlardaki pek çok insan için gerçek olan durum nedir?|Orta yaş bunalımı|Moratoryum|Nesne sürekliliği|Birincil sosyalizasyon|Orta yaş bunalımı pek çok insan için gerçektir.
5|9|Yaşlılık|Sanayileşmiş toplumlarda yaşlıların konumu nasıldır?|Yetkeden yoksundur|En yüksek konumdadır|Son sözü söyler|Hep zengindir|Sanayi toplumlarında yaşlılar yetkeden yoksundur.
5|10|Yaşlılık|İngiltere’de 1900’de kaç kişiden biri 65 yaş üstündeydi?|Otuz|Beş|İki|Yüz|1900’de otuz kişiden biri 65 yaş üstündeydi.
5|10|Yaşlılık|Emeklilerin kendilerini yenileyebildikleri döneme ne ad verilir?|Üçüncü çağ|Moratoryum|Ergenlik|Orta çağ|Bu döneme üçüncü çağ denir.
5|10|Ölüm|Ölüme uyumu sıkıştırılmış bir toplumsallaşma süreci olarak gören kimdir?|Elisabeth Kübler-Ross|Philippe Aries|Selma Fraiberg|Talcott Parsons|Bu görüş Kübler-Ross’a aittir.
5|10|Ölüm|Kübler-Ross’a göre ölüme uyumun ilk aşaması hangisidir?|Yadsıma|Kabullenme|Pazarlık|Çöküntü|İlk aşama yadsımadır.
5|10|Ölüm|Kübler-Ross’a göre ölüme uyumun son aşaması hangisidir?|Kabullenme|Yadsıma|Kızgınlık|Pazarlık|Son aşama kabullenmedir.
5|10|Ölüm|Birinin “düğünü görürsem huzurla ölürüm” demesi Kübler-Ross’un hangi aşamasıdır?|Pazarlık|Yadsıma|Kızgınlık|Kabullenme|Bu, pazarlık aşamasıdır.
5|11|Çocuk|Çocuk kaç yaşından itibaren bütün aile sisteminin üyesidir?|Üç-dört|Bir|On|On sekiz|Üç-dört yaşlarından itibaren bütün aile sisteminin üyesidir.
5|11|Çocuk|Özdeşleşmenin iki şekilde olduğunu söyleyen sosyolog kimdir?|Parsons|Durkheim|Mills|Aries|Bu ayrım Parsons’a aittir.
5|11|Ergen|Sosyolojik olarak yetişkinlik nasıl tanımlanır?|Kendini ekonomik açıdan idare edebilmek|18 yaşına girmek|Evlenmek|Okulu bitirmek|Yetişkinlik, kendini ekonomik açıdan idare edebilmektir.
5|12|Sosyalizasyon|Çocukluk ve ergenlik dönemindeki sosyalizasyona ne denir?|Birincil sosyalizasyon|İkincil sosyalizasyon|Üçüncül sosyalizasyon|Moratoryum|Bu döneme birincil sosyalizasyon denir.
5|12|Sosyalizasyon|İkincil sosyalizasyonda hangi çevreler etkilidir?|İş, evlilik ve emeklilik|Bebeklikteki bakım çevresi, ilk oyunlar ve dil edinimi|İlk aile içi öğrenmeler, bebeklik ve temel güven duygusu|Yalnız okul öncesi oyun, ilk kelimeler ve anne-baba ilişkisi|İkincil sosyalizasyonda iş, evlilik ve emeklilik çevresi etkilidir.|Yalnız birincil aile ortamı ve doğumla gelen biyolojik özellikler
5|12|Sosyalizasyon|Yetişkinlerin değişime direnç göstermesinin nedeni nedir?|Sosyal birikimleri|Esnek olmaları|Okula gitmeleri|Çocuk olmaları|Yetişkinlerin sosyal birikimleri değişime direnç oluşturur.
`;
