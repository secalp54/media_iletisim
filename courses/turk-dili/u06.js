// Ünite 6 · Türk Dilinin Tarihî Gelişimi II. Kaynak: turk-dili/pdf/tdi101_unite6.pdf ("p" = PDF sayfası).

export const unit = {
  n: 6,
  title: 'Türk Dilinin Tarihî Gelişimi II',
  short: 'Orta Türkçeden bugüne',
  color: '#7A3E65',
  e: '📚',
  cards: [
    { id: '6-orta', e: '🔀', t: 'Orta Türkçe (13-15. yy): yazı dili ikiye ayrılır', p: 4,
      s: ['13. yüzyıla kadar **tek yazı dili** olan Türkçe, bu dönemde **Anadolu’da Oğuz ağzına dayalı** yeni bir yazı dili kurar.',
          'Dönemin başlangıcı kabul edilen olay: **Moğol istilası**. Moğollar Orta Asya’daki Türkleri **batıya göçe** zorlar.',
          'Anadolu’ya gelen **Oğuzlar**, kendilerine has yazı dili olmadığı için yaklaşık **200 yıl (1040-1200)** **Arapça ve Farsça** kullanır.',
          'Sonunda **kendi ağız özelliklerine** dayanan bir yazı dili oluştururlar.',
          '13. yüzyıldan sonra iki kol: Anadolu’daki **Batı Türkçesi**, Orta Asya’daki **Kuzey-Doğu Türkçesi**.'],
      q: 'Orta Türkçe döneminin başlangıcı kabul edilen olay hangisidir?', a: 'Moğol istilası',
      h: 'Moğol geldi → Oğuz göçtü → 200 yıl Arapça-Farsça → sonra kendi dili. 1040 + 160 = 1200.' },
    { id: '6-yazi', e: '📝', t: 'Yazı dili ve konuşma dili', p: 4,
      s: ['**Yazı dili:** Dilin ağızlarından birinin **ölçünlü dil** olarak **yazıda** kullanılan biçimi.',
          '**Konuşma dili:** **Günlük yaşayışta** kullanılan ve yazı dilinden az çok farklarla ayrılan dil; günlük dil.',
          'İki tanım da **GTS**’den alınmıştır.'],
      q: 'Dilin ağızlarından birinin ölçünlü dil olarak yazıda kullanılan biçimine ne denir?', a: 'Yazı dili',
      h: 'Ölçünlü = standart. Bir ağız “seçilir”, yazıya terfi eder → yazı dili.' },
    { id: '6-olcut', e: '📏', t: 'Lehçeleri adlandırma ölçütleri', p: 4,
      s: ['1) **Yer adları:** Türkiye Türkçesi, Harezm Türkçesi',
          '2) **Yön adları:** Batı Türkçesi, Kuzey-Doğu Türkçesi',
          '3) **Boy adları:** Oğuz Türkçesi, Kıpçak Türkçesi',
          '4) **Dil özellikleri:** tav grubu, adak grubu',
          '5) **Karışık kullanım:** Oğuz-dağ grubu (Türkiye Türkçesi), Oğuz-tağ grubu (Türkmen Türkçesi)'],
      q: '“Oğuz Türkçesi, Kıpçak Türkçesi” adlandırmasında hangi ölçüt kullanılmıştır?', a: 'Boy adları',
      h: 'Y-Y-B-D-K → “Yeni Yılda Bize Dondurma Kap!” (Yer, Yön, Boy, Dil özelliği, Karışık)' },
    { id: '6-bati', e: '🧭', t: 'Batı Türkçesi ve Eski Anadolu Türkçesi', p: 4,
      s: ['Batı Türkçesi, **13. yüzyılda Oğuz ağzına dayanan** yazı dilinin başlangıcıdır.',
          'Hazırlık dönemiyle **11-21. yüzyıllar** arasında Azerbaycan, Kuzey Irak, Kuzey Suriye, Anadolu, Kıbrıs, Ege adaları, Balkanlar, Kırım ve Kuzey Afrika’da kullanılmıştır.',
          '**13-15. yüzyıllar** arasında Anadolu’daki dönemine **Eski Anadolu Türkçesi** denir.',
          '15. yüzyıldan sonra bu kol **Osmanlı Türkçesi** adını alır.',
          'Eski Anadolu Türkçesi, **Osmanlı Türkçesinin** ve **Azerbaycan Türkçesinin** kaynağıdır.'],
      q: 'Eski Anadolu Türkçesi hangi iki Türkçenin kaynağıdır?', a: 'Osmanlı Türkçesi ve Azerbaycan Türkçesi',
      h: 'EAT = anne. İki çocuğu: Osmanlı ve Azeri. “Eski Anne iki çocuk doğurdu.”' },
    { id: '6-eat', e: '🖋️', t: 'Eski Anadolu Türkçesinin yazarları', p: 4,
      s: ['**Ahmed Fakih, Sultan Veled, Şeyyad Hamza, Hoca Dehhanî, Yunus Emre**,',
          '**Gülşehrî, Âşık Paşa, Ahmedî, Hoca Mes’ud, Şeyhoğlu Sadreddin Mustafa**,',
          '**Ahmed-i Dâî, Şeyhî, Kadı Burhaneddin**.',
          'Dönemin önemli metinlerinden biri de **Dede Korkut Hikâyeleri**dir.'],
      q: 'Yunus Emre hangi dönemin yazarları arasında sayılır?', a: 'Eski Anadolu Türkçesi',
      h: 'Yunus Emre = Anadolu’nun ilk sesi → Eski Anadolu Türkçesi. “Yunus Anadolu’da, Bâkî İstanbul’da.”' },
    { id: '6-dede', e: '🏹', t: 'Dede Korkut Hikâyeleri', p: 4,
      s: ['**XV. yüzyılda**, **Akkoyunlu** egemenliği altındaki bölgede (Bayburt, Gence, Pasinler, Karaçuk dağı, Derbend) ortaya çıkmıştır.',
          'Kuzeydoğu Anadolu ve Azerbaycan coğrafyasındaki **Oğuzların** savaşlarını ve iç çekişmelerini anlatır.',
          'Oğuzlar komşuları **Rumlar, Gürcüler, Ermeniler** ile ve kendi içlerinde savaşır.',
          'Türü: **destansı halk hikâyeleri**. (Akar, 2015)'],
      q: 'Dede Korkut Hikâyeleri hangi topluluğun savaşlarını anlatır?', a: 'Oğuzların',
      h: 'Dede Korkut = Oğuz dedesi. Akkoyunlu bayrağı altında, 15. yy.' },
    { id: '6-temsil', e: '🌐', t: 'Batı Türkçesinin bugünkü temsilcileri', p: 5,
      s: ['**Türkiye Türkçesi**',
          '**Azerbaycan Türkçesi**',
          '**Türkmen Türkçesi**',
          '**Gagavuz Türkçesi**'],
      q: 'Batı Türkçesinin günümüzdeki temsilcileri hangileridir?', a: 'Türkiye, Azerbaycan, Türkmen ve Gagavuz Türkçeleri',
      h: 'T-A-T-G → “TATlı Gagavuz”: Türkiye, Azerbaycan, Türkmen, Gagavuz.' },
    { id: '6-kuzeydogu', e: '🧭', t: 'Kuzey-Doğu Türkçesi: Harezm ve Kıpçak', p: 5,
      s: ['13-15. yüzyıllardaki temsilcileri **Harezm Türkçesi** ve **Kıpçak Türkçesi**dir.',
          '**Doğu kolu → Harezm Türkçesi**, **Kuzey kolu → Kıpçak Türkçesi**.',
          'Önemli eserler: **Kısasu’l-Enbiya, Mukaddimetü’l-Edeb, Nehcü’l-Ferâdîs, Muînü’l-Mürîd, Hüsrev ü Şîrîn**.'],
      q: 'Kuzey-Doğu Türkçesinin kuzey kolu hangisidir?', a: 'Kıpçak Türkçesi',
      h: 'Kuzey = Kıpçak (ikisi de K). Doğu = Harezm (güneşin doğduğu Harezm).' },
    { id: '6-yeni', e: '🏰', t: 'Yeni Türkçe (15-20. yy)', p: 5,
      s: ['Türk dili artık **Doğu ve Batı kolları** üzerinden devam eder.',
          '**Batı Türkçesinin temsilcisi Osmanlı Türkçesi**, **Doğu Türkçesinin temsilcisi Çağatayca**dır.',
          'Osmanlı Türkçesinin başlangıcı: **İstanbul’un fethi**, yani **15. yüzyıl**.',
          'Başta dil Eski Anadolu Türkçesine yakın, halkın anlayabileceği bir dildir; **imla oturmamıştır**.',
          'İmparatorluk büyüdükçe **yabancı unsurlar** artar; sonunda **Yeni Lisan hareketi** doğar.'],
      q: 'Yeni Türkçe döneminde Doğu Türkçesinin temsilcisi hangisidir?', a: 'Çağatayca',
      h: 'Batı = Osmanlı, Doğu = Çağatay. “Batıda saray, Doğuda Çağ.”' },
    { id: '6-osmanli', e: '🕌', t: 'Osmanlı Türkçesinin temsilcileri', p: 5,
      s: ['**Yazıcıoğlu Mehmed, Ahmed Paşa, Necati Bey, Zâtî**,',
          '**Şeyhülislâm Yahya, Bâkî, Fuzulî, Nâbî, Sâbit**,',
          '**Kâtip Çelebi, Evliya Çelebi**.'],
      q: 'Bâkî ve Fuzulî hangi dönemin temsilcileridir?', a: 'Osmanlı Türkçesi (Yeni Türkçe, Batı kolu)',
      h: 'İki Çelebi (Kâtip, Evliya) + Bâkî + Fuzulî + Nâbî = Osmanlı. “Çelebiler Osmanlı’da.”' },
    { id: '6-cagatay', e: '🐫', t: 'Çağatayca', p: 5,
      s: ['Çağatayca, **Nevayî** ile bütünleşmiş bir lehçedir.',
          'Modern Türkçedeki **Özbekçenin kaynağı**dır.',
          'Temsilcileri: **Yusuf Emirî, Atayî, Lütfi, Haydar Harezmî, Gedaî, Hüseyin Baykara, Şiban Han, Bâbür Şah, Ebu’l-Gazi Bahadır Han**.'],
      q: 'Çağatayca hangi modern Türk lehçesinin kaynağıdır?', a: 'Özbekçe',
      h: 'Çağatay → Özbek. Nevayî = Çağatay’ın yıldızı. “Nevayî Özbek’in dedesi.”' },
    { id: '6-yenilisan', e: '📰', t: 'Yeni Lisân makalesi (8 Nisan 1911)', p: 5,
      s: ['**8 Nisan 1911**’de **Genç Kalemler** dergisinde **imzasız** yayımlandı.',
          'Yazarı **Ömer Seyfettin**’dir.',
          'Savunduğu: **Arapça ve Farsça kuralların** terk edilmesi. Dikkat: terk edilmesi istenen **kelimeler değil, kurallardır**.',
          'Akımın söz varlığı fikri **Ziya Gökalp** ile deyiş hâline gelir: “**Türkçeleşmiş Türkçedir.**”'],
      q: 'Yeni Lisân makalesinin yazarı kimdir?', a: 'Ömer Seyfettin',
      h: 'Genç Kalemler + 1911 = Ömer Seyfettin. “Kelime kalsın, kural gitsin.”' },
    { id: '6-gaspirali', e: '🗞️', t: 'Gaspıralı ve Tercüman gazetesi (1883)', p: 5,
      s: ['**22 Nisan 1883**’te **Bahçesaray**’da **Tercüman** gazetesinin ilk sayısı basıldı.',
          'Dili genel olarak **Osmanlı Türkçesi**; yazılarda **Kırım Tatarcası** etkisi de vardır.',
          '**İsmail Gaspıralı**’nın sloganı: “**Dilde, fikirde, işte birlik**”.',
          'Amaç: **bütün Türk dünyası** tarafından anlaşılmak; “İstanbul’daki hamallardan **Çin’deki Türk devecilerine** kadar” herkes anlasın.'],
      q: 'İsmail Gaspıralı’nın Tercüman gazetesindeki sloganı nedir?', a: '“Dilde, fikirde, işte birlik”',
      h: 'Gaspıralı = Kırım. Sloganı D-F-İ: “Dil, Fikir, İş.” Tercüman = herkesin anlayacağı dil.' },
    { id: '6-modern', e: '☂️', t: 'Modern Türkçe ve motor kelimeler', p: 6,
      s: ['Modern Türkçenin başlangıcı: **Yeni Lisân makalesinin yayım tarihi** (1911).',
          'Bu başlık Türkiye Türkçesini ve **modern Türk diyalektlerini** kapsar.',
          '**Motor kelimeler** penceresinden bakınca Türk diyalektleri **ayrı diller değildir**.',
          '**tokuz / dokuz**, **ol- / bol-**, **dağ / tag / tav**, **ayak / azak / adak**: birbirimizi anlarız. Ama dağ “mountain” olamaz.',
          'Türk dili **kocaman bir şemsiye**dir; yalnız Türkiye Türkçesinden ibaret değildir.'],
      q: 'Modern Türkçenin başlangıcı olarak hangi olay kabul edilir?', a: 'Yeni Lisân makalesinin yayımı (1911)',
      h: 'tokuz → dokuz, tag → dağ: aynı motor, farklı kaporta. Türk dili = şemsiye.' },
  ],
  timeline: [
    [1040, '1040-1200', 'Oğuzlar Anadolu’da Arapça ve Farsça kullandı'],
    [1250, '13. yüzyıl', 'Moğol istilası; Orta Türkçe, Oğuz yazı dili'],
    [1453, '15. yüzyıl', 'İstanbul’un fethi: Osmanlı Türkçesi başlar'],
    [1460, '15. yüzyıl', 'Dede Korkut Hikâyeleri (Akkoyunlu dönemi)'],
    [1883, '22 Nisan 1883', 'Tercüman gazetesi (Gaspıralı, Bahçesaray)'],
    [1911, '8 Nisan 1911', 'Yeni Lisân makalesi: Modern Türkçe başlar'],
  ],
  pairs: [
    ['Ömer Seyfettin', 'Yeni Lisân'], ['Ziya Gökalp', '“Türkçeleşmiş Türkçedir”'], ['İsmail Gaspıralı', 'Tercüman gazetesi'],
    ['Çağatayca', 'Özbekçenin kaynağı'], ['Nevayî', 'Çağatayca'], ['Harezm Türkçesi', 'Doğu kolu'], ['Kıpçak Türkçesi', 'Kuzey kolu'],
    ['Eski Anadolu Türkçesi', 'Osmanlı ve Azeri Türkçesinin kaynağı'], ['Dede Korkut', 'Oğuz destansı hikâyeleri'],
  ],
};

export const rows = `
6|4|Orta Türkçe|Orta Türkçe dönemi hangi yüzyılları kapsar?|13-15. yüzyıllar|10-13. yüzyıllar|15-20. yüzyıllar|5-12. yüzyıllar|Orta Türkçe 13-15. yüzyıllardır.
6|4|Orta Türkçe|Orta Türkçe döneminde Anadolu’da hangi ağza dayalı yeni bir yazı dili oluşturulmuştur?|Oğuz ağzı|Kıpçak ağzı|Uygur ağzı|Karluk ağzı|Anadolu’da Oğuz ağzına dayalı yeni yazı dili oluşturulmuştur.
6|4|Orta Türkçe|Orta Türkçe döneminin başlangıcı kabul edilen olay hangisidir?|Moğol istilası|İstanbul’un fethi|Malazgirt Savaşı|Yeni Lisân makalesi|Moğol istilası dönemin başlangıcı kabul edilir.
6|4|Orta Türkçe|Anadolu’ya gelen Oğuzlar yaklaşık hangi yıllar arasında Arapça ve Farsçayı kullanmıştır?|1040-1200|1200-1400|732-1040|1453-1911|Oğuzlar yaklaşık 200 yıl (1040-1200) Arapça ve Farsça kullanmıştır.
6|4|Orta Türkçe|Oğuzların bir süre Arapça ve Farsça kullanmasının sebebi nedir?|Orta Asya’da kendilerine has bir yazı dilleri olmaması|Türkçeyi unutmaları|Moğolların yasaklaması|Bu dilleri daha kolay bulmaları|Kendilerine has yazı dilleri olmadığı için Arapça ve Farsça kullanmışlardır.
6|4|Orta Türkçe|13. yüzyıldan itibaren Türk yazı dili hangi iki kolda devam eder?|Batı Türkçesi ve Kuzey-Doğu Türkçesi|Güney ve Doğu Türkçesi|Oğuz ve Uygur Türkçesi|Köktürk ve Karahanlı Türkçesi|Anadolu’daki kol Batı, Orta Asya’daki kol Kuzey-Doğu Türkçesidir.
6|4|Yazı ve konuşma dili|“Dilin ağızlarından birinin ölçünlü dil olarak yazıda kullanılan biçimi” neyin tanımıdır?|Yazı dili|Konuşma dili|Lehçe|Ağız|GTS’ye göre bu yazı dilinin tanımıdır.
6|4|Yazı ve konuşma dili|“Günlük yaşayışta kullanılan, yazı dilinden az çok farklarla ayrılan dil” neyin tanımıdır?|Konuşma dili|Yazı dili|Ana dil|Ölçünlü dil|Bu konuşma dilinin (günlük dilin) tanımıdır.
6|4|Lehçe ölçütleri|“Türkiye Türkçesi, Harezm Türkçesi” adlandırmalarında hangi ölçüt kullanılmıştır?|Yer adları|Yön adları|Boy adları|Dil özellikleri|Türkiye ve Harezm yer adlarıdır.
6|4|Lehçe ölçütleri|“Batı Türkçesi, Kuzey-Doğu Türkçesi” adlandırmalarında hangi ölçüt kullanılmıştır?|Yön adları|Yer adları|Boy adları|Karışık kullanım|Batı ve Kuzey-Doğu yön adlarıdır.
6|4|Lehçe ölçütleri|“Oğuz Türkçesi, Kıpçak Türkçesi” adlandırmalarında hangi ölçüt kullanılmıştır?|Boy adları|Yön adları|Yer adları|Dil özellikleri|Oğuz ve Kıpçak boy adlarıdır.
6|4|Lehçe ölçütleri|“tav grubu, adak grubu” adlandırmalarında hangi ölçüt kullanılmıştır?|Dil özellikleri|Boy adları|Yer adları|Yön adları|tav ve adak kelimelerin ses özelliklerine dayanır.
6|4|Lehçe ölçütleri|“Oğuz-dağ grubu” hangi Türkçeyi ifade eder?|Türkiye Türkçesi|Türkmen Türkçesi|Kazak Türkçesi|Özbek Türkçesi|Oğuz-dağ grubu Türkiye Türkçesi, Oğuz-tağ grubu Türkmen Türkçesidir.
6|4|Batı Türkçesi|Batı Türkçesi hangi ağza dayanan yazı dilinin başlangıcıdır?|Oğuz ağzı|Kıpçak ağzı|Çağatay ağzı|Harezm ağzı|Batı Türkçesi 13. yüzyılda Oğuz ağzına dayanır.
6|4|Batı Türkçesi|Batı Türkçesinin 13-15. yüzyıllar arasında Anadolu’daki dönemine ne ad verilir?|Eski Anadolu Türkçesi|Osmanlı Türkçesi|Çağatayca|Kıpçakça|Bu döneme Eski Anadolu Türkçesi denir.
6|4|Batı Türkçesi|Eski Anadolu Türkçesi hangi iki Türkçenin kaynağıdır?|Osmanlı Türkçesi ve Azerbaycan Türkçesi|Özbek ve Kazak Türkçesi|Çağatayca ve Kıpçakça|Uygurca ve Karahanlıca|EAT hem Osmanlı hem Azerbaycan Türkçesinin kaynağıdır.
6|4|Batı Türkçesi|Batı Türkçesi kolu hangi yüzyıldan sonra Osmanlı Türkçesi olarak adlandırılır?|15. yüzyıl|13. yüzyıl|11. yüzyıl|19. yüzyıl|15. yüzyıldan itibaren bu kol Osmanlı Türkçesi olarak anılır.
6|4|Eski Anadolu Türkçesi|Aşağıdakilerden hangisi Eski Anadolu Türkçesinin yazarlarından biridir?|Yunus Emre|Bâkî|Nevayî|Ömer Seyfettin|Yunus Emre Eski Anadolu Türkçesi yazarları arasında sayılır.
6|4|Eski Anadolu Türkçesi|Aşağıdakilerden hangisi Eski Anadolu Türkçesi yazarları arasında yer almaz?|Evliya Çelebi|Gülşehrî|Âşık Paşa|Kadı Burhaneddin|Evliya Çelebi Osmanlı Türkçesinin temsilcisidir.
6|4|Dede Korkut|Dede Korkut Hikâyeleri hangi yüzyılda ve kimlerin egemenliği altında ortaya çıkmıştır?|XV. yüzyılda, Akkoyunlular|XIII. yüzyılda, Selçuklular|XI. yüzyılda, Karahanlılar|XVIII. yüzyılda, Osmanlılar|Hikâyeler XV. yüzyılda Akkoyunlu egemenliğindeki bölgede ortaya çıkmıştır.
6|4|Dede Korkut|Dede Korkut Hikâyeleri ne tür eserlerdir?|Destansı halk hikâyeleri|Manzum siyasetname|Sözlük|Dinî ilahiler|Akar’a göre bunlar destansı halk hikâyeleridir.
6|5|Batı Türkçesi|Aşağıdakilerden hangisi Batı Türkçesinin günümüzdeki temsilcilerinden biri değildir?|Özbek Türkçesi|Türkiye Türkçesi|Gagavuz Türkçesi|Türkmen Türkçesi|Batı Türkçesi temsilcileri: Türkiye, Azerbaycan, Türkmen, Gagavuz.
6|5|Kuzey-Doğu Türkçesi|Kuzey-Doğu Türkçesinin 13-15. yüzyıllardaki temsilcileri hangileridir?|Harezm Türkçesi ve Kıpçak Türkçesi|Osmanlı ve Çağatay Türkçesi|Uygur ve Köktürk Türkçesi|Azeri ve Türkmen Türkçesi|Bu kolun temsilcileri Harezm ve Kıpçak Türkçesidir.
6|5|Kuzey-Doğu Türkçesi|Kuzey-Doğu Türkçesinin doğu kolu hangisidir?|Harezm Türkçesi|Kıpçak Türkçesi|Çağatayca|Oğuzca|Doğu kolu Harezm, kuzey kolu Kıpçak Türkçesidir.
6|5|Kuzey-Doğu Türkçesi|Aşağıdakilerden hangisi Kuzey-Doğu Türkçesinin önemli eserlerinden biridir?|Nehcü’l-Ferâdîs|Kutadgu Bilig|Dede Korkut Hikâyeleri|Atebetü’l-Hakayık|Kısasu’l-Enbiya, Mukaddimetü’l-Edeb, Nehcü’l-Ferâdîs, Muînü’l-Mürîd, Hüsrev ü Şîrîn.
6|5|Yeni Türkçe|Yeni Türkçe dönemi hangi yüzyılları kapsar?|15-20. yüzyıllar|13-15. yüzyıllar|10-13. yüzyıllar|20. yüzyıldan itibaren|Yeni Türkçe 15-20. yüzyıllardır.
6|5|Yeni Türkçe|Yeni Türkçe döneminde Batı Türkçesinin temsilcisi hangisidir?|Osmanlı Türkçesi|Çağatayca|Harezm Türkçesi|Kıpçak Türkçesi|Batının temsilcisi Osmanlı, doğunun temsilcisi Çağataycadır.
6|5|Yeni Türkçe|Osmanlı Türkçesinin başlangıcı sayılan olay hangisidir?|İstanbul’un fethi|Moğol istilası|Tanzimat Fermanı|Yeni Lisân makalesi|Batı Türkçesi için İstanbul’un fethi (15. yy) başlangıçtır.
6|5|Yeni Türkçe|Osmanlı Türkçesinin sonlarına doğru söz varlığındaki yabancılaşma hangi hareketi doğurmuştur?|Yeni Lisan hareketi|Güneş-Dil Teorisi|Tanzimat edebiyatı|Divan edebiyatı|Yabancı unsurların artması Yeni Lisan hareketini doğurmuştur.
6|5|Osmanlı Türkçesi|Aşağıdakilerden hangisi Osmanlı Türkçesinin temsilcilerinden biridir?|Kâtip Çelebi|Nevayî|Gülşehrî|Hüseyin Baykara|Kâtip Çelebi Osmanlı Türkçesinin temsilcisidir.
6|5|Çağatayca|Çağatayca hangi isimle bütünleşmiş bir lehçedir?|Nevayî|Fuzulî|Yunus Emre|Gaspıralı|Çağatayca Nevayî ile bütünleşmiştir.
6|5|Çağatayca|Çağatayca modern Türkçede hangi lehçenin kaynağıdır?|Özbekçe|Türkmence|Azerice|Gagavuzca|Çağatayca Özbekçenin kaynağıdır.
6|5|Çağatayca|Aşağıdakilerden hangisi Çağatayca eser veren isimlerden biridir?|Bâbür Şah|Bâkî|Necati Bey|Şeyhî|Bâbür Şah Çağatayca eser vermiştir.
6|5|Modern Türkçe|Yeni Lisân makalesi hangi tarihte yayımlanmıştır?|8 Nisan 1911|22 Nisan 1883|29 Ekim 1923|1 Kasım 1928|Makale 8 Nisan 1911’de yayımlanmıştır.
6|5|Modern Türkçe|Yeni Lisân makalesi hangi dergide yayımlanmıştır?|Genç Kalemler|Servet-i Fünun|Tercüman|Türk Yurdu|Makale Genç Kalemler dergisinde imzasız yayımlanmıştır.
6|5|Modern Türkçe|İmzasız yayımlanan Yeni Lisân makalesinin yazarı kimdir?|Ömer Seyfettin|Ziya Gökalp|İsmail Gaspıralı|Tevfik Fikret|Yazının sahibi Ömer Seyfettin’dir.
6|5|Modern Türkçe|Yeni Lisân makalesi en genel anlamda neyin terk edilmesini savunur?|Arapça ve Farsça kuralların|Bütün Arapça ve Farsça kelimelerin|Arap alfabesinin|Osmanlı edebiyatının|Terk edilmesi istenen kelimeler değil, Türkçeye uymayan kurallardır.
6|5|Modern Türkçe|“Türkçeleşmiş Türkçedir.” deyişi kime aittir?|Ziya Gökalp|Ömer Seyfettin|İsmail Gaspıralı|Kâtip Çelebi|Akımın söz varlığı fikri Gökalp ile bu deyişe dönüşmüştür.
6|5|Gaspıralı|Tercüman gazetesinin ilk sayısı ne zaman ve nerede basılmıştır?|22 Nisan 1883, Bahçesaray|8 Nisan 1911, İstanbul|1883, Kazan|1911, Selanik|Tercüman 22 Nisan 1883’te Bahçesaray’da basılmıştır.
6|5|Gaspıralı|İsmail Gaspıralı’nın Tercüman gazetesindeki sloganı nedir?|Dilde, fikirde, işte birlik|Türkçeleşmiş Türkçedir|Ne mutlu Türk’üm diyene|Yurtta sulh, cihanda sulh|Gaspıralı’nın sloganı “Dilde, fikirde, işte birlik”tir.
6|5|Gaspıralı|Tercüman gazetesinin amacı nedir?|Bütün Türk dünyası tarafından anlaşılmak|Yalnız Kırım’da okunmak|Arapça yayın yapmak|Sadece aydınlara seslenmek|Gazete hamallardan Çin’deki Türk devecilerine kadar herkesin anlayacağı bir yayın olmayı hedefler.
6|6|Modern Türkçe|Modern Türkçenin başlangıcı hangi olayın tarihi kabul edilir?|Yeni Lisân makalesinin yayımı|Tercüman gazetesinin yayımı|İstanbul’un fethi|Moğol istilası|Modern Türkçenin başlangıcı Yeni Lisân makalesinin yayım tarihidir.
6|6|Motor kelimeler|Köktürkçedeki “tokuz” kelimesi Türkiye Türkçesinde hangi şekildedir?|Dokuz|Doksan|Toz|Tok|Köktürkçe ve Uygurcadaki tokuz, Türkiye’de dokuz biçimindedir.
6|6|Motor kelimeler|Ünitede “motor kelimeler” örnekleriyle varılan sonuç nedir?|Türk diyalektleri birbirinden farklı diller değildir|Türk lehçeleri ayrı dillerdir|Türkçe yalnızca Türkiye Türkçesidir|Lehçeler arasında hiç ortak kelime yoktur|Dağ, tag, tav olabilir ama mountain olamaz; Türk dili bir şemsiyedir.
`;
