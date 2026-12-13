// Ünite 5 · Sözsüz İletişim ve Yazılı İletişim. Kaynak: iletisime-giris/pdf/MI101_unite5.pdf ("p" = PDF sayfası).

export const unit = {
  n: 5,
  title: 'Sözsüz İletişim',
  short: 'Sözsüz ve yazılı iletişim',
  color: '#B23A6B',
  e: '🤲',
  cards: [
    { id: '5-tanim', e: '🤲', t: 'Sözsüz iletişim nedir?', p: 3,
      s: ['**Sözsüz iletişim**, sözlü ve yazılı olanların dışındaki tüm mesajlardır.',
          'İnsanlar konuşmadan önce **beden diliyle** anlaşırdı.',
          'Beden dili insanların **ilk dili** oldu.',
          'Sözsüz iletişim tüm insanlığın **ortak dili**, bir bakıma ana dilidir.',
          'Onu çoğu zaman **farkında olmadan** ama sürekli kullanırız.'],
      x: ['Araştırmaya göre insan **750** kelimeyle düşünür, **150** kelimeyle konuşur.', 'İletişimde payı: sözcük %10, ses tonu %30, beden dili %60'],
      q: 'Araştırmalara göre insanlar kaç kelimeyle konuşur?', a: '150 kelimeyle',
      h: 'Beden dili = insanlığın ilk ve ortak dili.' },
    { id: '5-ikiislev', e: '✌️', t: 'Sözsüz iletişimin iki ana işlevi', p: 3,
      s: ['**1.** Sözsüz iletişim tek başına **anlam iletir**.',
          '**2.** Sözsüz iletişim sözlü iletişimi **destekler** ve akıcı kılar.',
          'Dinleyen, yüz ve beden ifadeleriyle konuşana **geri bildirim** verir.',
          'İletişimi başlatan iki öğe **göz kontağı** ve **vücutla yönelmedir**.'],
      x: ['Anlam iletme örnekleri: yakadaki rozetle mesleği göstermek, başla onaylamamak, elini tutarak sevgiyi göstermek'],
      q: 'Kişiler arası iletişimi başlatmada önemli rol oynayan iki sözsüz öğe hangileridir?', a: 'Göz kontağı ve vücutla yönelme',
      h: 'Göz göze gel, vücudunu çevir: iletişim başlar.' },
    { id: '5-kodlar', e: '🔣', t: 'Sözsüz kodların ortak özellikleri', p: 3,
      s: ['Sözsüz iletişim, **iletişimsizliği imkânsız** kılar. Suskunluk bile mesajdır.',
          'Konuşma dilinin **duyguları** anlatmadaki sınırını aşar.',
          'Kişiler arası **ilişkileri** tanımlar ve belirler.',
          'Sözlü mesajın nasıl yorumlanacağına **ipucu** verir.'],
      x: ['Örnek: “Seni bugün beklemiyordum.”', 'Güler yüzle söylenirse sevinçtir.', 'Çatık kaşla söylenirse rahatsızlıktır.'],
      q: 'Aynı ortamdaki kişiler arasında suskunluğun bile mesaj taşıması sözsüz iletişimin hangi özelliğini gösterir?', a: 'İletişimin yokluğunu imkânsız kılmasını',
      h: 'Susmak da bir cevaptır.' },
    { id: '5-kultur', e: '🌍', t: 'Sözsüz iletişim ve kültür', p: 3,
      s: ['Sözsüz iletişim **kültüre göre** biçimlenir.',
          'Sözlü ve yazılı iletişime göre **daha evrenseldir**.',
          'Ama anlamları kültüre göre yine de **farklılık** gösterir.',
          'Her toplumun kendine özgü bir sözsüz mesaj **dağarcığı** vardır.'],
      x: ['Bazı toplumlarda el kol hareketlerini çok kullanmak hoş karşılanmaz.', 'Bazı toplumlarda kucaklaşma sık ve yaygındır.'],
      q: 'Sözsüz iletişim sözlü ve yazılı iletişime göre nasıldır?', a: 'Daha evrenseldir ama kültüre göre farklılık gösterir',
      h: 'Gülümseme her yerde anlaşılır. El işaretleri ülkeden ülkeye değişir.' },
    { id: '5-ozellik', e: '📋', t: 'Sözsüz iletişimin özellikleri', p: 4,
      s: ['Sözsüz iletişim, iletişimin **harekete geçiricisidir**.',
          'Duyguları **daha etkin** dile getirir.',
          'Sözsüz iletişim **belirsizdir**.',
          'Sözsüz iletişim **daha güvenilirdir**.',
          'Bazen sözlü iletişimle **zıt** anlamda mesaj verebilir.'],
      x: ['Diğer özellikler: etkilidir, sözel içeriği iyi yansıtır, ilişkileri tanımlar'],
      q: 'Aşağıdakilerden hangisi sözsüz iletişimin özelliklerinden biridir?', a: 'Daha güvenilir olması',
      h: 'Beden yalan söylemez. Ama anlamı bazen belirsizdir.' },
    { id: '5-tamamlama', e: '🧩', t: 'Tamamlama ve tekrarlama işlevi', p: 4,
      s: ['Sözsüz iletişim bir **bütün** olarak değerlendirilmelidir.',
          '**Tamamlama** işlevi, sözlü mesajı tamamlar ve **açık seçik** hâle getirir.',
          '**Tekrarlama** işlevi, sözlü mesajı vurgulamak için aynı şeyi **hareketle** de söyler.'],
      x: ['Tamamlama: “Kitap nerede?” sorusuna “Burada” deyip elle yerini göstermek', 'Tekrarlama: Kahvede “İki çay” deyip elle iki işareti yapmak', 'Tekrarlama: “Gel” deyip elle gel işareti yapmak'],
      q: 'Kahvede iki çay isterken elle iki işareti yapmak sözsüz iletişimin hangi işlevidir?', a: 'Tekrarlama işlevi',
      h: 'Tamamlama = eksik parçayı ekle. Tekrarlama = aynı şeyi iki kez söyle.' },
    { id: '5-celisme', e: '🎭', t: 'Çelişme ve düzenleme işlevi', p: 4,
      s: ['**Çelişme işlevi**: Sözlü ve sözsüz mesaj birbirine **ters** düşer.',
          'Böyle bir çelişkide insanlar **sözsüz iletişime** güvenir.',
          '**Düzenleme işlevi**: Karşılıklı konuşmada **sıra** düzenler.',
          'Ses tonundaki düşüş, konuşmanın **sonuna** gelindiğini gösterir.'],
      x: ['Çelişme örneği: Ayıp olmasın diye gülünecek bir şey yokken gülmek', 'Düzenleme örneği: baş sallama, bakış, dokunma ile “anladım, devam et” demek'],
      q: 'Sözlü ve sözsüz mesaj çeliştiğinde insanlar hangisine güvenir?', a: 'Sözsüz iletişime',
      h: 'Ağız “iyiyim” der, yüz “değilim” der. Yüze inanırız.' },
    { id: '5-yerine', e: '🤫', t: 'Sözün yerini alma ve vurgulama', p: 4,
      s: ['**Sözün yerini alma**: Söylenecek söz yerine **sadece işaret** kullanılır.',
          '**Vurgulama**: Sözlü mesajdaki **önemli bir noktayı** öne çıkarır.'],
      x: ['Sözün yerini alma: “Anlatma” diyemezsin, parmağını dudağına götürürsün.', 'Sözün yerini alma: “Evet” yerine başını sallamak', 'Vurgulama: Önemli noktadan önce duraklamak, masaya vurmak, sesi yükseltmek'],
      q: 'Bir konuşmacının önemli bir noktada masaya elini vurması hangi işleve örnektir?', a: 'Vurgulama işlevi',
      h: 'Altı işlev: Tamamla, Çeliş, Tekrarla, Düzenle, Yerini al, Vurgula.' },
    { id: '5-beden', e: '🕺', t: 'Beden dili', p: 5,
      s: ['**Beden dili**, duygu ve düşüncelerimizin yansımasıdır.',
          '**Jest**, el ve kol hareketleridir. **Mimik**, yüz hareketleridir.',
          'İnsan konuşarak düşüncesini gizleyebilir. Ama beden diliyle **gizleyemez**.',
          'Beden dilinin bir kısmı **bilinçli**, bir kısmı **bilinçaltıyla** olur.'],
      x: ['Bilinçli: havaya kaldırılmış sıkılı yumruk, yani tehdit', 'Bilinçsiz: ilgi duyunca göz bebeğinin büyümesi', 'Bilinçsiz: gerginlikte omuzların kalkması', 'Bilinçsiz: güvensizlikte ağza ya da buruna dokunmak'],
      q: 'Bir şey ilgi uyandırdığında göz bebeklerinin büyümesi nasıl bir harekettir?', a: 'Bilinçsiz bir hareket',
      h: 'Jest = el. Mimik = yüz. Beden = yalan bilmez.' },
    { id: '5-yazi', e: '✍️', t: 'Yazılı iletişim', p: 5,
      s: ['**Yazı**, düşünceleri bildirmek için bir madde üzerine çizilen ya da yazılan işaretlerdir.',
          'Yazılı iletişimin **temel öğesi yazıdır**.',
          'Yazı, sözlü dili **harflerle** anlatan **ikinci bir sistemdir**.',
          'Yazılı iletişim özellikle **iş yaşamında** ve resmi kurumlarda kullanılır.'],
      x: ['Neden kullanılır:', 'Anlaşmazlıkları önceden kayda geçirmek', 'Mesajı çok kişiye iletmek', 'Bilgiyi **kayıt altına** almak ve kalıcı kılmak'],
      q: 'Yazılı iletişimin temel öğesi nedir?', a: 'Yazı',
      h: 'Yazı = konuşmanın kalıcı kopyası.' },
    { id: '5-yaziarti', e: '✅', t: 'Yazılı iletişimin avantajları', p: 5,
      s: ['Yazılı iletişim **daha az hatalıdır**. Çünkü mesaj kontrol edilir.',
          '**Ön hazırlık** gerektirir.',
          'Yazılar **kalıcıdır**. Söz gibi uçup gitmez.',
          'Karmaşık mesajlar kolayca iletilir. Mesajlar **çoğaltılabilir**.',
          'Yazılı mesajlar **delil** olarak kullanılabilir.'],
      q: 'Aşağıdakilerden hangisi yazılı iletişimin avantajlarından biridir?', a: 'Delil olarak kullanılabilmesi',
      h: 'Yazı: kalıcı, kontrollü, kopyalanır, delil olur.' },
    { id: '5-yazieksi', e: '❌', t: 'Yazılı iletişimin dezavantajları', p: 6,
      s: ['Herkesin eline geçebilir. **Gizliliği** yok denecek kadar azdır.',
          '**Geri bildirim** alma şansı çok kısıtlıdır.',
          'Yazılan mesajı **değiştirmek** hemen hemen imkânsızdır.',
          'Kalıcı olduğu için olumsuz bir mesajın **unutulması zordur**.',
          'Fikir değiştirmek yazıyla zordur. Sözlü iletişimde **daha kolaydır**.'],
      x: ['Diğerleri: farklı algılanabilir, ek açıklama uzun sürer, daha çok zaman ister, yüz yüze temas yoktur'],
      q: 'Aşağıdakilerden hangisi yazılı iletişimin dezavantajlarından biridir?', a: 'Geri bildirim alma şansının kısıtlı olması',
      h: 'Yazının kalıcılığı hem artı hem eksi: kötü söz de kalır.' }
  ],
  pairs: [
    ['Jest', 'El ve kol hareketi'], ['Mimik', 'Yüz hareketi'], ['Tekrarlama', '“Gel” deyip el işareti'], ['Sözün yerini alma', 'Parmağı dudağa koymak'],
    ['Vurgulama', 'Masaya vurmak'], ['Çelişme', 'Ayıp olmasın diye gülmek'], ['Yazılı iletişim', 'Kalıcı, delil olur'], ['750 kelime', 'Düşünme']
  ]
};

export const rows = `
5|3|Tanım|Sözlü ve yazılı mesajlar dışında karşılıklı gönderilen tüm mesajlara ne denir?|Sözsüz iletişim|Kitle iletişimi|Geri bildirim|Kodlama|Bu tanım sözsüz iletişime aittir.
5|3|Tanım|İnsanların ilk anlaşma aracı ve ilk dili hangisidir?|Beden dili|Yazı|Resim|Telefon|Beden dili insanların ilk dili olmuştur.
5|3|Tanım|Araştırmalara göre insanlar kaç kelimeyle düşünür?|750|150|8000|75|İnsanlar 750 kelimeyle düşünür, 150 kelimeyle konuşur.
5|3|Tanım|Ortalama bir iletişimde beden dilinin önemi yüzde kaçtır?|%60|%10|%30|%90|Beden dilinin önemi %60’tır.
5|3|İşlev|Yakaya takılan rozetle mesleği göstermek sözsüz iletişimin hangi işlevidir?|Anlam iletme|Sözlü iletişimi destekleme|Düzenleme|Çelişme|Sözsüz iletişim tek başına anlam iletebilir.
5|3|İşlev|Kişiler arası iletişimi başlatmada önemli rol oynayan sözsüz öğeler hangileridir?|Göz kontağı ve vücutla yönelme|Yazı ve resim|Telefon ve mektup|Ses ve müzik|Bu iki öğe göz kontağı ve vücutla yönelmedir.
5|3|Özellik|Konuşma dilinin duyguları anlatmadaki sınırlılığı neyle aşılır?|Sözsüz iletişimle|Yazılı iletişimle|Kitle iletişimiyle|Resmi iletişimle|Bu sınırlılık sözsüz iletişimle aşılır.
5|3|Kültür|Sözsüz iletişim sözlü ve yazılı iletişime göre nasıldır?|Daha evrenseldir|Daha yereldir|Daha kalıcıdır|Daha resmidir|Sözsüz iletişim daha evrenseldir ama kültüre göre farklılık gösterir.
5|4|Özellik|Aşağıdakilerden hangisi sözsüz iletişimin özelliklerinden biridir?|Belirsizdir|Her zaman kalıcıdır|Delil olarak kullanılır|Hiç yanlış anlaşılmaz|Sözsüz iletişim belirsizdir ama daha güvenilirdir.
5|4|Özellik|Sözsüz iletişim güvenilirlik açısından nasıldır?|Daha güvenilirdir|Hiç güvenilmez|Yazıdan daha az güvenilirdir|Sadece resmi ortamda güvenilir|Sözsüz iletişim daha güvenilirdir.
5|4|İşlev|“Kitap nerede?” sorusuna “Burada” deyip elle göstermek hangi işlevdir?|Tamamlama|Çelişme|Düzenleme|Sözün yerini alma|Sözlü mesajı tamamlayan bu işlev tamamlama işlevidir.
5|4|İşlev|Ayıp olmasın diye gülünecek bir şey yokken gülmek hangi işleve örnektir?|Çelişme, yani yalanlama|Tekrarlama|Vurgulama|Tamamlama|Sözlü ve sözsüz mesaj birbirine ters düşer.
5|4|İşlev|Sözlü ve sözsüz mesaj çeliştiğinde insanlar hangisine güvenir?|Sözsüz iletişime|Sözlü iletişime|Yazılı iletişime|Hiçbirine|İnsanlar çelişkide sözsüz iletişime güvenme eğilimindedir.
5|4|İşlev|“Gel” derken elle gel işareti yapmak hangi işlevdir?|Tekrarlama|Çelişme|Düzenleme|Sözün yerini alma|Aynı mesajı hareketle tekrarlamak tekrarlama işlevidir.
5|4|İşlev|Ses tonundaki düşüşün konuşmanın sonuna gelindiğini göstermesi hangi işlevdir?|Düzenleme|Vurgulama|Tamamlama|Çelişme|Konuşma sırasını düzenleyen bu işlev düzenleme işlevidir.
5|4|İşlev|“Evet” demek yerine baş sallamak hangi işlevdir?|Sözün yerini alma|Tekrarlama|Çelişme|Vurgulama|Sözün yerine sadece işaret kullanmak bu işlevdir.
5|4|İşlev|Önemli bir noktadan önce duraklamak veya masaya vurmak hangi işlevdir?|Vurgulama|Düzenleme|Tamamlama|Çelişme|Önemli noktayı öne çıkarmak vurgulama işlevidir.
5|5|Beden|El ve kol hareketlerine ne denir?|Jest|Mimik|Postür|Ton|El ve kol hareketleri jesttir.
5|5|Beden|Yüz hareketlerine ne denir?|Mimik|Jest|Telaffuz|Vurgu|Yüz hareketleri mimiktir.
5|5|Beden|Havaya kaldırılmış sıkılı yumruk nasıl bir harekettir?|Bilinçli bir tehdit ifadesi|Bilinçsiz bir sevinç|Bilinçsiz bir ilgi|Rastlantı|Sıkılı yumruk bilinçli bir tehdit ifadesidir.
5|5|Beden|Aşağıdakilerden hangisi bilinçsiz olarak yapılan bir harekettir?|Gerginlikte omuzların kalkması|Sıkılı yumruğu kaldırmak|El sallamak|Selam vermek|Gerginlikte omuzların kalkması bilinçsizdir.
5|5|Beden|Ünitede insanların beden diliyle ne yapamayacağı söylenir?|Gerçek düşüncelerini gizleyemezler|Selam veremezler|Duygu gösteremezler|Anlaşamazlar|İnsanlar konuşarak gizleyebilir ama beden diliyle gizleyemez.
5|5|Yazılı|Yazılı iletişimin temel öğesi nedir?|Yazı|Ses|Jest|Mimik|Yazılı iletişimin temel öğesi yazıdır.
5|5|Yazılı|Yazılı iletişim en çok nerede kullanılır?|İş yaşamında ve resmi kurumlarda|Sözsüz işaretlerin yeterli olduğu yüz yüze görüşmelerde|Esas olarak kısa ve kayıt gerektirmeyen sözlü görüşmelerde|Yalnızca anlık kişisel tepkilerin birbirine iletilmesinde|Yazılı iletişim iş yaşamında ve resmi kurumlarda daha çok kullanılır.|İletinin tekrar incelenmesi istenmeyen gayriresmî toplantılarda
5|5|Yazılı|Aşağıdakilerden hangisi yazılı iletişimin avantajıdır?|Kalıcı olması|Gizliliğinin az olması|Geri bildirimin kısıtlı olması|Değiştirilememesi|Yazılar kalıcıdır, söz gibi uçup gitmez.
5|5|Yazılı|Yazılı iletişim neden daha az hatalıdır?|Mesaj kontrol edildiği için|Hızlı olduğu için|Sesli olduğu için|Kısa olduğu için|Yazılı mesaj kontrol edildiği için hatalar azdır.
5|5|Yazılı|Yazılı mesajların hukuki bir kullanım alanı nedir?|Delil olarak kullanılabilir|Sözlü beyandan sonra her durumda geçersiz sayılabilir|Yalnız daire içi arşiv kaydı olup kanıt oluşturamaz|Yalnızca tarafların kişisel notu sayılır ve kanıt yerine geçmez|Yazılı mesajlar delil olarak kullanılabilir.|Sadece karar yayımlandıktan sonra boş bir form olarak saklanır
5|6|Yazılı|Aşağıdakilerden hangisi yazılı iletişimin dezavantajıdır?|Gizliliğinin yok denecek kadar az olması|Kalıcı olması|Çoğaltılabilmesi|Delil olması|Herkesin eline geçebildiği için gizliliği azdır.
5|6|Yazılı|Yazılı iletişimde geri bildirim alma şansı nasıldır?|Çok kısıtlıdır|Çok yüksektir|Anındadır|Sınırsızdır|Yazılı iletişimde geri bildirim şansı çok kısıtlıdır.
5|6|Yazılı|İnsanların fikirlerini değiştirmek hangi iletişimde daha kolaydır?|Sözel iletişimde|Yazılı iletişimde|Afişte|Raporda|Fikir değiştirmek sözel iletişimde çok daha kolaydır.
`;
