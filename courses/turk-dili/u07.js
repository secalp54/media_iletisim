// Ünite 7 · Türk Dilinin Genel Morfolojik Özellikleri I. Kaynak: turk-dili/pdf/tdi101_unite7.pdf ("p" = PDF sayfası).
// 5-7. sayfalar, sözlükteki “el” maddesinin fotoğraflarıdır.

export const unit = {
  n: 7,
  title: 'Morfoloji I: Yapım Ekleri',
  short: 'Kelime nasıl türer?',
  color: '#2E6E5E',
  e: '🧩',
  cards: [
    { id: '7-anlam', e: '💭', t: 'Anlam: Lyons’un tanımı', p: 4,
      s: ['Dil tanımlarında öne çıkan özellik: insanlar arasında **anlaşmayı sağlaması**.',
          'Anlaşma için **anlam** gerekir.',
          '**Lyons**’a göre anlam: “**Konuşmacı zihninden dinleyici zihnine** somutlaştırılarak taşınabilen düşünce veya kavramlar.”',
          'Anlamın dilde var olması için **kelimelere** ihtiyaç vardır.'],
      q: 'Anlamı “konuşmacı zihninden dinleyici zihnine taşınan düşünce” olarak tanımlayan kimdir?', a: 'Lyons',
      h: 'Lyons = “Lion’s” (aslanın) sesi: bir zihinden ötekine kükreyerek taşınır.' },
    { id: '7-sozluk', e: '📚', t: 'Söz varlığı, sözlük, sözlük birim', p: 4,
      s: ['Bir dilin kelimeleri **söz varlığını** oluşturur.',
          'Söz varlığı **sözlük** adını verdiğimiz eserlerde toplanır.',
          'Sözlükler **sözlük birimlerden**, yani **kelimelerden** oluşur.'],
      q: 'Sözlükleri oluşturan birimlere ne ad verilir?', a: 'Sözlük birim (kelime)',
      h: 'Kelime = tuğla, sözlük = duvar, söz varlığı = bütün bina.' },
    { id: '7-yollar', e: '🛠️', t: 'Yeni kelime üretmenin 4 yolu', p: 4,
      s: ['1) **Türetme:** yapım ekleriyle.',
          '2) **Birleştirme:** birden fazla kelimenin bir araya gelmesi: **hanımeli, kahvaltı**.',
          '3) **Ek kalıplaşması:** ekin bilinen türetmesi dışında kalıplaşması: **gözde, yüzdelik**.',
          '4) **Örnekseme:** **+kolik, +sAl** gibi.'],
      x: ['Türetme: **göz + lük** → gözlük',
          'Birleştirme: **kahve + altı** → kahvaltı',
          'Ek kalıplaşması: **göz + de** → gözde (sevilen kişi)',
          'Örnekseme: alkol**ik** → iş**kolik**'],
      q: '“Hanımeli, kahvaltı” hangi yolla oluşmuş kelimelerdir?', a: 'Birleştirme',
      h: 'T-B-E-Ö → “Tavşan Bahçede Elma Ömürlü yer.” (Türetme, Birleştirme, Ek kalıplaşması, Örnekseme)' },
    { id: '7-morfoloji', e: '🧱', t: 'Morfoloji (şekil bilgisi)', p: 4,
      s: ['Kelime **Fransızca morphologie** kökünden gelir: “**yapı, biçim bilgisi**”.',
          'Dili bir **puzzle** gibi düşün: “yapı” dediğimiz şey o puzzle’ın **parçalarıdır**.',
          'Türkçede **sesler hecelere**, **heceler kelimelere** evrilir. Ekleri de belli kurallarla **sesler** oluşturur.',
          'Dillerdeki **eklere biçimbirim** denir.'],
      q: 'Dillerdeki eklere ne ad verilir?', a: 'Biçimbirim',
      h: 'Morf = biçim (metamorfoz = biçim değiştirme). Biçimbirim = ekin bilimsel adı.' },
    { id: '7-iki', e: '⚖️', t: 'Biçimbirimler: yapım ve çekim', p: 4,
      s: ['1) **Yapım (türetme) ekleri:** **sınırsızlık**, **kalıcı bağ**.',
          '2) **Çekim (işletme) ekleri:** **sınırlılık**, **geçici bağ**.',
          'Yapım ekleri **kalıcı bağ** kurduğu için **yeni sözlük birimler** yaratabilir.',
          'Çekim ekleri **yeni kelime yaratmaz**.'],
      x: ['Yapım eki: **göz + lük** → gözlük (yeni kelime, sözlükte ayrı madde)',
          'Çekim eki: **göz + ler** → gözler (yine aynı kelime, sadece çoğul)'],
      q: 'Hangi ekler kalıcı bağ kurup yeni sözlük birimler yaratabilir?', a: 'Yapım (türetme) ekleri',
      h: 'Yapım = YAPar, yeni kelime yapar, kalıcı. Çekim = çeker götürür, geçici. “Yapım ev yapar, çekim misafir çeker.”' },
    { id: '7-el', e: '✋', t: 'Sözlükte “el” maddesi', p: 5,
      s: ['Ünitede **TDK Türkçe Sözlük**’ten “**el**” maddesinin sayfaları gösterilir.',
          '**el (I):** kolun bilekten parmak uçlarına kadar olan bölümü; ayrıca sahiplik, kez, yönetim, araç gibi anlamlar.',
          '**el (II):** yabancı kimse (“Kâtip benim ben kâtibin el ne karışır”).',
          '**el (III):** ülke, yurt, il; halk.',
          'Tek kelimeden **onlarca deyim ve birleşik kelime** türer: el açmak, el almak, el bebek gül bebek…'],
      q: 'Sözlükte “el (II)” hangi anlamdadır?', a: 'Yabancı kimse',
      h: 'Aynı “el”, üç ayrı kelime: EL-1 eldeki el, EL-2 elâlem (yabancı), EL-3 il (yurt).' },
    { id: '7-basit', e: '🔤', t: 'Basit ve türemiş kelimeler', p: 8,
      s: ['Kelimeler aldıkları biçimbirime göre, yani **yapılarına göre** ikiye ayrılır:',
          '1) **Basit kelimeler:** hiç **yapım eki almamış** kök veya kelimeler.',
          '2) **Türemiş kelimeler:** **kelime türetme** yoluyla elde edilir (Korkmaz, 2009).'],
      x: ['Basit: **göz, ev, kitap** (yapım eki yok)',
          'Türemiş: **göz-lük, ev-cil, kitap-çı** (yapım eki var)',
          'Dikkat: **evler** de basittir; “-ler” yapım değil çekim ekidir.'],
      q: 'Hiç yapım eki almamış kök veya kelimelere ne denir?', a: 'Basit kelimeler',
      h: 'Basit = çıplak kök (göz). Türemiş = giyinmiş (gözlük). Çekim eki giydirse de “basit” kalır!' },
    { id: '7-sira', e: '➡️', t: 'Önce yapım, sonra çekim', p: 8,
      s: ['Türkçede kelimelere **önce yapım ekleri**, **ardından çekim ekleri** eklenir.',
          '**Chomsky**’nin **Üretici-dönüşümsel dil bilgisi** kuramına göre her dil **sınırsız** materyal üretebilir.',
          'Türkçe için bu yeteneğin **en önemli unsuru yapım ekleridir**.'],
      x: ['✅ göz**lük**(yapım) + **ler**(çekim) → gözlükler',
          '❌ göz**ler** + lük → “gözlerlük” diye bir kelime olmaz'],
      q: 'Türkçede ekler hangi sırayla gelir?', a: 'Önce yapım ekleri, sonra çekim ekleri',
      h: 'Önce ev YAPılır, sonra misafir ÇEKilir. Yapım → Çekim.' },
    { id: '7-aile', e: '👪', t: 'Kelime ailesi', p: 8,
      s: ['Bir köke farklı yapım ekleri gelerek **birçok yeni kelime** oluşur.',
          'Aynı kökten türeyen kelimeler **aynı anlam alanında** değerlendirilir.',
          'Bu kelime topluluklarına **kelime ailesi** denir.',
          'Örnek: **göz, gözlük, gözcü, gözlükçü, gözcülük, gözük-**…'],
      x: ['**göz** → gözlük → gözlükçü → gözlükçülük',
          'Hepsi “göz” anlam alanında kalır: bir aile ağacı gibi.'],
      q: 'Aynı kökten türeyen ve aynı anlam alanındaki kelimelerin oluşturduğu topluluğa ne denir?', a: 'Kelime ailesi',
      h: 'Göz baba, gözlük oğul, gözlükçü torun: hepsi “göz ailesi”.' },
    { id: '7-dort', e: '🔲', t: 'Yapım eklerinin 4 türü', p: 8,
      s: ['Yapım ekleri **isimlere** ya da **fiillere** gelir. Bu yüzden **4 başlık** vardır:',
          '1) **İsimden isim** yapan ekler',
          '2) **İsimden fiil** yapan ekler',
          '3) **Fiilden isim** yapan ekler',
          '4) **Fiilden fiil** yapan ekler'],
      x: ['İsim → isim: **tuz + lu** → tuzlu',
          'İsim → fiil: **su + la-** → sula-',
          'Fiil → isim: **sev- + gi** → sevgi',
          'Fiil → fiil: **gül- + dür-** → güldür-'],
      q: 'Türkçedeki yapım ekleri kaç başlık altında incelenir?', a: 'Dört',
      h: 'İki giriş (isim/fiil) × iki çıkış (isim/fiil) = 4 kapı. Ekte “+” isme, “-” fiile gelir.' },
    { id: '7-ii', e: '🧑‍🔧', t: 'İsimden isim: +CI ve +lIk', p: 8,
      s: ['**+CI / +CU:** Türkçenin **çok işlek** eklerinden. Bir nesneyi, işi ya da sanatı **meslek veya uğraş** edinenleri gösterir (Korkmaz).',
          'Örnek: gözcü, gözlükçü, sütçü.',
          '**+lIk / +lUk:** Bir nesnenin doğadaki **bolluğunu**, **toplu bulunduğu yeri** gösteren adlar yapar.',
          'Bu işlev Korkmaz’da **üçüncü sırada** verilir. Örnek: taşlık, kumluk, fındıklık.'],
      x: ['**süt + çü** → sütçü: Sütçü sabah erkenden geldi.',
          '**fındık + lık** → fındıklık: Karadeniz’in yamaçları fındıklıktır.'],
      q: 'Meslek veya uğraş bildiren adlar türeten isimden isim yapım eki hangisidir?', a: '+CI / +CU',
      h: '+CI = iş yapan kişi (balıkçı, kitapçı). +lIk = bolluk yeri (taşlık, çamlık).' },
    { id: '7-if', e: '🥄', t: 'İsimden fiil: +lA-', p: 8,
      s: ['**+lA-**, **Eski Türkçeden beri** çok işlek bir ektir.',
          'İsimden **fiil** yapar.',
          'Örnekler: **hazırla-, kaşıkla-, düzenle-, kokla-, besle-, üfle-, zayıfla-**.'],
      x: ['**hazır + la-** → hazırla-: Annem kahvaltıyı hazırladı.',
          '**kaşık + la-** → kaşıkla-: Çorbayı kaşıkladı.'],
      q: '“Kaşıkla-, kokla-, zayıfla-” fiillerindeki yapım eki hangisidir?', a: '+lA- (isimden fiil yapan ek)',
      h: 'Kaşık + la = kaşıkla-. İsmi “la”layınca fiil olur.' },
    { id: '7-fi', e: '🏃', t: 'Fiilden isim: -I ve -mA', p: 8,
      s: ['**-I / -U:** Daha çok **tek heceli** geçişli ve geçişsiz fiillere gelir; oldukça işlektir.',
          'Örnekler: **getiri, dizi, koşu, sürü, takı, yapı, öneri**.',
          '**-mA:** Temelde bir **isim-fiil** ekidir.',
          'Örnekler: **bakışma, danışma, bunalma, gecikme, gülüşme, şaşırma**.'],
      x: ['**yap- + ı** → yapı: Bu yapı çok eski.',
          '**danış- + ma** → danışma: Danışmaya sorun.'],
      q: '“Koşu, yapı, öneri” kelimelerindeki ek hangi türdendir?', a: 'Fiilden isim yapan ek (-I/-U)',
      h: 'koş- + u = koşu. Fiil yürür, “-u” onu isme çevirir.' },
    { id: '7-ff', e: '🤝', t: 'Fiilden fiil: -(I)ş-', p: 8,
      s: ['**-(I)ş- / -(U)ş-:** Temelde bir **çatı ekidir**.',
          'Fiilden **fiil** yapar.',
          'Örnekler: **güzelleş-, kokuş-, sözleş-, kaynaş-**.'],
      x: ['**kayna- + ş-** → kaynaş-: Sınıf kısa sürede kaynaştı.',
          '**koku- + ş-** → kokuş-: Et kokuşmuş.'],
      q: '-(I)ş- eki temelde ne tür bir ektir?', a: 'Çatı eki (fiilden fiil yapar)',
      h: 'Kaynaş-, sözleş-: “-ş” = birlikte yapma, karşılıklılık. Çatı = fiilin yapısı.' },
  ],
  timeline: [],
  pairs: [
    ['+CI', 'Meslek, uğraş'], ['+lIk', 'Bolluk, toplu bulunma yeri'], ['+lA-', 'İsimden fiil'], ['-mA', 'İsim-fiil eki'],
    ['-(I)ş-', 'Çatı eki'], ['Hanımeli', 'Birleştirme'], ['Gözde', 'Ek kalıplaşması'], ['+kolik', 'Örnekseme'],
    ['Lyons', 'Anlamın tanımı'], ['Chomsky', 'Üretici-dönüşümsel dil bilgisi'],
  ],
};

export const rows = `
7|4|Anlam|Dilin tanımlarında öne çıkan ortak özellik nedir?|İnsanlar arasındaki anlaşmayı sağlaması|Yazıya geçirilmesi|Kurallarının az olması|Tek bir kaynaktan doğması|Tanımların neredeyse tamamında dilin anlaşmayı sağlaması öne çıkar.
7|4|Anlam|Lyons’a göre anlam nedir?|Konuşmacı zihninden dinleyici zihnine somutlaştırılarak taşınabilen düşünce veya kavramlar|Sözlükteki kelimelerin toplamı|Bir kelimenin sesleri|Cümledeki ekler|Lyons anlamı zihinden zihne taşınan düşünce veya kavramlar olarak tanımlar.
7|4|Sözlük|Bir dilin kelimeleri neyi oluşturur?|Söz varlığını|Ses bilgisini|Şekil bilgisini|Noktalama sistemini|Bir dilin kelimeleri söz varlığını oluşturur.
7|4|Sözlük|Sözlükler hangi birimlerden oluşur?|Sözlük birimlerden yani kelimelerden|Cümlelerden|Paragraflardan|Hecelerden|Sözlükler sözlük birimlerden (kelimelerden) oluşur.
7|4|Yeni kelime|Aşağıdakilerden hangisi bir dilde yeni sözlük birim üretme yollarından biri değildir?|Çekim|Türetme|Birleştirme|Örnekseme|Yollar: türetme, birleştirme, ek kalıplaşması, örnekseme.
7|4|Yeni kelime|“Hanımeli, kahvaltı” kelimeleri hangi yolla oluşmuştur?|Birleştirme|Türetme|Ek kalıplaşması|Örnekseme|Birden fazla kelimenin bir araya gelmesi birleştirmedir.
7|4|Yeni kelime|“Gözde, yüzdelik” kelimeleri hangi yolla oluşmuştur?|Ek kalıplaşması|Birleştirme|Örnekseme|Ses türemesi|Ekin bilinen türetmesi dışında kalıplaşmasıyla oluşmuşlardır.
7|4|Yeni kelime|“+kolik, +sAl” hangi kelime üretme yoluna örnektir?|Örnekseme|Türetme|Birleştirme|Ek kalıplaşması|Ünitede örnekseme için +kolik ve +sAl verilir.
7|4|Yeni kelime|Yapım ekleriyle yeni kelime üretilmesine ne denir?|Türetme|Birleştirme|Örnekseme|Çekim|Türetme yapım ekleriyle yapılır.
7|4|Morfoloji|Morfoloji kelimesi hangi dildeki köke dayanır?|Fransızca|İngilizce|Arapça|Almanca|Morfoloji Fransızca morphologie köküne dayanır.
7|4|Morfoloji|Morfoloji kelimesinin anlamı nedir?|Yapı, biçim bilgisi|Ses bilgisi|Anlam bilgisi|Cümle bilgisi|Morfoloji yapı ve biçim bilgisidir.
7|4|Morfoloji|Ünitede dil hangi nesneye benzetilir ve “yapılar” ne olarak düşünülür?|Puzzle; yapılar onun parçalarıdır|Ağaç; yapılar dallarıdır|Bina; yapılar katlarıdır|Nehir; yapılar kollarıdır|Dili puzzle olarak düşünürsek yapılar o puzzle’ın parçalarıdır.
7|4|Morfoloji|Türkçede sesler, heceler ve kelimeler arasındaki ilişki nasıldır?|Sesler hecelere, heceler kelimelere evrilir|Kelimeler seslere evrilir|Heceler seslere evrilir|Aralarında ilişki yoktur|Ünite: sesler hecelere, heceler de kelimelere evrilir.
7|4|Biçimbirim|Dillerdeki eklere ne ad verilir?|Biçimbirim|Sesbirim|Sözlük birim|Hece|Dillerdeki eklere biçimbirim denir.
7|4|Biçimbirim|Yapım eklerinin özellikleri hangisidir?|Sınırsızlık ve kalıcı bağ|Sınırlılık ve geçici bağ|Sınırlılık ve kalıcı bağ|Sınırsızlık ve geçici bağ|Yapım ekleri sınırsızdır ve kalıcı bağ kurar.
7|4|Biçimbirim|Çekim eklerinin özellikleri hangisidir?|Sınırlılık ve geçici bağ|Sınırsızlık ve kalıcı bağ|Yeni sözlük birim yaratmaları|Kelimenin anlamını kalıcı olarak değiştirmeleri|Çekim ekleri sınırlıdır ve geçici bağ kurar.
7|4|Biçimbirim|Çekim eklerinin diğer adı nedir?|İşletme ekleri|Türetme ekleri|Yapım ekleri|Kök ekleri|Çekim eklerine işletme ekleri de denir.
7|4|Biçimbirim|Yeni sözlük birimler yaratabilen ekler hangileridir?|Yapım ekleri|Çekim ekleri|Hâl ekleri|Şahıs ekleri|Kalıcı bağ kurdukları için yapım ekleri yeni sözlük birim yaratır.
7|5|Sözlük|Ünitedeki sözlük sayfalarında “el (II)” maddesi hangi anlamı verir?|Yabancı kimse|Kolun bilekten parmak uçlarına kadar olan bölümü|Ülke, yurt|Kez, defa|el (II) yakınların dışında kalan yabancı kimsedir.
7|7|Sözlük|Ünitedeki sözlük sayfalarında “el (III)” maddesi hangi anlamı verir?|Ülke, yurt, il|Yabancı kimse|Organ|Yönetim|el (III) ülke, yurt, il ve halk anlamındadır.
7|8|Kelime yapısı|Kelimeler hangi biçimbirimi aldıklarına göre kaça ayrılır?|İkiye: basit ve türemiş|Üçe: basit, türemiş, birleşik|Dörde|Beşe|Yapıya göre basit ve türemiş kelimeler.
7|8|Kelime yapısı|Herhangi bir yapım eki almamış kök veya kelimelere ne denir?|Basit kelime|Türemiş kelime|Birleşik kelime|Kelime ailesi|Yapım eki almamış kelimeler basittir.
7|8|Kelime yapısı|Aşağıdakilerden hangisi türemiş bir kelimedir?|Gözlük|Göz|Taş|Ev|göz+lük yapım eki almıştır; türemiştir.
7|8|Ek sırası|Türkçede eklerin sırası nasıldır?|Önce yapım ekleri, ardından çekim ekleri|Önce çekim ekleri, ardından yapım ekleri|Sıra serbesttir|Yalnızca çekim eki gelebilir|Türkçede önce yapım, sonra çekim ekleri eklenir.
7|8|Ek sırası|Her dilin sınırsız materyal üretme kabiliyeti olduğunu söyleyen kuram kime aittir?|Chomsky|Lyons|Korkmaz|Wundt|Chomsky’nin Üretici-dönüşümsel dil bilgisi kuramıdır.
7|8|Ek sırası|Ünitede Türkçenin sınırsız kelime üretme kabiliyetinin en önemli unsuru olarak ne gösterilir?|Yapım ekleri|Çekim ekleri|Yabancı kelimeler|Ses olayları|Bu kabiliyetin en önemli unsuru yapım ekleridir.
7|8|Kelime ailesi|Aynı kökten türeyip aynı anlam alanında değerlendirilen kelime topluluklarına ne denir?|Kelime ailesi|Söz varlığı|Biçimbirim|Deyim|Bu topluluklara kelime ailesi denir.
7|8|Kelime ailesi|“Göz, gözlük, gözcü, gözlükçü, gözcülük” örneği neyi gösterir?|Kelime ailesini|Ses olayını|Çekim eklerini|Birleştirmeyi|Aynı kökten türeyen kelimeler kelime ailesidir.
7|8|Yapım ekleri|Türkçedeki yapım ekleri kaç başlık altında incelenir?|4|2|3|6|İsimden isim, isimden fiil, fiilden isim, fiilden fiil.
7|8|İsimden isim|Bir nesneyi, işi veya sanatı meslek ya da uğraş edinenleri gösteren isimden isim yapım eki hangisidir?|+CI/+CU|+lIk/+lUk|+lA-|-mA|Korkmaz’a göre +CI meslek ve uğraş bildiren adlar türetir.
7|8|İsimden isim|“Bir nesnenin doğadaki bolluğunu, toplu bulunduğu yeri gösteren adlar” hangi ekle yapılır?|+lIk/+lUk|+CI/+CU|-I/-U|-(I)ş-|+lIk bolluk ve toplu bulunma yeri bildirir.
7|8|İsimden fiil|Eski Türkçeden beri çok işlek olan isimden fiil yapım eki hangisidir?|+lA-|+CI|-mA|-I|+lA- Eski Türkçeden beri işlek bir isimden fiil yapım ekidir.
7|8|İsimden fiil|“Hazırla-, kaşıkla-, kokla-” fiillerinde hangi tür yapım eki vardır?|İsimden fiil yapan ek|Fiilden isim yapan ek|İsimden isim yapan ek|Fiilden fiil yapan ek|+lA- isimden fiil yapar.
7|8|Fiilden isim|“Getiri, dizi, koşu, takı, yapı” kelimelerindeki ek hangisidir?|-I/-U|-mA|+CI|+lA-|-I/-U fiilden isim yapan işlek bir ektir.
7|8|Fiilden isim|-I/-U eki daha çok hangi fiillere gelir?|Tek heceli geçişli ve geçişsiz fiillere|Yalnızca çok heceli fiillere|Sadece isimlere|Sadece yabancı kelimelere|Korkmaz’a göre ek daha çok tek heceli fiillere gelir.
7|8|Fiilden isim|-mA eki temelde hangi ektir?|İsim-fiil eki|Çatı eki|Hâl eki|Çokluk eki|-mA temelde bir isim-fiil ekidir.
7|8|Fiilden fiil|-(I)ş-/-(U)ş- eki temelde ne tür bir ektir?|Çatı eki|İsim-fiil eki|Meslek eki|Hâl eki|-(I)ş- temelde bir çatı ekidir.
7|8|Fiilden fiil|“kayna- → kaynaş-” örneğinde hangi tür yapım eki vardır?|Fiilden fiil yapan ek|İsimden isim yapan ek|Fiilden isim yapan ek|İsimden fiil yapan ek|kayna- bir fiildir; -ş- eklenince yine fiil (kaynaş-) olur.
`;
