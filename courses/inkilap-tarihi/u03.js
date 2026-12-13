// Ünite 3 · Osmanlı Devleti’nde Islahat Hareketleri. Kaynak: inkilap-tarihi/pdf/ati101_unite3.pdf ("p" = PDF sayfası).

export const unit = {
  n: 3,
  title: 'Osmanlı’da Islahat Hareketleri',
  short: 'Islahatlar',
  color: '#2E5E6B',
  e: '🔧',
  cards: [
    { id: '3-neden', e: '❓', t: 'Islahatlar neden başarısız oldu?', p: 4,
      s: ['Dönüm noktası **1683 Viyana** yenilgisidir. Sonra Avrupa, Osmanlı’ya karşı **Kutsal İttifak**’ı kurdu.',
          'Osmanlı kendini düzeltmek için ıslahatlar yaptı. Ama iki sebeple başaramadı.',
          'Birinci sebep: Islahatları yapan **bilinçli bir kadro yoktu**. Her şey tek kişinin çabasıydı. O kişi gidince ıslahat da durdu.',
          'İkinci sebep: Başarının **Kanuni dönemine geri dönmekle** geleceği sanıldı.',
          'Ama Avrupa artık değişmişti. Orduları **profesyonel** olmuştu.'],
      q: 'Tanzimat öncesi ıslahatların başarısız olmasının iki nedeni nedir?', a: 'Bilinçli kadro olmaması (bireysel çaba) ve Kanuni devrine dönme düşüncesi',
      h: 'Tek kişilik orkestra: şef gidince müzik susar. Bir de dikiz aynasıyla ileri gidilmez (Kanuni özlemi).' },
    { id: '3-lale', e: '🌷', t: 'Lale Devri (III. Ahmet)', p: 4,
      s: ['Lale Devri, **III. Ahmet** ve Sadrazam **Nevşehirli Damat İbrahim Paşa** dönemidir.',
          'Batı tarzındaki **ilk ıslahatlar** bu dönemde yapıldı. Bazıları buna **Türk Rönesansı** der.',
          '**Yirmisekiz Çelebi Mehmet**, ilk elçi olarak Paris’e gönderildi.',
          '**1727**’de **İbrahim Müteferrika** ve Sait Efendi ilk matbaayı kurdu.',
          'Çeviri için **Tercüme Cemiyeti** kuruldu. Yalova’da kâğıt fabrikası ve **itfaiye** de kuruldu.'],
      q: 'İstanbul’da ilk matbaa hangi yıl kim tarafından kuruldu?', a: '1727’de Sait Efendi ve İbrahim Müteferrika',
      h: 'Lale = Laleli bahçe, Matbaa (1727), Elçi (Yirmisekiz Çelebi), İtfaiye. “LMEİ.”' },
    { id: '3-mahmut1', e: '💣', t: 'I. Mahmut, III. Mustafa, I. Abdülhamit', p: 5,
      s: ['Bu dönemde Avrupa’dan gelen bazı kişiler devlet hizmetine alındı.',
          'Fransız **Comte de Bonneval** Müslüman oldu ve **Humbaracı Ahmet Paşa** adını aldı. Humbaracı Ocağı’nı kurdu.',
          '**1731**’de ordunun mühendis ihtiyacı için **Hendesehane** açıldı.',
          '1773’te **Baron de Tott**’un yardımıyla bir deniz mühendislik okulu açıldı. Adı **Mühendishane-i Bahri Hümayun**.',
          '**1774**’te **Sürat Topçuları** kuruldu.',
          'Ama bu çabalar da **tek kişilere** bağlı kaldı. Bu yüzden başarı sınırlı oldu.'],
      q: 'Humbaracı Ocağı’nı kim kurdu?', a: 'Comte de Bonneval (Humbaracı Ahmet Paşa)',
      h: 'Humbara = el bombası. Bonneval “bomba gibi” geldi. Bahri = deniz (de Tott).' },
    { id: '3-selim', e: '🎖️', t: 'III. Selim ve Nizam-ı Cedit', p: 5,
      s: ['**III. Selim** döneminde ıslahat artık bir **devlet politikası** oldu.',
          'III. Selim bir danışma meclisi kurdu: **Meşveret Meclisi**.',
          'Devlet adamlarından ne yapılması gerektiğini anlatan raporlar istedi. Bu raporlara **layiha** denir.',
          'Yeniçerilerin yanında Avrupa tarzı yeni bir ordu kurdu. Adı **Nizam-ı Cedit**, yani Yeni Düzen.',
          'Bu ordunun parası için yeni bir hazine kurdu: **İrad-ı Cedid**.'],
      x: ['Nizam-ı Cedit = **Yeni Düzen**. Avrupa tarzı ordu.',
          'İrad-ı Cedid = bu ordunun masrafları için **yeni hazine**.'],
      q: 'III. Selim’in yeni ordusu ve hazinesinin adları nedir?', a: 'Nizam-ı Cedit ordusu ve İrad-ı Cedid hazinesi',
      h: 'Cedit = yeni. Nizam-ı Cedit = yeni düzen, İrad-ı Cedid = yeni gelir. Berri = kara, Bahri = deniz.' },
    { id: '3-selim2', e: '🏰', t: 'III. Selim’in diğer yenilikleri', p: 5,
      s: ['Yeni ordunun subayları için **1795**’te bir okul açıldı. Adı **Mühendishane-i Berri Hümayun**.',
          'Bu okul kara mühendislik okuluydu. Berri, kara demektir.',
          '**Paris, Londra ve Viyana**’da **daimi elçilikler** açıldı.',
          'Valilerin görev süresine kural getirildi. Valiler **3-5 yıl** görevde kalacaktı.'],
      q: 'III. Selim döneminde hangi başkentlerde daimi elçilik açıldı?', a: 'Paris, Londra ve Viyana',
      h: 'Berri = kara okulu (1795). Üç başkentte elçi: Paris, Londra, Viyana.' },
    { id: '3-kabakci', e: '🔥', t: 'Kabakçı Mustafa İsyanı', p: 5,
      s: ['Yeniliklere karşı olanlar şöyle diyordu: **“Moskof olurum, Nizam-ı Cedit olmam!”**',
          '**Kabakçı Mustafa** bir isyan başlattı. Şeyhülislam **Ataullah Efendi** de isyanı destekleyen bir fetva verdi.',
          '**1807**’de III. Selim tahttan indirildi. Yerine **IV. Mustafa** geçti.',
          'Rusçuk Ayanı **Alemdar Mustafa Paşa**, III. Selim’i tahta geri getirmek istedi.',
          'Bunun üzerine yeniçeriler **III. Selim’i öldürdü**.',
          'Sonunda Alemdar’ın yardımıyla **II. Mahmut** padişah oldu.'],
      q: 'III. Selim’i tahttan indiren isyan hangisidir?', a: 'Kabakçı Mustafa İsyanı (1807)',
      h: 'Kabak (Kabakçı) başa patladı: Selim gitti, Mustafa geldi, Mahmut kaldı.' },
    { id: '3-mahmut2', e: '🪖', t: 'II. Mahmut ve Vaka-i Hayriye', p: 6,
      s: ['II. Mahmut, amcası III. Selim’in yanında yetişti. Önce **Sekban-ı Cedid** adlı bir ordu kurdu.',
          'Yeniçeriler isyan etti ve **Alemdar Mustafa Paşa**’yı öldürdü.',
          'Yeniçeriler **Mora İsyanı**’nda Yunanlılara bile yenildi. II. Mahmut onları kaldırmaya hazırlandı.',
          '**1826**’da yeniçeri kışlaları topa tutuldu. Bu olaya **Vak‘a-i Hayriye**, yani Hayırlı Olay denir.',
          'Yeniçerilerin yerine yeni bir ordu kuruldu: **Asakir-i Mansure-i Muhammediye**.'],
      x: ['Vak‘a-i Hayriye = **Hayırlı Olay** (1826).',
          'Kaldırılan: **Yeniçeri Ocağı**. Yerine gelen: **Asakir-i Mansure-i Muhammediye**.'],
      q: 'Yeniçeri Ocağı’nın kaldırılmasına ne ad verilir?', a: 'Vak‘a-i Hayriye (1826)',
      h: 'Hayriye = hayırlı. Yeniçeri bitti, Mansure (muzaffer) ordu geldi.' },
    { id: '3-mahmut2egitim', e: '🏫', t: 'II. Mahmut’un eğitim yenilikleri', p: 6,
      s: ['II. Mahmut **ilk kez Avrupa’ya öğrenci** gönderdi.',
          'Yeni okullar açtı. 1827’de **Askerî Tıbbiye**, 1834’te **Harbiye**.',
          '1826’da bir bando okulu da açıldı: **Muzika-i Hümayun**.',
          '**İlköğretim zorunlu** oldu. Önce sadece İstanbul’da uygulandı.',
          'Ortaokul düzeyinde yeni okullar açıldı. Bunlara **Rüştiye** denir.'],
      q: 'II. Mahmut döneminde Harbiye hangi yıl açıldı?', a: '1834',
      h: 'Tıbbiye 27, Harbiye 34. İlk kez Avrupa’ya öğrenci.' },
    { id: '3-mahmut2toplum', e: '🎩', t: 'II. Mahmut’un toplum yenilikleri', p: 6,
      s: ['**1831**’de ilk resmi gazete çıktı. Adı **Takvim-i Vekayi**.',
          'Salgın hastalıklara karşı ilk **karantina** uygulandı.',
          'Kıyafet değişti. Erkekler **fes ve pantolon** giymeye başladı.',
          'Padişahın **resmi** devlet dairelerine asıldı.'],
      q: 'İlk resmi gazete hangisidir ve ne zaman çıktı?', a: 'Takvim-i Vekayi, 1831',
      h: 'Takvim = gazete. 1831. “Mahmut’un takvimi 31 gün”.' },
    { id: '3-mahmut2idare', e: '🏛️', t: 'II. Mahmut’un idari yenilikleri', p: 6,
      s: ['Eskiden devlet işleri tek bir kurulda, **Divan**’da görüşülürdü.',
          'II. Mahmut her iş için ayrı bir **uzman meclis** kurdu. Örneğin askerlik işleri için **Askerî Şura**.',
          'Adalet işleri için **Meclis-i Vâlâ-yı Ahkâm-ı Adliyye** kuruldu. Hükümet işleri için de **Bâb-ı Âli Şurası**.',
          'Görevler bakanlıklar arasında paylaştırıldı. O dönemde bakanlığa **nazırlık** denirdi.',
          '**Sadrazamlığın** adı **Başvekillik** oldu.'],
      q: 'II. Mahmut döneminde sadrazamlık makamı neye dönüştürüldü?', a: 'Başvekillik',
      h: 'Mahmut ilkleri: nüfus sayımı, muhtar, posta, pasaport, nazırlık. “Mahmut her şeyi saydı.”' },
    { id: '3-mahmut2idare2', e: '📮', t: 'II. Mahmut’un ilkleri', p: 6,
      s: ['**Tımar sistemi** kaldırıldı.',
          'Taşradaki güçlü yerel ileri gelenlerin, yani **ayanların** gücü kırıldı.',
          'Valilere **maaş** bağlandı.',
          'Köy ve mahallelerde **muhtarlık** kuruldu.',
          'İlk **nüfus sayımı** yapıldı. **Posta** ve pasaport uygulaması başladı.'],
      q: 'İlk nüfus sayımı hangi padişah döneminde yapıldı?', a: 'II. Mahmut',
      h: 'Mahmut her şeyi saydı: nüfus, muhtar, posta, pasaport.' },
    { id: '3-tanzimat', e: '📯', t: 'Tanzimat Fermanı (1839)', p: 7,
      s: ['Tanzimat Fermanı **3 Kasım 1839**’da **Abdülmecit** döneminde ilan edildi.',
          'Fermanı Sadrazam **Mustafa Reşit Paşa** hazırladı. **Gülhane Parkı**’nda okundu.',
          'Tanzimat Dönemi, **1876**’da I. Meşrutiyet ilan edilince bitti.',
          'Bu fermanla **ilk kez** bir padişah şunu kabul etti: Kanun benim yetkimden **üstündür**.'],
      x: ['✅ Tanzimat’ta padişah **kanunun kendi yetkisinden üstün** olduğunu kabul etti.',
          '❌ Tanzimat’ta padişah **her şeyin üstünde** kaldı.'],
      q: 'Tanzimat Fermanı’nın en önemli özelliği nedir?', a: 'İlk kez bir padişahın kanun gücünün kendi yetkisinden üstün olduğunu kabul etmesi',
      h: 'Gülhane = Gül bahçesi. Padişah ilk kez “kanun benden büyük” dedi.' },
    { id: '3-tanzimat2', e: '🛡️', t: 'Tanzimat Fermanı’nın sözleri', p: 7,
      s: ['Herkesin **canı, malı ve namusu** güvence altında olacaktı.',
          'Herkes **kazancına göre** vergi ödeyecekti.',
          'Herkes **kanun önünde eşit** olacaktı.',
          'Mahkemeler herkese **açık** olacaktı. Kimse mahkemeye çıkmadan öldürülmeyecekti.',
          'Devlet kimsenin malına **el koyamayacaktı**. Buna **müsadere** denir ve kaldırıldı.',
          'Askerlik düzene konacak, **rüşvet** önlenecekti.'],
      q: 'Tanzimat Fermanı ile hangi uygulama kaldırıldı?', a: 'Müsadere (mala el koyma)',
      h: 'Can, mal, namus güvende. Vergi kazanca göre. Herkes kanun önünde eşit.' },
    { id: '3-tanzimattepki', e: '😠', t: 'Tanzimat’a tepkiler', p: 7,
      s: ['Ferman **hiçbir tarafı** memnun etmedi.',
          '**Müslümanlar** kendilerini üstün görüyordu. Eşitlikten rahatsız oldular.',
          '**Gayrimüslimler** artık vergi muafiyetini kaybedecek ve **askerlik** yapacaktı.',
          '**Fener Rum Patriği** de kızdı. Çünkü Sırp ve Bulgar kiliseleri kendi işlerini kendileri yönetecekti.',
          'Patrik şöyle dedi: **“İnşallah bir daha bu keseden çıkmaz.”**'],
      q: 'Fener Rum Patriği Tanzimat Fermanı’na neden karşı çıktı?', a: 'Sırp, Bulgar ve diğer kiliselerin özerklik kazanması yüzünden',
      h: 'Herkes kızdı: Müslüman (eşitlik), Gayrimüslim (askerlik), Patrik (kilise kaybı).' },
    { id: '3-tanzimategitim', e: '📚', t: 'Tanzimat’ta eğitim', p: 8,
      s: ['Eğitim için bir kurul kuruldu: **Meclis-i Maarif-i Muvakkat**. 1857’de adı **Meclis-i Maarif-i Umumiye** oldu.',
          'Eğitim üç kademeye ayrıldı: **ilk, orta** ve **yüksek**.',
          'İlkokullara **Sıbyan mektebi** denirdi. Bu okullar 4 yıllık ve **parasız** oldu.',
          'Öğretmen yetiştirmek için okullar açıldı. Erkekler için **Dârülmuallimîn**, kızlar için **Dârülmuallimât**.',
          'Liselerin, yani **idadilerin** ilk örneği **Galatasaray Sultanisi**’dir.',
          'Üniversite demek olan **Dârülfünun** 1870’e kadar açılamadı.'],
      q: 'Tanzimat döneminde idadilerin (lise) ilk örneği hangisidir?', a: 'Galatasaray Sultanisi',
      h: 'Muallim = öğretmen; -în erkek, -ât kız. Galatasaray = ilk lise.' },
    { id: '3-tanzimategitim2', e: '🌱', t: 'Tanzimat’ta açılan diğer okullar', p: 8,
      s: ['**1842**’de bir **ebelik kursu** açıldı.',
          'Kızlar için **rüştiyeler** açıldı.',
          'Mesleki okullar açıldı. Örneğin **Mülkiye** ve 1847’de **Ziraat** okulu.',
          'Ormancılık okulu 1857’de, Maadin yani maden okulu 1874’te açıldı.',
          'Bilim insanlarından oluşan bir kurul kuruldu: **Encümen-i Danış**.'],
      q: 'Tanzimat döneminde ebelik kursu hangi yıl açıldı?', a: '1842',
      h: 'Ebe 42, Ziraat 47, Orman 57, Maden 74.' },
    { id: '3-tanzimathukuk', e: '⚖️', t: 'Tanzimat’ta hukuk', p: 8,
      s: ['İlk kez **Batı kanunları** alındı. Fransa’dan **ceza** ve ticaret kanunu alındı.',
          'Yeni mahkemeler kuruldu: **Nizamiye**, **Ticaret** ve Karma mahkemeleri.',
          '1868’de **Şûrâ-yı Devlet** kuruldu. Bugünkü **Danıştay**’ın görevini yapıyordu.',
          '**1846**’da köle pazarı kapatıldı. **1857**’de kölelik yasaklandı.',
          'Eski ve yeni kanunlar yan yana kaldı. Böylece hukukta **ikilik** doğdu.'],
      q: 'Tanzimat döneminde kurulan Şûrâ-yı Devlet bugün hangi kurumun görevini yapar?', a: 'Danıştay',
      h: 'Şûrâ-yı Devlet = Danıştay (1868). Köle pazarı 46, kölelik yasağı 57.' },
    { id: '3-tanzimatidare', e: '🗺️', t: 'Tanzimat’ta taşra yönetimi', p: 8,
      s: ['Ülke **27 vilayete**, yani ile bölündü.',
          '1864 ve **1867**’de vilayet yönetimiyle ilgili kanunlar çıktı. Bunlara **Vilayet Nizamnamesi** denir.',
          'Yönetim küçükten büyüğe dört basamak oldu: köy, kaza, sancak, vilayet.',
          'Köye o zaman **karye** denirdi.',
          'Bu düzen **Fransa**’dan örnek alındı.'],
      q: 'Vilayet Nizamnamelerine göre yönetim basamakları küçükten büyüğe nasıldır?', a: 'Köy (karye), kaza, sancak, vilayet',
      h: 'Köy, Kaza, Sancak, Vilayet: K-K-S-V. Muhtar, Kaymakam, Mutasarrıf, Vali.' },
    { id: '3-yeniosmanli', e: '✒️', t: 'Yeni Osmanlılar (Jön Türkler)', p: 9,
      s: ['Tanzimat döneminin en büyük gelişmesi **özel gazetelerdir**. Siyasi yazılar yazılmaya başladı.',
          '**Namık Kemal**, **Ziya Paşa** ve Ali Suavi gibi aydınlar bir araya geldi.',
          'İtalya’daki **Carbonari Cemiyeti**’ni örnek aldılar. 1865’te **Yeni Osmanlılar** örgütünü kurdular.',
          'İstedikleri yönetim: **meşruti monarşi**. Yani padişahın yanında halkın seçtiği bir **meclis**.',
          'Şöyle düşünüyorlardı: Herkes meclise katılırsa azınlıklar ayrılmaktan vazgeçer.'],
      q: 'Yeni Osmanlılar hangi yönetim şeklini istiyordu?', a: 'Meşruti monarşi (parlamentolu yönetim)',
      h: 'Namık Kemal = Vatan şairi. Carbonari (İtalyan kömürcüler) örnek. 1865.' },
    { id: '3-islahat', e: '📜', t: 'Islahat Fermanı (1856)', p: 9,
      s: ['Islahat Fermanı **18 Şubat 1856**’da ilan edildi.',
          'Ferman **Avrupalıların baskısıyla** ilan edildi. Kırım Savaşı’ndan sonraki **Paris Antlaşması** ile Osmanlı’ya kabul ettirildi.',
          'Müslümanlarla gayrimüslimler arasındaki farklar kaldırıldı.',
          'Bazı konularda gayrimüslimler Müslümanlardan bile **daha ayrıcalıklı** oldu.',
          'Ama milliyetçilik gayrimüslimleri sardı. Herkesi **Osmanlı milleti** yapma çabası boşa çıktı.'],
      x: ['Tanzimat (1839): **Mustafa Reşit Paşa** hazırladı, **Gülhane Parkı**’nda okundu.',
          'Islahat (1856): **Avrupalıların baskısıyla** ilan edildi.'],
      q: 'Islahat Fermanı hangi yıl ve nasıl ilan edildi?', a: '1856’da Avrupalıların baskısıyla',
      h: 'Tanzimat içeriden (Reşit Paşa), Islahat dışarıdan (Avrupa baskısı, Paris). 39 sonra 56.' },
    { id: '3-mesrutiyet1', e: '📕', t: 'I. Meşrutiyet ve Kanun-ı Esasi', p: 10,
      s: ['Yeni Osmanlılar **Abdülaziz**’i tahttan indirip yerine **V. Murat**’ı getirdi.',
          'V. Murat da onların isteğine yanaşmadı. “Delidir” denerek indirildi. Yerine **II. Abdülhamit** geldi.',
          '23 Aralık 1876’da Osmanlı’nın **ilk yazılı anayasası** ilan edildi. Adı **Kanun-ı Esasi**.',
          'Anayasayı hazırlayan komisyonun başkanı **Mithat Paşa**’ydı. Anayasa **119 maddeydi**.',
          'İki meclis kuruldu: **Meclis-i Mebusan** ve **Meclis-i Ayan**.'],
      x: ['Meclis-i Mebusan: üyelerini **halk seçer**.',
          'Meclis-i Ayan: üyelerini **padişah seçer**.'],
      q: 'Osmanlı’nın ilk yazılı anayasası hangisidir?', a: 'Kanun-ı Esasi (1876)',
      h: '1876: 1 anayasa, 2 meclis (Mebusan + Ayan), 119 madde. Mithat yazdı, Abdülhamit imzaladı.' },
    { id: '3-mesrutiyet1b', e: '👑', t: 'Kanun-ı Esasi’de padişahın gücü', p: 10,
      s: ['Kanun-ı Esasi’de padişahın yetkileri **çok genişti**.',
          'Bakanları, yani nazırları **padişah** atardı.',
          'Savaş ilan etmek padişahın elindeydi.',
          'Meclisi açıp kapatmak da padişahın elindeydi.',
          'Padişah istediği kişiyi **sürgün** edebilirdi.'],
      q: 'Kanun-ı Esasi’ye göre meclisi açma ve kapatma yetkisi kimdeydi?', a: 'Padişahta',
      h: 'Anayasa var ama anahtar padişahın cebinde.' },
    { id: '3-mesrutiyet1son', e: '🔒', t: 'I. Meşrutiyet’in sonu', p: 10,
      s: ['**Mithat Paşa**, Abdülaziz’in ölümünde payı olduğu gerekçesiyle ölüme mahkûm edildi.',
          'II. Abdülhamit cezayı **ömür boyu hapse** çevirdi. Mithat Paşa **Taif Kalesi**’nde öldürüldü.',
          'Mecliste farklı din ve milletten milletvekilleri vardı. Meclis bu yüzden çalışamaz hâle geldi.',
          'II. Abdülhamit, 93 Harbi’ni bahane edip meclisi **14 Şubat 1878**’de kapattı.',
          'I. Meşrutiyet sadece **14 ay** sürdü.'],
      q: 'I. Meşrutiyet dönemi ne kadar sürdü?', a: '14 ay',
      h: '14 Şubat’ta kapandı, 14 ay sürdü: “14’ler kulübü.”' },
    { id: '3-mesrutiyet2', e: '🕊️', t: 'II. Meşrutiyet ve İttihat-Terakki', p: 11,
      s: ['II. Meşrutiyet **23 Temmuz 1908**’den **30 Ekim 1918**’e kadar sürdü. Çok partili hayat bu dönemde başladı.',
          'Daha önce II. Abdülhamit bir gizli polis örgütü kurmuştu: **Hafiye Teşkilatı**.',
          'Buna karşı **Tıbbiye öğrencileri** gizli bir örgüt kurdu: **İttihad-ı Osmani Cemiyeti**.',
          'Kurucular arasında İbrahim Temo ve Abdullah Cevdet vardı.',
          'Bu örgüt Paris’te **Ahmet Rıza Bey** ile birleşti. Adı **Osmanlı İttihat ve Terakki Cemiyeti** oldu.',
          '1902’deki Paris kongresinde örgüt ikiye bölündü.'],
      q: 'İttihat ve Terakki’nin temelini oluşturan İttihad-ı Osmani Cemiyeti’ni kimler kurdu?', a: 'Tıbbiye öğrencileri',
      h: 'Tıbbiye öğrencileri ülkeyi tedavi etmek istedi. Ahmet Rıza merkezci, Sabahattin adem-i merkeziyetçi.' },
    { id: '3-mesrutiyet2b', e: '✂️', t: '1902 Paris kongresinde bölünme', p: 11,
      s: ['Bir grubun lideri **Ahmet Rıza**’ydı. Grubun adı **Terakki ve İttihat** oldu.',
          'Ahmet Rıza devletin **merkezden** güçlü yönetilmesini istiyordu.',
          'Öbür grubun lideri **Prens Sabahattin**’di.',
          'Onun grubunun adı **Teşebbüs-ü Şahsî ve Adem-i Merkeziyet** oldu. Yani kişisel girişim ve yerinden yönetim.'],
      x: ['Ahmet Rıza: **merkeziyetçi**.',
          'Prens Sabahattin: **adem-i merkeziyetçi**, yani yerinden yönetimci.'],
      q: '1902 Paris kongresinde adem-i merkeziyetçi grubun lideri kimdir?', a: 'Prens Sabahattin',
      h: 'Rıza merkez, Sabahattin yerinden yönetim.' },
    { id: '3-1908', e: '⛰️', t: '1908: Meşrutiyetin yeniden ilanı', p: 12,
      s: ['**Eylül 1906**’da Selanik’te 3. Ordu’dan 10 subay **Osmanlı Hürriyet Cemiyeti**’ni kurdu.',
          '**Reval görüşmeleri** yapıldı. İngiliz kralı **VII. Edward** ve Rus Çarı Nikola, Balkanları paylaşmayı konuştu.',
          'Bunun üzerine **Niyazi Bey**, **Enver Bey** ve Eyüp Sabri Bey dağa çıkıp hürriyeti ilan etti.',
          'II. Abdülhamit **23 Temmuz 1908**’de meşrutiyeti yeniden ilan etti.',
          'Anayasa değiştirildi. Padişahın yetkileri **sınırlandı**.'],
      q: 'Subayların dağa çıkmasına sebep olan görüşmeler hangisidir?', a: 'Reval görüşmeleri',
      h: 'Reval’de Balkan pastası paylaşıldı, Niyazi ve Enver dağa çıktı, 1908 hürriyet.' },
    { id: '3-31mart', e: '⚡', t: '31 Mart Olayı ve sonrası', p: 12,
      s: ['Serbesti Gazetesi yazarı **Hasan Fehmi** öldürüldü. Cinayet İttihatçılara bağlandı.',
          'Ardından **31 Mart Olayı** denen isyan çıktı. Tarihi **13 Nisan 1909**’dur.',
          'Selanik’teki 3. Ordu İstanbul’a gelip isyanı bastırdı. Bu orduya **Hareket Ordusu** denir.',
          '**27 Nisan 1909**’da II. Abdülhamit tahttan indirildi. Yerine **Mehmet Reşat** geçti.',
          '**23 Ocak 1913**’te **Babıâli Baskını** oldu. İttihatçılar yönetimi ele geçirdi.',
          'İttihat ve Terakki **14 Kasım 1918**’de kendini kapattı.'],
      q: '31 Mart Olayı’ndan sonra II. Abdülhamit’in yerine kim geçti?', a: 'Mehmet Reşat (V. Mehmet)',
      h: '31 Mart, 3. Ordu gelir, Abdülhamit gider, Reşat gelir. 1913 Babıâli’de İttihat kapıyı kırar.' },
    { id: '3-partiler', e: '🗳️', t: 'II. Meşrutiyet’in diğer partileri', p: 13,
      s: ['II. Meşrutiyet’te çok sayıda parti kuruldu. Partiye o zaman **fırka** denirdi.',
          '**1908**: Fedakaran-ı Millet Cemiyeti ve **Osmanlı Ahrar Fırkası**.',
          '**1909**: Osmanlı Demokrat Fırkası ve **İttihad-ı Muhammedi Fırkası**.',
          '1909’da **Paris**’te de bir parti kuruldu: **Islahat-ı Esasiye-i Osmaniye**.',
          '**1910**: Ahali Fırkası ve **Osmanlı Sosyalist Fırkası**.',
          '**1911**: **Hürriyet ve İtilaf Fırkası**. 1912: Halaskar Zabitan Grubu ve Milli Meşrutiyet Fırkası.'],
      q: 'II. Meşrutiyet’te Paris’te kurulan parti hangisidir?', a: 'Islahat-ı Esasiye-i Osmaniye Fırkası',
      h: 'Hepsi İstanbul, bir tek Islahat-ı Esasiye Paris’te. Hürriyet ve İtilaf 1911.' },
    { id: '3-osmanlicilik', e: '🤝', t: 'Osmanlıcılık', p: 13,
      s: ['Osmanlıcılık, **II. Mahmut**’tan itibaren devletin politikası oldu.',
          'Amacı: Dil, din ve milliyet farkı gözetmeden **herkesi birleştirmek**.',
          'II. Mahmut şöyle der: Müslümanı camide, Hristiyanı kilisede, Museviyi havrada ayırt ederim. Başka fark yoktur.',
          'Osmanlıcılığın en üst noktası **Meşrutiyet**’in ilanıdır.',
          'Ama Avrupa azınlıkları **kışkırttığı** için başarısız oldu.'],
      x: ['Osmanlıcılık: **dil, din, milliyet farkı gözetmeden** bütün halkı birleştir.'],
      q: 'Osmanlıcılık fikrinin ulaştığı en üst nokta nedir?', a: 'Meşrutiyet’in ilan edilmesi',
      h: 'Osmanlıcılık = herkes tek çatı altında. Çatı Meclis-i Mebusan’dı; Avrupa çatıyı deldi.' },
    { id: '3-islamcilik', e: '🕌', t: 'İslamcılık', p: 14,
      s: ['Milliyetçi isyanlar Osmanlıcılığı bitirdi. Bu sefer **Müslümanları** bir arada tutmak istendi.',
          '**II. Abdülhamit**, **halifeliği** güçlendirip bütün Müslümanları birleştirmek istedi.',
          'Bunun için dünyanın her yerine **temsilciler** gönderdi.',
          'Ama İslam dünyası **parça parçaydı**. Çoğu Avrupa’nın **sömürgesiydi**.',
          '**1915**’te Halife Mehmet Reşat **cihat** çağrısı yaptı. Ama çok az Müslüman bu çağrıya uydu.'],
      x: ['İslamcılık: **hilafet** etrafında bütün **Müslümanları** birleştir.'],
      q: 'İslamcılık fikrini en çok savunan padişah kimdir?', a: 'II. Abdülhamit',
      h: 'Abdülhamit = halife şapkası. 1915 cihat çağrısı = boş salon.' },
    { id: '3-turkculuk', e: '🐺', t: 'Türkçülük', p: 14,
      s: ['Türkçülük **II. Abdülhamit** döneminde gelişti.',
          'Rusya’dan kaçıp gelen aydınlar bu fikri yaydı: **İsmail Gaspıralı** ve **Yusuf Akçura**.',
          '**Ziya Gökalp** bu akıma **bilimsel** bir temel kazandırdı.',
          'Gökalp’in üç hedefi vardı: **Türkleşmek, İslamlaşmak, Muasırlaşmak**. Muasırlaşmak, çağdaşlaşmak demektir.',
          'İttihat ve Terakki iktidara gelince Türkçülük devletin fikri oldu.'],
      x: ['Türkçülük: **Türkleşmek, İslamlaşmak, Muasırlaşmak**. Ziya Gökalp.'],
      q: 'Türkçülük akımına bilimsel boyut kazandıran kimdir?', a: 'Ziya Gökalp',
      h: 'Gökalp üçlüsü: Türk + Müslüman + Çağdaş. Gaspıralı ve Akçura Rusya’dan geldi.' },
    { id: '3-baticilik', e: '🌍', t: 'Batıcılık', p: 15,
      s: ['Batıcılık, **az sayıda** kişinin desteklediği bir fikir akımıydı.',
          'Batıcılar ikiye ayrılıyordu.',
          '**Celal Nuri Bey**: Batı’nın sadece **bilimini ve tekniğini** alalım. Kültürünü almayalım.',
          '**Abdullah Cevdet**: Tek bir medeniyet vardır, o da **Batı medeniyetidir**. Batı’yı her şeyiyle alalım.'],
      x: ['Celal Nuri: Batı’nın **sadece bilimini ve tekniğini** al.',
          'Abdullah Cevdet: Batı’yı **her şeyiyle** al.'],
      q: 'Batının sadece ilmini ve tekniğini almak gerektiğini savunan kimdir?', a: 'Celal Nuri Bey',
      h: 'Celal “yarım” (teknik), Cevdet “tam” (her şey). C-C ikilisi.' },
    { id: '3-93harbi', e: '🏔️', t: '1877-1878 Osmanlı-Rus Savaşı (93 Harbi)', p: 15,
      s: ['1876’da Bulgar ve Sırp isyanları çıktı. Rusya **1877**’de Osmanlı’ya savaş açtı.',
          'Balkanlarda **Plevne**’de **Osman Nuri Paşa** Ruslara yaklaşık bir yıl direndi.',
          'Ama Ruslar İstanbul’da **Yeşilköy**’e kadar geldi.',
          'Kafkasya’da **Gazi Muhtar Paşa** direndi. Ruslar **Kars**’ı alıp Erzurum’a kadar geldi.',
          'Avrupa yardım etmedi. Osmanlı Rusya’dan doğrudan **barış** istedi.'],
      q: 'Plevne savunmasını yöneten Osmanlı komutanı kimdir?', a: 'Osman Nuri Paşa',
      h: 'Plevne’de Osman, Kafkasya’da Muhtar. İkisi de “Gazi” oldu ama yardım gelmedi.' },
    { id: '3-ayastefanos', e: '✍️', t: 'Ayastefanos Antlaşması (1878)', p: 16,
      s: ['93 Harbi’nden sonra 3 Mart 1878’de **Ayastefanos Antlaşması** imzalandı. Ayastefanos, bugünkü **Yeşilköy**’dür.',
          '**Kars, Ardahan, Batum, Beyazıt** ve **Dobruca** Rusya’ya verildi.',
          '**Sırbistan, Karadağ ve Romanya** bağımsız oldu.',
          '**Bulgaristan** özerk oldu. Yani kendi kendini yönetecekti.',
          'Osmanlı Rusya’ya **400.000 ruble** savaş tazminatı ödeyecekti.'],
      q: 'Ayastefanos Antlaşması hangi tarihte imzalandı?', a: '3 Mart 1878',
      h: 'Ayastefanos = Yeşilköy = Rus zaferi. Rusya Ege’ye inecekti.' },
    { id: '3-berlin', e: '🛑', t: 'Berlin Kongresi (1878)', p: 16,
      s: ['Rusya’nın **Ege**’ye inmesinden **İngiltere ve Avusturya** rahatsız oldu.',
          'Bunun üzerine **13 Haziran 1878**’de **Berlin Kongresi** toplandı.',
          'Bulgaristan küçültüldü. **Bosna-Hersek** Avusturya’ya bırakıldı.',
          '**Beyazıt** Türklere geri verildi. Kars, Ardahan ve Batum Rusya’da kaldı.',
          'Antlaşmaya Ermenilerle ilgili bir ıslahat maddesi kondu.',
          'Sonra İngiltere 1878’de Kıbrıs’ı, **1882**’de Mısır’ı aldı. Fransa **1881**’de Tunus’u aldı.'],
      q: 'Berlin Antlaşması ile Ayastefanos’a göre hangi yer Türklere geri bırakıldı?', a: 'Beyazıt',
      h: 'Ayastefanos = Rus zaferi; Berlin = Avrupa’nın frenlemesi. Beyazıt geri geldi, Bosna Avusturya’ya gitti.' },
    { id: '3-trablusgarp', e: '🏜️', t: 'Trablusgarp Savaşı (1911-1912)', p: 17,
      s: ['**1897**’de Osmanlı-Yunan Savaşı’nı Osmanlı kazandı. Ama Avrupa alınan toprakları geri verdirdi.',
          'İtalya **28 Eylül 1911**’de Osmanlı’ya savaş açtı ve Trablusgarp’ı bombaladı.',
          'Mısır İngiliz işgalindeydi. Bu yüzden Trablusgarp’a **karadan yardım** gidemedi.',
          'İtalya Çanakkale’yi kapattı ve **On İki Ada**’yı işgal etti.',
          '**Enver** ve Kolağası **Mustafa Kemal** gizlice Trablusgarp’a gidip halkı örgütledi.',
          '**18 Ekim 1912**’de **Uşi Antlaşması** imzalandı. Trablusgarp İtalya’nın oldu. On İki Ada hiç geri verilmedi.'],
      q: 'Trablusgarp Savaşı’nı bitiren antlaşma hangisidir?', a: 'Uşi Antlaşması (1912)',
      h: 'Uşi = “uçtu gitti”: Trablusgarp da On İki Ada da.' },
    { id: '3-balkan1', e: '💥', t: 'I. Balkan Savaşı', p: 17,
      s: ['Rusya Balkanlardaki Slavları kışkırtıyordu. Bu politikaya **Pan-Slavist** politika denir.',
          'İttihatçıların hataları da eklenince **Sırbistan, Bulgaristan, Yunanistan** ve **Karadağ** birleşti. Romanya katılmadı.',
          'Savaş **8 Ekim 1912**’de **Karadağ**’ın saldırısıyla başladı.',
          'Bulgarlar **Edirne**’yi alıp **Çatalca**’ya kadar geldi. Selanik savaşmadan Yunanlılara teslim edildi.',
          '**Arnavutluk** bağımsız oldu.',
          '**30 Mayıs 1913 Londra Antlaşması** ile Osmanlı **Midye-Enez** çizgisinin doğusuna çekildi.'],
      x: ['Avrupa’nın sözü: “Kim kazanırsa kazansın, **sınırlar değişmeyecek**.”'],
      q: 'I. Balkan Savaşı’nı başlatan devlet hangisidir?', a: 'Karadağ',
      h: 'Karadağ ilk taşı attı. Londra: Midye-Enez çizgisi. Bir yüzyılda fethedilen yer 20 günde gitti.' },
    { id: '3-balkan2', e: '🔁', t: 'II. Balkan Savaşı', p: 18,
      s: ['Balkan devletleri aldıkları toprakları paylaşamadı ve birbirine düştü.',
          'Bulgaristan **29-30 Haziran 1913**’te komşularına saldırdı. Romanya da **Dobruca**’yı istedi.',
          'Bulgaristan ağır yenildi. **10 Ağustos 1913**’te **Bükreş Antlaşması** imzalandı.',
          'Osmanlı bu fırsatta **Edirne**’yi savaşmadan geri aldı.',
          'Osmanlı ordusu **Meriç**’i geçince Avrupa onu durdurdu.'],
      q: 'II. Balkan Savaşı’nda Osmanlı hangi şehri geri aldı?', a: 'Edirne',
      h: 'II. Balkan = kardeş kavgası. Osmanlı fırsatı kollayıp Edirne’yi geri aldı.' },
    { id: '3-balkan2b', e: '📝', t: 'Balkan Savaşları’ndan sonraki antlaşmalar', p: 18,
      s: ['29 Eylül 1913’te Bulgaristan ile **İstanbul Antlaşması** imzalandı. **Edirne ve Kırklareli** Osmanlı’da kaldı.',
          '**14 Kasım 1913**’te Yunanistan ile **Atina Antlaşması** imzalandı.',
          'Selanik, Drama ve Kavala Yunanistan’a bırakıldı.',
          '**Gökçeada ve Bozcaada** dışındaki adalar da Yunanistan’a verildi.',
          '**13 Mart 1914**’te Sırbistan ile de İstanbul Antlaşması imzalandı.'],
      q: 'Atina Antlaşması’na göre Yunanistan’a verilmeyen adalar hangileridir?', a: 'Gökçeada ve Bozcaada',
      h: 'Bulgar ile İstanbul (Edirne bizde), Yunan ile Atina (adalar onlarda, Gökçeada-Bozcaada hariç).' },
  ],
  timeline: [
    [1727, '1727', 'İlk Türk matbaası kuruldu'],
    [1795, '1795', 'Mühendishane-i Berri Hümayun açıldı'],
    [1807, '1807', 'Kabakçı Mustafa İsyanı: III. Selim tahttan indirildi'],
    [1826, '1826', 'Vak‘a-i Hayriye: Yeniçeri Ocağı kaldırıldı'],
    [1831, '1831', 'İlk resmi gazete Takvim-i Vekayi çıktı'],
    [1839, '3 Kasım 1839', 'Tanzimat Fermanı ilan edildi'],
    [1856, '18 Şubat 1856', 'Islahat Fermanı ilan edildi'],
    [1865, '1865', 'Yeni Osmanlılar Cemiyeti kuruldu'],
    [1876, '23 Aralık 1876', 'Kanun-ı Esasi ilan edildi (I. Meşrutiyet)'],
    [1878, '14 Şubat 1878', 'Meclis kapatıldı'],
    [1908, '23 Temmuz 1908', 'II. Meşrutiyet ilan edildi'],
    [1909, '13 Nisan 1909', '31 Mart Olayı'],
    [1912, '18 Ekim 1912', 'Uşi Antlaşması'],
    [1913, '30 Mayıs 1913', 'Londra Antlaşması: Midye-Enez hattı'],
  ],
  pairs: [
    ['Nizam-ı Cedit', 'III. Selim’in yeni ordusu'], ['Sekban-ı Cedid', 'II. Mahmut’un ilk yeni ordusu'],
    ['Asakir-i Mansure-i Muhammediye', 'Yeniçeri yerine kurulan ordu'], ['Takvim-i Vekayi', 'İlk resmi gazete'],
    ['Şûrâ-yı Devlet', 'Bugünkü Danıştay'], ['Galatasaray Sultanisi', 'İlk idadi örneği'],
    ['Ziya Gökalp', 'Türkçülüğe bilimsel boyut'], ['Celal Nuri', 'Batının sadece tekniği'],
    ['Uşi Antlaşması', 'Trablusgarp kaybı'], ['Bükreş Antlaşması', 'Bulgaristan’ın yenilgisi'],
  ],
};

export const rows = `
3|4|Islahat|Osmanlı tarihinde dönüm noktası sayılan ve Kutsal İttifak’ın kurulmasına yol açan yenilgi hangisidir?|1683 Viyana yenilgisi|1770 Çeşme baskını|1878 Berlin Kongresi|1912 Balkan yenilgisi|1683 Viyana yenilgisinden sonra Avrupa Kutsal İttifak kurdu.
3|4|Islahat|Tanzimat öncesi ıslahatların başarısız olma sebeplerinden biri nedir?|Islahatların bireysel çabalara dayanması|Avrupa’nın ıslahatları desteklemesi|Halkın ıslahatları istemesi|Ordunun çok güçlü olması|Islahatlar bireysel çabaydı; kişi makamını kaybedince hareket akim kaldı.
3|4|Islahat|Lale Devri hangi padişah döneminde yaşanmıştır?|III. Ahmet|III. Selim|II. Mahmut|I. Mahmut|Lale Devri III. Ahmet ve Damat İbrahim Paşa dönemidir.
3|4|Islahat|Lale Devri’nin sadrazamı kimdir?|Nevşehirli Damat İbrahim Paşa|Mustafa Reşit Paşa|Mithat Paşa|Alemdar Mustafa Paşa|Lale Devri’nde sadrazam Nevşehirli Damat İbrahim Paşa’dır.
3|4|Islahat|Lale Devri’nde Avrupa’ya ilk elçi olarak kim gönderilmiştir?|Yirmisekiz Çelebi Mehmet|İbrahim Müteferrika|Sait Efendi|Humbaracı Ahmet Paşa|Yirmisekiz Çelebi Mehmet ilk elçi olarak gönderildi.
3|4|Islahat|İstanbul’da ilk matbaa hangi yıl kurulmuştur?|1727|1453|1839|1831|İlk matbaa 1727’de kuruldu.
3|4|Islahat|Aşağıdakilerden hangisi Lale Devri yeniliklerinden biri değildir?|Yeniçeri Ocağı’nın kaldırılması|İlk matbaanın kurulması|Tercüme Cemiyeti’nin oluşturulması|İtfaiye teşkilatının kurulması|Yeniçeri Ocağı 1826’da II. Mahmut döneminde kaldırıldı.
3|5|Islahat|Humbaracı Ocağı’nı kuran kişi kimdir?|Comte de Bonneval|Baron de Tott|İbrahim Müteferrika|Kabakçı Mustafa|Fransız soylu Bonneval Müslüman olup Ahmet adını aldı ve Humbaracı Ocağı’nı kurdu.
3|5|Islahat|1773’te Baron de Tott’un yardımıyla açılan okul hangisidir?|Mühendishane-i Bahri Hümayun|Mühendishane-i Berri Hümayun|Hendesehane|Harbiye|Denizciler için Mühendishane-i Bahri Hümayun açıldı.
3|5|Islahat|Islahatın ilk kez bir devlet politikası haline geldiği dönem hangisidir?|III. Selim dönemi|III. Ahmet dönemi|I. Mahmut dönemi|IV. Mustafa dönemi|III. Selim döneminde ıslahat devlet politikası oldu.
3|5|Islahat|III. Selim’in kurduğu danışma meclisinin adı nedir?|Meşveret Meclisi|Meclis-i Mebusan|Meclis-i Ayan|Encümen-i Danış|III. Selim devlet adamlarını Meşveret Meclisi’nde topladı.
3|5|Islahat|III. Selim’in yeni ordusunun masraflarını karşılamak için kurduğu hazine hangisidir?|İrad-ı Cedid|Düyûn-ı Umûmiyye|Takvim-i Vekayi|Sekban-ı Cedid|Masraflar için İrad-ı Cedid hazinesi kuruldu.
3|5|Islahat|III. Selim döneminde nerelerde daimi elçilikler açıldı?|Paris, Londra, Viyana|Roma, Madrid, Lizbon|Berlin, Moskova, Atina|Bükreş, Sofya, Belgrad|Büyük devletlerin başkentleri Paris, Londra ve Viyana’da elçilik açıldı.
3|5|Islahat|III. Selim döneminde valilerin bir vilayette kaç yıl görev yapması zorunlu tutuldu?|En az üç, en fazla beş yıl|En az bir, en fazla iki yıl|On yıl|Ömür boyu|Valilere 3-5 yıl görev şartı getirildi.
3|5|Islahat|“Moskof olurum, Nizam-ı Cedit olmam!” diyerek isyan edenlerin lideri kimdir?|Kabakçı Mustafa|Patrona Halil|Alemdar Mustafa Paşa|Ataullah Efendi|Yenilik karşıtları Kabakçı Mustafa önderliğinde isyan etti.
3|5|Islahat|Kabakçı Mustafa İsyanı sonucunda tahta kim çıkarıldı?|IV. Mustafa|II. Mahmut|III. Selim|I. Abdülhamit|1807’de III. Selim indirilip IV. Mustafa tahta çıkarıldı.
3|5|Islahat|II. Mahmut’un tahta çıkmasına yardım eden Rusçuk Ayanı kimdir?|Alemdar Mustafa Paşa|Mithat Paşa|Kabakçı Mustafa|Gazi Muhtar Paşa|Alemdar Mustafa Paşa’nın yardımıyla II. Mahmut tahta çıktı.
3|6|Islahat|II. Mahmut’un kurduğu ilk yeni ordu hangisidir?|Sekban-ı Cedid|Nizam-ı Cedit|Asakir-i Mansure-i Muhammediye|Hareket Ordusu|Sekban-ı Cedid de Nizam-ı Cedid’in akıbetine uğradı.
3|6|Islahat|Yeniçeri Ocağı’nın kaldırılmasına ne ad verilir?|Vak‘a-i Hayriye|31 Mart Olayı|Babıâli Baskını|Patrona Halil İsyanı|1826’daki bu olaya Vak‘a-i Hayriye (Hayırlı Olay) denir.
3|6|Islahat|Yeniçeri Ocağı’nın yerine kurulan ordu hangisidir?|Asakir-i Mansure-i Muhammediye|Sekban-ı Cedid|Nizam-ı Cedit|Kuva-yı Milliye|Yerine Asakir-i Mansure-i Muhammediye kuruldu.
3|6|Islahat|İlk defa Avrupa’ya öğrenci hangi padişah döneminde gönderildi?|II. Mahmut|III. Selim|III. Ahmet|Abdülmecit|İlk kez II. Mahmut döneminde öğrenci gönderildi.
3|6|Islahat|II. Mahmut döneminde 1834’te açılan askerî okul hangisidir?|Harbiye|Askerî Tıbbiye|Muzika-i Hümayun|Hendesehane|1834’te Harbiye açıldı.
3|6|Islahat|İlk resmi Osmanlı gazetesi hangisidir?|Takvim-i Vekayi|Tercüman-ı Ahval|Tasvir-i Efkâr|Serbesti|1831’de Takvim-i Vekayi yayınlandı.
3|6|Islahat|II. Mahmut döneminde sadrazamlık makamı neye dönüştürüldü?|Başvekillik|Nazırlık|Valilik|Şeyhülislamlık|Sadrazamlık nazırlar arası uyumu sağlayan başvekilliğe dönüştü.
3|6|Islahat|II. Mahmut döneminde kaldırılan toprak sistemi hangisidir?|Tımar sistemi|İltizam sistemi|Vakıf sistemi|Malikâne sistemi|Toprağa düzen vermek için tımar sistemi kaldırıldı.
3|7|Islahat|Aşağıdakilerden hangisi II. Mahmut döneminde ilk kez yapılan uygulamalardan biridir?|Nüfus sayımı|Kanun-ı Esasi’nin ilanı|Matbaanın kurulması|Lale bahçeleri|Ülkede ilk defa nüfus ve mülk sayımı yapıldı.
3|7|Tanzimat|Tanzimat Fermanı’nı hazırlayan sadrazam kimdir?|Mustafa Reşit Paşa|Mithat Paşa|Âli Paşa|Damat İbrahim Paşa|Ferman Sadrazam Mustafa Reşit Paşa tarafından hazırlandı.
3|7|Tanzimat|Tanzimat Fermanı hangi padişah döneminde ilan edildi?|Abdülmecit|II. Mahmut|Abdülaziz|II. Abdülhamit|Abdülmecit tahta geçtikten sonra ilan edildi.
3|7|Tanzimat|Tanzimat Fermanı nerede okunmuştur?|Gülhane Parkı|Topkapı Sarayı|Dolmabahçe Sarayı|Ayasofya|Ferman Gülhane Parkı’nda okundu.
3|7|Tanzimat|Aşağıdakilerden hangisi Tanzimat Fermanı ilkelerinden biri değildir?|Meclis-i Mebusan’ın açılması|Herkesten kazancına göre vergi alınması|Kanun önünde eşitlik|Müsaderenin kaldırılması|Meclis-i Mebusan 1876’da I. Meşrutiyet ile açıldı.
3|7|Tanzimat|Tanzimat Fermanı’nın en önemli özelliği nedir?|Padişahın ilk kez kanunun kendi yetkisinden üstün olduğunu kabul etmesi|Meclisin açılması|Saltanatın kaldırılması|Anayasanın ilanı|İlk kez bir padişah kanun gücünü kendi üstünde kabul etti.
3|8|Tanzimat|“İnşallah bir daha bu keseden çıkmaz.” sözünü kim söylemiştir?|Fener Rum Patriği|II. Mahmut|Mustafa Reşit Paşa|Namık Kemal|Kiliselerin özerklik kazanmasına kızan Fener Rum Patriği bu sözü söyledi.
3|8|Tanzimat|Tanzimat döneminde sıbyan mektepleri nasıl düzenlendi?|4 yıllık parasız ilkokul|8 yıllık zorunlu okul|Paralı lise|Askerî okul|Sıbyan mektepleri 4 yıllık parasız ilkokul oldu.
3|8|Tanzimat|Kız öğretmen okulunun adı nedir?|Dârülmuallimât|Dârülmuallimîn|Dârülfünun|Mekteb-i Mülkiye|Erkek öğretmen okulu Dârülmuallimîn, kız öğretmen okulu Dârülmuallimât’tır.
3|8|Tanzimat|Tanzimat döneminde idadilerin ilk örneği hangisidir?|Galatasaray Sultanisi|Mekteb-i Mülkiye|Harbiye|Dârülfünun|İlk idadi örneği Galatasaray Sultanisi’dir.
3|8|Tanzimat|Tanzimat döneminde ilim akademisi niteliğinde kurulan kurum hangisidir?|Encümen-i Danış|Meclis-i Maarif|Şûrâ-yı Devlet|Tercüme Cemiyeti|Encümen-i Danış bir ilimler akademisi gibi kuruldu.
3|8|Tanzimat|Tanzimat döneminde ceza ve ticaret kanunları hangi ülkeden alındı?|Fransa|İngiltere|Almanya|İtalya|Ceza ve ticaret kanunları Fransa’dan alındı.
3|8|Tanzimat|1868’de kurulan Şûrâ-yı Devlet bugün hangi kurumun görevini yapar?|Danıştay|Yargıtay|Sayıştay|Anayasa Mahkemesi|Şûrâ-yı Devlet bugünkü Danıştay’ın görevini yaptı.
3|8|Tanzimat|Kölelik hangi yıl yayınlanan fermanla yasaklandı?|1857|1846|1839|1876|1846’da köle pazarı kapandı, 1857’de kölelik yasaklandı.
3|9|Tanzimat|1864 Vilayet Nizamnamesi’ne göre en küçük idari birim hangisidir?|Karye (köy)|Kaza|Sancak|Vilayet|Karye en küçük birimdir; sırasıyla kaza, sancak ve vilayete bağlanır.
3|9|Tanzimat|Vilayet Nizamnameleri ile hangi ülkenin idari yapısı örnek alındı?|Fransa|İngiltere|Rusya|Avusturya|Fransız idari yapılanması örnek alındı.
3|9|Tanzimat|Tanzimat döneminde yaşanan en büyük değişim nedir?|Özel gazetelerin çıkması ve halkı aydınlatan siyasi yazılar|İlk Türkçe resmî gazetenin çıkışıyla bütün haberlerin tek kaynağa bağlanması|Basılı haberlerin yerini bütünüyle resmî tebliğlerin alması|Parti yayınlarının gazetelerin yerini alması ve halkın tartışmalardan çekilmesi|En büyük gelişme özel gazetelerin çıkmasıdır.|Yalnızca edebiyat dergilerinin artması ve siyasal yazıların yayımlanmaması
3|9|Tanzimat|Yeni Osmanlılar Cemiyeti hangi yıl kuruldu?|1865|1839|1876|1908|Yeni Osmanlılar 1865’te kuruldu.
3|9|Tanzimat|Yeni Osmanlılar hangi Avrupa örgütünü örnek almıştır?|Carbonari Cemiyeti|Mason Locaları|Etnik-i Eterya|Hınçak Komitesi|Özgürlük mücadelesi veren Carbonari Cemiyeti örnek alındı.
3|9|Tanzimat|Yeni Osmanlıların temel isteği nedir?|Meşruti monarşi ve parlamento|Cumhuriyet|Mutlak monarşi|Halifeliğin kaldırılması|Halkın yönetime katıldığı meşruti monarşi istediler.
3|9|Tanzimat|Islahat Fermanı hangi tarihte ilan edildi?|18 Şubat 1856|3 Kasım 1839|23 Aralık 1876|23 Temmuz 1908|Islahat Fermanı 18 Şubat 1856’da ilan edildi.
3|10|Tanzimat|Islahat Fermanı’nın Tanzimat Fermanı’ndan farkı nedir?|Avrupalı devletler tarafından dikte ettirilmesi|Padişahın kendi isteğiyle yayınlanması|Meclis kararıyla çıkması|Halk oylamasıyla kabul edilmesi|Islahat Fermanı Paris Antlaşması ile batılılarca dikte ettirildi.
3|10|Meşrutiyet|Kanun-ı Esasi hangi tarihte ilan edildi?|23 Aralık 1876|3 Kasım 1839|23 Temmuz 1908|14 Şubat 1878|Kanun-ı Esasi 23 Aralık 1876’da ilan edildi.
3|10|Meşrutiyet|Kanun-ı Esasi’yi hazırlayan komisyonu kim kurdu?|Mithat Paşa|Mustafa Reşit Paşa|Namık Kemal|Ahmet Rıza Bey|Sadrazam Mithat Paşa komisyon kurarak anayasayı hazırladı.
3|10|Meşrutiyet|I. Meşrutiyet’te üyelerini padişahın seçtiği meclis hangisidir?|Meclis-i Ayan|Meclis-i Mebusan|Meşveret Meclisi|Meclis-i Vükela|Ayan üyelerini padişah, Mebusan üyelerini halk seçerdi.
3|10|Meşrutiyet|Kanun-ı Esasi kaç maddeden oluşur?|119|50|23|300|Kanun-ı Esasi 119 maddeden oluşur.
3|10|Meşrutiyet|Mithat Paşa nerede öldürülmüştür?|Taif Kalesi|Yedikule Zindanı|Rumeli Hisarı|Kars Kalesi|Mithat Paşa Arabistan’daki Taif Kalesi’nde boğularak öldürüldü.
3|11|Meşrutiyet|I. Meşrutiyet’in meclisi hangi tarihte kapatıldı?|14 Şubat 1878|23 Aralık 1876|13 Nisan 1909|30 Ekim 1918|Meclis 14 Şubat 1878’de kapatıldı.
3|11|Meşrutiyet|I. Meşrutiyet dönemi ne kadar sürdü?|14 ay|14 yıl|4 ay|40 gün|I. Meşrutiyet sadece 14 ay yaşadı.
3|11|Meşrutiyet|II. Meşrutiyet’i I. Meşrutiyet’ten ayıran özellik nedir?|Ferdi ve siyasi hürriyeti merkeze alması|Padişahı merkeze alması|Meclissiz olması|Anayasasız olması|I. Meşrutiyet padişahçı, II. Meşrutiyet hürriyetçidir.
3|11|Partiler|II. Abdülhamit’in muhalefeti izlemek için kurduğu teşkilat hangisidir?|Hafiye Teşkilatı|Teşkilat-ı Mahsusa|Hareket Ordusu|Kuva-yı Milliye|Abdülhamit Hafiye Teşkilatı’nı kurdu.
3|11|Partiler|İttihad-ı Osmani Cemiyeti’ni kimler kurdu?|Tıbbiye öğrencileri|Harbiye subayları|Medrese öğrencileri|Saray görevlileri|İbrahim Temo, Abdullah Cevdet gibi Tıbbiye öğrencileri kurdu.
3|12|Partiler|1902 Paris kongresinden sonra Teşebbüs-ü Şahsî ve Adem-i Merkeziyet Cemiyeti’ni kim kurdu?|Prens Sabahattin Bey|Ahmet Rıza Bey|Enver Bey|Niyazi Bey|Prens Sabahattin bu cemiyeti kurdu.
3|12|Partiler|Selanik’te 1906’da kurulan subay cemiyeti hangisidir?|Osmanlı Hürriyet Cemiyeti|Hürriyet ve İtilaf Fırkası|Ahrar Fırkası|Yeni Osmanlılar|3. Ordu’dan 10 subay Osmanlı Hürriyet Cemiyeti’ni kurdu.
3|12|Partiler|Balkanların paylaşılmasının konuşulduğu Reval görüşmeleri kimler arasında yapıldı?|İngiliz kralı VII. Edward ve Rus Çarı Nikola|Napolyon ve I. Aleksandr|Bismarck ve II. Wilhelm|Lloyd George ve Clemenceau|Reval görüşmeleri VII. Edward ile Çar Nikola arasında yapıldı.
3|12|Partiler|II. Meşrutiyet hangi tarihte ilan edildi?|23 Temmuz 1908|23 Aralık 1876|13 Nisan 1909|23 Ocak 1913|II. Abdülhamit 23 Temmuz 1908’de meşrutiyeti yeniden ilan etti.
3|12|Partiler|31 Mart Olayı’nı bastırmak için İstanbul’a gelen ordu hangisidir?|Selanik’teki 3. Ordu|Kafkas Ordusu|Asakir-i Mansure|Yıldırım Orduları|İsyanı Selanik’ten gelen 3. Ordu bastırdı.
3|12|Partiler|31 Mart Olayı sonrasında tahta kim çıkarıldı?|Mehmet Reşat|Vahdettin|V. Murat|Abdülaziz|27 Nisan 1909’da Mehmet Reşat tahta çıktı.
3|12|Partiler|İttihatçıların yeniden iktidara geldiği olay hangisidir?|23 Ocak 1913 Babıâli Baskını|31 Mart Olayı|Vak‘a-i Hayriye|Kabakçı İsyanı|Babıâli Baskını ile İttihatçılar iktidarı aldı.
3|13|Partiler|Hürriyet ve İtilaf Fırkası hangi yıl kuruldu?|1911|1908|1909|1912|Hürriyet ve İtilaf Fırkası 1911’de İstanbul’da kuruldu.
3|13|Fikir|Osmanlıcılık fikri hangi padişahtan itibaren devlet politikası olarak kabul edildi?|II. Mahmut|III. Selim|II. Abdülhamit|Abdülmecit|Osmanlıcılık II. Mahmut’tan itibaren devlet politikası oldu.
3|13|Fikir|Osmanlıcılık fikrinin ulaştığı en üst nokta nedir?|Meşrutiyet’in ilan edilmesi|Tanzimat Fermanı|Islahat Fermanı|Cumhuriyetin ilanı|Meclis-i Mebusan çatısı altında birleşme Osmanlıcılığın zirvesidir.
3|14|Fikir|İslamcılık fikrini benimseyip hilafeti güçlendirmek isteyen padişah kimdir?|II. Abdülhamit|II. Mahmut|Abdülmecit|Mehmet Reşat|II. Abdülhamit İslam birliği politikasını izledi.
3|14|Fikir|İslamcılığın başarısız olduğunu gösteren olay hangisidir?|1915 cihat çağrısına çok az Müslümanın uyması|Tanzimat Fermanı’nın ilanı|Meşrutiyetin ilanı|Kapitülasyonların kaldırılması|Halife Mehmet Reşat’ın cihat çağrısına az kişi uydu.
3|14|Fikir|Türkçülük akımına bilimsel boyut kazandıran kimdir?|Ziya Gökalp|Yusuf Akçura|İsmail Gaspıralı|Namık Kemal|İlk Türk sosyologlarından Ziya Gökalp akıma bilimsel boyut kattı.
3|14|Fikir|Ziya Gökalp’e göre yeni hayatın üç direği nedir?|Türkçü olmak, İslam ümmetinden olmak, batı uygarlığını benimsemek|Osmanlıcılık, İslamcılık, Batıcılık|Saltanat, hilafet, meşrutiyet|Ordu, eğitim, ekonomi|Gökalp’in üç direği Türkleşmek, İslamlaşmak ve muasırlaşmaktır.
3|15|Fikir|Türkçülük hangi parti iktidarıyla devletin ana felsefesi haline geldi?|İttihat ve Terakki|Hürriyet ve İtilaf|Ahrar Fırkası|Ahali Fırkası|İttihat ve Terakki iktidarında Türkçülük esas politika oldu.
3|15|Fikir|Kurtuluş Savaşı yıllarında Türkçülüğün yerini hangi fikir aldı?|Anadolu milliyetçiliği|Osmanlıcılık|İslamcılık|Batıcılık|Kurtuluş Savaşı’nda Anadolu Türkçülüğü öne çıktı.
3|15|Fikir|Batının sadece ilmini ve tekniğini almayı savunan kimdir?|Celal Nuri Bey|Abdullah Cevdet|Ziya Gökalp|Yusuf Akçura|Celal Nuri kültürün alınmamasını savundu.
3|15|Fikir|“Medeniyet tektir, o da batı medeniyetidir.” görüşünü savunan kimdir?|Abdullah Cevdet|Celal Nuri Bey|Ziya Gökalp|İsmail Gaspıralı|Abdullah Cevdet batının her şeyiyle alınmasını istedi.
3|15|Askerî|93 Harbi’nde Plevne’yi savunan komutan kimdir?|Osman Nuri Paşa|Gazi Muhtar Paşa|Enver Paşa|Alemdar Mustafa Paşa|Plevne’yi Osman Nuri Paşa yaklaşık bir yıl savundu.
3|16|Askerî|93 Harbi’nde Kafkas cephesinde direnen komutan kimdir?|Gazi Muhtar Paşa|Osman Nuri Paşa|Mithat Paşa|Enver Paşa|Kafkaslarda Gazi Muhtar Paşa direndi.
3|16|Askerî|1877-1878 Osmanlı-Rus Savaşı’ndan sonra imzalanan ilk antlaşma hangisidir?|Ayastefanos (Yeşilköy)|Berlin|Paris|Londra|3 Mart 1878’de Ayastefanos Antlaşması imzalandı.
3|16|Askerî|Ayastefanos Antlaşması’na göre Osmanlı Rusya’ya ne kadar savaş tazminatı ödeyecekti?|400.000 ruble|1 milyon altın|100.000 sterlin|Tazminat yoktu|Osmanlı 400.000 ruble tazminat ödeyecekti.
3|16|Askerî|Ayastefanos Antlaşması’nın değiştirilmesini isteyen devletler hangileridir?|İngiltere ve Avusturya|Fransa ve İtalya|Almanya ve İtalya|Yunanistan ve Sırbistan|Rusya’nın Ege’ye inmesinden İngiltere ve Avusturya rahatsız oldu.
3|16|Askerî|Berlin Antlaşması ile Beyazıt hangi devlete bırakıldı?|Osmanlı Devleti’ne|Rusya’ya|İngiltere’ye|Avusturya’ya|Beyazıt Türklere bırakıldı.
3|16|Askerî|Berlin Antlaşması ile Bosna-Hersek’in yönetimi hangi devlete verildi?|Avusturya|Rusya|Sırbistan|İtalya|Bosna-Hersek Avusturya tarafından işgal edilip yönetilecekti.
3|16|Askerî|Fransa 1881’de hangi Osmanlı toprağını işgal etti?|Tunus|Cezayir|Mısır|Kıbrıs|Fransa 1881’de Tunus’u işgal etti.
3|17|Askerî|1897 Osmanlı-Yunan Savaşı’nın sonucu nedir?|Osmanlı kazandı ama Avrupa kazanılan toprakları geri verdirdi|Osmanlı yenildi ve Girit’i kaybetti|Yunanistan bağımsızlığını kazandı|Savaş berabere bitti|Osmanlı Yenişehir ve Tırnova’yı aldı ama Avrupa geri verdirdi.
3|17|Askerî|İtalya Osmanlı’ya hangi tarihte savaş ilan etti?|28 Eylül 1911|8 Ekim 1912|18 Ekim 1912|1 Ekim 1911|İtalya 28 Eylül 1911’de savaş ilan etti.
3|17|Askerî|Trablusgarp’a karadan yardım gönderilememesinin nedeni nedir?|Mısır’ın İngiliz işgali altında olması|Çöl fırtınaları|Fransa’nın engel olması|Yolların bozuk olması|Mısır İngiliz işgalinde olduğu için karadan yardım gidemedi.
3|17|Askerî|Trablusgarp’ta halkı örgütleyen subaylardan biri kimdir?|Kolağası Mustafa Kemal|Osman Nuri Paşa|Gazi Muhtar Paşa|Alemdar Mustafa Paşa|Kurmay Binbaşı Enver ve Kolağası Mustafa Kemal halkı örgütledi.
3|17|Askerî|Trablusgarp Savaşı hangi antlaşmayla sona erdi?|Uşi Antlaşması|Londra Antlaşması|Bükreş Antlaşması|Atina Antlaşması|18 Ekim 1912 Uşi Antlaşması ile Trablusgarp İtalya’ya bırakıldı.
3|17|Askerî|Balkan ittifakının kurulmasında Rusya’nın izlediği politika hangisidir?|Pan-Slavizm|Pan-İslamizm|Pan-Cermenizm|Pan-Turanizm|Rusya’nın Pan-Slavist politikası ittifakı destekledi.
3|18|Askerî|Balkan ittifakının dışında kalan Balkan devleti hangisidir?|Romanya|Karadağ|Sırbistan|Bulgaristan|Romanya bu oluşumun dışında bırakıldı.
3|18|Askerî|I. Balkan Savaşı’nı başlatan devlet hangisidir?|Karadağ|Sırbistan|Bulgaristan|Yunanistan|8 Ekim 1912’de Karadağ’ın saldırısıyla savaş başladı.
3|18|Askerî|I. Balkan Savaşı sırasında bağımsızlığını ilan eden devlet hangisidir?|Arnavutluk|Bulgaristan|Romanya|Makedonya|Arnavutluk 1912’de bağımsızlığını ilan etti.
3|18|Askerî|Londra Antlaşması ile Osmanlı hangi hattın doğusuna çekildi?|Midye-Enez|Edirne-Kırklareli|Çatalca-İstanbul|Meriç-Tunca|30 Mayıs 1913 Londra Antlaşması ile Midye-Enez hattına çekildi.
3|19|Askerî|II. Balkan Savaşı sonunda Bulgaristan’ın topraklarını kaybettiği antlaşma hangisidir?|Bükreş Antlaşması|Londra Antlaşması|Uşi Antlaşması|Atina Antlaşması|10 Ağustos 1913 Bükreş Antlaşması ile Bulgaristan toprak kaybetti.
3|19|Askerî|29 Eylül 1913 İstanbul Antlaşması ile Bulgaristan Osmanlı’ya hangi yerleri bıraktı?|Edirne ve Kırklareli|Selanik ve Kavala|Sofya ve Filibe|Drama ve Dedeağaç|Bulgaristan Edirne ve Kırklareli’ni bıraktı.
3|19|Askerî|Atina Antlaşması ile hangi iki ada Osmanlı’da kaldı?|Gökçeada ve Bozcaada|Rodos ve İstanköy|Midilli ve Sakız|Girit ve Kıbrıs|Gökçeada ve Bozcaada dışındaki adalar Yunanistan’a verildi.
`;
