// Ünite 7 · Magazin Gazeteciliği ve Gazetecinin İlkeleri. Kaynak: temel-gazetecilik/pdf/mip103_unite7.pdf ("p" = PDF sayfası).

export const unit = {
  n: 7,
  title: 'Magazin Gazeteciliği',
  short: 'Magazin, sarı basın, meslek ilkeleri',
  color: '#7A5C2E',
  e: '📸',
  cards: [
    { id: '7-tanim', e: '🎭', t: 'Magazin gazeteciliği', p: 3,
      s: ['Magazin gazeteciliğinin diğer adı **bulvar** gazeteciliğidir.',
          'Bilgilendirmekten çok **hoşça vakit** geçirtmeyi vurgular.',
          'Her eğitim düzeyine hitap eder. Bu yüzden okuru **çok fazladır**.',
          'Bol resim, **büyük punto**, az haber ve basit bir anlatım kullanır.',
          'Amacı **eğlendirirken bilgi vermektir**.'],
      x: ['Punto: harf büyüklüğü', 'Konular: sosyete dedikodusu, sanatçı yaşamı, sokak cinayeti, yemek tarifi, yıldız falı'],
      q: 'Magazin gazetelerinin amacı nasıl özetlenir?', a: 'Eğlendirirken bilgi vermek',
      h: 'Magazin = oyalar, eğlendirir, biraz da bilgi verir.' },
    { id: '7-fantazya', e: '🦄', t: 'Tatlı haber ve kurmaca', p: 3,
      s: ['Magazin gazetelerinde **ciddi haber** bulmak çok zordur.',
          'Haberler hep **tatlı haberlerdir**.',
          'Çoğu kez **yapay** haberler de verilir.',
          'Haber bütçesini **fantazya**, yani kurmaca haberler oluşturur.',
          'Amaç insanları **monoton** yaşamdan düş dünyasına götürmektir.'],
      q: 'Magazin gazetelerinin günlük haber bütçesini ne oluşturur?', a: 'Fantazyaya, yani kurmacaya dönük tatlı haberler',
      h: 'Magazin haberi = kaçış kapısı.' },
    { id: '7-yonelis', e: '🧭', t: 'Magazine yöneliş nedenleri', p: 3,
      s: ['Magazin gazeteciliği önce **İngiltere**’de denendi.',
          'Sonra **ABD** ve diğer Avrupa ülkelerine yayıldı.',
          '**1830**’lardan sonra halka dönük gazetecilikle gelişti.',
          'Teknoloji gazeteyi **ucuzlattı**. Yeni haber kaynakları arandı.'],
      x: ['Halka dönük gazeteciliğin iki amacı:', '1. İnsanın ilgisini çeken konuları işlemek', '2. **Ucuza** gazete satmak'],
      q: 'Halka dönük gazeteciliğin iki önemli amacı nedir?', a: 'İnsanın ilgisini çeken konuları işlemek ve ucuza gazete satmak',
      h: 'İlginç konu + ucuz fiyat = çok okur.' },
    { id: '7-bennett', e: '🛏️', t: 'James Gordon Bennett', p: 3,
      s: ['**Bennett**, sansasyonel haberi amaç edinen Amerikalı gazetecidir.',
          'Haber kaynaklarını evlerin **yatak odalarına** kadar genişletti.',
          'Kendi **evlenme törenini** bile haber yaptı.',
          'Yaklaşımı **objektif haber vermeden** ayrıydı.',
          'Amacının “dünyanın **doğru bir resmini** vermek” olduğunu söylüyordu.'],
      x: ['Bennett’in konuları: pansiyonlar, sokak cinayetleri, para konuları, sosyete dedikoduları, skandallar, maceralar, geziler'],
      q: 'Kendi evlenme törenini bile haber yapan Amerikalı gazeteci kimdir?', a: 'James Gordon Bennett',
      h: 'Bennett = yatak odasından sokağa her şey haber.' },
    { id: '7-pulitzer', e: '🎤', t: 'Joseph Pulitzer', p: 3,
      s: ['**Pulitzer** da sansasyonel haberlere rağbet etti.',
          'Ayrıca gazete sütunlarını çeşitli konuların **mücadelesine** ayırdı.',
          'Savaş, hükümet haberleri ve **şirket yolsuzluklarını** haber yaptı.',
          'Amerikan gazeteciliğinin buluşu olan **mülakata** çok yer verdi.'],
      x: ['Mülakat: röportaj, olaya ilk elden tanıklık etmek'],
      q: 'Pulitzer, Amerikan gazeteciliğinin buluşlarından hangisine çok yer verdi?', a: 'Mülakata',
      h: 'Pulitzer = sansasyon + mücadele + mülakat.' },
    { id: '7-sari', e: '🟡', t: 'Sarı gazetecilik', p: 4,
      s: ['Pulitzer’e **William Randolph Hearst** katılınca sansasyonel akım hızlandı.',
          'Bu akıma **sarı gazetecilik**, İngilizce **yellow journalism** denir.',
          'Şekiller, karikatürler, **iri puntolar** ve renkler kullanıldı.',
          'Okura **cinsiyet, günah ve şiddet** sundular.',
          'Değerli dramatik eserler **ucuz melodramlara** çevrildi.'],
      x: ['Melodram: abartılı, duygusal ve ucuz dram'],
      q: 'Pulitzer’e katılarak sansasyonel gazeteciliği hızlandıran kimdir?', a: 'William Randolph Hearst',
      h: 'Pulitzer + Hearst = sarı gazetecilik.' },
    { id: '7-doruk', e: '📈', t: 'Sansasyonel gazeteciliğin doruğu', p: 4,
      s: ['Sarı gazetecilikle sansasyonel akım iyice yerleşti. **20. yüzyılda** da sürdü.',
          'Saptırılmış, **çarpıtılmış** ve uydurma haberler görülmeye başladı.',
          'Gazeteler pazar ekleri, **karikatür ve mizah** ekleri de çıkardı.',
          '**I. Dünya Savaşı**’ndan sonra sansasyonel gazetecilik **doruk** noktasına ulaştı.',
          '**1919**’lardan itibaren açık saçık resimli cinayet haberleri sayfaları doldurdu.'],
      q: 'Sansasyonel gazetecilik hangi olaydan sonra doruk noktasına ulaştı?', a: 'I. Dünya Savaşı’ndan sonra',
      h: 'Savaşın acısını sansasyon bastırdı: 1919.' },
    { id: '7-bulvar', e: '🗞️', t: 'Bulvar ve tabloid', p: 4,
      s: ['Avrupa’da bu gazetelere **bulvar gazetesi** denir.',
          'Çünkü öğleden sonra ya da akşam **bulvarlara serilerek** satılırlardı.',
          'ABD’de magazin gazeteleri **tabloid** adıyla çıktı.',
          'Tabloidin boyutu ilk çıkan **İngiliz** gazeteleriyle aynıdır.'],
      q: 'Tabloid gazetenin en önemli özelliği nedir?', a: 'Sansasyonel haber vermesi ve boyutunun ilk İngiliz gazeteleriyle aynı olması',
      h: 'Avrupa’da bulvar, ABD’de tabloid.' },
    { id: '7-gunumuz', e: '📺', t: 'Günümüzde magazin', p: 4,
      s: ['**1929** krizinden sonra **yorumlayıcı** haber ağırlık kazandı.',
          'Ama insanlar sansasyonel habere **merakını** sürdürdü.',
          'ABD’de tabloidler büyük kentlerden **küçük kentlere** kaydı.',
          'Türkiye’de magazin gazeteleri **çok yaygındır**.',
          'Haberi **aslına sadık** verirlerse düşük eğitimli halkı bilgilendirebilirler.'],
      q: 'Magazin gazeteleri olayları çarpıtırsa nasıl damgalanır?', a: 'Yapay, uydurma haber veren gazete olarak',
      h: 'Doğru magazin yararlı, çarpık magazin zararlı.' },
    { id: '7-bildirge', e: '📜', t: 'Hak ve Sorumluluk Bildirgesi', p: 4,
      s: ['**Türkiye Gazetecileri Hak ve Sorumluluk Bildirgesi** meslek ilkelerini belirler.',
          'Gazetecinin hakları, halkın **haber alma hakkının** temelidir.',
          'Meslek ilkeleri ise **dürüst ve doğru iletişimin** temelidir.',
          'Meslek ilkeleri **öz denetimi** öngörür. İlk değerlendirme yeri **vicdanlardır**.'],
      x: ['Öz denetim: kişinin ya da kurumun kendini denetlemesi', 'Gazeteci: asıl işi ve geçim kaynağı haber almak, işlemek ya da yorumlamak olan kişi'],
      q: 'Meslek ilkelerinde değerlendirme mercii öncelikle nedir?', a: 'Vicdanlar',
      h: 'Gazetecinin ilk hakemi kendi vicdanı.' },
    { id: '7-sorumluluk', e: '⚖️', t: 'Gazetecinin sorumluluğu', p: 5,
      s: ['Gazeteci basın özgürlüğünü halkın **doğru haber alma** hakkı adına kullanır.',
          'Her türlü **sansür ve otosansürle** mücadele eder.',
          'Halka karşı sorumluluğu, **işverenine** ve kamu otoritelerine karşı sorumluluğundan **önce gelir**.',
          'Bilgi ve haber, ticari maldan farklı olarak **toplumsal** bir niteliktedir.'],
      x: ['Otosansür: kişinin korkudan kendi yazısını kendisinin kısıtlaması'],
      q: 'Gazetecinin halka karşı sorumluluğu hangi sorumluluklardan önce gelir?', a: 'İşverenine ve kamu otoritelerine karşı sorumluluğundan',
      h: 'Önce halk, sonra patron.' },
    { id: '7-haklar', e: '🛡️', t: 'Gazetecinin hakları', p: 5,
      s: ['Tüm bilgi kaynaklarına **serbestçe** ulaşma hakkı vardır.',
          'Sözleşmesindeki **temel çizgi** dışındaki talimatları reddedebilir.',
          '**İnanmadığı** bir görüşü savunmaya zorlanamaz.',
          'Örgütlenme ve **kişisel sözleşme** yapma hakkı vardır.',
          '**Kaynağını açıklamaya** ve tanıklık yapmaya zorlanamaz.'],
      x: ['Kaynağın gizliliği ne zaman kalkar?', 'Kaynak izin verirse', 'Kaynak gazeteciyi **açıkça yanıltırsa**'],
      q: 'Gazeteci kaynağını hangi durumda açıklayabilir?', a: 'Kaynak izin verirse ya da gazeteciyi açıkça yanıltmışsa',
      h: 'Kaynak gizlidir. Yalan söyleyen kaynak korunmaz.' },
    { id: '7-ilkeler', e: '✅', t: 'Temel görev ve ilkeler', p: 5,
      s: ['Gazeteci sonuçları ne olursa olsun **gerçeklere** saygı duyar.',
          'Kaynağını bilmediği haberi **yayınlamaz**.',
          'Yanıltıcı **yöntemlerle** bilgi ya da görüntü elde edemez.',
          'İzin olmadan **özel yaşamın gizliliğini** ihlal edemez.',
          'Yayınlanmış her **yanlışı** en kısa sürede düzeltir.'],
      x: ['Gazeteci asla şunları yapmaz:', 'İftira, hakaret, dedikodu, manipülasyon', 'Tehdit ve **şantaj**', 'Mesleği reklamcılık ya da propagandayla karıştırmak'],
      q: 'Gazeteci yayınlanmış bir yanlışı ne zaman düzeltmelidir?', a: 'En kısa sürede',
      h: 'Doğru ol, kaynağını bil, özel hayata girme, yanlışı düzelt.' },
    { id: '7-islev', e: '🧠', t: 'Gazeteciliğin işlevleri', p: 6,
      s: ['**Bilgi** en önemli toplumsal ürün, **haber** en önemli toplumsal ihtiyaçlardan biridir.',
          'Bu yüzden gazetecilik bir **kamu görevi** sayılır.',
          'Bugün kişilere **düşünmeyi öğretmek** gazeteciliğin temel ilkelerinden biridir.',
          'Eğlendirmek ve dinlendirmek de bir işlevdir. Ama **bilgi dolaşımının** önüne geçmemelidir.'],
      q: 'Gazetecilik neden kamu görevi sayılır?', a: 'Bilgi ve haber gibi iki önemli toplumsal öğeyle ilintili olduğu için',
      h: 'Gazeteci = toplumun bilgi taşıyıcısı.' }
  ],
  timeline: [
    [1830, '1830’lar', 'Halka dönük gazetecilik, magazinin gelişmesi'],
    [1900, '20. yüzyıl', 'Sarı gazetecilikle yerleşen sansasyonel akım sürdü'],
    [1919, '1919', 'Sansasyonel gazetecilik doruk noktasında'],
    [1929, '1929', 'Ekonomik kriz, yorumlayıcı haber ağırlık kazandı']
  ],
  pairs: [
    ['Bennett', 'Kendi düğününü haber yaptı'], ['Pulitzer', 'Mülakat ve mücadele'], ['Hearst', 'Sarı gazetecilik'], ['Yellow journalism', 'Sarı gazetecilik'],
    ['Tabloid', 'ABD magazin gazetesi'], ['Bulvar gazetesi', 'Bulvarda satılır'], ['Otosansür', 'Kendini kısıtlamak'], ['Vicdan', 'Meslek ilkelerinin ilk hakemi']
  ]
};

export const rows = `
7|3|Magazin|Magazin gazeteciliğinin diğer adı nedir?|Bulvar gazeteciliği|Fikir gazeteciliği|Araştırmacı gazetecilik|Objektif gazetecilik|Magazin gazeteciliğine bulvar gazeteciliği de denir.
7|3|Magazin|Magazin gazetelerinin okuru fikir gazetelerine göre nasıldır?|Çok daha fazladır|Çok daha azdır|Eşittir|Hiç yoktur|Magazin gazetelerinin izleyicisi çok daha fazladır.
7|3|Magazin|Magazin gazetelerinin sayfa düzeni nasıldır?|Bol resimli, büyük puntolu, az haberli|Küçük puntolu, çok haberli, mümkün olduğunca az görselli|Uzun başyazılı, düz yazı yoğunluklu, resimsiz|Sayfa boyunca birden çok kısa ilan ve dar manşetli|Magazin gazeteleri bol resimli, büyük puntolu ve az haberlidir.|Standart puntoyla, çok sayıda kısa ekonomi verisiyle dolu
7|3|Magazin|Magazin gazetelerinin amacı nedir?|Eğlendirirken bilgi vermek|Bilimsel makale yayımlamak|Sadece eleştirmek|Siyasi propaganda|Amaçları eğlendirirken bilgi vermektir.
7|3|Magazin|Magazin gazetelerinin günlük haber bütçesini ne oluşturur?|Fantazyaya dönük tatlı haberler|Ciddi ekonomi haberleri|Bilimsel raporlar|Resmî duyurular|Haber bütçesini kurmaca tatlı haberler oluşturur.
7|3|Yöneliş|Magazin gazeteciliği ilk nerede denendi?|İngiltere|ABD|Almanya|Fransa|Magazin gazeteciliği önce İngiltere’de denendi.
7|3|Yöneliş|Magazin gazeteciliği hangi yıllardan sonra halka dönük gazetecilikle gelişti?|1830’lar|1730’lar|1930’lar|1980’ler|1830’lardan sonra gelişti.
7|3|Yöneliş|Halka dönük gazeteciliğin amaçlarından biri hangisidir?|Ucuza gazete satmak|Pahalı gazete satmak|Az okura ulaşmak|Resimsiz yayın|Amaçlardan biri ucuza gazete satmaktır.
7|3|Bennett|Haber kaynaklarını evlerin yatak odalarına kadar genişleten gazeteci kimdir?|James Gordon Bennett|Joseph Pulitzer|William Hearst|Renaudot|Bu yaklaşım Bennett’e aittir.
7|3|Bennett|Kendi evlenme törenini bile haber yapan gazeteci kimdir?|James Gordon Bennett|Joseph Pulitzer|William Hearst|Mithat Paşa|Bennett kendi düğününü bile haber yaptı.
7|3|Bennett|Bennett gazetecilikle neyi amaçladığını söylüyordu?|Dünyanın doğru bir resmini vermeyi|Sadece para kazanmayı|Hükümeti övmeyi|Haber yapmamayı|Bennett dünyanın doğru bir resmini vermeyi amaçladığını söylüyordu.
7|3|Pulitzer|Gazete sütunlarını çeşitli konuların mücadelesine ayıran gazeteci kimdir?|Joseph Pulitzer|James Gordon Bennett|Ünsal Oskay|Mecid-i Fikri|Pulitzer sütunları mücadeleye ayırdı.
7|3|Pulitzer|Pulitzer’in çok yer verdiği Amerikan gazeteciliği buluşu hangisidir?|Mülakat|Fal|Karikatür|Bulmaca|Pulitzer mülakata fazlasıyla yer ayırdı.
7|4|Sarı|Pulitzer’e katılarak sansasyonel gazeteciliği hızlandıran kimdir?|William Randolph Hearst|James Gordon Bennett|Renaudot|Gutenberg|Hearst’ün katılmasıyla akım hız kazandı.
7|4|Sarı|Sarı gazeteciliğin İngilizce adı nedir?|Yellow journalism|Tabloid press|Editorial page|Fake news|Sarı gazetecilik yellow journalism olarak bilinir.
7|4|Sarı|Sarı gazetecilik okurlarına ne sunmayı yeğledi?|Cinsiyet, günah ve şiddet|Bilim ve sanat|Ekonomi ve hukuk|Resmî duyurular|Sarı gazeteler cinsiyet, günah ve şiddet sundu.
7|4|Sarı|Sarı gazetecilikte üstün nitelikli dramatik eserler neye dönüştürüldü?|Ucuz melodramlara|Bilimsel makalelere|Şiirlere|Resmî belgelere|Dramatik eserler ucuz melodramlara çevrildi.
7|4|Doruk|Sansasyonel gazetecilik hangi olaydan sonra doruk noktasına ulaştı?|I. Dünya Savaşı|Fransız İhtilali|Sanayi Devrimi|Soğuk Savaş|I. Dünya Savaşı’ndan sonra doruğa ulaştı.
7|4|Doruk|Hangi yıllardan itibaren açık saçık resimli cinayet haberleri sayfaları doldurdu?|1919’lar|1830’lar|1950’ler|1990’lar|1919’lardan itibaren bu haberler sayfaları doldurdu.
7|4|Bulvar|Avrupa’da magazin gazetelerine neden bulvar gazetesi denir?|Bulvarlara serilerek satıldıkları için|Bulvarda basıldıkları için|Bulvar adlı yazar çıkardığı için|Sadece bulvar haberi verdikleri için|Öğleden sonra ya da akşam bulvarlara serilerek satılırlardı.
7|4|Bulvar|ABD’de magazin gazeteleri hangi adla çıkarıldı?|Tabloid|Bulvar|Broadsheet|Editorial|ABD’de tabloid adıyla çıktılar.
7|4|Günümüz|1929 krizinden sonra hangi haber türü ağırlık kazandı?|Yorumlayıcı haber|Magazin haberi|Fal haberi|Sansasyonel haber|1929’dan sonra yorumlayıcı haber ağırlık kazandı.
7|4|Günümüz|ABD’de tabloidler zamanla nereye kaydı?|Büyük kentlerden küçük kentlere|Küçük kentlerden büyük kentlere|Avrupa’ya|İnternete|Tabloidler büyük kentlerden küçük kentlere kaydı.
7|4|Günümüz|Magazin gazeteleri hangi durumda topluma katkı sağlayabilir?|Haberleri aslına sadık verdiklerinde|Haberleri çarpıttıklarında|Uydurma haber verdiklerinde|Hiçbir durumda|Aslına sadık haber verdikleri ölçüde başarılı olabilirler.
7|4|Bildirge|Gazetecinin hakları neyin temelidir?|Halkın haber alma hakkı ve ifade özgürlüğünün|Reklam gelirinin|Patronun çıkarının|Hükümetin politikasının|Gazetecinin hakları halkın haber alma hakkının temelidir.
7|4|Bildirge|Meslek ilkelerinde değerlendirme mercii öncelikle nedir?|Vicdanlar|Mahkemeler|Patronlar|Reklamcılar|Değerlendirme mercii öncelikle vicdanlardır.
7|5|Sorumluluk|Gazeteci basın özgürlüğünü hangi hak adına kullanır?|Halkın doğru haber alma hakkı|Patronun kâr hakkı|Reklam verenin hakkı|Kendi şöhret hakkı|Gazeteci basın özgürlüğünü halkın doğru haber alma hakkı adına kullanır.
7|5|Sorumluluk|Gazetecinin halka karşı sorumluluğu neyden önce gelir?|İşverenine ve kamu otoritelerine karşı sorumluluğundan|Yalnızca meslektaşlarına karşı sorumluluğundan|Yalnızca çalıştığı gazetenin sayfa düzeninden|Yalnızca kişisel çalışma planından|Halka karşı sorumluluk diğer tüm sorumluluklardan önce gelir.|Yalnızca haberin görselini hazırlayanlara karşı sorumluluğundan
7|5|Sorumluluk|Gazeteci hangi uygulamalarla mücadele etmelidir?|Sansür ve otosansür|Haber ve yorum|Doğruluk ve dürüstlük|Okur mektupları|Gazeteci her türlü sansür ve otosansürle mücadele etmelidir.
7|5|Hak|Gazeteci hangi duruma zorlanamaz?|İnanmadığı bir görüşü savunmaya|Haber yazmaya|Kaynak araştırmaya|Düzeltme yapmaya|Gazeteci inanmadığı bir görüşü savunmaya zorlanamaz.
7|5|Hak|Kaynakların gizliliği ilkesi gereği gazeteci neye zorlanamaz?|Kaynağını açıklamaya ve tanıklık yapmaya|Haber yazmaya|Düzeltme yapmaya|Örgütlenmeye|Gazeteci kaynağını açıklamaya zorlanamaz.
7|5|Hak|Gazeteci kaynağını hangi durumda açıklayabilir?|Kaynağı onu açıkça yanılttığında|Patron istediğinde|Para teklif edildiğinde|Her zaman|Kaynağı tarafından açıkça yanıltıldığında açıklayabilir.
7|5|İlke|Gazeteci kaynağını bilmediği bir haberi ne yapar?|Yayınlamaz|Hemen yayınlar|Manşete taşır|Uydurur|Gazeteci kaynağını bilmediği bilgi ve haberleri yayınlamaz.
7|5|İlke|Gazeteci kamuya mal olmuş bir kişinin özel yaşamını hangi durumda ihlal edemez?|Halkın haber alma hakkıyla doğrudan bağlantılı değilse|Her durumda ihlal edebilir|Kişi ünlüyse|Haber satacaksa|Haber alma hakkıyla bağlantılı değilse ve izin yoksa özel yaşam ihlal edilemez.
7|6|İlke|Gazeteci yayınlanmış bir yanlışı ne zaman düzeltmekle yükümlüdür?|En kısa sürede|Bir yıl sonra|Hiçbir zaman|Mahkeme kararıyla|Gazeteci her yanlışı en kısa sürede düzeltir.
7|6|İlke|Gazeteci mesleğini hangi alanlarla karıştıramaz?|Reklamcılık, halkla ilişkiler ve propaganda|Araştırma ve yazı|Fotoğraf ve video|Yorum ve analiz|Gazeteci mesleğini reklamcılık, halkla ilişkiler veya propagandayla karıştıramaz.
7|6|İşlev|Gazetecilik neden kamu görevi sayılır?|Bilgi ve haber gibi toplumsal öğelerle ilintili olduğu için|Devlet maaş verdiği için|Herkes gazeteci olduğu için|Reklam aldığı için|Bilgi ve haberle ilintili olduğu için kamu görevi sayılır.
7|6|İşlev|Günümüzde gazeteciliğin temel ilkelerinden biri haline gelen işlev nedir?|Kişilere düşünmeyi öğretmek|Sadece eğlendirmek|Sadece reklam yapmak|Fal yazmak|Kişilere düşünmeyi öğretmek temel ilkelerden biri oldu.
`;
