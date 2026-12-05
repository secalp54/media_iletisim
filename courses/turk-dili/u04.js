// Ünite 4 · Türkçenin Dünya Dilleri Arasındaki Yeri. Kaynak: turk-dili/pdf/tdi101_unite4.pdf ("p" = PDF sayfası).
// Yapı tablosu (s. 4) ve Hint-Avrupa şeması (s. 5) PDF’de resim içindedir.

export const unit = {
  n: 4,
  title: 'Türkçenin Dünya Dilleri Arasındaki Yeri',
  short: 'Dil aileleri',
  color: '#3B5BA5',
  e: '🗺️',
  cards: [
    { id: '4-iki', e: '🗂️', t: 'Diller iki yönden sınıflanır', p: 4,
      s: ['Dünyadaki diller **yapı** ve **kaynak** bakımından sınıflandırılır.',
          '**Yapı** bakımından: dilin kelimeleri ve ekleri **nasıl kurduğu**na bakılır.',
          '**Kaynak** bakımından: dillerin **hangi ana dilden** geldiğine bakılır.',
          'Dilleri yapı bakımından **ilk kez sınıflayan** araştırmacı **Schlegel**’dir (PDF’de “Schgel” yazılmış).'],
      q: 'Dilleri yapı bakımından ilk kez sınıflayan araştırmacı kimdir?', a: 'Schlegel',
      h: 'Yapı = bina şekli, Kaynak = soy ağacı. Schlegel “şekil”le başlar → yapıyı o sınıfladı.' },
    { id: '4-tek', e: '1️⃣', t: 'Tek heceli (yalınlayan) diller', p: 4,
      s: ['Kelimeler **tek hecelidir**, çekim için kelime değişmez.',
          'Örnek diller: **Çince, Tibetçe, Vietnam dilleri, Baskça**.',
          'Diğer adı: **yalınlayan** diller.'],
      q: 'Çince ve Tibetçe yapı bakımından hangi gruba girer?', a: 'Tek heceli (yalınlayan) diller',
      h: 'Çin-Tibet-Vietnam-Bask → “Çay Tek, Very Bask”: tek heceli, yalın.' },
    { id: '4-bukumlu', e: '🔄', t: 'Bükümlü (çekimli, tasrifli) diller', p: 4,
      s: ['Kelimenin **kökü bükülerek** (içi değişerek) yeni kelimeler yapılır.',
          'Örnek diller: **Arapça, Rusça**.',
          'Örnek: **ketebe – kitâb – mekteb – mektûb – kâtib** (hepsi k-t-b kökünden).',
          'Diğer adları: **çekimli, tasrifli** diller.'],
      q: 'Arapça yapı bakımından hangi gruba girer?', a: 'Bükümlü (çekimli, tasrifli) diller',
      h: 'K-T-B iskeleti bükülür: kitap, mektep, kâtip. Bükümlü = “Kökü büken”. Arap + Rus.' },
    { id: '4-eklemeli', e: '🧱', t: 'Eklemeli (bağlantılı, bitişken) diller', p: 4,
      s: ['Kök **değişmez**, sonuna **ekler eklenir**.',
          'Örnek diller: **Türkçe, Korece, Moğolca, Japonca, Fince, Lapça**.',
          'Örnek: **taş+lık+lar+da+ki**',
          'Diğer adları: **bağlantılı, bitişken** diller.'],
      q: 'Türkçe yapı bakımından hangi gruba girer?', a: 'Eklemeli (bağlantılı, bitişken) diller',
      h: 'Lego gibi: kök sabit, ekler takılır. taş+lık+lar+da+ki = 5 parçalı Lego.' },
    { id: '4-mumteziç', e: '🪶', t: 'Mümteziç terkibi diller', p: 4,
      s: ['Yapı bakımından **dördüncü** grup: **mümteziç terkibi** diller.',
          'Örnek: **Kızılderili dili**.',
          'Yapı gruplarının sırası: **tek heceli, bükümlü, eklemeli, mümteziç terkibi**.'],
      q: 'Kızılderili dili yapı bakımından hangi gruba girer?', a: 'Mümteziç terkibi diller',
      h: 'Dört yapı → “Tekir Büyük Ekmeği Mümkünse yer.” (Tek, Bükümlü, Eklemeli, Mümteziç)' },
    { id: '4-anadil', e: '👩‍👧', t: '“Ana dil” mi, “ana dili” mi?', p: 4,
      s: ['Birden fazla dilin **bir ana dile** dayandığı görüşü, kaynak bakımından sınıflandırmayı doğurmuştur.',
          '**Ana dil:** Zamanla farklılaşmış dillerin **ortak kaynağı** kabul edilen dil.',
          '**Ana dili:** Çocuğun **ailesinden veya topluluğundan** edindiği dil.',
          'İki tanım da **GTS**’den alınmıştır.'],
      q: 'Çocuğun ailesinden ya da topluluğundan edindiği dile ne denir?', a: 'Ana dili',
      h: '“Ana dilİ” → İ = İnsan, çocuğun dili. “Ana dil” → dillerin annesi, kaynak.' },
    { id: '4-hintavrupa', e: '🌐', t: 'Hint-Avrupa dilleri', p: 5,
      s: ['**Avrupa kolu → Latin dilleri:** İtalyanca, İspanyolca, Fransızca, Romen dilleri.',
          '**Avrupa kolu → Germen dilleri:** Almanca, İngilizce, Flemenkçe.',
          '**Avrupa kolu → Slav dilleri:** Rusça, Sırpça, Çekçe, Lehçe, Hırvatça.',
          '**Hint kolu:** Hintçe, Farsça, Ermenice, Urduca.'],
      q: 'İngilizce Hint-Avrupa dillerinin hangi koluna girer?', a: 'Avrupa kolu, Germen dilleri',
      h: 'Germen = A-İ-F: “Almanya İngiltere’ye Futbol”. Hint kolu = “Hint Fili Ermeni Usulü” (Hintçe, Farsça, Ermenice, Urduca).' },
    { id: '4-sanskrit', e: '🕉️', t: 'Sanskritçe ve Anadolu’ya geliş', p: 5,
      s: ['Hint-Avrupa dilleri arasındaki **bağlantıyı sağlayan** dil **Sanskritçe**dir.',
          'Hint-Avrupa dillerinin ulaşma tarihleri: **Orta Anadolu MÖ 2000**, **Kuzey Hindistan MÖ 1700**, **İran MÖ 1500**.',
          'Bu tarihlerden önce Anadolu ve Mezopotamya’da **eklemeli dil** konuşan kavimler vardı:',
          '**Orta Anadolu’da Hattiler**, **Doğu Anadolu’da Urartular**, **Mezopotamya’da Sümerler**.'],
      q: 'Hint-Avrupa dilleri arasındaki bağlantıyı sağlayan dil hangisidir?', a: 'Sanskritçe',
      h: 'Tarihler 2000 → 1700 → 1500: Anadolu, Hindistan, İran (A-H-İ: “Ahi”). Eklemeli eski kavimler: Hatti-Urartu-Sümer → “HUS”.' },
    { id: '4-uralaltay', e: '🏔️', t: 'Ural-Altay dilleri', p: 5,
      s: ['**Ural kolu:** Fince, Macarca, Estonca.',
          '**Altay kolu:** Türkçe, Moğolca, Mançu dili, Tunguz dili, Japonca, Korece.',
          '**Türkçe**, Ural-Altay dillerinin **Altay kolundadır**.'],
      q: 'Türkçe Ural-Altay dillerinin hangi kolundadır?', a: 'Altay kolu',
      h: 'Ural = F-M-E → “Fener Maçı Eğlenceli”. Altay = Türk, Moğol, Mançu, Tunguz + Japon, Kore.' },
    { id: '4-strahlenberg', e: '🔭', t: 'Ural-Altay’ı kim keşfetti?', p: 6,
      s: ['Ural-Altay dillerine **ilk dikkat çeken** araştırmacı **Strahlenberg**’dir.',
          '**Castrén** ve **Ramstedt** ile bu grup **bilimsel bir hüviyet** kazanmıştır.',
          'Bu gruba günümüzde daha çok **Altay dilleri** denir.',
          '**Wiedemann**, **1838**’de bu grubu “**Çud Halkları**” diye adlandırmış ve Hint-Avrupa dilleriyle arasındaki **on dört temel farka** dikkat çekmiştir.'],
      q: 'Ural-Altay dillerine ilk dikkat çeken araştırmacı kimdir?', a: 'Strahlenberg',
      h: 'S-C-R-W sırası: Strahlenberg ilk, Castrén + Ramstedt bilimsel, Wiedemann 1838 “14 fark”.' },
    { id: '4-farklar', e: '📋', t: 'Wiedemann’ın farkları (Altay dilleri)', p: 6,
      s: ['**Gramatik cinsiyet yoktur.**',
          '**Çekim eklerle** yapılır; **fiil şekilleri zengindir**.',
          '**Artikel** (tanımlık) yoktur; **ön ek yerine son ek** kullanılır.',
          '**Sayı sözlerinden sonra çokluk eki kullanılmaz** (iki kalem, “iki kalemler” değil).',
          '**Soru eki** vardır (mı, mi).'],
      q: 'Wiedemann’a göre Altay dillerinde hangisi yoktur?', a: 'Gramatik cinsiyet ve artikel',
      h: 'Türkçede “o” hem kadın hem erkek → cinsiyet yok. “the/der/die” yok → artikel yok. “İki elmalar” denmez.' },
    { id: '4-kriter', e: '⚖️', t: 'Diller neye göre aynı gruba girer?', p: 6,
      s: ['Aynı gruptaki dillerde **ortaklıklar** olmalıdır: **ses denklikleri**, **biçim benzerlikleri**, **söz dizimi yapıları**.',
          '**Söz varlığı** da önemlidir ama **hiçbir zaman tek kriter değildir**.',
          'Örnek: Türkiye Türkçesinde **Arapça ve Farsça** kelime çoktur; ama **hiçbir araştırmacı** Türkçeyi bu dillerle aynı gruba koymaz.'],
      q: 'Türkçede çok Arapça ve Farsça kelime olmasına rağmen bu dillerle aynı gruba konmamasının sebebi nedir?', a: 'Söz varlığı tek kriter değildir; ses, biçim ve söz dizimi ortaklığı gerekir',
      h: 'Komşudan ödünç aldığın tabak seni onun akrabası yapmaz. Kelime ödünç, yapı soydan.' },
    { id: '4-diger', e: '🌍', t: 'Diğer dil aileleri', p: 6,
      s: ['**Hami-Sami dilleri:** Arapça, İbranice, Akarca, Akadça.',
          '**Çin-Tibet dilleri:** Çince, Tibetçe.',
          '**Bantu dilleri:** Afrika’daki diller.'],
      q: 'Arapça ve İbranice hangi dil ailesindedir?', a: 'Hami-Sami dilleri',
      h: 'Hami-Sami = “Ali İle Ahmet Akşam” (Arapça, İbranice, Akarca, Akadça). Bantu = Afrika.' },
    { id: '4-nostratik', e: '🏠', t: 'Büyük aile teorisi 1: Nostratik', p: 7,
      s: ['**Kurucusu İliç Vladislav**’tır; terimi **ilk kullanan Holger Pedersen**’dir.',
          'Nostratik kelimesi “**bizim ülkenin insanları**” anlamındaki **nostrates**’ten türemiştir.',
          'Bu aileye dâhil olduğu düşünülen diller: **Hint-Avrupa, Ural, Altay, Hami-Sami, Kartvel, Dravid**.'],
      q: 'Nostratik terimini ilk kullanan kişi kimdir?', a: 'Holger Pedersen',
      h: 'Nostra = “bizim” (Latince). Kurucu İliç, ismi koyan Pedersen. 6 dil: “HUA-HKD” → “Hua! Hakkı Kaptı Dondurmayı.”' },
    { id: '4-avrasyatik', e: '🧭', t: 'Büyük aile teorisi 2: Avrasyatik', p: 7,
      s: ['**Kurucusu Greenberg**’dür.',
          'Bu aileye dâhil olduğu düşünülen diller: **Hint-Avrupa, Ural, Altay, Çukça, Eskimo-Aleut, Kore-Japon-Aynu, Gilyak**.'],
      q: 'Avrasyatik büyük aile teorisinin kurucusu kimdir?', a: 'Greenberg',
      h: 'Avrasya = Green (yeşil) kıta → Greenberg. Eskimo ve Çukça burada, kuzeyin dilleri.' },
    { id: '4-ortak', e: '🤝', t: 'İki teoride de olan üç grup', p: 7,
      s: ['İki büyük aile teorisinde de bulunan üç grup: **Hint-Avrupa, Ural ve Altay** dilleri.',
          'Sebep: bu dil gruplarının **geniş konuşur kitleleri** vardır.',
          'Türkçenin **tarihi de çok eskilere** dayanır.',
          'Türkçe, tarihî ve modern lehçeleri, geniş coğrafyası ve çok konuşuruyla **bir ve bütün Türk dili** olarak ele alınmalıdır.'],
      q: 'Nostratik ve Avrasyatik teorilerin ikisinde de bulunan üç grup hangisidir?', a: 'Hint-Avrupa, Ural ve Altay',
      h: 'HUA ikisinde de var: “Hua! İki teoride de ben varım.”' },
  ],
  timeline: [
    [-2000, 'MÖ 2000', 'Hint-Avrupa dilleri Orta Anadolu’ya ulaştı'],
    [-1700, 'MÖ 1700', 'Hint-Avrupa dilleri Kuzey Hindistan’a ulaştı'],
    [-1500, 'MÖ 1500', 'Hint-Avrupa dilleri İran’a ulaştı'],
    [1838, '1838', 'Wiedemann: “Çud Halkları” ve 14 fark'],
  ],
  pairs: [
    ['Eklemeli', 'Türkçe, Japonca, Fince'], ['Bükümlü', 'Arapça, Rusça'], ['Tek heceli', 'Çince, Tibetçe'],
    ['Mümteziç terkibi', 'Kızılderili dili'], ['Strahlenberg', 'Ural-Altay’a ilk dikkat'], ['Greenberg', 'Avrasyatik'],
    ['Holger Pedersen', 'Nostratik terimi'], ['Sanskritçe', 'Hint-Avrupa bağlantısı'], ['Wiedemann', 'Çud Halkları (1838)'],
    ['Bantu', 'Afrika dilleri'],
  ],
};

export const rows = `
4|4|Sınıflandırma|Dünyadaki diller hangi iki bakımdan sınıflandırılır?|Kaynak ve yapı|Ses ve anlam|Yazı ve konuşma|Eski ve yeni|Diller kaynak ve yapı bakımından sınıflandırılmıştır.
4|4|Sınıflandırma|Dilleri yapıları bakımından ilk kez sınıflayan araştırmacı kimdir?|Schlegel|Strahlenberg|Greenberg|Wiedemann|Ünitede ilk yapı sınıflamasının Schlegel’e (Schgel) ait olduğu söylenir.
4|4|Yapı|Türkçe yapı bakımından hangi dil grubundadır?|Eklemeli diller|Bükümlü diller|Tek heceli diller|Mümteziç terkibi diller|Türkçe eklemeli (bağlantılı, bitişken) bir dildir.
4|4|Yapı|Eklemeli dillerin diğer adları hangileridir?|Bağlantılı, bitişken|Çekimli, tasrifli|Yalınlayan|Mümteziç|Eklemeli diller bağlantılı veya bitişken diller olarak da anılır.
4|4|Yapı|Bükümlü dillerin diğer adları hangileridir?|Çekimli, tasrifli|Bağlantılı, bitişken|Yalınlayan|Sözlü|Bükümlü diller çekimli ve tasrifli diller olarak da anılır.
4|4|Yapı|Tek heceli dillerin diğer adı nedir?|Yalınlayan diller|Bitişken diller|Tasrifli diller|Bükümlü diller|Tek heceli diller yalınlayan diller olarak da adlandırılır.
4|4|Yapı|Aşağıdakilerden hangisi tek heceli dillerdendir?|Çince|Türkçe|Arapça|Fince|Tabloda tek heceli diller: Çince, Tibetçe, Vietnam dilleri, Baskça.
4|4|Yapı|Arapça ve Rusça yapı bakımından hangi gruptadır?|Bükümlü diller|Eklemeli diller|Tek heceli diller|Mümteziç terkibi diller|Tabloda bükümlü dillere Arapça ve Rusça örnek verilir.
4|4|Yapı|“ketebe, kitâb, mekteb, mektûb, kâtib” örneği hangi dil yapısını gösterir?|Bükümlü diller|Eklemeli diller|Tek heceli diller|Mümteziç terkibi diller|Kökün içi değişerek kelime türetilir; bu bükümlü yapıdır.
4|4|Yapı|“taş+lık+lar+da+ki” örneği hangi dil yapısını gösterir?|Eklemeli diller|Bükümlü diller|Tek heceli diller|Mümteziç terkibi diller|Kök değişmeden ekler eklenir; bu eklemeli yapıdır.
4|4|Yapı|Kızılderili dili yapı bakımından hangi gruptadır?|Mümteziç terkibi diller|Eklemeli diller|Bükümlü diller|Tek heceli diller|Tabloda mümteziç terkibi dillere Kızılderili dili örnek verilir.
4|4|Yapı|Aşağıdakilerden hangisi eklemeli dillerden biri değildir?|Rusça|Korece|Moğolca|Japonca|Rusça bükümlüdür; Korece, Moğolca, Japonca eklemelidir.
4|4|Kaynak|“Zaman içinde farklılaşmış dillerin ortak kaynağı kabul edilen dil” tanımı neyi açıklar?|Ana dil|Ana dili|Lehçe|Ağız|GTS’ye göre bu tanım ana dile aittir.
4|4|Kaynak|“Çocuğun ailesinden veya içinde yaşadığı topluluktan edindiği dil” tanımı neyi açıklar?|Ana dili|Ana dil|Yazı dili|Lehçe|GTS’ye göre bu tanım ana diline aittir.
4|5|Hint-Avrupa|Hint-Avrupa dilleri arasındaki bağlantıyı sağlayan dil hangisidir?|Sanskritçe|Latince|Farsça|Sümerce|Bağlantıyı sağlayan dil Sanskritçedir.
4|5|Hint-Avrupa|Hint-Avrupa dillerinin Orta Anadolu’ya ulaşması hangi tarihe kabul edilir?|MÖ 2000|MÖ 1700|MÖ 1500|MÖ 4000|Orta Anadolu MÖ 2000, Kuzey Hindistan MÖ 1700, İran MÖ 1500.
4|5|Hint-Avrupa|Hint-Avrupa dillerinin İran’a ulaşması hangi tarihe kabul edilir?|MÖ 1500|MÖ 2000|MÖ 1700|MÖ 9000|İran’a ulaşma MÖ 1500 kabul edilir.
4|5|Hint-Avrupa|Hint-Avrupa dilleri gelmeden önce Orta Anadolu’da eklemeli dil konuşan kavim hangisidir?|Hattiler|Urartular|Sümerler|Hititler|Orta Anadolu’da Hattiler, Doğu Anadolu’da Urartular, Mezopotamya’da Sümerler vardı.
4|5|Hint-Avrupa|Hint-Avrupa dilleri gelmeden önce Mezopotamya’da eklemeli dil konuşan kavim hangisidir?|Sümerler|Hattiler|Urartular|Persler|Mezopotamya’da Sümerler eklemeli dil yapısındaydı.
4|5|Hint-Avrupa|İngilizce Hint-Avrupa dillerinin hangi grubundadır?|Germen dilleri|Latin dilleri|Slav dilleri|Hint kolu|Germen dilleri: Almanca, İngilizce, Flemenkçe.
4|5|Hint-Avrupa|Aşağıdakilerden hangisi Slav dillerindendir?|Lehçe|İspanyolca|Flemenkçe|Farsça|Slav dilleri: Rusça, Sırpça, Çekçe, Lehçe, Hırvatça.
4|5|Hint-Avrupa|Farsça Hint-Avrupa dillerinin hangi kolundadır?|Hint kolu|Avrupa kolu - Latin dilleri|Avrupa kolu - Germen dilleri|Avrupa kolu - Slav dilleri|Hint kolu: Hintçe, Farsça, Ermenice, Urduca.
4|5|Hint-Avrupa|İtalyanca, İspanyolca ve Fransızca hangi gruptadır?|Latin dilleri|Germen dilleri|Slav dilleri|Ural dilleri|Bunlar Avrupa kolunun Latin dilleridir.
4|5|Ural-Altay|Aşağıdakilerden hangisi Ural-Altay dillerinin Ural kolundadır?|Macarca|Moğolca|Korece|Mançu dili|Ural kolu: Fince, Macarca, Estonca.
4|5|Ural-Altay|Türkçe Ural-Altay dillerinin hangi kolundadır?|Altay kolu|Ural kolu|Hint kolu|Avrupa kolu|Türkçe Altay kolundadır.
4|5|Ural-Altay|Aşağıdakilerden hangisi Altay kolunda yer almaz?|Estonca|Moğolca|Tunguz dili|Japonca|Estonca Ural kolundadır.
4|6|Ural-Altay|Ural-Altay dillerine ilk dikkat çeken araştırmacı kimdir?|Strahlenberg|Wiedemann|Greenberg|Pedersen|İlk dikkat çeken Strahlenberg’dir.
4|6|Ural-Altay|Ural-Altay grubuna bilimsel bir hüviyet kazandıran araştırmacılar kimlerdir?|Castrén ve Ramstedt|Greenberg ve Pedersen|Schlegel ve Wundt|Aksan ve Ergin|Grup, Castrén ve Ramstedt ile bilimsel hüviyet kazanmıştır.
4|6|Ural-Altay|Ural-Altay dillerine günümüzde daha çok hangi ad verilir?|Altay dilleri|Ural dilleri|Çud dilleri|Turan dilleri|Bu gruba günümüzde daha çok Altay dilleri denir.
4|6|Ural-Altay|Wiedemann 1838’de bu dil grubunu nasıl adlandırmıştır?|Çud Halkları|Turan Halkları|Altay Kavimleri|Nostratik Aile|Wiedemann grubu Çud Halkları diye nitelemiştir.
4|6|Ural-Altay|Wiedemann, bu diller ile Hint-Avrupa dilleri arasında kaç temel farka dikkat çekmiştir?|On dört|Yedi|Üç|Yirmi|Wiedemann on dört temel fark belirtmiştir.
4|6|Ural-Altay|Wiedemann’a göre aşağıdakilerden hangisi bu dillerin özelliği değildir?|Ön ek kullanılması|Gramatik cinsiyetin olmaması|Çekimin eklerle yapılması|Soru ekinin bulunması|Bu dillerde ön ek yerine son ek kullanılır.
4|6|Ural-Altay|“İki kalem” denip “iki kalemler” denmemesi Wiedemann’ın hangi maddesine örnektir?|Sayı sözlerinden sonra çokluk eki kullanılmaz|Artikel yoktur|Fiil şekilleri zengindir|Soru eki vardır|Sayı sözlerinden sonra çokluk eki kullanılmaz.
4|6|Sınıflandırma|Dillerin aynı gruba konmasında söz varlığı için ünite ne söyler?|Önemlidir ama hiçbir zaman tek kriter değildir|Tek kriterdir|Hiç önemli değildir|Sadece Türkçe için kriterdir|Ses denklikleri, biçim benzerlikleri ve söz dizimi de gerekir.
4|6|Sınıflandırma|Türkçede çok Arapça ve Farsça kelime olmasına rağmen hangi sonuç doğrudur?|Hiçbir araştırmacı Türkçeyi bu dillerle aynı gruba koymaz|Türkçe Hami-Sami dillerine girer|Türkçe Hint-Avrupa dillerine girer|Türkçe bükümlü bir dildir|Söz varlığı tek kriter olmadığı için Türkçe bu dillerle aynı grupta değildir.
4|6|Diğer aileler|Arapça, İbranice, Akarca ve Akadça hangi dil ailesindedir?|Hami-Sami dilleri|Çin-Tibet dilleri|Bantu dilleri|Ural-Altay dilleri|Bunlar Hami-Sami dilleridir.
4|6|Diğer aileler|Bantu dilleri nerede konuşulan dillerdir?|Afrika|Asya|Avrupa|Amerika|Bantu dilleri Afrika’daki dillerdir.
4|7|Büyük aile|Nostratik teorinin kurucusu kimdir?|İliç Vladislav|Holger Pedersen|Greenberg|Strahlenberg|Kurucusu İliç Vladislav, terimi ilk kullanan Holger Pedersen’dir.
4|7|Büyük aile|“Nostratik” terimini ilk kullanan kişi kimdir?|Holger Pedersen|İliç Vladislav|Greenberg|Ramstedt|Terimi ilk kullanan Holger Pedersen’dir.
4|7|Büyük aile|“Nostratik” kelimesi hangi anlamdaki kelimeden türemiştir?|Bizim ülkenin insanları|Büyük aile|Eski dil|Doğu halkları|Nostrates bizim ülkenin insanları demektir.
4|7|Büyük aile|Aşağıdakilerden hangisi Nostratik aileye dâhil edilen dillerden değildir?|Eskimo-Aleut|Kartvel|Dravid|Hami-Sami|Eskimo-Aleut Avrasyatik ailededir.
4|7|Büyük aile|Avrasyatik büyük aile teorisinin kurucusu kimdir?|Greenberg|Pedersen|Wiedemann|Castrén|Avrasyatik teorinin kurucusu Greenberg’dür.
4|7|Büyük aile|Her iki büyük aile teorisinde de yer alan üç grup hangisidir?|Hint-Avrupa, Ural ve Altay|Hami-Sami, Kartvel, Dravid|Çukça, Gilyak, Aynu|Bantu, Çin-Tibet, Ural|Hint-Avrupa, Ural ve Altay geniş konuşur kitleleri nedeniyle iki teoride de vardır.
4|7|Büyük aile|Ünitenin sonucuna göre Türkçe nasıl ele alınmalıdır?|Tarihî ve modern lehçeleriyle bir ve bütün Türk dili olarak|Yalnızca Türkiye Türkçesi olarak|Arapçanın bir kolu olarak|Sadece yazı dili olarak|Türkçe geniş coğrafyası ve konuşur sayısıyla bir bütün olarak ele alınmalıdır.
`;
