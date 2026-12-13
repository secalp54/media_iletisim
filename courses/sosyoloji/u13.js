// Ünite 13 · Toplumsal Tabakalaşma. Kaynak: sosyoloji/pdf/unite13.pdf ("p" = PDF sayfası).

export const unit = {
  n: 13,
  title: 'Toplumsal Tabakalaşma',
  short: 'Kölelik, kast, mülk, sınıf ve Türkiye’de sınıflar',
  color: '#2E6E73',
  e: '🪜',
  cards: [
    { id: '13-tanim', e: '🪜', t: 'Tabakalaşma nedir?', p: 3,
      s: ['Eşitsizliklere **bütün insan toplumlarında** rastlanır.',
          '**Tabakalaşma**, insan grupları arasındaki **yapılaşmış eşitsizliklerdir**.',
          'Tabakalaşmayı **jeolojik kaya katmanları** gibi düşünmek yararlıdır.',
          'Ayrıcalıklı olanlar **en üstte**, az ayrıcalıklı olanlar **en altta** yer alır.'],
      x: ['Dört ana sistem:', '1. Kölelik', '2. Kast', '3. Mülk sistemi', '4. Sınıf'],
      q: 'Farklı insan grupları arasındaki yapılaşmış eşitsizliklere ne denir?', a: 'Toplumsal tabakalaşma',
      h: 'Toplum kat kat, kaya gibi.' },
    { id: '13-kole', e: '⛓️', t: 'Kölelik', p: 3,
      s: ['**Kölelik**, insanlara bir **mal** olarak sahip olunan aşırı eşitsizlik biçimidir.',
          'Güney ABD’de köleler yasayla **bütün haklardan** yoksundu.',
          'Eski **Atina**’da köleler kimi zaman büyük sorumluluk taşıyan işlerde çalıştı.',
          '**Roma**’da bazı köleler zengin oldu, kendi köleleri bile vardı.',
          'Kölelik **etkin bir sistem değildir** ve bugün neredeyse tamamen kalkmıştır.'],
      q: 'Kimi insanlara bir mal olarak sahip olunan aşırı eşitsizlik biçimi hangisidir?', a: 'Kölelik',
      h: 'Kölelik = insan mal gibi.' },
    { id: '13-kast', e: '🕉️', t: 'Kast', p: 4,
      s: ['Kast her şeyden önce **Hindistan** kültürleriyle eşleşir.',
          '“Kast” kelimesi **Portekizce** “**casta**” sözcüğünden gelir. Anlamı ırk ya da saf soydur.',
          'Hintliler sistemi anlatmak için **Varna** ve **jati** sözcüklerini kullanır.',
          'En üst varnada **Brahminler**, en altta **dokunulmazlar** bulunur.',
          'Kast sistemi **yeniden doğuş** inancıyla sıkı sıkıya bağlantılıdır.'],
      x: ['Varna: toplumsal onura göre dört kategori', 'Jati: kast sıralarının örgütlendiği gruplar'],
      q: '“Kast” terimi hangi dilden gelir?', a: 'Portekizce',
      h: 'Casta = saf soy.' },
    { id: '13-kast2', e: '🚫', t: 'Kastın geçişleri ve başka kullanımları', p: 4,
      s: ['Bireylerin bir kasttan ötekine geçişi **yasaktır**.',
          'Ama **bütün bir grup** hiyerarşideki konumunu değiştirebilir.',
          'Kast kavramı **ırk saflığı** anlayışının olduğu toplumlar için de kullanılır.',
          'Bu kullanım **ABD**’nin güney eyaletleri ve **Güney Afrika** için yapılmıştır.'],
      q: 'Kast sisteminde kim hiyerarşideki konumunu değiştirebilir?', a: 'Bütün bir grup',
      h: 'Birey geçemez, grup yer değiştirebilir.' },
    { id: '13-mulk', e: '🏰', t: 'Mülkler', p: 5,
      s: ['**Mülkler**, Avrupa **feodalizminin** bir parçasıydı.',
          'Avrupa’da en yüksek mülk **aristokrasi** ve soylu toprak beyliğiydi.',
          '**Din adamlığı** başka bir mülkü oluşturuyordu.',
          '**Üçüncü mülk** serfler, özgür köylüler, tüccarlar ve zanaatkârlardı.',
          'Kastların aksine mülkler arası evliliğe bir dereceye kadar **izin verilirdi**.'],
      x: ['Kalıntı örneği: İngiltere’de doğuştan unvanlar ve lordluk hâlâ vardır.'],
      q: 'Avrupa’da üçüncü mülkü kimler oluşturuyordu?', a: 'Serfler, özgür köylüler, tüccarlar ve zanaatkârlar',
      h: 'Soylu, din adamı, halk.' },
    { id: '13-sinif', e: '📈', t: 'Sosyal sınıflar', p: 5,
      s: ['Sosyal sınıf, **değişime en açık** tabakalaşma sistemidir.',
          'Kişi doğduğu konumu **kendi yetenekleriyle** değiştirebilir.',
          'Sınıflar kanunla ya da **dinsel bir açıklamayla** kurulmaz.',
          'Sınıf farkları özellikle **ekonomik temellidir**.',
          'Sınıflar daha çok **modern ve sanayileşmiş** toplumlarda tanımlanır.'],
      q: 'Değişime ve dinamizme en açık tabakalaşma sistemi hangisidir?', a: 'Sosyal sınıf',
      h: 'Sınıf = kazanılabilen konum.' },
    { id: '13-uc', e: '🏢', t: 'Üç ve beş sınıf', p: 6,
      s: ['Sanayileşmiş toplumlarda genellikle **üç** sosyal sınıftan söz edilir.',
          '**Üst sınıf** kaynaklara sahiptir ya da onları kontrol eder.',
          '**Orta sınıf** beyaz yakalı ve profesyonel çalışanlardır.',
          '**Alt sınıf** mavi yakalı ve el emeğiyle çalışanlardır.',
          'Türkiye’de nüfusun **%35**’i hâlâ köylerde yaşar.'],
      x: ['Beşli ayrım:', '1. Üst sınıf', '2. Üst-orta sınıf', '3. Alt-orta sınıf', '4. İşçi sınıfı', '5. Alt sınıf'],
      q: 'Sanayileşmiş toplumlarda beyaz yakalı çalışanlar hangi sınıftadır?', a: 'Orta sınıf',
      h: 'Üst sahip, orta beyaz yaka, alt mavi yaka.' },
    { id: '13-burjuva', e: '💼', t: 'Türkiye: büyük burjuvazi ve işçi sınıfı', p: 6,
      s: ['**Büyük burjuvazi** kapitalizmin sürükleyici sınıfıdır.',
          'Önce tarım ve ticaret burjuvazisi, sonra **sanayi burjuvazisi** gelişti.',
          '**1945**’lerdeki gelişim geniş bir **işçi sınıfı** doğurdu.',
          '**1960**’ta sendikalı işçi oranı **%40**’a ulaştı.',
          '**1961 Anayasası**’ndan sonra grev ve toplu pazarlık yolları açıldı.'],
      q: '1960’ta Türkiye’de sendikalı işçi oranı kaçtı?', a: '%40',
      h: 'Burjuvazi tarımdan sanayiye geçti.' },
    { id: '13-kucuk', e: '🧑‍🌾', t: 'Türkiye: küçük burjuvazi, köylü, esnaf', p: 7,
      s: ['**Küçük burjuvazi** asker ve sivil bürokrasiden oluşur. Orta sınıfı oluşturur.',
          'Bürokrasinin payı özellikle **1960**’lardan sonra arttı.',
          'Köylülüğün ortadan kalkması Cumhuriyet’in **en somut** dönüşümlerindendir.',
          '**Küçük esnaf ve zanaatkârlar** giderek etkisini kaybetmektedir.',
          '**1972**’de **Bağ-Kur** 2 milyon esnafı sosyal güvenlik kapsamına aldı.'],
      q: '1972’de esnaf ve zanaatkârları sosyal güvenlik kapsamına alan kurum hangisidir?', a: 'Bağ-Kur',
      h: 'Esnaf zayıfladı, Bağ-Kur geldi.' },
    { id: '13-marx', e: '⚒️', t: 'Marks ve sınıflar', p: 8,
      s: ['Marks’a göre sınıfların temeli **üretim araçlarının** sahipliğidir.',
          'Sınıfsal konum bireyin **düşünce ve davranışını** belirler.',
          'Tarih **diyalektik** işler. Her tez kendi antitezini yaratır.',
          'Marks’a göre iki temel sınıf vardır: **burjuvazi** ve **proletarya**.',
          'Ara sınıflar zamanla **ortadan kalkacaktır**.'],
      x: ['Weber’in eleştirisi: Proletaryayı devrimci güce dönüştürmek için örgütleme ve liderlik gerekir.'],
      q: 'Marks’a göre iki temel sınıf hangileridir?', a: 'Burjuvazi ve proletarya',
      h: 'Araç sahibi ile araçsız.' },
    { id: '13-weber', e: '🎩', t: 'Weber: sınıf ve statü', p: 8,
      s: ['Weber ekonomik eşitsizliği kabul etti ama **Marks’ın eleştirmenlerindendir**.',
          'Tabakalaşmaya ekonomi, **prestij** ve **siyasal eşitsizlikle** bakılmalıdır.',
          'Weber’e göre sahiplik mülkiyetin **tek boyutu değildir**.',
          '**Statü**, insanlara başkalarının yüklediği olumlu ya da olumsuz anlamdır.',
          'Sınıf **objektif**, statü ise **sübjektif** değerlendirmeye bağlıdır.'],
      x: ['Örnek: Bazı soylu aileler zenginliğini kaybetse de saygı görür.', 'Örnek: Yeni zenginlere çoğu kez tepeden bakılır.'],
      q: 'Weber’e göre statü nasıl bir kavramdır?', a: 'Sübjektif değerlendirmelere bağlı',
      h: 'Sınıf para, statü saygı.' }
  ],
  timeline: [
    [1945, '1945', 'Kapitalizmin gelişimi geniş bir işçi sınıfı doğurdu'],
    [1947, '1947', 'Sendikalar Yasası ile işçiler örgütlendi'],
    [1960, '1960', 'Sendikalı işçi oranı %40’a ulaştı'],
    [1961, '1961', 'Anayasa grev ve toplu pazarlık yolunu açtı'],
    [1972, '1972', 'Bağ-Kur 2 milyon esnafı sosyal güvenliğe aldı']
  ],
  pairs: [
    ['Kölelik', 'İnsan mal gibi'], ['Casta', 'Portekizce saf soy'], ['Brahmin', 'En üst varna'], ['Dokunulmazlar', 'En alt'],
    ['Mülkler', 'Avrupa feodalizmi'], ['Sosyal sınıf', 'Değişime en açık'], ['Bağ-Kur', '1972'], ['Marks', 'Burjuvazi ve proletarya'],
    ['Weber', 'Sınıf ve statü'], ['Statü', 'Sübjektif']
  ]
};

export const rows = `
13|3|Tanım|Eşitsizliklere hangi toplumlarda rastlanır?|Bütün insan toplumlarında|Nüfusu belli büyüklüğü aşan toplumlarda|Yazılı hukuk kullanan toplumlarda|Sanayileşme sonrasında oluşan toplumlarda|Eşitsizlik bütün toplumlarda vardır.|Mülkiyet yapısı resmî kayda bağlanan toplumlarda
13|3|Tanım|Farklı insan grupları arasındaki yapılaşmış eşitsizliklere ne denir?|Toplumsal tabakalaşma|Toplumsal sapma|Kentleşme|Sekülerleşme|Bu toplumsal tabakalaşmadır.
13|3|Tanım|Tabakalaşmayı neye benzetmek yararlıdır?|Jeolojik kaya katmanlarına|Ağaç dallarına|Nehir yatağına|Örümcek ağına|Tabakalaşma kaya katmanlarına benzer.
13|3|Tanım|Aşağıdakilerden hangisi dört ana tabakalaşma sisteminden biri değildir?|Anomi|Kölelik|Kast|Sınıf|Anomi bir tabakalaşma sistemi değildir.
13|3|Kölelik|Kimi insanlara bir mal olarak sahip olunan eşitsizlik biçimi hangisidir?|Kölelik|Kast|Mülk|Sınıf|Bu köleliktir.
13|3|Kölelik|Kölelerin yasayla bütün haklardan yoksun bırakıldığı yer neresidir?|Güney ABD|Eski Atina|Roma|Hindistan|Güney ABD’de köleler haksızdı.
13|4|Kölelik|Bazı kölelerin zengin olup kendi kölelerine sahip olduğu yer neresidir?|Roma|Güney ABD|Batı Hint Adaları|Güney Afrika|Roma’da zengin köleler vardı.
13|4|Kölelik|Kölelik sistemleri neden çöktü?|Savaşlar ve teşviklerin zorlamadan daha güdüleyici olması|Nüfusun artması|Dinin yasaklaması|Paranın icadı|Savaşlar ve teşvikler köleliği çökertti.
13|4|Kast|Kast her şeyden önce hangi ülkeyle eşleşir?|Hindistan|Japonya|Mısır|Çin|Kast Hindistan ile eşleşir.
13|4|Kast|“Kast” terimi hangi dilden gelir?|Portekizce|Hintçe|Latince|Arapça|Kast Portekizce casta sözcüğünden gelir.
13|4|Kast|Casta sözcüğü ne anlama gelir?|Irk ya da saf soy|Tanrı|Toprak|Zenginlik|Casta ırk ya da saf soy demektir.
13|4|Kast|Toplumsal onura göre dört kategoriden oluşan yapıya ne denir?|Varna|Jati|Casta|Brahmin|Bu varnadır.
13|4|Kast|En üstteki varnada kimler bulunur?|Brahminler|Dokunulmazlar|Tüccarlar|Serfler|En üstte Brahminler vardır.
13|4|Kast|Kast sisteminde en altta kimler yer alır?|Dokunulmazlar|Brahminler|Soylular|Din adamları|En altta dokunulmazlar vardır.
13|4|Kast|Kast sistemi hangi inançla sıkı sıkıya bağlantılıdır?|Yeniden doğuş|Tek tanrı|Ahiret|Kıyamet|Kast yeniden doğuş inancına bağlıdır.
13|4|Kast|Kast sisteminde bireyler bir kasttan diğerine geçebilir mi?|Hayır, yasaktır|Evet, kolayca|Sadece evlenerek|Sadece para ile|Bireysel geçiş yasaktır.
13|5|Kast|Kast kavramı Hindistan dışında hangi ülke için de kullanılmıştır?|Güney Afrika|Japonya|İsveç|Brezilya|Güney Afrika için de kullanılır.
13|5|Mülk|Mülkler hangi sistemin parçasıydı?|Avrupa feodalizmi|Hint kast sistemi|Modern kapitalizm|Sosyalizm|Mülkler Avrupa feodalizmindendir.
13|5|Mülk|Avrupa’da en yüksek mülk kimlerden oluşuyordu?|Aristokrasi ve soylu toprak beyliği|Din adamları|Tüccarlar|Serfler|En yüksek mülk aristokrasidir.
13|5|Mülk|Üçüncü mülk kimlerden oluşuyordu?|Serfler, köylüler, tüccarlar ve zanaatkârlar|Krallar|Din adamları|Brahminler|Üçüncü mülk halktır.
13|5|Mülk|Mülk sisteminin kalıntısı bugün hangi ülkede sürmektedir?|İngiltere|ABD|Hindistan|Türkiye|İngiltere’de unvanlar sürer.
13|5|Mülk|Mülkler kastlardan hangi yönüyle ayrılır?|Mülkler arası evliliğe bir ölçüde izin verilir|Mülkler arası evlilik kesin olarak yasaktır|Bir mülke ait olmakla evlilik hiçbir ilişkisi olmayan bağımsız konudur|Toplumsal tabakalar var olsa da tabaka içi evlilik mümkün değildir|Mülklerde evliliğe bir ölçüde izin vardır.|Mülkler arasında geçişte aile bağları hiçbir zaman etkili olamaz
13|5|Sınıf|Değişime ve dinamizme en açık tabakalaşma sistemi hangisidir?|Sosyal sınıf|Kast|Kölelik|Mülk|Sınıf sistemi en açık olandır.
13|5|Sınıf|Sosyal sınıflar neyle yapılanmaz?|Kanunla ya da dinsel açıklamayla|Ekonomiyle|Meslekle|Gelirle|Sınıflar kanunla ya da dinle kurulmaz.
13|6|Sınıf|Sosyal sınıf farkları özellikle neye dayanır?|Ekonomik temelli farklara|Dine|Soya|Unvana|Sınıf farkı ekonomiktir.
13|6|Sınıf|Sanayileşmiş toplumlarda genellikle kaç sosyal sınıftan söz edilir?|Üç|İki|Beş|Yedi|Genellikle üç sınıf vardır.
13|6|Sınıf|Beyaz yakalı ve profesyonel çalışanlar hangi sınıftadır?|Orta sınıf|Üst sınıf|Alt sınıf|Köylülük|Bunlar orta sınıftır.
13|6|Sınıf|Mavi yakalı ve el emeğiyle çalışanlar hangi sınıftadır?|Alt sınıf|Orta sınıf|Üst sınıf|Burjuvazi|Bunlar alt sınıftır.
13|6|Sınıf|Kaynaktaki bilgiye göre Türkiye nüfusunun yüzde kaçı köylerde yaşar?|%35|%10|%50|%70|Nüfusun %35’i köylerdedir.
13|6|Sınıf|Beşli ayrımda vasıfsız işçiler ve işsizler hangi sınıftadır?|Alt sınıf|İşçi sınıfı|Alt-orta sınıf|Üst-orta sınıf|Bunlar alt sınıftır.
13|6|Türkiye|Kapitalizmin sürükleyici sınıfı hangisidir?|Büyük burjuvazi|Köylülük|Küçük esnaf|Bürokrasi|Sürükleyici sınıf büyük burjuvazidir.
13|7|Türkiye|1960’ta Türkiye’de sendikalı işçi oranı kaçtı?|%40|%10|%25|%60|Oran %40’a ulaştı.
13|7|Türkiye|Hangi anayasadan sonra grev ve toplu pazarlık yolları açıldı?|1961 Anayasası|1924 Anayasası|1982 Anayasası|1876 Kanun-i Esasi|1961 Anayasası bu yolları açtı.
13|7|Türkiye|Küçük burjuvazi kimlerden oluşur?|Asker ve sivil bürokrasiden|Büyük sanayicilerden|Köylülerden|İşsizlerden|Küçük burjuvazi bürokrasiden oluşur.
13|7|Türkiye|Cumhuriyet döneminin en somut toplumsal dönüşümlerinden biri nedir?|Köylülüğün ortadan kalkması|Köleliğin başlaması|Kast sisteminin kurulması|Feodalizmin güçlenmesi|Köylülüğün kalkması en somut dönüşümdür.
13|7|Türkiye|Osmanlı’da esnafın tarihsel ağırlığı hangi sistemlerle görülür?|Ahilik ve lonca|Kast ve varna|Feodalite ve serflik|Sendika ve konfederasyon|Esnaf ahilik ve loncayla örgütlenmişti.
13|7|Türkiye|1972’de esnafı sosyal güvenlik kapsamına alan kurum hangisidir?|Bağ-Kur|SSK|Emekli Sandığı|Türk-İş|Bu kurum Bağ-Kur’dur.
13|7|Türkiye|Bağ-Kur kaç esnaf ve zanaatkârı kapsama aldı?|2 milyon|200 bin|5 milyon|20 milyon|Bağ-Kur 2 milyon kişiyi kapsadı.
13|8|Marks|Marks’a göre toplumsal sınıfların temeli nedir?|Üretim araçlarının sahipliği|Din|Soy|Eğitim|Temel üretim araçlarıdır.
13|8|Marks|Marks’a göre tarih nasıl bir süreçte gerçekleşir?|Diyalektik|Döngüsel|Durağan|Rastgele|Tarih diyalektik işler.
13|8|Marks|Marks’a göre iki temel sınıf hangileridir?|Burjuvazi ve proletarya|Brahmin ve dokunulmaz|Soylu ve serf|Orta ve alt sınıf|İki sınıf burjuvazi ve proletaryadır.
13|8|Marks|Marks’a göre ara sınıflara ne olacaktır?|Zamanla ortadan kalkacaktır|Güçlenecektir|İktidara gelecektir|Değişmeyecektir|Ara sınıflar ortadan kalkacaktır.
13|8|Marks|Weber’e göre proletaryayı devrimci güce dönüştürmek için ne gerekir?|Örgütleme ve liderlik|Para|Din|Savaş|Örgütleme ve liderlik gerekir.
13|8|Weber|Weber’e göre tabakalaşma nasıl en iyi anlaşılır?|Ekonomi, prestij ve siyasal eşitsizliğe bakarak|Yalnızca iktisadi sınıfa bakarak|Yalnızca mesleki prestij ve saygınlığa bakarak|Yalnızca siyasal iktidara erişime bakarak|Weber üç boyuta bakar.|Yalnızca aile kökeni ve akrabalık bağlarına bakarak
13|9|Weber|Weber’e göre sahiplik mülkiyetin tek önemli boyutu mudur?|Hayır, kontrol de önemlidir|Evet, tek boyuttur|Mülkiyet önemsizdir|Sadece devlet sahibidir|Yöneticiler sahip olmadan kontrol edebilir.
13|9|Weber|İnsanlara başkalarının yüklediği olumlu ya da olumsuz anlama ne denir?|Statü|Sınıf|Kast|Mülk|Bu statüdür.
13|9|Weber|Weber’e göre statü nasıl bir kavramdır?|Sübjektif değerlendirmelere bağlı|Yalnızca gelir ve mal varlığıyla ölçülen|Yasal sıralamayla değişmez biçimde belirlenen|Nüfus sayımıyla nesnel olarak saptanan|Statü sübjektiftir.|Yalnız meslek eğitiminin süresine göre kararlaştırılan
13|9|Weber|Zenginliğini kaybettiği hâlde saygı gören soylu aileler neye örnektir?|Statünün ekonomiden ayrı olabileceğine|Kast sistemine|Köleliğe|Proletaryaya|Statü zenginlikten ayrı olabilir.
`;
