// Ünite 14 · Milli Mücadele’de cephe gerisi. Kaynak: inkilap-tarihi/pdf/ati101_unite14.pdf (kitap; "p" = PDF sayfası).

export const unit = {
  n: 14,
  title: 'Milli Mücadele’de Cephe Gerisi',
  short: 'Cephe gerisi',
  color: '#7A5C3E',
  e: '🌾',
  cards: [
    { id: '14-giris', e: '👥', t: 'Unutulan kahraman: halk', p: 4,
      s: ['Milli Mücadele’nin siyasi, askeri, diplomatik ve ekonomik yönleri **ayrıntılı** incelendi.',
          'Ama mücadeleye her şeyini veren **milletin** yeri çok az araştırıldı. Arşivlerde de bu konuda az bilgi vardır.',
          'Asker cepheye gitti. Geride **anne, baba, eş ve çocuk** kaldı.',
          'Peki onlar nasıl yaşadı? Bu soruya pek bakılmadı.',
          'Kitaba göre zaferin ve cumhuriyetin **gerçek sahibi halktır**.',
          'Bu yüzden halka bir **minnet borcu**, yani teşekkür borcu vardır.'],
      q: 'Ünitenin temel görüşüne göre zaferin ve cumhuriyetin gerçek sahibi kimdir?', a: 'Cephe gerisinde her şeyini veren halk',
      h: 'Cephe = asker. Cephe gerisi = asker gönderen ve onu besleyen halk.' },
    { id: '14-karayolu', e: '🛤️', t: 'Karayolları (1923)', p: 4,
      s: ['Cumhuriyet kurulduğunda bütün karayolları **18.300 km** idi.',
          'Bunun en çok **13.900 km**’si üst yapılı yoldu. Üst yapı sadece **kırma taştı**.',
          'İyi şose sayılabilecek yol yaklaşık **6.900 km** idi. Geri kalanı bozuktu.',
          'Bu kötü yollar romanlara da girdi.',
          '**Reşat Nuri Güntekin** bunu **Çalıkuşu**’nda anlattı. Yakup Kadri Karaosmanoğlu da yolculuk yazılarında anlattı.'],
      x: ['Şose = **taş döşenmiş**, düzeltilmiş araba yolu.',
          'Ham yol = üzerine **hiçbir şey döşenmemiş** toprak yol.'],
      q: 'Cumhuriyet kurulduğunda iyi şose sayılabilecek yol kaç km civarındaydı?', a: '6.900 km',
      h: '18.300 toplam, 13.900 üst yapılı, 6.900 iyi şose. Sayılar küçüldükçe yol iyileşiyor.' },
    { id: '14-kagni', e: '🐃', t: 'Kağnı kafilesi: Yaban', p: 5,
      s: ['**Yakup Kadri Karaosmanoğlu** **Yaban** romanını yazdı.',
          'Romanda cepheye malzeme taşıyan bir **kağnı kafilesini** anlattı.',
          'Kağnılar **gacır gacır** ses çıkarıyordu.',
          'Onları çeken **mandalar** çok zayıftı. Kemikleri derilerini delecek kadar sivriydi.',
          'Kafileyi yöneten insanlar kağnının içinde yatıyordu. **Yorgan, döşek** ve yiyecekleri de oradaydı.'],
      x: ['Kağnı = öküz ya da mandanın çektiği **iki tekerlekli** ağaç araba.'],
      q: 'Cepheye malzeme taşıyan kağnı kafilesini “Yaban” romanında anlatan yazar kimdir?', a: 'Yakup Kadri Karaosmanoğlu',
      h: 'Yaban = Yakup Kadri. İkisi de Y ile başlar.' },
    { id: '14-demiryolu', e: '🚂', t: 'Demiryolları (1923)', p: 5,
      s: ['Osmanlı’dan **4.138 km** demiryolu kaldı. Bu yollar yetersiz ve yıpranmıştı. Araç da azdı.',
          'Hatların çoğunu **yabancı şirketler** işletiyordu. **355 km**’si Rusların bırakıp gittiği hatlardı.',
          'Bütün hatlar **tek hattı**. Ruslardan kalan **Erzurum-Sarıkamış** hattı 232 km idi ve ayrıca dar hattı.',
          'Hatlar **Batı Anadolu ve Trakya**’da toplanmıştı. Ülkenin geri kalanında demiryolu yoktu.',
          'Toplam araç şuydu: **118 lokomotif**, 203 yolcu vagonu ve 1983 yük vagonu.'],
      q: 'Osmanlı’dan Türkiye Cumhuriyeti’ne kalan demiryolu uzunluğu ne kadardır?', a: '4.138 km',
      h: 'Demiryolu 4.138 km, hepsi tek hat, çoğu yabancının elinde.' },
    { id: '14-halide', e: '🪵', t: 'Trenlerin hâli: Halide Edip', p: 5,
      s: ['**Halide Edip Adıvar** o günlerin trenlerini anlattı.',
          'Kömür neredeyse **hiç yoktu**.',
          'Bu yüzden askerler için çalışan trenler **odunla** işliyordu.',
          'Vagonlar hep **üçüncü sınıf** ve eskiydi. Oturaklar **tahtaydı**, pencereler kırıktı.',
          'Her yer **tahtakurusuyla** doluydu.'],
      q: 'Halide Edip Adıvar’a göre askerlerin kullandığı trenler neyle işliyordu?', a: 'Odunla',
      h: 'Kömür yok, odun yakan tren, tahta oturak, kırık cam.' },
    { id: '14-deniz', e: '⛴️', t: 'Denizyolları', p: 5,
      s: ['Denizyolları **öteki ulaşım yollarından da kötüydü**.',
          'Türkiye’nin sahili çok uzundu: **8.272 km**. Bu, Avrupa’nın **en uzun sahiliydi**.',
          'Ama gemilerin toplam taşıma gücü sadece **35.000 ton** civarındaydı.',
          'Limanlar ve barınaklar yetersizdi. Gemi yapımı da azdı.',
          'Limanların çoğunu **yabancı şirketler** işletiyordu.'],
      q: 'Türkiye’nin sahil şeridi uzunluğu kaç km’dir?', a: '8.272 km',
      h: 'Sahil uzun (8.272 km), gemi az (35.000 ton).' },
    { id: '14-benzin', e: '⛽', t: 'Benzin ve kömür kıtlığı', p: 6,
      s: ['Benzin ve kömür kıtlığı **I. Dünya Savaşı** yıllarından beri vardı.',
          '**1918**’de 6. Ordu bölgesinde benzin yoktu. Bu yüzden **uçakla keşif** yapılamadı.',
          'Taşıma çok zordu. Bu yüzden bazı askerlerin **terhisi**, yani evine dönmesi geciktirildi.',
          'Batı Anadolu işgal altındaydı. Bu yüzden demiryolu kullanılamadı.',
          'Malzeme **araba, kağnı** ve yük hayvanlarıyla taşındı.'],
      q: 'Batı Anadolu’nun işgali cepheye malzeme taşınmasını nasıl etkiledi?', a: 'Demiryolundan yararlanma en aza indi, taşıma kağnı ve hayvanlarla yapıldı',
      h: 'Tren yok, benzin yok. Kağnı ve hayvan var.' },
    { id: '14-tekalif', e: '🐂', t: 'Taşıtlara el konulması', p: 6,
      s: ['Ordu, halkın taşıtlarını ve hayvanlarını **aldı**.',
          'Bunu **5 ve 10 numaralı Tekâlif-i Milliye Emirleriyle** yaptı.',
          'Bir kanun da çıkarıldı: **Mükellefiyet-i Nakliye-i Askeriye Kanunu**, yani Askeri Taşıma Yükümlülüğü Kanunu.',
          'Bu sırada bazı **suiistimaller** oldu.',
          'Köylünün tarlasını sürdüğü **iki öküzden biri** bile alındı.'],
      x: ['Suiistimal = **yetkiyi kötüye kullanma**.',
          'Mükellefiyet = **zorunlu yükümlülük**.'],
      q: 'Halkın taşıt ve hayvanlarına hangi emir ve kanunla el konuldu?', a: '5 ve 10 numaralı Tekâlif-i Milliye Emirleri ve Mükellefiyet-i Nakliye-i Askeriye Kanunu',
      h: 'Tekâlif-i Milliye 5 ve 10 + Nakliye kanunu: kağnı da öküz de orduya.' },
    { id: '14-okuz', e: '🌾', t: 'Öküz sorunu ve açlık tehlikesi', p: 6,
      s: ['Alınan hayvanlar **tarımın** da temel taşıydı.',
          'Bu yüzden **tarımsal üretim düştü**. Köylü zayıfladı.',
          'Erzurum milletvekili **Hüseyin Avni Bey** Mecliste uyardı.',
          'Şöyle dedi: Memleketi yaşatan **öküzlerdir**. Onlar da öldü. Gelecek sene **açlık** olacak.',
          'Bir de **sığır vebası** çıktı. Buna veba-i bakarî denir. Bu hastalık da hayvanları öldürdü.'],
      q: '“Memleketi yaşatan öküzlerdir, onlar da öldü” anlamındaki sözleri Mecliste söyleyen milletvekili kimdir?', a: 'Erzurum milletvekili Hüseyin Avni Bey',
      h: 'Öküz gitti, tarla ekilmedi, açlık geldi. Hüseyin Avni Bey uyardı.' },
    { id: '14-evler', e: '🏚️', t: 'Köy ve şehir evleri', p: 7,
      s: ['**Çalıkuşu**’nda bir köy evi anlatılır. Bu ev Çanakkale’nin **Zeyniler köyündedir**.',
          'Altta **ahır** vardır. Üste asma bir merdivenle çıkılır. Üstte **iki oda** vardır. Odalar zindan gibi karanlıktır.',
          '**Peyami Safa** **Mahşer** romanında yoksul bir şehir evini anlattı.',
          'Zemini topraktı. Parmaklık kırıktı. Pencere **gazete kâğıdıyla** yamanmıştı. Duvarlar nemliydi.',
          'Peyami Safa **Sözde Kızlar**’da ise zengin bir **köşk** anlattı. Köşkte avize, elektrik ve piyano vardı.',
          '**Yakup Kadri** de yalıyı ve Anadolu hanını anlattı. Handa ahırın üstünde **hasır serili** odalar vardı.'],
      x: ['Köy evi: **Çalıkuşu**, yazarı Reşat Nuri.',
          'Şehir evi: **Mahşer**, yazarı Peyami Safa.',
          'Köşk: **Sözde Kızlar**, yazarı Peyami Safa.'],
      q: 'Şehir evlerinin yoksul hâlini “Mahşer” adlı romanda anlatan yazar kimdir?', a: 'Peyami Safa',
      h: 'Peyami Safa iki ev anlattı: Mahşer’de yoksul ev, Sözde Kızlar’da köşk.' },
    { id: '14-ahsap', e: '🪚', t: 'Türk ev mimarisi: ahşap çatma', p: 7,
      s: ['Türk evlerinin tek yapım tekniği **ahşap çatma** tekniğidir.',
          'Evler **tek katlıdır** ya da bir **asma kat** eklenir.',
          'Odalar direkli bir **dış sofa** üzerine dizilir.',
          'İki oda arasında **eyvan** vardır. Eyvan, bir tarafı dışarıya açık bir odadır.',
          'Sokağa bakan yüz **kapalıdır**. Pencerelerde cam yoktur, **ahşap kapaklar** vardır.',
          'Ahşap ev **20. yüzyılın ilk çeyreğine** kadar Türklerin en yaygın evi oldu.'],
      x: ['Eyvan = **bir tarafı açık** oda.',
          'Sofa = odaların **açıldığı ortak alan**.'],
      q: 'Türk ev mimarisinde iki oda arasındaki, bir tarafı dışarıya açık bölüme ne denir?', a: 'Eyvan',
      h: 'Ahşap çatma + dış sofa + eyvan = klasik Türk evi.' },
    { id: '14-koylu', e: '👵', t: 'Köy hayatı ve köylü', p: 8,
      s: ['**Yakup Kadri** 1921’de köylerde yiyecek bulamadı.',
          'Halk **yarı yanmış buğdayı** iki taş arasında öğütüp yiyordu.',
          '**Mustafa Necati** şunu anlattı: Her köyde evlatlarını kaybetmiş yaşlılar **saban başına** geçti.',
          'Gerektiğinde bu yaşlılar **cephane** de taşıdı.',
          '**Mehmet Akif** de **Safahat**’ta köylünün yoksulluğunu anlattı.',
          'Köylünün sağlığı bitmişti. Damı çökmüştü. Borç faizi defter defter birikmişti.'],
      q: 'Köylünün yoksulluğunu Safahat’ta anlatan şair kimdir?', a: 'Mehmet Akif',
      h: 'Safahat = Mehmet Akif. Köylünün sırtındaki mintan bile tiftik tiftik.' },
    { id: '14-nine', e: '🧣', t: 'Cephane taşıyan nine', p: 9,
      s: ['**Mustafa Necati Bey** **Çerkeş** yakınlarında bir kadın kafilesi gördü. Kadınlar kağnıyla cephane taşıyordu.',
          'Bir nine karda **çıplak ayakla** yürüyordu.',
          'Ninenin tek bir **yorganı** vardı. Onu kucağındaki çocuğa değil, **kağnıya** örttü.',
          'Sebebini şöyle söyledi: “Kar yağıyor. **Millet malıdır**, nem kapmasın.”',
          'Nine cephaneyi ıslanmaktan korumak için bu fedakârlığı yaptı.'],
      q: 'Cephane taşıyan nine tek yorganını neden kağnıya örttü?', a: 'Millet malı olan cephane ıslanmasın diye',
      h: 'Yorgan çocuğa değil cephaneye: “Millet malıdır.”' },
    { id: '14-gazi', e: '🦿', t: 'Tek bacaklı Çanakkale gazisi', p: 10,
      s: ['**Sakarya** günlerinde **Mustafa Necati Bey** cepheye giden bir kafile gördü.',
          'Kafilede bir genç vardı. Gencin **bir ayağı tahtadandı**.',
          'Gerçek bacağını **Çanakkale**’de bir mermi götürmüştü.',
          'Genç artık savaşamadığı için üzülüyordu. Bu yüzden **tek hayvanına dört sandık** cephane yükledi ve yola çıktı.',
          'Kafile **dört gündür** yürüyordu.'],
      q: 'Mustafa Necati Bey’in anlattığı tahta bacaklı genç gazi bacağını nerede kaybetmişti?', a: 'Çanakkale’de',
      h: 'Çanakkale’de bacak gitti, Sakarya’ya cephane taşıdı.' },
    { id: '14-kure', e: '⛰️', t: 'Küre Dağındaki kadınlar', p: 10,
      s: ['Kadınların ve çocukların cephane taşıması bir **destan** gibidir.',
          'Ama bu aynı zamanda cephe gerisindeki **düzensizliğin** de bir örneğidir.',
          'Erzurum milletvekili **Mustafa Durak Bey** bunu Mecliste **eleştirdi**.',
          'O, **Küre beli**nde İnebolu’ya cephane taşıyan **yalın ayak** kadınlar görmüştü.',
          'Kafilenin başında 8-10 yaşında **Yaşar** adlı bir çocuk vardı.',
          'Köyün muhtarı şöyle dedi: Hayvanlarımız **cephane taşıya taşıya öldü**.'],
      q: 'Küre Dağı’nda cephane taşıyan kadınları Mecliste anlatıp eleştiren milletvekili kimdir?', a: 'Erzurum milletvekili Mustafa Durak Bey',
      h: 'Destan da var, düzensizlik de var. Mustafa Durak ağladı, Meclise anlattı.' },
    { id: '14-kayikci', e: '🚣', t: 'İnebolu ve Samsun kayıkçıları', p: 11,
      s: ['**11 Şubat 1921**’de Trabzon milletvekili **Ali Şükrü Bey** Mecliste konuştu.',
          '**İnebolu ve Samsun** kayıkçılarını anlattı.',
          'Kayıkçılar cephaneyi ve askeri eşyayı **bedava** taşıyordu.',
          'Halka bir ilan yapıldı: “Allah’ını seven sahile gidip cephane taşısın.”',
          'Ama bazı insanlar **zorla** da götürüldü.'],
      q: 'İnebolu ve Samsun kayıkçılarının cephaneyi bedava taşıdığını Mecliste anlatan milletvekili kimdir?', a: 'Trabzon milletvekili Ali Şükrü Bey',
      h: 'Kayıkçı = deniz = Trabzon’un Ali Şükrü’sü.' },
    { id: '14-yetim', e: '🏠', t: 'Şehit çocukları ve anneleri', p: 11,
      s: ['1922’de yaklaşık **10.000** şehit çocuğu için **yetimhaneler** açıldı.',
          'Ama **Mustafa Kemal Paşa**’ya göre böyle çocuklar bunun **en az yirmi katıydı**.',
          '**Ahmet Rasim Bey** bir şehit babasıydı. Oğlunu Çanakkale’de kaybetmişti.',
          'O, **Dumlupınar şehitliği** açıldığında bir **şehit annesini** anlattı. Anne oğlunun mezarını bulamamıştı.',
          'Adı bilinmeyen bir askerin mezarına sarıldı ve şöyle dedi: “**Bu benim oğlum olacak.**”'],
      q: '1922’de yaklaşık kaç şehit çocuğunun barınabileceği yetimhaneler açıldı?', a: '10.000',
      h: '10.000 yetime yer açıldı, ama yetim 20 katıydı.' },
    { id: '14-ramazan', e: '🌙', t: 'Ramazan ve bayramlar', p: 12,
      s: ['**Yahya Kemal Beyatlı** **Eğil Dağlar** adlı eserinde cephe gerisindeki Ramazanı anlattı.',
          'Ona göre o Ramazanda her zevk biraz **acı** gelecekti.',
          '**Kurban Bayramında** da kurbanlar kesildi.',
          'Kurbanların **eti ve derisiyle** cephedeki askerin ihtiyaçları karşılanmaya çalışıldı.'],
      q: 'Cephe gerisindeki Ramazan duygularını “Eğil Dağlar” eserinde anlatan kimdir?', a: 'Yahya Kemal Beyatlı',
      h: 'Eğil Dağlar = Yahya Kemal. Kurban derisi bile cepheye.' },
    { id: '14-israf', e: '💍', t: 'Düğünlerde israfın yasaklanması', p: 12,
      s: ['**25 Kasım 1920**’de **55 sayılı** bir kanun çıkarıldı.',
          'Adı **Düğünlerde Men’i İsrafat Kanunu** idi. Yani düğünlerde israfı yasaklayan kanun.',
          'Amaç düğünlerde **aşırı eğlenceyi** ve **aşırı harcamayı** önlemekti.',
          '**Çeyiz** sergilemek ve açıkta taşımak yasaklandı.',
          'Erkek tarafı **iki kattan fazla** elbise yaptıramazdı. **Bir günden fazla** çalgı çaldırılamazdı.',
          'Ziyafet, nişan, çevre töreni, hediye ve **köçek** oynatmak da yasaklandı.'],
      x: ['Men’i İsrafat = **israfın yasaklanması**.',
          '✅ Kanuna uygun: **tek gün** çalgılı sade bir düğün.',
          '❌ Kanuna aykırı: **çeyizi sergileyip** ziyafet vermek.'],
      q: 'Düğünlerde Men’i İsrafat Kanunu hangi tarihte çıkarıldı?', a: '25 Kasım 1920',
      h: 'Savaşta düğün sade olur: çeyiz yok, ziyafet yok, köçek yok.' },
    { id: '14-manzara', e: '🗺️', t: 'Anadolu’nun manzarası', p: 13,
      s: ['Anadolu’nun nüfusu yaklaşık **10 milyondu**. Nüfusun **%80**’i tarımla uğraşıyordu.',
          'Köylerde nüfusun **%80**’inin kadın, %20’sinin erkek olduğu tahmin edilir.',
          '16 Ekim 1921’de Konya milletvekili **Vehbi Efendi** şöyle dedi: Arabaları götürenler **kadınlardır**. Başka kaynak kalmadı.',
          '**8 Ağustos 1922**’de **Akşam** gazetesi de durumu yazdı. Köprü yoktu, elektrik yoktu.',
          'Başkumandan Ankara bağlarında bir **köylü evinde** kalıyordu.',
          'Erzakı, yani yiyecekleri **kadınlar ve çocuklar** taşıyordu.'],
      x: ['Köydeki 10 kişiden yaklaşık **8**’i kadın, **2**’si erkekti.'],
      q: 'Milli Mücadele’de köylerde yaşayan nüfusun yaklaşık yüzde kaçının kadın olduğu tahmin edilir?', a: '%80',
      h: 'Erkekler cephede. Bu yüzden köyde kalan 10 kişiden 8’i kadın.' }
  ],
  timeline: [
    [1918, '1918', 'Benzin yokluğundan 6. Ordu bölgesinde uçak keşfi yapılamadı'],
    [1920.9, '25 Kasım 1920', 'Düğünlerde Men’i İsrafat Kanunu (55 sayılı)'],
    [1921.11, '11 Şubat 1921', 'Ali Şükrü Bey kayıkçıları Mecliste anlattı'],
    [1921.79, '16 Ekim 1921', 'Vehbi Efendi kadınların katkısını anlattı'],
    [1922, '1922', 'Yaklaşık 10.000 şehit çocuğu için yetimhaneler açıldı'],
    [1922.6, '8 Ağustos 1922', 'Akşam gazetesi cephe gerisini anlattı'],
    [1923, '1923', 'Demiryolu 4.138 km, iyi şose 6.900 km'],
  ],
  pairs: [
    ['Çalıkuşu', 'Reşat Nuri Güntekin'], ['Yaban', 'Yakup Kadri Karaosmanoğlu'], ['Mahşer', 'Peyami Safa'],
    ['Safahat', 'Mehmet Akif'], ['Eğil Dağlar', 'Yahya Kemal Beyatlı'], ['Trenleri anlattı', 'Halide Edip Adıvar'],
    ['Öküzler öldü', 'Hüseyin Avni Bey'], ['Küre Dağı kadınları', 'Mustafa Durak Bey'], ['Kayıkçılar', 'Ali Şükrü Bey'],
    ['Cephane taşıyan nine', 'Mustafa Necati Bey'],
  ],
};

export const rows = `
14|4|Giriş|Ünitenin vurguladığına göre Milli Mücadele’nin hangi yönü en az incelenmiştir?|Milletin, yani cephe gerisindeki halkın yeri|Askeri kurumlar|Diplomatik faaliyetler|Mali mevzuat|Milletin mücadeledeki yeri hakkında pek az çalışma yapılmıştır.
14|4|Giriş|Ünitenin görüşüne göre Milli Mücadele zaferinin ve cumhuriyetin gerçek sahibi kimdir?|Halk|Sadece ordu|Yabancı devletler|İstanbul hükümeti|Gerçek sahiplerin halk olduğu unutulmuştur.
14|4|Yollar|Cumhuriyet kurulduğunda karayollarının toplam uzunluğu ne kadardı?|18.300 km|4.138 km|8.272 km|6.900 km|Toplam karayolu 18.300 km olarak tespit edildi.
14|4|Yollar|Cumhuriyet kurulduğunda üst yapılı yol miktarı kaç km’yi geçmiyordu?|13.900 km|18.300 km|6.900 km|2.400 km|Üst yapılı yol 13.900 km’yi geçmiyordu.
14|4|Yollar|O dönemde yolların üst yapısı neden ibaretti?|Kırma taş|Asfalt|Beton|Parke taşı|Üst yapı kırma taştan ibaretti.
14|4|Yollar|“İyi şose” sayılabilecek yol kaç km civarındaydı?|6.900 km|13.900 km|18.300 km|2.000 km|İyi şose 6.900 km civarındaydı.
14|4|Yollar|Bozuk yollarda yapılan yolculuğu “Çalıkuşu” romanında anlatan yazar kimdir?|Reşat Nuri Güntekin|Yakup Kadri Karaosmanoğlu|Peyami Safa|Halide Edip Adıvar|Çalıkuşu Reşat Nuri Güntekin’in romanıdır.
14|5|Yollar|Cepheye malzeme taşıyan kağnı kafilesini “Yaban” romanında anlatan kimdir?|Yakup Kadri Karaosmanoğlu|Reşat Nuri Güntekin|Mehmet Akif|Yahya Kemal Beyatlı|Yaban Yakup Kadri’nin romanıdır.
14|5|Yollar|Yaban’daki kağnı kafilesini çeken hayvanlar hangileridir?|Sıska mandalar|Atlar|Develer|Katırlar|Mandaların kalça kemikleri derilerini delecek kadar sivrilmişti.
14|5|Demiryolu|Osmanlı’dan Türkiye Cumhuriyeti’ne kalan demiryolu uzunluğu ne kadardır?|4.138 km|18.300 km|8.272 km|1.474 km|Kalan demiryolu 4.138 km’dir.
14|5|Demiryolu|Devralınan demiryollarının kaç km’si Rusların terk ettiği hatlardı?|355 km|232 km|1.474 km|3.783 km|355 km’si Kuzeydoğu Anadolu’da Rusların terk ettiği hatlardı.
14|5|Demiryolu|Ruslardan kalan hatlar içinde dar hat olan bölüm hangisidir?|Erzurum-Sarıkamış|Haydarpaşa-Mardin|İzmir-Aydın|Ankara-Eskişehir|Erzurum-Sarıkamış (232 km) dar hattı.
14|5|Demiryolu|1923’te demiryolları için hangisi doğrudur?|Bütün demiryolları tek hattı|Hepsi çift hattı|Hepsi devletin elindeydi|Tüm ülkeye yayılmıştı|Bütün demiryolları tek hattı.
14|5|Demiryolu|Yabancı şirketlerin işlettiği hatlar, Bağdat Demiryolu hariç, nerede yoğunlaşmıştı?|Batı Anadolu ve Trakya|Doğu Anadolu|Karadeniz kıyısı|Güneydoğu Anadolu|Hatlar Batı Anadolu ve Trakya’da yoğunlaşmıştı.
14|5|Demiryolu|1923’te demiryollarında kaç buharlı lokomotif vardı?|118|203|1983|355|118 buharlı lokomotif vardı.
14|5|Demiryolu|1923’te demiryollarında kaç yük vagonu vardı?|1983|203|118|4138|1983 yük vagonu vardı.
14|5|Demiryolu|Trenlerin kötü hâlini anlatan yazar kimdir?|Halide Edip Adıvar|Peyami Safa|Reşat Nuri Güntekin|Mehmet Akif|Halide Edip Adıvar trenleri tasvir etti.
14|5|Demiryolu|Halide Edip’e göre askerin ihtiyacı için çalışan trenler neyle işliyordu?|Odunla|Kömürle|Benzinle|Elektrikle|Kömür yok gibiydi, trenler odunla işliyordu.
14|5|Demiryolu|Halide Edip’in tasvirine göre vagonlar için hangisi yanlıştır?|Birinci sınıf ve yeniydi|Oturaklar tahtaydı|Pencereler kırıktı|Her yer tahtakurusu doluydu|Vagonlar üçüncü sınıf ve eskiydi.
14|5|Denizyolu|Kuruluş yıllarında en elverişsiz ulaşım alanı hangisiydi?|Denizyolları|Karayolları|Demiryolları|Havayolları|Denizyolları diğer alanlardan daha elverişsizdi.
14|5|Denizyolu|Türkiye’nin sahil şeridi uzunluğu ne kadardır?|8.272 km|4.138 km|18.300 km|35.000 km|Türkiye 8.272 km ile Avrupa’nın en uzun sahil şeridine sahiptir.
14|6|Denizyolu|Kuruluş yıllarında gemilerin toplam taşıma kapasitesi ne kadardı?|35.000 ton|8.272 ton|118.000 ton|1.983 ton|Taşıma kapasitesi 35.000 ton civarındaydı.
14|6|Denizyolu|Limanların önemli bir kısmını kim işletiyordu?|Yabancı şirketler|Devlet|Belediyeler|Ordu|Limanların çoğu yabancı şirketlerce işletiliyordu.
14|6|Nakliye|1918’de 6. Ordu bölgesinde uçak keşfi neden yapılamadı?|Benzin yokluğundan|Pilot olmadığından|Hava kötü olduğundan|Uçaklar düştüğünden|Benzin yokluğundan uçak keşfi yaptırılamadı.
14|6|Nakliye|Nakliye zorlukları I. Dünya Savaşı sonunda neye yol açtı?|Bazı askerlerin terhisinin gecikmesine|Ordunun büyümesine|Demiryollarının artmasına|Benzin fiyatının düşmesine|Nakliye zorluğu terhisleri geciktirdi.
14|6|Nakliye|Batı Anadolu’nun işgali yüzünden cepheye taşıma nasıl yapıldı?|Araba, kağnı ve yük hayvanlarıyla|Trenle|Gemiyle|Kamyonlarla|Demiryolu kullanılamadığı için kağnı ve hayvanlarla yapıldı.
14|6|Nakliye|Halkın taşıtları ve hayvanları hangi düzenlemelerle orduya alındı?|5 ve 10 numaralı Tekâlif-i Milliye Emirleri ve Mükellefiyet-i Nakliye-i Askeriye Kanunu|Men’i İsrafat Kanunu|Hıyanet-i Vataniye Kanunu|Teşkilat-ı Esasiye Kanunu|Tekâlif-i Milliye Emirleri ve nakliye kanunuyla alındı.
14|6|Nakliye|Hayvanlara el konulmasında yaşanan suiistimale örnek hangisidir?|Köylünün tarlasını sürdüğü iki öküzden birinin alınması|Hayvanlara para ödenmesi|Hayvanların geri verilmesi|Sadece atların alınması|Kanundan fazla hayvan, hatta iki öküzden biri alındı.
14|6|Nakliye|Hayvanlara el konulmasının ekonomiye etkisi ne oldu?|Tarımsal üretim düştü ve köylü zayıfladı|Tarım gelişti|Sanayi büyüdü|Ticaret arttı|Hayvanlar tarımın temel taşıydı, üretim düştü.
14|6|Nakliye|“Efendi memleketi yaşatan öküzlerdir, onlar da öldü” diyen Erzurum milletvekili kimdir?|Hüseyin Avni Bey|Mustafa Durak Bey|Ali Şükrü Bey|Vehbi Efendi|Hüseyin Avni Bey bu sözleri söyledi.
14|6|Nakliye|Cepheye taşımada kullanılan hayvanları kıran hastalık hangisidir?|Sığır vebası (veba-i bakarî)|Kolera|İspanyol Gribi|Şap|Veba-i bakarî büyük telefata yol açtı.
14|6|Nakliye|Batı cephesinde zaferden sonra ordudaki hayvan ve taşıtlar için ne istendi?|Çiftçilere dağıtılması|Satılması|Orduda kalması|Yabancılara verilmesi|Çiftçilere, mümkünse iç bölgelere dağıtılması istendi.
14|7|Evler|Çalıkuşu’nda anlatılan köy evi hangi köydedir?|Çanakkale’nin Zeyniler köyü|Ankara’nın Çankaya köyü|Konya’nın Meram köyü|İzmir’in Seydiköy’ü|Zeyniler köyündeki bir ev anlatılır.
14|7|Evler|Çalıkuşu’ndaki köy evinin yapısı nasıldır?|Altta ahır, üstte asma merdivenle çıkılan iki oda|Üç katlı taş ev|Bahçeli köşk|Tek odalı çadır|Altta ahır, üstte iki oda vardı.
14|7|Evler|Şehir evini “Mahşer” adlı romanında anlatan yazar kimdir?|Peyami Safa|Reşat Nuri Güntekin|Yakup Kadri Karaosmanoğlu|Halide Edip Adıvar|Mahşer Peyami Safa’nındır.
14|7|Evler|Zengin bir köşkü “Sözde Kızlar” romanında anlatan yazar kimdir?|Peyami Safa|Yakup Kadri Karaosmanoğlu|Mehmet Akif|Reşat Nuri Güntekin|Sözde Kızlar Peyami Safa’nındır.
14|7|Evler|Bir Anadolu hanını anlatan yazar kimdir?|Yakup Kadri Karaosmanoğlu|Peyami Safa|Ahmet Rasim|Halide Edip Adıvar|Hüseyin Çavuş’un hanını Yakup Kadri anlattı.
14|7|Evler|Türk konut mimarisinin tek yapı tekniği hangisidir?|Ahşap çatma|Taş yığma|Betonarme|Kerpiç kubbe|Türk evinin tekniği ahşap çatmadır.
14|8|Evler|Türk ev mimarisinde iki oda arasındaki, bir tarafı dışarıya açık oda hangisidir?|Eyvan|Sofa|Kerevet|Selamlık|Eyvan bir tarafı açık odadır.
14|8|Evler|Klasik Türk evinde pencereler nasıldı?|Camsız, ahşap kapaklı|Büyük camlı|Demir parmaklıklı ve camlı|Hiç pencere yoktu|Pencereler camsız ve ahşap kapaklıydı.
14|8|Evler|Ahşap ev Türklerin başlıca konut tipi olarak ne zamana kadar sürdü?|20. yüzyılın ilk çeyreğine kadar|16. yüzyıla kadar|18. yüzyıla kadar|Günümüze kadar|20. yüzyılın ilk çeyreğine kadar sürdü.
14|8|Evler|Kitaba göre ahşabın evde kullanımını belirleyen en önemli faktörler nelerdir?|Yaşama biçimleri ve gelenekler|Malzemenin fiyatı ve ulaşım ağları|Mimarlık mevzuatı ve imar kararları|Orman rezervleri ve bölgesel iklim|En önemli faktörler yaşama biçimi ve geleneklerdir.|Usta loncaları ve kereste ticaret yolları
14|8|Köy|Yakup Kadri’ye göre 1921’de köylüler neyle geçiniyordu?|İki taş arasında öğüttükleri yarı yanmış buğdayla|Pirinçle|Etle|Yardım unuyla|Yarı yanmış buğday tanelerinden yapılan sert hamurla geçiniyorlardı.
14|8|Köy|Köylü kadınları ve evlatlarını kaybetmiş ihtiyarları anlatan kimdir?|Mustafa Necati|Mehmet Akif|Peyami Safa|Vehbi Efendi|Mustafa Necati bu görüşleri dile getirdi.
14|8|Köy|Köylünün yoksulluğunu Safahat’ta anlatan şair kimdir?|Mehmet Akif|Yahya Kemal|Namık Kemal|Ziya Gökalp|Safahat Mehmet Akif’indir.
14|9|Cephane|Mustafa Necati Bey cephane taşıyan kadın kafilesine nerede rastladı?|Çerkeş önlerinde|Küre belinde|İnebolu’da|Sakarya’da|Çerkeş önlerinde kağnılarla cephane taşıyan kadınlar gördü.
14|9|Cephane|Cephane taşıyan nine tek yorganını nereye örttü?|Kağnıdaki cephanenin üstüne|Torununun üstüne|Kendi üstüne|Mandanın üstüne|Cephane ıslanmasın diye kağnıya örttü.
14|9|Cephane|Nine yorganını kağnıya örterken ne dedi?|Millet malıdır, nem kapmasın|Çok soğuk|Çocuk uyusun|Yorgan eskidi|“Kar sepeliyor, millet malıdır, nem kapmasın” dedi.
14|10|Cephane|Mustafa Necati Bey tahta bacaklı gaziye hangi günlerde rastladı?|Sakarya zaferinin beklendiği günlerde|Çanakkale savaşında|Mudanya görüşmelerinde|İzmir’in kurtuluşunda|Milletin Sakarya’dan zafer müjdesi beklediği günlerdi.
14|10|Cephane|Tahta bacaklı gazi tek hayvanına kaç sandık cephane yüklemişti?|Dört|İki|On|Bir|Tek hayvanına dört sandık yüklemişti.
14|10|Cephane|Kadın ve çocukların cephane taşıması kitapta destanın yanında neyin örneği olarak da görülür?|Cephe gerisindeki düzensizliğin|Ordunun gücünün|Demiryolunun gelişmesinin|Ekonomik refahın|Cephe gerisindeki düzensizliğin örneği sayılır.
14|10|Cephane|Küre Dağı’nda cephane taşıyan kadınları Mecliste anlatan milletvekili kimdir?|Mustafa Durak Bey|Hüseyin Avni Bey|Ali Şükrü Bey|Vehbi Efendi|Erzurum milletvekili Mustafa Durak Bey anlattı.
14|10|Cephane|Küre Dağı’ndaki kadınlar cephaneyi nereye taşıyordu?|İnebolu’ya|Samsun’a|Ankara’ya|Sakarya’ya|Muhtara göre kadınlar İnebolu’ya cephane götürüyordu.
14|10|Cephane|Küre’deki kafilenin başındaki çocuğun adı nedir?|Yaşar|Mehmet|Ali|Hasan|Çocuk adını Yaşar olarak söyledi.
14|11|Cephane|Muhtara göre köylülerin hayvanları neden yoktu?|Cephane taşıya taşıya öldüler|Satıldılar|Kaçtılar|Yunanlılar aldı|Hayvanlar cephane taşırken öldü.
14|11|Cephane|İnebolu ve Samsun kayıkçılarının cephaneyi bedava taşıdığını Mecliste anlatan milletvekili kimdir?|Trabzon milletvekili Ali Şükrü Bey|Erzurum milletvekili Hüseyin Avni Bey|Konya milletvekili Vehbi Efendi|Erzurum milletvekili Mustafa Durak Bey|Ali Şükrü Bey anlattı.
14|11|Cephane|Ali Şükrü Bey kayıkçılar konusundaki konuşmasını hangi tarihte yaptı?|11 Şubat 1921|25 Kasım 1920|16 Ekim 1921|8 Ağustos 1922|11 Şubat 1921’de konuştu.
14|11|Şehit|1922’de yaklaşık kaç şehit çocuğunun barınabileceği yetimhaneler açıldı?|10.000|1.000|100.000|20.000|Yaklaşık 10.000 şehit çocuğu için yetimhane açıldı.
14|11|Şehit|Mustafa Kemal Paşa’ya göre yetim çocukların gerçek sayısı açılan yerin kaç katıydı?|En az yirmi katı|İki katı|Yarısı|Beş katı|Bu durumdaki çocuklar en az yirmi misliydi.
14|12|Şehit|Dumlupınar şehitliğinde oğlunun mezarını arayan şehit annesini anlatan kimdir?|Ahmet Rasim Bey|Mustafa Necati Bey|Peyami Safa|Yahya Kemal|Ahmet Rasim Bey anlattı.
14|12|Şehit|Ahmet Rasim Bey oğlunu hangi cephede kaybetmişti?|Çanakkale|Sakarya|Kafkas|Dumlupınar|Oğlunu Çanakkale cephesinde kaybetmişti.
14|12|Bayram|Cephe gerisindeki Ramazan duygularını “Eğil Dağlar” eserinde anlatan kimdir?|Yahya Kemal Beyatlı|Mehmet Akif|Halide Edip|Ziya Gökalp|Eğil Dağlar Yahya Kemal’indir.
14|12|Bayram|Kurban Bayramı’nda kesilen kurbanlardan nasıl yararlanıldı?|Eti ve derisiyle cephedeki askerin ihtiyaçları karşılandı|Hepsi satıldı|Yabancılara verildi|Hiç kurban kesilmedi|Et ve derilerle askerin ihtiyacı karşılanmaya çalışıldı.
14|12|Düğün|Düğünlerde Men’i İsrafat Kanunu hangi tarihte çıkarıldı?|25 Kasım 1920|11 Şubat 1921|23 Nisan 1920|8 Ağustos 1922|25 Kasım 1920’de çıkarıldı.
14|12|Düğün|Düğünlerde Men’i İsrafat Kanunu’nun sayısı kaçtır?|55|143|14|10|55 sayılı kanundur.
14|12|Düğün|Düğünlerde Men’i İsrafat Kanunu’nun amacı nedir?|Düğünlerde aşırı eğlence ve tüketimi önlemek|Düğünleri tamamen yasaklamak|Vergiyi artırmak|Nüfusu artırmak|Aşırı eğlence ve tüketimin önüne geçmek amaçlandı.
14|12|Düğün|Düğünlerde Men’i İsrafat Kanunu ile yasaklananlar arasında hangisi yoktur?|Nikâh kıyılması|Çeyiz sergilenmesi|Ziyafet verilmesi|Köçek oynatılması|Nikâh yasaklanmadı.
14|12|Düğün|Kanuna göre düğünlerde çalgı en fazla kaç gün çalınabilirdi?|Bir gün|Üç gün|Bir hafta|Hiç çalınamazdı|Bir günden fazla çalgı çalınması yasaktı.
14|13|Manzara|Milli Mücadele döneminde Anadolu’nun nüfusu yaklaşık ne kadardı?|10 milyon|20 milyon|5 milyon|40 milyon|Nüfusun 10 milyon civarında olduğu tekrarlanmıştır.
14|13|Manzara|Milli Mücadele döneminde nüfusun yüzde kaçı tarımla uğraşıyordu?|%80|%20|%50|%95|Nüfusun %80’i tarımla uğraşıyordu.
14|13|Manzara|Köylerde yaşayan nüfusun yaklaşık yüzde kaçı erkekti?|%20|%80|%50|%10|Köylerde %80 kadın, %20 erkek olduğu tahmin edilir.
14|13|Manzara|“Arabaları götüren kimlerdir? ... kadınlardır” diyen Konya milletvekili kimdir?|Vehbi Efendi|Hüseyin Avni Bey|Ali Şükrü Bey|Mustafa Durak Bey|Vehbi Efendi 16 Ekim 1921’de böyle dedi.
14|13|Manzara|“Zavallı Anadolu sanatsız, insansız, ziraatsiz, parasız” diyen milletvekili kimdir?|Hüseyin Avni Bey|Vehbi Efendi|Mustafa Durak Bey|Ali Şükrü Bey|Erzurum milletvekili Hüseyin Avni Bey söyledi.
14|13|Manzara|Cephe gerisini anlatan yazı hangi gazetede çıktı?|8 Ağustos 1922 tarihli Akşam gazetesi|Hâkimiyet-i Milliye|İrade-i Milliye|Anadolu’da Yenigün|8 Ağustos 1922 tarihli Akşam gazetesinde yer aldı.
14|13|Manzara|Akşam gazetesine göre Başkumandan Ankara’da nerede kalıyordu?|Ankara bağlarında bir köylü meskeninde|Bir sarayda|Bir otelde|Bir yalıda|Ankara bağlarında bir köylü evinde yatıp kalkıyordu.
14|13|Manzara|Akşam gazetesine göre ordunun erzakını kimler taşıyordu?|Kadınlar ve çocuklar|Trenler|Kamyonlar|Yabancı şirketler|Erzakı kadınlar ve çocuklar taşıyordu.
14|14|Sonuç|Ünitenin sonucuna göre büyük zaferi meydana getiren kimdir?|Elindeki bütün imkânları seferber eden Türk milleti|Sadece subaylar|Yabancı yardımlar|İstanbul hükümeti|Zaferi bütün imkânlarını seferber eden Türk milleti kazandı.
14|14|Sonuç|TBMM gizli celse zabıtlarına göre köylerde asker vermeyen aile var mıydı?|Asker vermeyen hiçbir aile yoktu|Ailelerin yarısı asker vermedi|Sadece zengin aileler verdi|Sadece şehirler verdi|Köylerde asker vermeyen hiçbir aile yoktu.
`;
