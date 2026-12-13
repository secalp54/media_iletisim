// Ünite 6 · Ulusal Gazeteler ve Çağdaş Gazetecilik Türleri. Kaynak: temel-gazetecilik/pdf/mip103_unite6.pdf ("p" = PDF sayfası).

export const unit = {
  n: 6,
  title: 'Ulusal Gazeteler',
  short: 'Ulusal basın ve gazetecilik türleri',
  color: '#7A5C2E',
  e: '📰',
  cards: [
    { id: '6-ulusal', e: '🇹🇷', t: 'Ulusal basın', p: 3,
      s: ['**Ulusal basın**, bütün yurtta olup biteni yansıtır.',
          'Büyük bayilerle **ülke düzeyinde** dağıtılır.',
          'Türkiye’de ulusal gazetelerin toplam basımı **3,5-4 milyon** kadardır.',
          'Ulusal basın organları **şirketleşerek**, hatta **holdingleşerek** yayın yapar.',
          'Türkiye’de ulusal basının merkezi **İstanbul**’dur.'],
      x: ['Örnekler: Hürriyet, Milliyet, Cumhuriyet, Vatan, Sabah, Radikal'],
      q: 'Türkiye’de ulusal basının merkezi neresidir?', a: 'İstanbul',
      h: 'Ulusal = bütün ülke, merkez İstanbul.' },
    { id: '6-uluslar', e: '🌍', t: 'Uluslararası basın', p: 3,
      s: ['**Uluslararası basın**, diğer ülkelerin olaylarını da yansıtır.',
          'Bulunduğu ülkenin **dışında** da yayınlanır.',
          'Dünya **küresel bir köye** dönüştü. Haber almak temel ihtiyaç oldu.',
          'Bu gazeteler **uluslararası haber ajanslarından** yararlanır.'],
      x: ['Yabancı örnekler: New York Times, The Guardian, Le Monde, Die Welt, Financial Times', 'Türkiye’den örnekler: Sabah, Hürriyet, Türkiye'],
      q: 'Bulunduğu ülke dışında başka ülkelerde de yayınlanan gazetelere ne denir?', a: 'Uluslararası gazeteler',
      h: 'Uluslararası = sınır ötesine de gider.' },
    { id: '6-ilgi', e: '⚽', t: 'İlgi alanına göre gazeteler', p: 4,
      s: ['Bu gazeteler **tek bir konuyu** ele alır ve ayrıntılı bilgi verir.',
          'Ekonomi, spor, turizm, bilim teknoloji gibi alanlarda yayın yaparlar.',
          'Spor gazeteciliği son **15 yılda** ticarileşme ve profesyonelleşmeyle büyüdü.',
          'Spor gazetecisi olayları **tarafsız** ve uzman kişiliğiyle yorumlamalıdır.'],
      x: ['Ekonomi: Dünya, Referans, Gözlem', 'Turizm: Turizm Gazetesi, Turizm Habercisi', 'Spor: Fanatik, Foto Maç'],
      q: 'Spor gazeteciliğinin uyması gereken önemli etik kural hangisidir?', a: 'Objektif, yani tarafsız habercilik',
      h: 'Tek konu, derin bilgi.' },
    { id: '6-fikir', e: '💭', t: 'Fikir gazeteciliği', p: 4,
      s: ['**Fikir gazeteleri**, hoşlanılmayan ama bilinmesi gereken haberleri sunar.',
          'Amaçları önemli toplumsal sorunları **gündeme getirmektir**.',
          'Okurları genelde **yüksek eğitimli** kişilerdir.',
          'Haberleri **yorumlar**, açıklar ve derinlemesine verir.',
          'Satışları **magazin gazetelerinden düşüktür**.'],
      q: 'Fikir gazeteciliğinin amacı nedir?', a: 'Önemli toplumsal sorunları saptayıp toplumun gündemine getirmek',
      h: 'Fikir gazetesi = düşündüren gazete.' },
    { id: '6-halka', e: '🗞️', t: '1830’lar ve halka dönük gazetecilik', p: 5,
      s: ['**1830**’lardan sonra teknolojik yenilikler gazetelere yeni bir görünüm verdi.',
          '**Telefon ve telgraf**, haberin **meta**, yani ticari mal olarak değerini artırdı.',
          'En önemli değişiklik **halka dönük gazetecilik** anlayışıdır.',
          'Gazetecilik iki yöne ayrıldı: **fikir** gazeteciliği ve **bulvar** gazeteciliği.'],
      q: '1830’lardan sonra halka dönük gazetecilikle hangi iki gazetecilik türü gelişti?', a: 'Fikir gazeteciliği ve bulvar gazeteciliği',
      h: '1830: gazete halka döndü, ikiye ayrıldı.' },
    { id: '6-objektif', e: '⚖️', t: 'Objektif haber verme', p: 5,
      s: ['**19. yüzyılda** gazetecilikte en önemli yenilik **objektif haber verme** ilkesidir.',
          'Objektif haber, **taraf tutmadan** ve dengeli verilen haberdir.',
          'En belirgin özelliği **haber ile fikir arasında denge** kurmasıdır.',
          'Bu yüzden gazetelerde ayrıca **fikir sayfaları** açıldı.'],
      x: ['Fikir sayfası: İngilizcesi **editorial page**', 'Haber sayfası sadece olguları verir. Fikir sayfası görüşleri işler.'],
      q: 'Objektif haber vermenin en belirgin özelliği nedir?', a: 'Haberler ile fikirler arasında denge sağlanması',
      h: 'Haber ayrı, yorum ayrı sayfada.' },
    { id: '6-yorum', e: '🔍', t: 'Yorumlayıcı, açıklayıcı haber', p: 5,
      s: ['Bu anlayış **I. Dünya Savaşı** çıkınca iyice benimsendi.',
          'Savaşın nedenini sokaktaki insana anlatmak için **tarafsız olmak yetmiyordu**.',
          'Başmakale yazarlarının yerini gazetede **sütun yazarları**, radyoda **yorumcular** aldı.',
          '**1929 ekonomik krizi** bu anlayışı hızlandırdı.',
          '**II. Dünya Savaşı**’ndan sonra daha da hız kazandı.'],
      x: ['Background: haberin öz geçmişi, yani olayın arka planı'],
      q: 'Yorumlayıcı, açıklayıcı haber verme anlayışı hangi olayla iyice benimsendi?', a: 'I. Dünya Savaşı',
      h: 'I. Dünya Savaşı başlattı, 1929 krizi hızlandırdı, II. Dünya Savaşı büyüttü.' },
    { id: '6-arastirma', e: '🕵️', t: 'Araştırıcı haber verme', p: 6,
      s: ['Araştırıcı gazeteci **gizli kalmış**, üstü örtülmüş olayları araştırır.',
          'Hükümetteki yanlışları ve özel sektördeki **yolsuzlukları** ortaya çıkarır.',
          'Araştırıcı haber hem **yorucu** hem **tehlikelidir**.',
          '**Joseph Pulitzer** araştırıcı haberciliği gündeme getirdi.',
          'Koyduğu **Pulitzer ödülleri** ABD’de pek çok araştırıcı haber örneğine yol açtı.'],
      x: ['Dikkat: Bu tür haber uzun süre ve büyük masraf gerektirir.'],
      q: 'Araştırıcı haberciliği gündeme getiren ve adına ödül konulan gazeteci kimdir?', a: 'Joseph Pulitzer',
      h: 'Araştırmacı gazeteci = toprağı kazan kişi.' },
    { id: '6-turkiye', e: '📝', t: 'Türkiye’de fikir gazeteciliği', p: 6,
      s: ['Türkiye’de fikir gazeteciliği örnekleri vardır.',
          'Ama yorumlayıcı ve araştırıcı haberlere ancak **ara sıra** rastlanır.',
          'İkna etme ve tavsiye yöntemleri **fikir sayfalarında** kullanılmalıdır.',
          'Haber ile görüş arasında **kesin bir aralık** bırakılmalıdır.'],
      q: 'Ünitede Türk gazeteciliğinde yorumlayıcı ve araştırıcı haberler için ne söylenir?', a: 'Ancak ara sıra rastlanır',
      h: 'Türkiye: fikir gazetesi var, araştırıcı haber az.' },
    { id: '6-magazin', e: '🎭', t: 'Magazin gazeteciliği', p: 6,
      s: ['**Magazin**, diğer adıyla **bulvar** gazeteciliği çok yaygındır.',
          'Bilgilendirmekten çok **hoşça vakit geçirtmeyi** vurgular.',
          'Okuru fikir gazetelerinden **çok daha fazladır**.',
          'Bol resimli, büyük puntolu ama **az haberlidir**.',
          'Amacı **eğlendirirken bilgi vermektir**.'],
      x: ['Konular: sosyete dedikodusu, sanatçı yaşamı, sokak cinayetleri, yemek tarifi, yıldız falı'],
      q: 'Magazin gazetelerinin amacı nedir?', a: 'Eğlendirirken bilgi vermek',
      h: 'Magazin = büyük resim, büyük başlık, az yazı.' },
    { id: '6-sari', e: '🟡', t: 'Sansasyonel gazetecilik ve tabloid', p: 7,
      s: ['Magazin gazeteciliği önce **İngiltere**’de denendi. Sonra ABD ve Avrupa’ya yayıldı.',
          '**James Gordon Bennett** ve **Joseph Pulitzer** sansasyonel haberi amaç edindi.',
          '**Sarı gazetecilikle** sansasyonel gazetecilik iyice yerleşti.',
          'Avrupa’da bunlara **bulvar gazetesi** denir. Çünkü bulvarlarda satılırdı.',
          'ABD’de magazin gazeteleri **tabloid** adıyla çıktı.'],
      x: ['Halka dönük gazeteciliğin iki amacı:', '1. İnsanın ilgisini çeken konuları işlemek', '2. Ucuza gazete satmak'],
      q: 'ABD’de magazin gazeteleri hangi adla çıkarıldı?', a: 'Tabloid',
      h: 'Avrupa: bulvar. ABD: tabloid.' },
    { id: '6-gunumuz', e: '📺', t: 'Günümüzde magazin gazeteciliği', p: 7,
      s: ['1929 krizinden sonra yorumlayıcı haber ağırlık kazandı. Ama magazin **sürdü**.',
          'ABD’de tabloidler büyük kentlerden **küçük kentlere** kaydı.',
          'Türkiye’de magazin gazeteleri **çok yaygındır**.',
          'Olayları **aslına sadık** verirlerse topluma katkı sağlayabilirler.',
          'Eğitim düzeyi düşük okuru gazete okumaya **yöneltebilirler**.'],
      q: 'Magazin gazeteleri hangi durumda topluma katkı sağlayabilir?', a: 'Haberleri olayların aslına sadık biçimde verdikleri ölçüde',
      h: 'Doğru verirse yararlı, çarpıtırsa zararlı.' }
  ],
  timeline: [
    [1830, '1830’lar', 'Halka dönük gazetecilik, fikir ve bulvar gazeteciliği'],
    [1850, '19. yüzyıl', 'Objektif haber verme ilkesi benimsendi'],
    [1914, '1914', 'I. Dünya Savaşı: yorumlayıcı haber benimsendi'],
    [1929, '1929', 'Ekonomik kriz yorumlayıcı haberi hızlandırdı'],
    [1945, '1945 sonrası', 'II. Dünya Savaşı sonrası yorumlayıcı haber hız kazandı']
  ],
  pairs: [
    ['Ulusal basın', 'Merkezi İstanbul'], ['Editorial page', 'Fikir sayfası'], ['Pulitzer', 'Araştırıcı haber ödülü'], ['Tabloid', 'ABD magazin gazetesi'],
    ['Bulvar gazetesi', 'Avrupa magazin gazetesi'], ['Fikir gazetesi', 'Yüksek eğitimli okur'], ['Background', 'Haberin öz geçmişi'], ['Fanatik', 'Spor gazetesi']
  ]
};

export const rows = `
6|3|Ulusal|Bütün yurtta olup biteni yansıtan ve ülke düzeyinde dağıtılan basına ne denir?|Ulusal basın|Yerel basın|Bölgesel basın|Uluslararası basın|Bu basın ulusal basındır.
6|3|Ulusal|Türkiye’de ulusal gazetelerin toplam basımı ne kadardır?|3,5-4 milyon|500 bin|10 milyon|1 milyon|Toplam basım 3,5-4 milyon kadardır.
6|3|Ulusal|Türkiye’de ulusal basının merkezi neresidir?|İstanbul|Ankara|İzmir|Erzurum|Ulusal basının merkezi İstanbul’dur.
6|3|Ulusal|Günümüzde ulusal basın organları nasıl yayın yapmaktadır?|Şirketleşerek, hatta holdingleşerek|Merkezden yönetilen tek bir kamu yayın bürosunun parçası olarak|Sadece gönüllü yerel dernekler içinde ve gelir olmadan|Dağıtım ağı kurmayan küçük editoryal topluluklar olarak|Ulusal basın şirketleşerek ve holdingleşerek yayın yapar.|Yayınları tek tek bireysel çalışanlara ait birlikler olarak
6|3|Uluslararası|Bulunduğu ülke dışında başka ülkelerde de yayınlanan basına ne denir?|Uluslararası basın|Yerel basın|Ulusal basın|Bölgesel basın|Bu basın uluslararası basındır.
6|3|Uluslararası|Aşağıdakilerden hangisi uluslararası basın kuruluşuna örnektir?|Le Monde|Fanatik|Envar-ı Şarkiye|Yeni Asır|Le Monde uluslararası basın örneğidir.
6|3|Uluslararası|Uluslararası gazeteler dünyadaki gelişmeleri aktarırken neyden yararlanır?|Uluslararası haber ajanslarından|Yerel muhtarlardan|Dedikodudan|Sadece okur mektuplarından|Uluslararası haber ajanslarının haberlerinden yararlanırlar.
6|4|İlgi|Tek bir konuyu ele alarak ayrıntılı bilgi veren gazeteler hangileridir?|İlgi alanlarına göre gazeteler|Ulusal gazeteler|Yerel gazeteler|Magazin gazeteleri|Bunlar ilgi alanlarına göre gazetelerdir.
6|4|İlgi|Aşağıdakilerden hangisi spor gazetesidir?|Foto Maç|Dünya|Turizm Habercisi|Referans|Foto Maç bir spor gazetesidir.
6|4|İlgi|Aşağıdakilerden hangisi ekonomi gazetesidir?|Dünya|Fanatik|Süper Spor|Turizm Dosyası|Dünya bir ekonomi gazetesidir.
6|4|İlgi|Spor gazeteciliği son kaç yılda önemli anlayış değişiklikleriyle büyüdü?|15|5|50|100|Spor gazeteciliği son 15 yılda büyüyen bir sektör oldu.
6|4|Fikir|Hoşlanılmayan ama bilinmesi gereken haberleri sunan gazetecilik türü hangisidir?|Fikir gazeteciliği|Magazin gazeteciliği|Bulvar gazeteciliği|Sarı gazetecilik|Fikir gazeteleri bu haberleri sunar.
6|4|Fikir|Fikir gazetelerinin okurları genelde kimlerdir?|Yüksek eğitimli kişiler|Sadece çocuklar|Eğitimsiz kişiler|Sadece turistler|Fikir gazetelerinin okurları genelde yüksek eğitimlidir.
6|5|Fikir|Fikir gazetelerinin satışları magazin gazetelerine göre nasıldır?|Daha düşüktür|Daha yüksektir|Aynıdır|Hiç satılmaz|Fikir gazetelerinin satışları magazin gazetelerinden düşüktür.
6|5|Tarih|Hangi yıllardan sonra teknolojik yenilikler gazetelere yeni bir görünüm vermiştir?|1830’lar|1530’lar|1950’ler|2000’ler|1830’lardan sonra teknolojik yenilikler gazeteleri değiştirdi.
6|5|Tarih|Haberin meta olarak değerini artıran araçlar hangileridir?|Telefon ve telgraf|Radyo ve televizyon|İnternet ve uydu|Kalem ve kâğıt|Telefon ve telgraf haberin meta değerini artırdı.
6|5|Tarih|Halka dönük gazetecilikle hangi iki tür gelişti?|Fikir ve bulvar gazeteciliği|Yerel ve bölgesel|Radyo ve televizyon|Haftalık ve aylık|Gazetecilik fikir ve bulvar gazeteciliği olarak ikiye ayrıldı.
6|5|Objektif|19. yüzyılda gazetecilikte getirilen en önemli yenilik nedir?|Objektif haber verme ilkesi|Magazin|Fotoğraf|Renkli baskı|En önemli yenilik objektif haber verme ilkesidir.
6|5|Objektif|Objektif haber vermenin en belirgin özelliği nedir?|Haber ile fikir arasında denge|Sadece yorum yapmak|Taraf tutmak|Resim kullanmak|En belirgin özellik haber ile fikir arasında dengedir.
6|5|Objektif|Gazetelerde fikirlere yer veren sayfaya ne ad verilir?|Editorial page|Front page|Sports page|Tabloid|Fikir sayfasına editorial page denir.
6|5|Yorum|Yorumlayıcı, açıklayıcı haber verme hangi olayla iyice benimsendi?|I. Dünya Savaşı|Kırım Savaşı|Soğuk Savaş|Fransız İhtilali|I. Dünya Savaşı ile iyice benimsendi.
6|5|Yorum|Yorumlayıcı haberde gazetelerde başmakale yazarlarının yerini kimler aldı?|Sütun yazarları|Muhabirler|Fotoğrafçılar|Dizgiciler|Başmakale yazarlarının yerini sütun yazarları aldı.
6|6|Yorum|Yorumlayıcı haber vermeyi hızlandıran ekonomik olay hangisidir?|1929 ekonomik krizi|1873 krizi|2008 krizi|Petrol krizi|1929 ekonomik krizi bu anlayışı hızlandırdı.
6|6|Yorum|Haberin öz geçmişine değinen haber türüne ne ad verilir?|Background|Editorial|Tabloid|Manşet|Haberin öz geçmişi background olarak adlandırılır.
6|6|Araştırma|Gizli kalmış, üstü örtülmüş olayları araştıran haber türü hangisidir?|Araştırıcı haber|Magazin haberi|Spor haberi|Tabloid|Bu, araştırıcı haber vermedir.
6|6|Araştırma|Araştırıcı haberciliği gündeme getiren Amerikalı gazeteci kimdir?|Joseph Pulitzer|James Gordon Bennett|Renaudot|Mithat Paşa|Pulitzer araştırıcı haberciliği gündeme getirdi.
6|6|Araştırma|Araştırıcı haber vermenin olumsuz yanı nedir?|Uzun süre ve büyük masraf gerektirmesi|Çok kolay olması|Hiç okunmaması|Ucuz olması|Bu tür haber uzun süre ve büyük masraf gerektirir.
6|6|Magazin|Magazin gazeteciliğinin diğer adı nedir?|Bulvar gazeteciliği|Fikir gazeteciliği|Objektif gazetecilik|Araştırıcı gazetecilik|Magazin gazeteciliğine bulvar gazeteciliği de denir.
6|7|Magazin|Magazin gazetelerinin amacı nedir?|Eğlendirirken bilgi vermek|Sadece eleştirmek|Bilimsel makale yayımlamak|Sadece reklam yapmak|Amaçları eğlendirirken bilgi vermektir.
6|7|Magazin|Magazin gazeteciliği ilk nerede denendi?|İngiltere|ABD|Fransa|Türkiye|Magazin gazeteciliği önce İngiltere’de denendi.
6|7|Magazin|Halka dönük gazeteciliğin iki amacından biri hangisidir?|Ucuza gazete satmak|Pahalı gazete satmak|Az okura ulaşmak|Sadece fikir yazısı yayımlamak|Amaçlardan biri ucuza gazete satmaktır.
6|7|Magazin|Sansasyonel haber vermeyi amaç edinen iki Amerikalı gazeteci kimlerdir?|James Gordon Bennett ve Joseph Pulitzer|Renaudot ve Bennett|Mithat Paşa ve Pulitzer|Oskay ve Bennett|Bu iki gazeteci Bennett ve Pulitzer’dir.
6|7|Magazin|Avrupa’da magazin gazetelerine neden bulvar gazetesi denir?|Bulvarlara serilerek satıldıkları için|Bulvarda basıldıkları için|Sahipleri bulvarda oturduğu için|Bulvar haberleri verdikleri için|Öğleden sonra ya da akşam bulvarlara serilerek satılırlardı.
6|7|Magazin|ABD’de magazin gazeteleri hangi adla çıkarıldı?|Tabloid|Bulvar|Editorial|Broadsheet|ABD’de tabloid adıyla çıkarıldılar.
6|7|Magazin|Gelişmekte olan ülkelerde magazin gazeteleri nasıl katkı sağlayabilir?|Eğitim düzeyi düşük okuru gazeteye yönelterek|Haberleri çarpıtarak|Uydurma haber vererek|Hiç katkı sağlayamaz|Büyük resim ve iri başlıklarla düşük eğitimli okuru bilgilendirebilirler.
`;
