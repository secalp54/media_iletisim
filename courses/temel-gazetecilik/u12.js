// Ünite 12 · Kamuoyu Kavramı ve Kitle İletişim Araçlarının Rolü. Kaynak: temel-gazetecilik/pdf/unite12.pdf ("p" = PDF sayfası).

export const unit = {
  n: 12,
  title: 'Kamuoyu ve Kitle İletişim Araçları',
  short: 'Kamuoyu tanımları, oluşumu ve medyanın rolü',
  color: '#7A5C2E',
  e: '🗳️',
  cards: [
    { id: '12-kelime', e: '🔤', t: 'Kamuoyu kelimesi', p: 3,
      s: ['Kamuoyu Latince **publicus** ve **opinion** sözcüklerinden gelir.',
          'İngilizcede **public opinion** denir.',
          'Dilimizde önce “**efkâr-ı umumiye**” ve “halk efkârı” denirdi.',
          '**Kamu** grup, **oy** ise kanaat anlamına gelir.'],
      q: 'Kamuoyu kavramının İngilizce karşılığı nedir?', a: 'Public opinion',
      h: 'Kamu = grup, oy = kanaat.' },
    { id: '12-tanim', e: '📖', t: 'Kamuoyu tanımları', p: 3,
      s: ['**TDK**’ye göre kamuoyu bir konuda halkın **genel düşüncesidir**.',
          'Genel tanım: Bir toplumdaki insanların bir olgu üzerindeki **ortak yargısıdır**.',
          'Kamuoyunun **evrensel** bir tanımını yapmak kolay değildir.',
          'Kamuoyu sadece çoğunluğun değil, **çoğunluk ve azınlığın** etkileşiminin ürünüdür.'],
      q: 'Kamuoyu kimin kanaatlerinin etkileşimiyle oluşur?', a: 'Çoğunluk ve azınlık kanaatlerinin',
      h: 'Kamuoyu tek ses değil, seslerin toplamı.' },
    { id: '12-bilim', e: '🏛️', t: 'Politika bilimi ve diğer bilimler', p: 3,
      s: ['Kamuoyu tanımları **iki** bölümde incelenir.',
          '**Politika bilimine** göre kamuoyu, devlet organlarının davranışını belirleyen **normdur**.',
          '**Diğer sosyal bilimler** kamuoyunu bireyin **sosyal grubuyla** ilişkili açıklar.',
          'Sosyal grup aileyi, iş yerini ve **bütün toplumu** kapsar.'],
      q: 'Politika bilimine göre kamuoyu nedir?', a: 'Devlet organlarının davranışını belirleyen norm',
      h: 'Politika bilimi devlete, sosyal bilim gruba bakar.' },
    { id: '12-key', e: '🔑', t: 'Key’in tanımı', p: 3,
      s: ['**Key**’e göre kamuoyu, özel çevrelerden **hükümete yönelen** kanaatlerdir.',
          'Bu kanaatleri hükümetin **dikkate alması** doğru bulunur.',
          'Bu tanımda kamuoyu bir **siyasal katılma ve denetleme** türüdür.',
          'Kamuoyu siyasal kararı etkileyen bir **girdidir**.'],
      q: 'Key’e göre kamuoyu nedir?', a: 'Hükümet dışı çevrelerden hükümete yönelen kanaatler',
      h: 'Key: halktan hükümete giden ses.' },
    { id: '12-dar', e: '📣', t: 'Dar anlamda kamuoyu', p: 3,
      s: ['**Dar anlamda** kamuoyu, siyasal otoritelere anlatılmak istenen **fikirlerin ortalamasıdır**.',
          'Bu fikirler basın, radyo, TV ya da **fısıltı** ile açıklanır.',
          'Fikirleri genellikle **sendika ve dernek** gibi gruplar duyurur.',
          '**Kapani**’ye göre kamuoyu **etkin olarak duyurulan** kanaattir.'],
      q: 'Kapani’ye göre kamuoyu nasıl bir kanaattir?', a: 'Kendini etkin olarak duyuran kanaat',
      h: 'Duyurulmayan kanaat kamuoyu olmaz.' },
    { id: '12-tarih', e: '📜', t: 'Kavramın tarihi', p: 3,
      s: ['Kamuoyu kavramı **18. yüzyılda** yaygın olarak kullanılmaya başlandı.',
          'Kavramı ilk kez **Montaigne** **1588**’de kullandı.',
          'Montaigne Fransızca “**l’opinion publique**” dedi.',
          'İngilizcede ilk düşünceleri **Jeremy Bentham** geliştirdi.'],
      q: 'Kamuoyu kavramını ilk kez 1588’de kullanan kimdir?', a: 'Montaigne',
      h: 'Montaigne 1588, Bentham İngilizce.' },
    { id: '12-olusturma', e: '🏗️', t: 'Kamuoyu oluşturma', p: 4,
      s: ['**Kamuoyu oluşturma**, bireysel fikirden **karar vermeye** uzanan süreçtir.',
          'TDK’ye göre bir düşünceyi **yaygınlaştırmak** ve halkın dikkatini toplamaktır.',
          'Kanaat oluşmasında **üç** faktör rol oynar.',
          'Bu faktörler birey, **çevre** ve ikisi arasındaki **etkileşimdir**.'],
      q: 'Kanaat oluşmasında rol oynayan üç faktör nedir?', a: 'Birey, çevresi ve aralarındaki etkileşim',
      h: 'Ben, çevrem ve aramızdaki ilişki.' },
    { id: '12-rasyonel', e: '🧠', t: 'Kamuoyu rasyonel mi?', p: 4,
      s: ['Eskiden insanların verileri tartıp **bilinçli** sonuca vardığı sanılırdı.',
          'Araştırmalar bu görüşün **geçerli olmadığını** gösterdi.',
          'Kamuoyunu çoğu zaman önceden **biçimlenmiş kanaatler** belirler.'],
      q: 'Araştırmalara göre somut sorunlar karşısındaki tutumları genellikle ne belirler?', a: 'Önceden biçimlenmiş kanaatler',
      h: 'Çoğu zaman önce karar, sonra gerekçe.' },
    { id: '12-medya', e: '📺', t: 'Medyanın rolü', p: 4,
      s: ['**1980** sonrası iletişim teknolojisi medyanın etki gücünü değiştirdi.',
          'Medya artık **kamuoyu yaratma** çabasına girdi.',
          'Medya **ne düşüneceğimizi** değil, **neyi düşüneceğimizi** söyler.',
          'Medyada tartışılan sorunlar **bireyler arasında** da tartışılır.',
          'Medya **haber verme** işleviyle halkın dikkatini bazı noktalara çeker.'],
      q: 'Medya bireylere neyi söyler?', a: 'Hangi konularda düşünce sahibi olmaları gerektiğini',
      h: 'Medya gündemi seçer, fikri sen seçersin.' },
    { id: '12-demokrasi', e: '🗽', t: 'Kamuoyu ve demokrasi', p: 5,
      s: ['Kamuoyu toplumdaki sorunların çözümünde **hakem** gibidir.',
          'Kamuoyunun gücü **anayasa** değişikliğine bile yol açabilir.',
          'Güçlü kamuoyu için **özgür medya** gerekir.',
          'Sağlıklı kamuoyunun **üç** koşulu vardır ama bir araya gelmeleri **çok zordur**.'],
      x: ['Üç koşul:', '1. Yeterli ve doğru haber almak', '2. Bilgiyi duygudan uzak, akılla değerlendirmek', '3. Kamu işlerine yakın ilgi göstermek'],
      q: 'Özgürlükçü demokrasilerde kamuoyu sorunların çözümünde nasıl bir görev üstlenir?', a: 'Hakem görevi',
      h: 'Doğru haber, akıl, ilgi.' },
    { id: '12-ayna', e: '🪞', t: 'Medya ayna mı, yaratıcı mı?', p: 5,
      s: ['Medya kamuoyunu oluşturan **en etkili** araçların başında gelir.',
          'Ama “**medya eşittir kamuoyu**” denemez.',
          'Birinci görüşe göre medya kamuoyunun **aynasıdır**.',
          'İkinci görüşe göre medya kamuoyunun **yaratıcısıdır**.',
          'Baskıcı rejimlerde kamuoyunun **yönlendirildiğinden** söz edilir.'],
      x: ['Dolaylı araçlar: aile, eğitim, kültür', 'Doğrudan araçlar: siyasi partiler, baskı grupları, medya'],
      q: 'Medya ile kamuoyu ilişkisindeki iki temel görüş nedir?', a: 'Medya kamuoyunun aynası ya da yaratıcısıdır',
      h: 'Ayna mı, ressam mı? İkisi de.' }
  ],
  pairs: [
    ['Public opinion', 'Kamuoyu'], ['Efkâr-ı umumiye', 'Eski karşılık'], ['Key', 'Hükümete yönelen kanaat'], ['Kapani', 'Etkin duyurulan kanaat'],
    ['Montaigne', '1588'], ['Jeremy Bentham', 'İngilizce ilk düşünceler'], ['Kamu', 'Grup'], ['Oy', 'Kanaat'],
    ['1980 sonrası', 'Teknoloji değişimi']
  ]
};

export const rows = `
12|3|Kelime|Kamuoyu kavramı hangi Latince sözcüklerden türetilmiştir?|Publicus ve opinion|Communis ve media|Capere ve opinion|Publicus ve populus|Kamuoyu publicus ve opinion sözcüklerinden gelir.
12|3|Kelime|Kamuoyunun İngilizce karşılığı nedir?|Public opinion|Public relations|Mass media|Common sense|Kamuoyu public opinion’dır.
12|3|Kelime|Kamuoyu için dilimizde ilk zamanlarda hangi kavram kullanıldı?|Efkâr-ı umumiye|Tanzimat|Meşrutiyet|Takrir-i sükûn|İlk karşılık efkâr-ı umumiyedir.
12|3|Kelime|Kamuoyu kavramındaki “kamu” sözcüğü ne anlama gelir?|Grup|Kanaat|Devlet|Medya|Kamu grup anlamına gelir.
12|3|Kelime|Kamuoyu kavramındaki “oy” sözcüğü ne anlama gelir?|Kanaat|Grup|Seçim|Sandık|Oy kanaat anlamına gelir.
12|3|Tanım|TDK Sözlüğü’ne göre kamuoyu nedir?|Bir konuyla ilgili halkın genel düşüncesi|Gazetelerin toplamı|Hükümet kararları|Seçim sonuçları|TDK kamuoyunu halkın genel düşüncesi diye tanımlar.
12|3|Tanım|Kamuoyu sadece çoğunluğun kanaati midir?|Hayır, çoğunluk ve azınlığın etkileşiminin ürünüdür|Evet, azınlık görüşleri kamuoyunu oluşturamaz|Hayır, yalnızca azınlığın ortak görüşüdür|Evet, çoğunluğun yalnız seçimlerdeki oyuna eşittir|Kamuoyu çoğunluk ve azınlığın etkileşimidir.|Hayır, yalnızca siyasi yönetimin açıkladığı tutumdur
12|3|Tanım|Kamuoyu tanımları genel olarak kaç bölümde incelenir?|İki|Üç|Dört|Beş|Politika bilimi ve diğer sosyal bilimler olarak ikidir.
12|3|Tanım|Politika bilimine göre kamuoyu nedir?|Devlet organlarının davranışını belirleyen norm|Bireyin kişisel duygusu|Gazete tirajı|Reklam etkisi|Politika bilimine göre kamuoyu bir normdur.
12|3|Key|Hükümet dışı çevrelerden hükümete yönelen kanaatler tanımı kime aittir?|Key|Kapani|Montaigne|Bentham|Bu tanım Key’e aittir.
12|3|Key|Key’in tanımında kamuoyunun gerçek değeri nedir?|Karar verme sürecine katılma ve denetleme|Eğlence|Reklam|Satış|Kamuoyu katılma ve denetleme türüdür.
12|3|Dar|Dar anlamda kamuoyu nedir?|Siyasal otoritelere anlatılmak istenen fikirlerin ortalaması|Bütün insanlığın düşüncesi|Tek kişinin görüşü|Gazete başyazısı|Dar anlamda kamuoyu fikirlerin ortalamasıdır.
12|3|Dar|Kapani’ye göre kamuoyu nasıl bir kanaattir?|Kendini etkin olarak duyuran|Gizli kalan|Sadece yazılı olan|Sadece azınlığa ait|Kamuoyu kendini etkin duyuran kanaattir.
12|3|Tarih|Kamuoyu kavramı hangi yüzyılda yaygın olarak kullanılmaya başlandı?|18. yüzyıl|16. yüzyıl|20. yüzyıl|15. yüzyıl|Kavram 18. yüzyılda yaygınlaştı.
12|4|Tarih|Kamuoyu kavramını ilk kez kullanan kimdir?|Montaigne|Bentham|Key|Lippmann|Kavramı ilk kez Montaigne kullandı.
12|4|Tarih|Montaigne kamuoyu kavramını hangi yıl kullandı?|1588|1688|1788|1488|Montaigne 1588’de kullandı.
12|4|Tarih|İngilizcede kamuoyu üzerine ilk düşünceleri geliştiren kimdir?|Jeremy Bentham|John Locke|Adam Smith|Walter Lippmann|İlk düşünceleri Jeremy Bentham geliştirdi.
12|4|Oluşum|Kamuoyu oluşturma kavramı hangi süreci anlatır?|Bireysel fikirden karar vermeye uzanan süreci|Gazete basımını|Seçim sayımını|Reklam çekimini|Kamuoyu oluşturma fikirden karara uzanan süreçtir.
12|4|Oluşum|Kanaat oluşmasında rol oynayan üç faktör hangileridir?|Birey, çevresi ve aralarındaki etkileşim|Para, güç ve şans|Gazete, radyo ve TV|Okul, ordu ve devlet|Bu üç faktör birey, çevre ve etkileşimdir.
12|4|Oluşum|Araştırmalara göre kamuoyunun kaynağında genellikle ne vardır?|Önceden biçimlenmiş kanaatler|Rasyonel ve bilinçli değerlendirme|Bilimsel deneyler|Tesadüfler|Kamuoyunu önceden biçimlenmiş kanaatler belirler.
12|4|Medya|Hangi tarihten sonra iletişim teknolojisindeki değişimler medyanın etki gücünü değiştirdi?|1980 sonrası|1950 sonrası|1920 sonrası|2010 sonrası|Bu değişim 1980 sonrasıdır.
12|4|Medya|Medya bireylere neyi söyler?|Hangi konularda düşünce sahibi olmaları gerektiğini|Hangi düşünceye sahip olmaları gerektiğini|Kime oy vereceklerini|Ne yiyeceklerini|Medya neyi düşüneceğimizi söyler.
12|4|Medya|Medyada tartışılan sorunlar için ne söylenebilir?|Bireyler tarafından da tartışılır|Hemen unutulur|Hiç konuşulmaz|Sadece hükümeti ilgilendirir|Medyadaki sorunlar bireylerce de tartışılır.
12|5|Medya|Medya hangi işleviyle halkın dikkatini bazı noktalara çeker?|Haber verme|Eğlendirme|Reklam|Satış|Medya haber verme işleviyle dikkat çeker.
12|5|Demokrasi|Özgürlükçü demokraside kamuoyu sorunların çözümünde nasıl bir görev üstlenir?|Hakem|Seyirci|Engel|Tüccar|Kamuoyu bir hakem gibidir.
12|5|Demokrasi|Kamuoyunun gücü neye yol açabilir?|Yasa ya da anayasaların değişmesine|Gazetelerin kapanmasına|Seçimlerin iptaline|Hiçbir şeye|Kamuoyu anayasa değişikliğine yol açabilir.
12|5|Demokrasi|Güçlü bir kamuoyu için neye ihtiyaç vardır?|Özgür iletişim ortamına ve medya özgürlüğüne|Sansüre|Tek partiye|Yasaklara|Güçlü kamuoyu özgür medya ister.
12|5|Demokrasi|Aşağıdakilerden hangisi sağlıklı kamuoyunun üç koşulundan biridir?|Yeterli ve doğru haber almak|Sadece duygularla karar vermek|Kamu işlerine ilgisiz kalmak|Tek kaynaktan beslenmek|Doğru haber almak bir koşuldur.
12|5|Demokrasi|Sağlıklı kamuoyunun üç koşulunun bir araya gelmesi nasıl kabul edilir?|Son derece zor|Çok kolay|İmkânsız değil, otomatik|Gereksiz|Bu koşulların bir araya gelmesi son derece zordur.
12|5|Ayna|Aşağıdakilerden hangisi kamuoyunu oluşturan dolaylı araçlardandır?|Aile|Siyasi parti|Baskı grubu|Medya|Aile dolaylı bir araçtır.
12|5|Ayna|“Medya eşittir kamuoyu” denebilir mi?|Hayır, medya tek başına yeterli değildir|Evet, tamamen aynıdır|Sadece seçimlerde|Sadece baskıcı rejimlerde|Medya tek başına kamuoyu değildir.
12|5|Ayna|Birinci görüşe göre medya kamuoyunun nesidir?|Aynası|Yaratıcısı|Düşmanı|Sahibi|Birinci görüşe göre medya kamuoyunun aynasıdır.
12|5|Ayna|Baskıcı rejimlerde kamuoyu için ne söylenir?|Yaratıldığı ya da yönlendirildiği|Kendiliğinden ve devlet denetiminden bağımsız oluştuğu|Yalnız yerel örgütlerin serbest tartışmasıyla oluştuğu|Bağımsız basının görüşlerine tamamen bırakıldığı|Baskıcı rejimlerde kamuoyu yönlendirilir.|Siyasi müdahale olmadan seçim dönemlerinde değiştiği
`;
