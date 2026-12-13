// Ünite 4 · İnsan Kaynakları Yönetimi ve Hukuk. Kaynak: insan-kaynaklari/pdf/mip113_sunump_unite4.pdf (sunum, "p" = PDF sayfası).

export const unit = {
  n: 4,
  title: 'İnsan Kaynakları Yönetimi ve Hukuk',
  short: 'İş hukuku',
  color: '#5B4B8A',
  e: '⚖️',
  cards: [
    { id: '4-giris', e: '🏛️', t: 'İşletme ve hukuk', p: 2,
      s: ['İşletmeler ülkenin **hukuki düzenlemelerine** göre çalışmak zorundadır.',
          'Bu düzenlemeler sınırlamalar, yükümlülükler ve teşvikler getirir.',
          'Uyulmazsa ciddi **yaptırımlar** gelir.',
          'Bu düzenlemelerden en çok etkilenen alan **insan kaynakları yönetimidir**.'],
      q: 'Hukuki düzenlemelerden en çok etkilenen alan hangisidir?', a: 'İnsan kaynakları yönetimi',
      h: 'Hukuk = oyunun kuralları. İK bu kurallarla oynar.' },
    { id: '4-bagimli', e: '👷', t: 'Bağımlı ve bağımsız çalışanlar', p: 2,
      s: ['**Bağımsız çalışanlar**, kimsenin emri altına girmeden kendi hesabına çalışır.',
          '**Bağımlı çalışanlar** işçiler ve **memurlardır**.',
          'Memurlar kamu hukukuna göre çalışır. Bu yüzden iş hukukuna **girmez**.',
          'Memurların ilişkilerini **idare hukuku** düzenler.',
          '**İş hukuku**, işçi, işveren ve devlet arasındaki ilişkileri düzenler.'],
      x: ['Bağımsız çalışan örnekleri: işverene bağlı olmayan mimar, hekim, avukat, mali müşavir, esnaf'],
      q: 'Memurlar neden iş hukukunun kapsamına girmez?', a: 'Kamu hukuku statüsüne göre çalıştıkları için',
      h: 'Memur = idare hukuku. İşçi = iş hukuku.' },
    { id: '4-kaynak', e: '📚', t: 'İş hukukunun üç kaynak grubu', p: 3,
      s: ['İş hukukunun kaynakları **üç** grupta toplanır.',
          'Bunlar resmi kaynaklar, **özel** kaynaklar ve **uluslararası** kaynaklardır.'],
      x: ['1. Resmi: anayasa, yasalar, tüzükler, yönetmelikler, yargı kararları', '2. Özel: toplu iş sözleşmesi, iş sözleşmesi, iç yönetmelik, iş yeri uygulaması', '3. Uluslararası: ILO sözleşmeleri, ikili anlaşmalar'],
      q: 'İş hukukunun kaynakları hangi üç grupta toplanır?', a: 'Resmi, özel ve uluslararası kaynaklar',
      h: 'ROU: Resmi, Özel, Uluslararası.' },
    { id: '4-anayasa', e: '📜', t: 'Anayasa', p: 4,
      s: ['Resmi kaynakların başında ve tüm kaynakların üstünde **anayasa** gelir.',
          '1982 Anayasası’nın **11. maddesi** anayasanın herkesi bağladığını söyler.',
          '2. maddedeki **sosyal devlet** ilkesi iş hukukunun temelidir.',
          'Anayasanın **49. ve sonraki** maddeleri çalışma yaşamına ilişkin hakları düzenler.'],
      x: ['İş ilişkisinde de geçerli haklar:', 'Eşitlik ilkesi, m. 10', 'Kişi dokunulmazlığı, m. 17', '**Angarya yasağı**, m. 18', 'Özel yaşamın korunması, m. 20', 'Haberleşme özgürlüğü, m. 22', 'Düşünce özgürlüğü, m. 25 ve 26', 'Angarya: karşılıksız, zorla çalıştırma'],
      q: 'İş hukukunda tüm kaynakların üstünde yer alan kaynak hangisidir?', a: 'Anayasa',
      h: 'Anayasa = piramidin tepesi.' },
    { id: '4-yasa', e: '📘', t: 'İş yasaları', p: 5,
      s: ['Devlet, çalışanları korumak için çalışma yaşamına **müdahale** eder.',
          'Bu müdahalenin araçlarından biri **iş yasalarıdır**.',
          'Bireysel iş ilişkilerini düzenleyen temel yasa **4857 sayılı İş Kanunu**’dur.',
          'Toplu ilişkileri **2821** ve **2822** sayılı kanunlar düzenler.'],
      x: ['4857 sayılı İş Kanunu: 22.05.2003', '854 sayılı **Deniz İş** Kanunu: 1967, gemi adamları için', '5953 sayılı **Basın İş** Kanunu: 1952, gazeteciler için', '2821 sayılı Sendikalar Kanunu: 1983', '2822 sayılı Toplu İş Sözleşmesi, Grev ve Lokavt Kanunu: 1983', '818 sayılı Borçlar Kanunu: 1926, hizmet akdi hükümleri'],
      q: 'Gazetecilerin işverenleriyle ilişkilerini düzenleyen kanun hangisidir?', a: '5953 sayılı Basın İş Kanunu',
      h: '4857 genel, 854 deniz, 5953 basın.' },
    { id: '4-yurutme', e: '⚖️', t: 'Yürütme kaynakları ve yargı kararları', p: 6,
      s: ['Yürütme organı yasaların verdiği yetkiyle **tüzük ve yönetmelik** çıkarır.',
          'Bunlar yasalardan **daha somuttur**. Kolayca değiştirilebilir.',
          '**Yargı kararları** benzer olaylarda kural olarak **bağlayıcı değildir**.',
          'Ama **içtihadı birleştirme** kararları **bağlayıcıdır**.'],
      x: ['İçtihadı birleştirme kararı: Yüksek mahkemenin, farklı kararları tek bir görüşte birleştiren kararı'],
      q: 'Hangi yargı kararları benzer olaylarda bağlayıcıdır?', a: 'İçtihadı birleştirme kararları',
      h: 'Normal karar = örnek. İçtihadı birleştirme = kural.' },
    { id: '4-ozel', e: '🤝', t: 'Özel kaynaklar', p: 6,
      s: ['**Toplu iş sözleşmesi**, sendika ile işveren arasında yapılır. **Emredici** niteliktedir.',
          '**İş sözleşmesi**, bireysel iş ilişkisinin temelidir.',
          '**İç yönetmelik**, işverenin **tek taraflı** hazırladığı genel çalışma kurallarıdır.',
          '**İş yeri uygulaması**, sözleşmelerde olmayan ve işverenin tek taraflı başlattığı uygulamalardır.'],
      x: ['İş yeri uygulaması örneği: sözleşmede yokken ikramiye, giyecek ya da yakacak yardımı vermek'],
      q: 'Sözleşmelerde bulunmayan ve işverence tek taraflı başlatılan uygulamalara ne denir?', a: 'İş yeri uygulamaları',
      h: 'İç yönetmelik = yazılı kural. İş yeri uygulaması = alışkanlık hâline gelen jest.' },
    { id: '4-yonetim', e: '🧑‍💼', t: 'İşverenin yönetim hakkı', p: 7,
      s: ['Yasalar ve sözleşmeler her sorunu **çözemez**.',
          'İş sözleşmesi görevleri genelde **ana çizgileriyle** belirler. Ayrıntıya girmez.',
          'Ayrıntıları işveren **yönetim hakkıyla** düzenler.',
          'Yönetim hakkı, iş ilişkisinin doğasından ya da **psikolojik sözleşmeden** kaynaklanır.'],
      q: 'İşverenin yönetim hakkı nereden kaynaklanır?', a: 'İş ilişkilerinin doğasından veya psikolojik sözleşmeden',
      h: 'Sözleşme iskeleti çizer. Yönetim hakkı eti koyar.' },
    { id: '4-ulus', e: '🌐', t: 'Uluslararası kaynaklar', p: 8,
      s: ['Birden fazla devletin ortak kararlaştırdığı kurallar **uluslararası** kaynaklardır.',
          'Bunlar **çok taraflı** ve **iki taraflı** anlaşmalar olarak ikiye ayrılır.',
          'Çok taraflı sözleşmeleri **ILO**, yani Uluslararası Çalışma Örgütü hazırlar.',
          'Türkiye **1964**’ten itibaren başta Almanya olmak üzere birçok ülkeyle işçi gönderme anlaşması yaptı.'],
      x: ['Çok taraflı anlaşma örnekleri: Avrupa Kömür ve Çelik Topluluğu Antlaşması, Avrupa Birliği Antlaşması, **Avrupa Sosyal Şartı**'],
      q: 'Uluslararası çalışma sözleşmelerini hangi kuruluş hazırlar?', a: 'Uluslararası Çalışma Örgütü, yani ILO',
      h: 'ILO = dünyanın iş hukuku bürosu.' },
    { id: '4-isci', e: '🧑‍🔧', t: 'İşçi, çırak ve stajyer', p: 9,
      s: ['İş Kanunu’na göre **işçi**, bir iş sözleşmesine dayanarak çalışan **gerçek kişidir**.',
          'Çırak ve stajyer İş Kanunu’nda **tanımlanmaz**. 77. madde dışında kanun kapsamında değildir.',
          'Çünkü çıraklık ve stajyerliğin amacı **öğrenme ve eğitimdir**.',
          '**Çıraklık sözleşmesi** yazılı yapılmak zorundadır.',
          '**Stajyer** ne işçi ne çırak sayılır.'],
      q: 'İş Kanunu’na göre işçi kimdir?', a: 'Bir iş sözleşmesine dayanarak çalışan gerçek kişi',
      h: 'İşçi = sözleşme + gerçek kişi. Stajyer = ne işçi ne çırak.' },
    { id: '4-isveren', e: '🏢', t: 'İşveren, alt işveren, işveren vekili', p: 10,
      s: ['**İşveren**, işçi çalıştıran gerçek ya da tüzel kişidir.',
          '**Alt işveren**, asıl işverenden yardımcı ya da uzmanlık isteyen bir işi alan işverendir.',
          'Asıl işverenin işçileri alt işverene geçerse **hakları kısıtlanamaz**.',
          '**İşveren vekili**, işveren adına hareket eden ve yönetimde görev alan kişidir.',
          'İşveren vekilinin işlemlerinden **doğrudan işveren** sorumludur.'],
      x: ['Muvazaa: Görünüşte alt işveren, gerçekte hile. Bu durumda alt işverenin işçileri baştan asıl işverenin işçisi sayılır.'],
      q: 'İşveren vekilinin işçilere karşı işlemlerinden kim sorumludur?', a: 'Doğrudan işveren',
      h: 'Vekil imzalar, işveren öder.' },
    { id: '4-isyeri', e: '🏭', t: 'İş yeri ve işletme', p: 11,
      s: ['**İş yeri**, mal ve hizmet üretmek için unsurların ve işçinin birlikte örgütlendiği birimdir.',
          'İş yerinin **teknik** bir amacı vardır.',
          '**İşletme** ise iş yerinden **daha geniş** ve iktisadi bir kavramdır.',
          'İşletme bir ya da birden fazla iş yerini kapsar. **İktisadi** hesap güder.'],
      q: 'İş yeri ile işletme arasındaki fark nedir?', a: 'İşletme daha geniştir, iş yerlerini kapsar ve iktisadi amaç güder',
      h: 'İş yeri = bir fabrika. İşletme = fabrikaların hepsi + kâr hesabı.' },
    { id: '4-sozlesme', e: '✍️', t: 'İş sözleşmesi ve unsurları', p: 12,
      s: ['**İş sözleşmesi**, işçinin bağımlı iş görmeyi, işverenin ücret ödemeyi üstlendiği sözleşmedir.',
          'Haklar ve yükümlülükler işçinin **fiilen işe başladığı** gün başlar.',
          'İş sözleşmesinin **üç** unsuru vardır.'],
      x: ['Unsurlar: 1. İş görme, 2. Ücret, 3. **Bağımlılık**', 'Yazılı yapılması zorunlu sözleşmeler:', 'Süresi **bir yıl** ve daha fazla olanlar', 'Çağrı üzerine çalışma sözleşmeleri', 'Takım sözleşmesi'],
      q: 'Aşağıdakilerden hangisi iş sözleşmesinin unsurlarından biridir?', a: 'Bağımlılık',
      h: 'İş + Ücret + Bağımlılık = İş sözleşmesi.' },
    { id: '4-turler', e: '🗂️', t: 'İş sözleşmesi türleri', p: 13,
      s: ['**Süreksiz iş**: En çok **30 iş günü** süren iş. Daha uzun süren işe sürekli iş denir.',
          '**Belirsiz süreli**: Bir süreye bağlı olmayan sözleşme.',
          '**Belirli süreli**: Belli bir süreye ya da işin bitmesine bağlı, yazılı sözleşme.',
          '**Kısmi süreli**: Tam süreli işçiye göre önemli ölçüde **daha az** çalışmayı öngörür.'],
      x: ['Çağrı üzerine çalışma: özellikle otel ve eğlence yerlerinde **ekstra işçi** olarak', 'Takım sözleşmesi: bir grup işçi ile tek işveren arasında. Örnek: yükleme, boşaltma, inşaat, mevsimlik işler'],
      q: 'İş Kanunu’na göre en çok kaç iş günü süren işlere süreksiz iş denir?', a: '30 iş günü',
      h: '30 güne kadar süreksiz, 30’u aşarsa sürekli.' },
    { id: '4-deneme', e: '🧪', t: 'Deneme süresi', p: 15,
      s: ['İş sözleşmesine **deneme süresi** konulabilir.',
          'Deneme süresi en çok **iki ay** olabilir.',
          'Toplu iş sözleşmeleriyle **dört aya** kadar uzatılabilir.'],
      q: 'İş Kanunu’na göre deneme süresi en çok kaç ay olabilir?', a: 'İki ay, toplu iş sözleşmesiyle dört aya kadar',
      h: 'Deneme: 2 ay, TİS ile 4 ay.' },
    { id: '4-iscibor', e: '📋', t: 'İşçinin borçları', p: 15,
      s: ['İş sözleşmesi **iki tarafa** da borç yükler.',
          '**İş görme borcu** işçinin temel borcudur. Bunun için **Borçlar Kanunu**’na başvurulur.',
          '**Talimata uyma borcu**, işverenin yönetim hakkının sonucudur.',
          '**Sadakat borcu**, işin işverenin yararına yapılmasını gerektirir.',
          '**Rekabet etmeme borcu**, sadakat borcunun içindedir.'],
      x: ['İşçinin dört borcu: iş görme, talimata uyma, sadakat, rekabet etmeme'],
      q: 'Aşağıdakilerden hangisi işçinin iş sözleşmesinden doğan borçlarından biridir?', a: 'Sadakat borcu',
      h: 'İşçi: Çalış, uy, sadık ol, rakip olma.' },
    { id: '4-isverenbor', e: '💵', t: 'İşverenin borçları', p: 16,
      s: ['İşverenin **temel** borcu **ücret ödeme** borcudur.',
          'Ücret olmadan iş sözleşmesinden söz edilemez.',
          'Ücret işçinin geçim kaynağı olduğu için **anayasal güvence** altındadır.',
          'İşveren işçiyi tehlikelere karşı **koruma ve gözetme** borcu taşır.'],
      x: ['İşverenin borçları:', 'Ücret ödeme', 'Koruma ve gözetme, Borçlar Kanunu m. 332', '**Eşit davranma**', 'Özlük dosyası düzenleme, İş Kanunu m. 75', 'Alet ve malzeme verme, Borçlar Kanunu m. 331'],
      q: 'İşverenin iş sözleşmesinden doğan temel borcu nedir?', a: 'Ücret ödeme borcu',
      h: 'İşveren: Öde, koru, eşit davran, dosya tut, alet ver.' },
    { id: '4-esit', e: '🟰', t: 'Eşit davranma borcu', p: 17,
      s: ['Eşit davranma, **benzer durumdaki** kişilere farklı işlem yapmamaktır.',
          'Ücretlerde nitelik farkına göre ayrım **yapılabilir**.',
          'İş sözleşmesinin **feshinde** kural olarak eşit davranma borcu aranmaz.',
          'Ama **cinsiyet** ve **gebelik** nedeniyle farklı işlem yapılamaz.',
          'Aykırılıkta işçi **dört aya kadar** ücreti tutarında tazminat isteyebilir.'],
      x: ['Mutlak uygulanmayan durumlar: ücretler, işe alma, fesih', 'Mutlak uygulanan durumlar: istihdam türü, cinsiyet, sosyal yardımlar, yönetim hakkı'],
      q: 'Eşit davranma borcuna aykırılıkta işçi en çok kaç aylık ücreti tutarında tazminat isteyebilir?', a: 'Dört aya kadar',
      h: 'Eşitsizlik cezası: 4 aya kadar ücret.' },
    { id: '4-secim', e: '🔎', t: 'Seçim sürecinde hukuk', p: 21,
      s: ['Seçim süreci aşamaları: **iş ilanı**, başvuru formu, görüşme ve **testler**.',
          '**Haksız ayrımcılık** hem ahlaken hem yasal olarak yasaktır.',
          'İlandaki koşullar işe alımdan sonra **yerine getirilmelidir**. Yoksa bu **hile** sayılır.',
          'Sorular adayın dinine, siyasi görüşüne ve **özel yaşamına** ilişkin olmamalıdır.',
          'Her aşamada **dürüstlük kurallarına** uyulmalıdır.'],
      x: ['✅ Sorulabilir: meslek geçmişi, öğrenim, askerlik durumu, şu an çalışıp çalışmadığı', '❌ Uygun değil: evli misin, yakında evlenecek misin'],
      q: 'İş görüşmesinde adaya sorulması uygun görülmeyen soru hangisidir?', a: 'Evli olup olmadığı ya da yakında evlenip evlenmeyeceği',
      h: 'Mesleği sor, özel hayatı sorma.' },
    { id: '4-engelli', e: '♿', t: 'Engelli işçi çalıştırma', p: 25,
      s: ['**Engelli**, çalışma gücünün en az **%40**’ını kaybettiği sağlık raporuyla belgelenen kişidir.',
          'İşverenlerin belli oranda engelli çalıştırma zorunluluğuna **kota rejimi** denir.',
          'Bu kural 4857 sayılı İş Kanunu’nun **30. maddesindedir**.',
          'Kural **50 ya da daha fazla** işçi çalıştıran iş yerleri için geçerlidir.'],
      x: ['Özel sektör: **%3** engelli', 'Kamu: %4 engelli ve %2 eski hükümlü'],
      q: '50 veya daha fazla işçi çalıştıran özel sektör iş yerinde engelli işçi oranı en az yüzde kaç olmalıdır?', a: '%3',
      h: 'Özel 3, kamu 4 + 2.' },
    { id: '4-sure', e: '⏰', t: 'Çalışma süresi', p: 26,
      s: ['Genel olarak çalışma süresi haftada en çok **45 saattir**.',
          'Bu süre haftanın çalışılan günlerine **eşit** bölünür.',
          'Cumartesi çalışılıyorsa günlük süre **7,5 saattir**.',
          'Cumartesi çalışılmıyorsa günlük süre **9 saattir**.'],
      x: ['Hesap: 45 ÷ 6 = 7,5 saat', 'Hesap: 45 ÷ 5 = 9 saat'],
      q: 'Cumartesi günleri çalışılmayan bir iş yerinde günlük çalışma süresi kaç saattir?', a: '9 saat',
      h: '45 saat / 6 gün = 7,5. 45 saat / 5 gün = 9.' },
    { id: '4-telafi', e: '🌙', t: 'Telafi ve gece çalışması', p: 27,
      s: ['İşveren çalışılmayan süreler için **2 ay** içinde **telafi** çalışması yaptırabilir.',
          'İş Kanunu’na göre gece, en geç saat **20**’de başlar ve en erken sabah **6**’da biter.',
          'Gece dönemi en fazla **11 saat** sürer.',
          'Gece çalışan işçiler en geç **iki yılda bir** sağlık kontrolünden geçer. Masrafı işveren öder.'],
      x: ['Telafi nedenleri: zorunlu nedenle işin durması, bayram öncesi ya da sonrası tatil, işçinin izin istemesi'],
      q: 'İş Kanunu’na göre gece dönemi en fazla kaç saat sürer?', a: '11 saat',
      h: 'Gece: 20’den 6’ya, en fazla 11 saat.' },
    { id: '4-fazla', e: '➕', t: 'Fazla çalışma', p: 28,
      s: ['**Fazla çalışma**, haftalık **45 saati** aşan çalışmadır.',
          'Fazla çalışma için **işçinin onayı** alınmalıdır.',
          'Fazla çalışma uygun araçlarla **duyurulmalıdır**.',
          'İş Kanunu’nda **üç tür** fazla çalışma vardır.'],
      x: ['1. Normal fazla çalışma', '2. Zorunlu nedenlerle fazla çalışma', '3. Olağanüstü hâllerde fazla çalışma'],
      q: 'Fazla çalışma haftalık kaç saati aşan çalışmadır?', a: '45 saati',
      h: '45’i geçtin mi, fazla çalıştın.' },
    { id: '4-izin', e: '🏖️', t: 'Yıllık izin ve analık izni', p: 29,
      s: ['Anayasanın **50. maddesine** göre dinlenmek çalışanın hakkıdır.',
          'En az **bir yıl** çalışan işçiye yıllık ücretli izin verilmesi zorunludur.',
          'Kadın işçi doğumdan önce 8, doğumdan sonra 8 hafta, toplam **16 hafta** çalıştırılmaz.',
          'Çoğul gebelikte doğum öncesi süreye **iki hafta** eklenir.'],
      x: ['Yıllık izin süreleri:', '1 ile 5 yıl arası: **14 gün**', '5 ile 15 yıl arası: 20 gün', '15 yıl ve üstü: 26 gün'],
      q: 'Hizmet süresi 1 ile 5 yıl arasında olan işçinin yıllık ücretli izni en az kaç gündür?', a: '14 gün',
      h: 'İzin: 14 - 20 - 26. Analık: 8 + 8 = 16 hafta.' },
    { id: '4-sonerme', e: '🚪', t: 'Sözleşmenin sona ermesi ve toplu işçi çıkarma', p: 30,
      s: ['Bazı durumlarda **fesih bildirimine** gerek kalmadan sözleşme sona erer.',
          'Bunlar **ölüm**, sürenin bitimi ve tarafların **anlaşmasıdır**.',
          '**Toplu işçi çıkarmada** işveren en az **30 gün** önceden yazılı bildirim yapar.',
          'Bildirim sendika temsilcilerine, bölge müdürlüğüne ve **Türkiye İş Kurumu**’na yapılır.'],
      x: ['Toplu işçi çıkarma sayılan durumlar, bir ay içinde:', '20-100 işçi: en az 10 işçi', '101-300 işçi: en az %10', '301 ve üstü: en az 30 işçi'],
      q: 'Toplu işçi çıkarmada işveren bildirimi en az kaç gün önceden yapmalıdır?', a: '30 gün',
      h: 'Ölüm, süre, anlaşma: bildirim gerekmez. Toplu çıkarma: 30 gün önceden yaz.' }
  ],
  timeline: [
    [1926, '1926', '818 sayılı Borçlar Kanunu'],
    [1952, '1952', '5953 sayılı Basın İş Kanunu'],
    [1964, '1964', 'Türkiye’nin ikili işçi gönderme anlaşmaları başladı'],
    [1967, '1967', '854 sayılı Deniz İş Kanunu'],
    [1983, '1983', '2821 sayılı Sendikalar ve 2822 sayılı TİS, Grev ve Lokavt kanunları'],
    [2003, '2003', '4857 sayılı İş Kanunu']
  ],
  pairs: [
    ['4857', 'İş Kanunu'], ['5953', 'Basın İş Kanunu'], ['854', 'Deniz İş Kanunu'], ['ILO', 'Uluslararası Çalışma Örgütü'],
    ['Deneme süresi', 'En çok 2 ay'], ['Süreksiz iş', 'En çok 30 iş günü'], ['Haftalık çalışma', 'En çok 45 saat'], ['Engelli kotası', 'Özel sektörde %3'],
    ['Analık izni', '16 hafta'], ['Toplu işçi çıkarma', '30 gün önceden bildirim']
  ]
};

export const rows = `
4|2|Giriş|İşletmelerin hukuki düzenlemelerden en çok etkilendiği alan hangisidir?|İnsan kaynakları yönetimi|Pazarlama|Muhasebe|Üretim|Ünitede en önemli alan olarak İKY gösterilir.
4|2|Çalışanlar|Kimsenin emri altına girmeden kendi hesabına çalışanlara ne denir?|Bağımsız çalışanlar|Bağımlı çalışanlar|Memurlar|Stajyerler|Bunlar bağımsız çalışanlardır.
4|3|Çalışanlar|Memurlarla kamu kuruluşları arasındaki ilişkileri hangi hukuk düzenler?|İdare hukuku|İş hukuku|Ticaret hukuku|Deniz hukuku|Memurların ilişkileri idare hukuku tarafından düzenlenir.
4|3|Çalışanlar|İş hukuku hangi taraflar arasındaki ilişkileri düzenler?|İşçi, işveren ve devlet|Yalnızca işçi ile işverenin bireysel ilişkilerini|Yalnızca işveren ile kamu idaresinin mali ilişkilerini|Sadece işçi ile meslek birliği arasındaki ilişkileri|İş hukuku işçi, işveren ve devlet arasındaki ilişkileri düzenler.|Sadece memur ile bağlı olduğu kamu birimi arasındaki ilişkileri
4|3|Kaynak|İş hukukunun kaynakları kaç grupta toplanır?|Üç|İki|Dört|Beş|Kaynaklar resmi, özel ve uluslararası olarak üç gruptur.
4|3|Kaynak|Toplu iş sözleşmeleri hangi kaynak grubundadır?|Özel kaynaklar|Resmi kaynaklar|Uluslararası kaynaklar|Yürütme kaynakları|Toplu iş sözleşmeleri özel kaynaklardandır.
4|4|Anayasa|Resmi kaynakların başında ve tüm kaynakların üstünde hangisi yer alır?|Anayasa|Yönetmelik|İç yönetmelik|Toplu iş sözleşmesi|Anayasa tüm kaynakların üstündedir.
4|4|Anayasa|1982 Anayasası’nın kaçıncı maddesi angarya yasağını düzenler?|18|10|17|50|Angarya yasağı 18. maddededir.
4|4|Anayasa|1982 Anayasası’nın 2. maddesindeki hangi ilke iş hukuku için temeldir?|Sosyal devlet ilkesi|Laiklik|Cumhuriyet|Kuvvetler ayrılığı|Sosyal devlet ilkesi iş hukukuna önemli bir temel oluşturur.
4|5|Yasa|Bireysel iş ilişkilerini düzenleyen temel yasa hangisidir?|4857 sayılı İş Kanunu|2821 sayılı Sendikalar Kanunu|854 sayılı Deniz İş Kanunu|818 sayılı Borçlar Kanunu|Temel yasa 4857 sayılı İş Kanunu’dur.
4|5|Yasa|Gemi adamları ile işverenleri arasındaki ilişkileri düzenleyen kanun hangisidir?|854 sayılı Deniz İş Kanunu|5953 sayılı Basın İş Kanunu|4857 sayılı İş Kanunu|2822 sayılı Kanun|Gemi adamlarını 854 sayılı Deniz İş Kanunu düzenler.
4|5|Yasa|Gazetecilerin işverenleriyle ilişkilerini düzenleyen kanun hangisidir?|5953 sayılı Basın İş Kanunu|854 sayılı Deniz İş Kanunu|2821 sayılı Sendikalar Kanunu|818 sayılı Borçlar Kanunu|Gazetecileri 5953 sayılı Basın İş Kanunu düzenler.
4|5|Yasa|Toplu iş sözleşmesi, grev ve lokavtı düzenleyen kanun numarası hangisidir?|2822|2821|4857|5953|Toplu iş sözleşmesi, grev ve lokavt 2822 sayılı kanunla düzenlenir.
4|6|Yargı|Hangi yargı kararları benzer olaylarda bağlayıcıdır?|İçtihadı birleştirme kararları|Yerel mahkemelerin bireysel emsal kararları|İlk derece mahkemelerinin ara kararları|Bölge adliye mahkemelerinin taraflara özgü ara kararları|İçtihadı birleştirme kararları bağlayıcıdır.|Yalnız idari makamların görüş yazıları
4|6|Özel|Toplu iş sözleşmeleri hangi niteliktedir?|Emredici hukuk|Tavsiye|Gönüllü|Örf|Toplu iş sözleşmeleri emredici hukuk niteliğindedir.
4|7|Özel|İşverenin tek taraflı hazırladığı genel çalışma koşullarını içeren düzenlemeye ne denir?|İç yönetmelik|Toplu iş sözleşmesi|Anayasa|Tüzük|Bu düzenleme iç yönetmeliktir.
4|7|Özel|Sözleşmede yokken işçilere ikramiye verilmesi neye örnektir?|İş yeri uygulamasına|Toplu iş sözleşmesine|Anayasaya|Yargı kararına|Bu bir iş yeri uygulamasıdır.
4|8|Ulus|Uluslararası çalışma sözleşmelerini hangi kuruluş hazırlar?|ILO|NATO|UNESCO|WHO|Bu sözleşmeleri Uluslararası Çalışma Örgütü, yani ILO hazırlar.
4|9|Ulus|Türkiye hangi yıldan itibaren işçi göndermeye ilişkin ikili anlaşmalar yapmıştır?|1964|1923|1983|2003|Türkiye 1964’ten itibaren bu anlaşmaları yapmıştır.
4|9|Kavram|İş Kanunu’na göre bir iş sözleşmesine dayanarak çalışan gerçek kişiye ne denir?|İşçi|İşveren|Stajyer|Çırak|Bu kişi işçidir.
4|10|Kavram|Ne işçi ne çırak sayılan kişi kimdir?|Stajyer|İşveren vekili|Alt işveren|Memur|Stajyer ne işçi ne çırak sayılır.
4|10|Kavram|Çıraklık sözleşmesi nasıl yapılmak zorundadır?|Yazılı|Sözlü|Telefonla|Gizli|Çıraklık sözleşmesi yazılı yapılmak zorundadır.
4|11|Kavram|İşveren vekilinin işçilere karşı işlemlerinden kim sorumludur?|Doğrudan işveren|Sadece işveren vekili|Devlet|Sendika|İşveren vekilinin işlemlerinden doğrudan işveren sorumludur.
4|11|Kavram|İş yerinden daha geniş ve iktisadi hesap güden kavram hangisidir?|İşletme|Atölye|Ofis|Şube|İşletme iş yerinden geniş ve iktisadi bir kavramdır.
4|12|Sözleşme|İş sözleşmesinden doğan haklar ne zaman başlar?|İşçinin fiilen işe başladığı tarihten itibaren|İlan tarihinden itibaren|Mülakat günü|Deneme süresi bitince|Haklar işçinin fiilen işe başladığı tarihten başlar.
4|12|Sözleşme|Aşağıdakilerden hangisinin yazılı yapılması zorunludur?|Süresi bir yıl ve daha fazla olan iş sözleşmesi|Bir haftalık iş sözleşmesi|Tüm sözlü anlaşmalar|Hiçbiri|Süresi bir yıl ve daha fazla olan sözleşmeler yazılı yapılır.
4|13|Sözleşme|Aşağıdakilerden hangisi iş sözleşmesinin unsurlarından biri değildir?|Kâr payı|İş görme|Ücret|Bağımlılık|Unsurlar iş görme, ücret ve bağımlılıktır.
4|13|Türler|İş Kanunu’na göre en çok kaç iş günü süren işlere süreksiz iş denir?|30|60|90|15|En çok 30 iş günü süren işler süreksiz iştir.
4|14|Türler|Bir grup işçi ile tek işveren arasında yapılan iş sözleşmesine ne denir?|Takım sözleşmesi|Kısmi süreli sözleşme|Çağrı üzerine çalışma|Deneme süreli sözleşme|Bu sözleşme takım sözleşmesidir.
4|15|Deneme|Deneme süresi en çok kaç ay olabilir?|İki ay|Bir ay|Altı ay|Bir yıl|Deneme süresi en çok iki aydır.
4|15|Deneme|Deneme süresi toplu iş sözleşmeleriyle en çok kaç aya uzatılabilir?|Dört ay|Üç ay|Altı ay|On iki ay|Toplu iş sözleşmesiyle dört aya kadar uzatılabilir.
4|15|Borç|Aşağıdakilerden hangisi işçinin borçlarından biridir?|Rekabet etmeme borcu|Ücret ödeme borcu|Özlük dosyası düzenleme borcu|Alet verme borcu|Rekabet etmeme işçinin borcudur.
4|16|Borç|İşverenin iş sözleşmesinden doğan temel borcu hangisidir?|Ücret ödeme borcu|Sadakat borcu|Talimata uyma borcu|İş görme borcu|İşverenin temel borcu ücret ödemedir.
4|17|Borç|İşverenin işçiyi koruma ve gözetme borcu Borçlar Kanunu’nun hangi maddesinde düzenlenmiştir?|332|331|75|30|Bu borç Borçlar Kanunu’nun 332. maddesindedir.
4|20|Borç|İşverenin özlük dosyası düzenleme borcu İş Kanunu’nun hangi maddesindedir?|75|30|17|63|Özlük dosyası borcu İş Kanunu’nun 75. maddesindedir.
4|18|Eşitlik|Eşit davranma borcu hangi durumda mutlak olarak uygulanmaz?|İş sözleşmesinin feshinde|Cinsiyete dayalı ayrımda|İstihdam türüne dayalı ayrımda|Yönetim hakkında|Fesihte kural olarak eşit davranma borcu aranmaz.
4|19|Eşitlik|İşveren hangi nedenle işçiye farklı işlem yapamaz?|Cinsiyet veya gebelik|Nitelik farkı|Kıdem|Öğrenim derecesi|Cinsiyet veya gebelik nedeniyle farklı işlem yapılamaz.
4|20|Eşitlik|Eşit davranma borcuna aykırılıkta işçi kaç aya kadar ücreti tutarında tazminat isteyebilir?|Dört|İki|Altı|On iki|İşçi dört aya kadar ücreti tutarında tazminat isteyebilir.
4|23|Seçim|İş görüşmesinde adaya sorulması uygun görülmeyen soru hangisidir?|Evli olup olmadığı|Öğrenim durumu|Mesleki geçmişi|Askerlik durumu|Evlilik soruları uygun görülmez.
4|22|Seçim|İş ilanındaki koşullar işe alımdan sonra yerine getirilmezse bu ne sayılır?|İşçiyi yanıltma ya da hile|Normal uygulama|Ödül|Terfi|Bu durum işçiyi yanıltma ya da hile olarak kabul edilir.
4|23|Seçim|Medeni Kanun’a göre seçim sürecinin her aşamasında hangi kurala uyulmalıdır?|Dürüstlük kuralı|Gizlilik kuralı|Hız kuralı|Kâr kuralı|Herkes haklarını kullanırken dürüstlük kurallarına uymak zorundadır.
4|25|Engelli|Engelli sayılmak için çalışma gücünün en az yüzde kaçını kaybetmiş olmak gerekir?|%40|%10|%25|%60|Çalışma gücünün en az %40’ından yoksun olmak gerekir.
4|25|Engelli|İşverenlerin belirli oranda engelli çalıştırma zorunluluğuna ne denir?|Kota rejimi|Rotasyon|Telafi|Denkleştirme|Bu zorunluluğa kota rejimi denir.
4|25|Engelli|Kamu iş yerlerinde eski hükümlü çalıştırma oranı yüzde kaçtır?|%2|%3|%4|%10|Kamu iş yerlerinde %4 engelli ve %2 eski hükümlü çalıştırılır.
4|26|Süre|İş Kanunu’na göre haftalık çalışma süresi en çok kaç saattir?|45|40|48|50|Haftalık çalışma süresi en çok 45 saattir.
4|26|Süre|Cumartesi tam gün çalışılan iş yerinde günlük çalışma süresi kaç saattir?|7,5|9|8|6|45 saat 6 güne bölünür, 7,5 saat olur.
4|27|Telafi|İşveren çalışılmayan süreler için kaç ay içinde telafi çalışması yaptırabilir?|2|1|6|12|Telafi çalışması 2 ay içinde yaptırılabilir.
4|27|Gece|İş Kanunu’na göre gece en geç saat kaçta başlar?|20|18|22|24|Gece en geç saat 20’de başlar.
4|27|Gece|Gece çalışan işçiler en geç ne sıklıkla sağlık kontrolünden geçirilir?|İki yılda bir|Her ay|Her hafta|On yılda bir|Gece çalışanlar en geç iki yılda bir kontrol edilir.
4|28|Fazla|İş Kanunu’nda kaç tür fazla çalışma vardır?|Üç|İki|Dört|Beş|Normal, zorunlu nedenlerle ve olağanüstü hâllerde olmak üzere üç tür vardır.
4|29|İzin|Hizmet süresi 5 ile 15 yıl arasında olan işçinin yıllık izni en az kaç gündür?|20|14|26|30|5 ile 15 yıl arası hizmette izin 20 gündür.
4|29|İzin|Hizmet süresi 15 yıl ve üzeri olan işçinin yıllık izni en az kaç gündür?|26|20|14|30|15 yıl ve üzeri hizmette izin 26 günden az olamaz.
4|30|İzin|Kadın işçilerin doğum öncesi ve sonrası toplam kaç hafta çalıştırılmaması esastır?|16|8|12|24|Doğumdan önce 8, sonra 8 olmak üzere toplam 16 haftadır.
4|30|Sona erme|Aşağıdakilerden hangisinde fesih bildirimine gerek kalmadan iş sözleşmesi sona erer?|Ölüm|Terfi|Zam|Tayin|Ölüm, sürenin bitimi ve anlaşma ile sözleşme kendiliğinden sona erer.
4|31|Toplu çıkarma|Toplu işçi çıkarmada işveren bildirimi en az kaç gün önce yapmalıdır?|30|7|15|60|Bildirim en az 30 gün önceden yapılır.
4|31|Toplu çıkarma|301’den fazla işçi çalışan iş yerinde en az kaç işçinin çıkarılması toplu işçi çıkarma sayılır?|30|10|20|50|301’den fazla işçide en az 30 işçi toplu çıkarma sayılır.
`;
