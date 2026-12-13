// Ünite 3 · Dili Etkileyen Olgular. Kaynak: turk-dili/pdf/tdi101_unite3.pdf ("p" = PDF sayfası).

export const unit = {
  n: 3,
  title: 'Dili Etkileyen Olgular',
  short: 'Dil ve kültür',
  color: '#5B6B2E',
  e: '🌍',
  cards: [
    { id: '3-olgular', e: '🧲', t: 'Dili neler etkiler?', p: 4,
      s: ['Dil hem **toplumsaldır** hem **bireyseldir**. Kuşaktan kuşağa aktarılır.',
          'Bu yüzden dil birçok alanla **karşılıklı ilişki** içindedir.',
          'Dili etkileyen başlıca olgular şunlardır: **kültür**, din, zaman, siyaset ve teknoloji.',
          'Bunların **en önemlisi kültürdür**.'],
      q: 'Dili etkileyen beş olgu hangileridir?', a: 'Kültür, din, zaman, siyaset, teknoloji',
      h: 'K-D-Z-S-T: “Kültürlü Dede Zamanında Siyaset Tartışırdı.”' },
    { id: '3-din', e: '🛕', t: 'Dil ve din', p: 4,
      s: ['Dinler ve inanışlar **çok eski** dönemlere dayanır.',
          '**Kutsal kitaplar**, dünyadaki **en eski yazılı eserlerdir**.',
          'İnsan dinî kitapları anlamak istedi. Bu yüzden dili **bütün yönleriyle** anlamaya çalıştı.',
          'Diller, toplumların inançlarının izlerini taşır. Örneğin **Uygurlar** döneminde Türkler **Maniheizm** ve Budizm’e inanıyordu.',
          'Bu yüzden dillerinde bu dinlere ait birçok kelime vardır.'],
      q: 'Uygurlar döneminde Türklerin dilinde hangi dinlere ait kelimeler vardır?', a: 'Maniheizm ve Budizm',
      h: 'Uygur = Mani + Buda. “Uygur’un Mavi Bisikleti” (Mani, Buda).' },
    { id: '3-budizm', e: '☸️', t: 'Uygurca Budist kelimeler', p: 4,
      s: ['Uygurcada Budizm’e ait birçok kelime vardı.',
          'Bu kelimelerin **çoğu bugün yaşamaz**.',
          'Çünkü bu kelimeler dili kullananların **çoğunun ihtiyacını karşılamaz**.',
          'Diller **toplumun ihtiyacına göre** şekillenir.',
          'Buna **dil ve kültür ilişkisi** denir.'],
      x: ['**Sutra**: Burkanların hayatını anlatan kitaplar.', '**Nirvana**: Budizm’de ulaşılabilecek en üst makam.', '**Bodhisatva**: ermiş.', '**Yalanguk**: insan.', '**Prit**: ızdırap çeken ruh.', '**Bud**: Buda. **Darm**: Budizm felsefesi, öğreti.'],
      q: 'Uygurca Budist kelimelerin çoğu neden bugün yaşamamaktadır?', a: 'Dil kullanıcılarının genelinin ihtiyacını karşılamadıkları için',
      h: 'Yalanguk = insan (yalın ayak gezen insan gibi düşün). Nirvana = en tepe. İhtiyaç yoksa kelime ölür.' },
    { id: '3-zaman', e: '⏰', t: 'Dil ve zaman', p: 4,
      s: ['Diller zamanla değişir. Hem **morfolojik**, yani şekil bakımından değişir. Hem **fonolojik**, yani ses bakımından değişir.',
          'Dilin **söz varlığı**, yani kelimeleri de değişir.',
          'Dil canlı bir yapıdır. Bu yüzden bu değişim **çok doğaldır**.',
          'Dilin parçaları **doğar, büyür ve gelişir**.',
          'Bazı kelimeler ise **unutulur**, kaybolur ve ölür.'],
      q: 'Kelimelerin doğup büyümesi ve zamanla ölmesi hangi ilişkiyle açıklanır?', a: 'Dil-zaman ilişkisi',
      h: 'Kelime de insan gibi: doğar, büyür, yaşlanır, ölür. Saat = zaman.' },
    { id: '3-kol', e: '🪨', t: 'Köl Tigin 732 ve Tevfik Fikret 1899', p: 4,
      s: ['**Köl Tigin yazıtı** **732** yılında yazıldı.',
          '**Tevfik Fikret**’in dizeleri **1899**’da yazıldı.',
          'Aradaki zamanda kelimeler değişti. Yazıttaki **toḳurḳaḳ** bugün **tok** oldu. Açsıḳ bugün açlık oldu.',
          'Yazıttaki **Teŋri** bugün **Tanrı** oldu. Çünkü yazıtlardaki nazal ŋ sesi kayboldu. Nazal ses, burundan çıkan sestir.',
          'Eski eserleri anlamakta zorlanırız. Bunun asıl sebebi **alfabe değil**, **kelimelerdir**.'],
      x: ['Köl Tigin yazıtından: “Türk bodun toḳurḳaḳ sen…”', 'Tevfik Fikret’ten: “Ey vaʿd-i muhâl…”'],
      q: 'Eski eserleri okurken anlamada zorlanmamızın temel sebebi nedir?', a: 'Alfabeden çok söz varlığı (kelimeler)',
      h: 'Köl Tigin 732 = “7-3-2 geri sayım, taşa yazılım.” Teŋri’deki ŋ = burundan çıkan “ng”, bugün yok.' },
    { id: '3-siyaset', e: '🏛️', t: 'Dil ve siyaset: Güneş-Dil Teorisi', p: 5,
      s: ['Devletler tarih boyunca **dil politikaları** yaptı. Çünkü dil **kitleleri etkiler** ve geleceği şekillendirir.',
          'Türkçede dil ve siyaset ilişkisinin önemli bir örneği **Güneş-Dil Teorisi**’dir.',
          '**Atatürk** önce Türkçedeki **bütün yabancı kelimeler** çıkarılmalı diye düşündü.',
          '**1935 ortalarında** fikri değişti. Halkın diline **yerleşmiş kelimeler** atılmamalıydı.',
          '**Ercilasun**’a göre Güneş-Dil Teorisi bu değişimden doğdu.',
          'Teorinin amacı dilde **tasfiyeciliği engellemekti**. Tasfiyecilik, dili aşırı arılaştırmak demektir.'],
      q: 'Ercilasun’a göre Güneş-Dil Teorisi neyi amaçlar?', a: 'Dilde tasfiyeciliği (aşırı arılaştırmayı) engellemeyi',
      h: 'Güneş doğar, 1935, “yerleşen kelime kalsın”. Güneş, tasfiyeyi (temizliği) durdurdu.' },
    { id: '3-ozturkce', e: '🔍', t: 'Öztürkçe kelimeler nasıl bulunacaktı?', p: 5,
      s: ['Ercilasun’a göre öztürkçe kelimeler **dört yolla** bulunacaktı.',
          'Birinci yol: **Eski eserler taranacaktı**.',
          'İkinci yol: Geniş bir **derleme** yapılacaktı. Yani halkın ağzından kelimeler toplanacaktı.',
          'Üçüncü yol: **Türk lehçelerini de içine alan** bir lügat, yani sözlük hazırlanacaktı.',
          'Dördüncü yol: Türkçenin yapısına uygun **kelimeler türetilecekti**.',
          'Lehçelerdeki seslerin **farklı harflerle** gösterilmesi de dil ve siyaset ilişkisine bir örnektir.'],
      q: 'Öztürkçe kelime bulmanın yollarından biri hangisidir?', a: 'Eski eserlerin taranması (ya da derleme, lehçe sözlüğü, türetme)',
      h: 'T-D-L-T: “Tara, Derle, Lügat yap, Türet.”' },
    { id: '3-teknoloji', e: '💻', t: 'Dil ve teknoloji', p: 5,
      s: ['**Her yeni buluş**, dile **yeni bir kelime** eklenmesini gerektirir.',
          '**1830’lardan önce** hiçbir dilde **bilgisayar** anlamına gelen bir kelime yoktu.',
          'Bugün bile bilgisayarı bilmeyen bazı **yerel kabilelerin** dilinde bu kelime yoktur.',
          'Toplumlar, **ihtiyaç duydukları kelimelerle** bir dünya kurar.'],
      q: 'Hangi yıllardan önce hiçbir dilde “bilgisayar”ı karşılayan kelime yoktu?', a: '1830’lu yıllardan önce',
      h: 'İcat = yeni isim. Bilmediğin şeyin adı da olmaz.' },
    { id: '3-kultur', e: '🪞', t: 'Dil ve kültür: en önemli ilişki', p: 5,
      s: ['Dili etkileyen şeylerin **en önemlisi kültürdür**.',
          'Dil **kültürü taşır**. Ama dil sadece bir **araç değildir**.',
          '“Asıl olan kültürdür, dil sadece taşır” demek **kesinlikle yanlıştır**. Çünkü dil de kültürü **şekillendirir**.',
          'Yani aralarında **karşılıklı** bir ilişki vardır.',
          '**Aksan**’a göre Türkçeyi iyi öğrenen bir yabancı, sadece kelimelere bakarak Türk kültürünü tanıyabilir.',
          '**Her toplumun dili, kültürünün aynasıdır.**'],
      q: 'Ünitede dil ile kültür arasındaki ilişki nasıl tanımlanır?', a: 'Karşılıklı ilişki: dil kültürü taşır ve şekillendirir',
      h: 'Dil = kültürün aynası. Ayna hem gösterir hem seni süsletir: iki yönlü.' },
    { id: '3-akraba', e: '👨‍👩‍👧', t: 'Akrabalık adları', p: 5,
      s: ['Türkçe, dünyada **en çok akrabalık adı** olan dildir.',
          'Türkçede **dayı** ve **amca** ayrı kelimelerdir. İngilizcede ikisi de uncle’dır.',
          'Türkçede **hala** ve **teyze** ayrıdır. İngilizcede ikisi de aunt’tır.',
          'Türkçede enişte, bacanak ve kayınbirader vardır. İngilizcede hepsi **brother-in-law**’dır.',
          'Bunun sebebi şudur: Türk toplumu **akrabaya ve kan bağına** çok önem verir.'],
      q: 'Türkçedeki “dayı” ve “amca” İngilizcede hangi tek kelimeyle karşılanır?', a: 'Uncle',
      h: 'Türk ailesi kalabalık, her birine ayrı isim. İngiliz: “Uncle, aunt, in-law, bitti!”' },
    { id: '3-kar', e: '❄️', t: 'Kar kelimeleri ve askerî terimler', p: 6,
      s: ['**Kuzey toplulukları**nın dilinde soğuk ve kar için **yüzlerce kelime** vardır.',
          'Türkçede de soğuk, ayaz, kırağı ve buz gibi kelimeler vardır. Ama sayıları **yüzlere ulaşmaz**.',
          'Çünkü biz **ılıman bir iklimde** yaşarız. Bu kelimelere ihtiyacımız yoktur.',
          'Orta Asya’daki Türkler ise **savaşçı** bir toplumdu.',
          'Bu yüzden **Eski Türkçede** askerî terimler çok fazladır.',
          'Toplumlar **önem verdikleri** ve ihtiyaç duydukları şeylere isim verir.'],
      q: 'Eski Türkçede askerî terminolojinin kalabalık olmasının sebebi nedir?', a: 'Türklerin Orta Asya’da savaşçı bir toplum olması',
      h: 'Kuzeyli: kar kelimesi çok. Eski Türk: savaş kelimesi çok. Neye ihtiyacın varsa onun kelimesi çoğalır.' },
    { id: '3-yaz', e: '✍️', t: 'Kök anlamlar: “yaz-” fiili', p: 6,
      s: ['Kelimelerin **kök anlamları**, toplumun dünyaya bakışını gösterir. Monojenist görüşün daha bilimsel olduğu söylenir.',
          'Yazıdan önceki dönemi takip edemeyiz. Bu yüzden **saymaca köklerle** tahmin yaparız.',
          '**yaz-** fiili temelde şu demektir: Bir yerden bir yere **genişleyerek hareket etmek**. Yazma, yazı ve düşeyazmak bu kökten gelir.',
          'Aynı anlamdaki **İngilizce** fiilin kökü ise **yırtmak**, kazımak demektir.',
          'Bu yüzden tıpatıp çeviri yapılamaz. **Kelimeler çevrilir**, ama **kültür çevrilemez**.'],
      q: 'Ünitede “yaz-” fiilinin temel anlamı nedir?', a: 'Bir yerden bir yere genişleyerek hareket etmek',
      h: 'Yaz- = yayılmak (yayla, yazı: geniş alan). İngiliz kazır, Türk yayar. “Kelime çevrilir, kültür çevrilmez.”' }
  ],
  timeline: [
    [732, '732', 'Köl Tigin yazıtı yazıldı'],
    [1830, '1830’lar', 'Bundan önce hiçbir dilde “bilgisayar” kelimesi yoktu'],
    [1899, '1899', 'Tevfik Fikret’in dizeleri yazıldı'],
    [1935, '1935', 'Atatürk: yerleşmiş kelimeler atılmasın'],
  ],
  pairs: [
    ['Uncle', 'Dayı ve amca'], ['Aunt', 'Hala ve teyze'], ['Brother-in-law', 'Enişte, bacanak, kayınbirader'],
    ['Yalanguk', 'İnsan'], ['Nirvana', 'Budizm’de en üst makam'], ['Teŋri', 'Tanrı'], ['Toḳurḳaḳ', 'Tok'],
    ['Güneş-Dil Teorisi', 'Tasfiyeciliği engelleme'], ['Bodhisatva', 'Ermiş'],
  ],
};

export const rows = `
3|4|Dili etkileyen olgular|Ünitede dili etkileyen olgular arasında hangisi sayılmaz?|İklim değişikliği|Kültür|Siyaset|Teknoloji|Ünitede kültür, din, zaman, siyaset ve teknoloji sayılır.
3|4|Dili etkileyen olgular|Dilin birçok alanla karşılıklı ilişki içinde olmasının sebebi nedir?|Hem toplumsal hem bireysel olması ve kuşaktan kuşağa aktarılması|Dil bilgisi kurallarının yalnız eğitim kurumlarında belirlenmesi|Dilin yalnız resmî metinlerde standartlaştırılması|Konuşma dilinin toplumların geçmişinden bağımsız olması|Dil hem toplumsal hem bireyseldir ve kuşaktan kuşağa aktarılır.|Söz dağarcığının değişmeden bütün bireylerde aynı kalması
3|4|Dil-din|Ünitede dünyadaki en eski yazılı eserler olarak hangileri gösterilir?|Kutsal kitaplar|Orhun Yazıtları|Sözlükler|Gazeteler|Kutsal kitaplar dünyadaki en eski yazılı eserlerdir.
3|4|Dil-din|Uygurlar döneminde Türklerin inandığı dinler hangileridir?|Maniheizm ve Budizm|İslamiyet ve Hristiyanlık|Şamanizm ve Musevilik|Zerdüştlük ve Hinduizm|Uygurlar döneminde Maniheizm ve Budizm’e inanılmıştır.
3|4|Dil-din|Uygurca “yalanguk” kelimesinin anlamı nedir?|İnsan|Ermiş|Öğreti|Kitap|Yalanguk insan demektir.
3|4|Dil-din|Budizm’de ulaşılabilecek en üst makama ne denir?|Nirvana|Sutra|Darm|Prit|Nirvana Budizm’de en üst makamdır.
3|4|Dil-din|Uygurca “prit” kelimesi ne anlama gelir?|Izdırap çeken ruh|Ermiş|Buda|Burkanların kitabı|Prit ızdırap çeken ruhtur.
3|4|Dil-din|Uygurca “sutra” kelimesi neyi ifade eder?|Burkanların hayatlarını anlatan kitapları|Budizm felsefesini|İnsanı|Ermişi|Sutra, burkanların hayatlarını anlatan kitaplardır.
3|4|Dil-din|Uygurca “bodhisatva” kelimesinin anlamı nedir?|Ermiş|İnsan|Ruh|Öğreti|Bodhisatva ermiş demektir.
3|4|Dil-din|Uygurca Budist kelimelerin çoğunun bugün yaşamamasının sebebi nedir?|Dil kullanıcılarının genelinin ihtiyacını karşılamamaları|Yazıya hiç geçirilmemeleri|Çok uzun kelimeler olmaları|Yasaklanmaları|Diller toplumun ihtiyacına göre şekillenir; ihtiyaç olmayan kelime yaşamaz.
3|4|Dil-zaman|Dillerin zaman içinde ses ve yapı bakımından değişmesi ünitede nasıl değerlendirilir?|Canlı bir yapı için oldukça doğaldır|Her değişimi dilin bozulması sayar|Ses değişimini doğal, yapı değişimini her zaman kusur sayar|Yapı değişimini doğal, ses değişimini her zaman kusur sayar|Dil canlı olduğu için bu değişiklikler doğaldır.|Değişmeyi yazının icadından sonra sona ermiş bir süreç sayar
3|4|Dil-zaman|Köl Tigin yazıtından alınan cümle hangi yılda yazılmıştır?|732|1899|1040|1453|Köl Tigin yazıtı 732 tarihlidir.
3|4|Dil-zaman|Ünitede örnek verilen Tevfik Fikret dizeleri hangi yılda yazılmıştır?|1899|732|1911|1935|Tevfik Fikret’in dizeleri 1899 yılına aittir.
3|4|Dil-zaman|Köl Tigin yazıtındaki “toḳurḳaḳ” kelimesi bugün hangi şekilde kullanılır?|Tok|Tokat|Toprak|Topak|toḳurḳaḳ bugün tok biçimindedir.
3|4|Dil-zaman|Köl Tigin yazıtındaki “açsıḳ” kelimesi bugün hangi şekildedir?|Açlık|Açık|Aşk|Acı|açsıḳ bugün açlık olarak kullanılır.
3|4|Dil-zaman|Yazıtlardaki “Teŋri” kelimesi Tanrı’ya dönüşürken hangi ses kaybolmuştur?|Nazal ŋ sesi|Kalın ı sesi|r sesi|T sesi|Teŋri kelimesindeki nazal ŋ sesi kaybolmuştur.
3|4|Dil-zaman|Ünitede, geçmişteki eserleri anlamakta zorlanmamızın temel sebebi olarak ne gösterilir?|Alfabeden ziyade söz varlığı|Yalnızca alfabe|Kâğıdın eskimesi|Yazarların kötü yazması|Asıl sorun alfabe değil, değişen söz varlığıdır.
3|5|Dil-siyaset|Siyasi otoritelerin dil politikası oluşturmasının sebebi nedir?|Dilin kitleleri etkileyip geleceği şekillendirebilmesi|Dilin hiç değişmemesi|Dilin sadece eğlence aracı olması|Dilin yalnızca yazıda kullanılması|Dil kitleleri etkiler ve geleceği şekillendirir.
3|5|Dil-siyaset|Türkçede dil-siyaset ilişkisi bağlamında önemli bir noktada duran teori hangisidir?|Güneş-Dil Teorisi|İş Kuramı|Nostratik Teori|Yansıma Kuramı|Güneş-Dil Teorisi dil-siyaset ilişkisinin önemli örneğidir.
3|5|Dil-siyaset|Atatürk’ün yabancı kelimeler konusundaki düşüncesi hangi yılın ortalarında değişmiştir?|1935|1923|1911|1899|1935 ortalarında Atatürk yerleşmiş kelimelerin atılmaması gerektiğini düşünür.
3|5|Dil-siyaset|Atatürk’ün 1935’ten sonraki görüşü nedir?|Halkın diline yerleşmiş kelimeler atılmamalıdır|Bütün yabancı kelimeler atılmalıdır|Arap alfabesine dönülmelidir|Yeni kelime türetilmemelidir|1935 ortalarında halkın diline yerleşmiş kelimelerin atılmaması gerektiğini düşünür.
3|5|Dil-siyaset|Ercilasun’a göre Güneş-Dil Teorisi neyi engellemeyi amaçlar?|Dilde tasfiyeciliği|Yeni kelime türetmeyi|Lehçe çalışmalarını|Yazım kurallarını|Ercilasun’a göre teori dilde tasfiyeciliğin engellenmesini amaçlar.
3|5|Dil-siyaset|Aşağıdakilerden hangisi öztürkçe kelime bulma yollarından biri değildir?|Yabancı dillerden kelime alınması|Eski eserlerin taranması|Geniş bir derleme faaliyeti|Türkçenin yapısına uygun kelime türetilmesi|Yollar: tarama, derleme, lehçeleri içine alan lügat ve türetme.
3|5|Dil-siyaset|Türk lehçelerindeki seslerin birbirinden farklı harflerle gösterilmesi neye örnektir?|Dil-siyaset ilişkisine|Dil-din ilişkisine|Dil-teknoloji ilişkisine|Yansıma kuramına|Bu durum dil-siyaset ilişkisinin tipik örneklerindendir.
3|5|Dil-teknoloji|Her yeni teknolojik icadın dile etkisi nedir?|Dile yeni bir kelime eklenmesini gerektirir|Dilden kelime eksiltir|Alfabeyi değiştirir|Hiç etkisi yoktur|Her icat yeni bir kelime ihtiyacı doğurur.
3|5|Dil-teknoloji|Ünitede hangi yıllardan önce hiçbir dilde bilgisayarı karşılayan bir kelime olmadığı söylenir?|1830’lu yıllar|1730’lu yıllar|1930’lu yıllar|1990’lı yıllar|1830’lu yıllardan önce bilgisayar kelimesi yoktu.
3|5|Dil-kültür|Ünitede dili etkileyen unsurların belki de en önemlisi olarak hangisi gösterilir?|Kültür|Teknoloji|Siyaset|Din|Dili etkileyen en önemli unsur kültürdür.
3|5|Dil-kültür|“Ana unsur kültürdür, dil yalnızca kültürün aktarıcısıdır.” anlayışı için ünite ne der?|Kesinlikle yanlıştır, çünkü dil de kültürü şekillendirir|Doğrudur; dil kültürü değiştirmeden olduğu gibi taşır|Kısmen doğrudur; dil kültürü sadece yazılı metinlerde etkiler|Doğrudur; kültür dili ancak kelime hazinesi yoluyla etkiler|Dil ile kültür arasında karşılıklı ilişki vardır.|Doğrudur; dilin kültür üzerindeki etkisi yalnızca geçici bir durumdur
3|5|Dil-kültür|Aksan’a göre Türkiye’yi hiç tanımayan bir yabancı, Türk kültürünü nasıl tanıyabilir?|Türkçenin söz varlığını inceleyerek|Yalnızca tarih kitapları okuyarak|Türkiye’ye gelerek|Türk yemekleri yiyerek|Aksan: iyi bir Türkçe öğrenimiyle söz varlığını inceleyen yabancı kültürü tanır.
3|5|Dil-kültür|Ünitede “her toplumun dili” nasıl tanımlanır?|Kültürünün aynası|Siyasetin aracı|Teknolojinin ürünü|Dinin kitabı|Her toplumun dili kültürünün aynasıdır.
3|5|Akrabalık adları|Ünitede dünya dilleri arasında en çok akrabalık adına sahip dil olarak hangisi gösterilir?|Türkçe|İngilizce|Arapça|Çince|Türkçe en çok akrabalık adına sahip dildir.
3|6|Akrabalık adları|Türkçedeki hala ve teyze kelimeleri İngilizcede hangi kelimeyle karşılanır?|Aunt|Uncle|Cousin|Sister-in-law|Hala ve teyze İngilizcede aunt’tır.
3|6|Akrabalık adları|Enişte, bacanak ve kayınbirader İngilizcede hangi yapıyla karşılanır?|Brother-in-law|Uncle|Cousin|Grandfather|Üçü de brother-in-law ile karşılanır.
3|6|Akrabalık adları|Türkçede her akrabanın ayrı adlandırılması neyi gösterir?|Türk toplumunun akrabaya ve kan bağına verdiği önemi|Türkçenin kurallarının az olmasını|Akrabalığın önemsiz olmasını|İngilizceden kelime alındığını|Toplumlar önemsedikleri şeyleri isimlendirir.
3|6|Dil-kültür|Kuzey topluluklarında “soğuk” ve “kar” için yüzlerce kelime bulunmasının sebebi nedir?|Yaşadıkları coğrafyada bu kavramlara ihtiyaç duymaları|Dillerinin çok eski olması|Türkçeden kelime almaları|Yazılarının olmaması|Toplumlar ihtiyaç duydukları kavramları ayrıntılı adlandırır.
3|6|Dil-kültür|Eski Türkçenin askerî terminolojisinin kalabalık olmasının sebebi nedir?|Orta Asya’daki Türklerin savaşçı bir toplum olması|Türklerin denizci olması|Türklerin yerleşik tarım toplumu olması|Askerî kelimelerin Arapçadan gelmesi|Savaşçı toplumun askerî terim ihtiyacı fazladır.
3|6|Dil-kültür|Ünitede “yaz-” fiilinin temel anlamı nedir?|Bir yerden bir yere genişleyerek hareket etmek|Yırtmak, kazımak|Okumak|Konuşmak|yaz- fiili temelde genişleyerek hareket etmeyi ifade eder.
3|6|Dil-kültür|“Yazma, yazı, düşeyazmak” kelimeleri hangi fiilin kök anlamını gösterir?|yaz-|oku-|bil-|sür-|Bu örnekler yaz- fiilinin genişleyerek hareket anlamıyla ilgilidir.
3|6|Dil-kültür|“Yazmak” anlamındaki fiilin İngilizce kökü ne anlama gelir?|Yırtmak, kazımak|Genişlemek, yayılmak|Söylemek|Boyamak|İngilizcedeki kök yırtmak, kazımak anlamındadır.
3|6|Dil-kültür|Ünitede bir dilden diğerine tıpatıp çeviri yapılamamasının sebebi nedir?|Kelimeler çevrilebilir ama kültür çevrilemez|Bütün diller aynı olduğu için|Sözlük olmadığı için|Alfabeler farklı olduğu için|Toplumların dünyaya bakışları farklıdır; kültür çevrilemez.
`;
