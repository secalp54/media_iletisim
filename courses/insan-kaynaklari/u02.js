// Ünite 2 · İnsan Kaynakları Yönetimi ve Çevresel Etkiler. Kaynak: insan-kaynaklari/pdf/mip113_sunump_unite2.pdf (sunum, "p" = PDF sayfası).

export const unit = {
  n: 2,
  title: 'İnsan Kaynakları Yönetimi ve Çevresel Etkiler',
  short: 'İç ve dış çevre',
  color: '#3B7A57',
  e: '🌳',
  cards: [
    { id: '2-acik', e: '🚪', t: 'Örgüt açık bir sistemdir', p: 2,
      s: ['Örgütler **açık sistemdir**. Yani hem içeriden hem dışarıdan etkilenir.',
          'İç faktörler örneğin örgüt kültürü, strateji ve yapıdır.',
          'Dış faktörler örneğin teknoloji, rekabet, **yasalar** ve sosyal değerlerdir.',
          'Yüksek performanslı bir İKY için çevre **yakından izlenmelidir**.'],
      q: 'Örgütler neden hem iç hem dış faktörlerden etkilenir?', a: 'Çünkü açık sistemdir',
      h: 'Açık sistem = kapısı açık ev. İçeriden de dışarıdan da rüzgâr gelir.' },
    { id: '2-analiz', e: '🔍', t: 'Çevreyi neden analiz ederiz?', p: 2,
      s: ['İK yöneticileri çevresel faktörlerin etkisini **analiz etmek** zorundadır.',
          'Böylece İKY’nin amaçlarını belirler ve **eylem planları** hazırlar.',
          'Analizle örgütü **engelleyen** ve ona **yardım eden** faktörler bulunur.',
          'Bu analiz, **stratejik İKY**’nin bir parçasıdır.'],
      q: 'Çevre analiziyle hangi faktörler belirlenebilir?', a: 'Örgütü engelleyen ve amaçlarına ulaşmasına yardım eden faktörler',
      h: 'Analiz = harita. Engeli de yardımı da gösterir.' },
    { id: '2-cevre', e: '🌍', t: 'Çevre nedir?', p: 3,
      s: ['**Çevre**, canlıların ve insanların faaliyetlerini etkileyen faktörlerin **tümüdür**.',
          'Bu faktörler fiziksel, kimyasal, sosyal, kültürel, siyasal ve ekonomik olabilir.',
          'Etki hemen ya da sonradan, doğrudan ya da dolaylı olabilir.',
          'Örgütler çevreden **girdi** alır ve onu **çıktıya** dönüştürüp çevreye geri sunar.'],
      x: ['Örnek: Bir fırın, çevreden un ve işçi alır. Bunlar girdidir.', 'Ekmeği pişirip satar. Ekmek çıktıdır.'],
      q: 'Örgütler çevreden aldıkları girdilerle ne yapar?', a: 'Onları çıktılara dönüştürüp tekrar çevreye sunar',
      h: 'Girdi al, işle, çıktı ver. Örgüt çevresiz yaşayamaz.' },
    { id: '2-degisim', e: '🌪️', t: 'Çevre değişince örgüt de değişir', p: 4,
      s: ['Küreselleşen dünyada örgütler değişen çevreye **uyum sağlamak** zorundadır.',
          'Çevredeki değişimler işletmeleri de **değişmeye zorlar**.',
          'Örgütlerin **dış çevre** üzerinde pek az denetimi vardır.',
          'İç çevrede ise başta **şirket kültürü** olmak üzere birçok faktör İKY’yi etkiler.'],
      q: 'İş örgütlerinin dış çevresel faktörler üzerinde ne kadar denetimi vardır?', a: 'Pek az',
      h: 'Dış çevre = hava durumu, değiştiremezsin. İç çevre = evin içi, düzenleyebilirsin.' },
    { id: '2-sorular', e: '❓', t: 'İK yöneticisinin dört sorusu', p: 6,
      s: ['İK yöneticisi harekete geçmeden önce iç ve dış çevreyi **gözden geçirmelidir**.',
          'Bu durum onu dört temel soruya cevap bulmaya zorlar.'],
      x: ['Şimdi biz **neredeyiz**?', 'Gelecekte ne yapmak istiyoruz?', 'Bizim için hangi yol **en iyisidir**?', 'Onu nasıl ve ne zaman uygulayabiliriz?'],
      q: 'İK yöneticisinin cevaplaması gereken ilk temel soru hangisidir?', a: 'Şimdi biz neredeyiz?',
      h: 'Dört soru: Neredeyiz, nereye, hangi yol, ne zaman?' },
    { id: '2-dis', e: '🌐', t: 'Dış çevre nedir?', p: 6,
      s: ['**Dış çevre**, örgütün dışında olan ve onu etkileyen faktörlerdir.',
          'Bu faktörleri kontrol etmek ve yönlendirmek **güçtür**.',
          'Kısa tanım: Dış çevre, bir sistemle ilgili olan ve **sistemin dışında** kalan her şeydir.'],
      x: ['Dış çevre faktörleri: **iş gücü piyasası**, yasalar, toplum ve kültür, sendikalar, hissedarlar, müşteriler, rakipler, teknoloji, ekonomi, coğrafya'],
      q: 'Bir sistemle ilgili olan ve sistemin dışında kalan her şeye ne denir?', a: 'Dış çevre',
      h: 'Dış çevrenin 10’u: İş gücü, Yasa, Toplum, Sendika, Hissedar, Müşteri, Rakip, Teknoloji, Ekonomi, Coğrafya.' },
    { id: '2-isgucu', e: '👷', t: 'İş gücü piyasası', p: 7,
      s: ['**İş gücü piyasası**, örgütün işçi bulduğu dış iş gücü havuzudur.',
          'Örgüt bu piyasayı **rakipleriyle** birlikte kullanır.',
          'İş gücünün yapısı **sürekli değişir**.',
          'İK uzmanları yaş, cinsiyet, eğitim ve meslek gibi özelliklerdeki değişimleri incelemelidir.'],
      q: 'Bir örgütün ihtiyaç duyduğu iş gücünü tedarik ettiği dış havuza ne denir?', a: 'İş gücü piyasası',
      h: 'İş gücü piyasası = herkesin balık tuttuğu göl.' },
    { id: '2-yasal', e: '⚖️', t: 'Yasal düzenlemeler', p: 8,
      s: ['İş hukukundaki yasalar, yönetmelikler ve mahkeme kararları İKY’yi etkiler.',
          'Toplu iş sözleşmeleri ve **uluslararası iş hukuku** da bu faktöre girer.',
          'Devletin para, ithalat ve ticaret politikaları da İKY’yi **dolaylı** etkiler.',
          'Bugün yöneticiler çok sayıda **hukuki düzenleme** ile karşı karşıyadır.'],
      q: 'Devletin para-kredi ve ithalat-ihracat politikaları İKY’yi nasıl etkiler?', a: 'Dolaylı biçimde',
      h: 'Yasa = oyunun kuralı. İKY kurala göre oynar.' },
    { id: '2-toplum', e: '🏘️', t: 'Toplum, kültür ve sosyal sorumluluk', p: 9,
      s: ['Örgütler içinde bulundukları **toplumun** özelliklerinden etkilenir.',
          'Yönetim, toplumun **sosyo-kültürel** yapısını bilirse etkin olur.',
          'Toplumun tutum ve inançları **kârlılığı** etkileyebilir.',
          'Bir şirket vicdanı ve ahlakı varmış gibi davranırsa **sosyal sorumluluk** sahibidir.'],
      q: 'Bir şirket bir vicdana veya ahlaka sahipmiş gibi davrandığında neye sahip olduğu söylenir?', a: 'Sosyal sorumluluğa',
      h: 'Şirketin vicdanı = sosyal sorumluluk.' },
    { id: '2-sendika', e: '✊', t: 'Sendikalar', p: 10,
      s: ['Çalışanlar haklarını korumak için **sendika** altında örgütlenir.',
          'Sendikalar işverenle **toplu pazarlık** yapar ve toplu iş sözleşmesi imzalar.',
          'Toplu iş sözleşmesi **emredici hukuk** niteliğindedir. Firma İKY’yi buna göre yürütür.',
          'Sendikasız işverenler, sendikalaşmayı önlemek için ücretleri **yükseltebilir**. Buna tehdit etkisi denir.',
          'Grev gibi caydırıcı sebeplerle firma kendi ölçütlerinden **ödün** verebilir.'],
      x: ['Sendikanın amaçları: çalışma koşullarını iyileştirmek, ücreti yükseltmek, keyfi işlemlere karşı korunmak'],
      q: 'Toplu iş sözleşmesi hangi hukuk niteliğindedir?', a: 'Emredici hukuk',
      h: 'Toplu iş sözleşmesi = emir. Firma ona uymak zorunda.' },
    { id: '2-hissedar', e: '💼', t: 'Hissedarlar', p: 11,
      s: ['**Hissedarlar**, şirketin **asıl sahibidir**.',
          'Şirkete sermaye yatırdıkları için yönetimin programlarını etkileyebilirler.',
          'Bir İK programının **kâr** ve maliyetleri nasıl etkileyeceğiyle ilgilenirler.',
          'Kâr paylarının azalmasını istemezler. Bu yönde yöneticilere **baskı** yaparlar.'],
      q: 'Bir şirketin asıl sahibi kimdir?', a: 'Hissedarlar',
      h: 'Hissedar sorar: “Bu program kârımı düşürür mü?”' },
    { id: '2-musteri', e: '🛒', t: 'Müşteriler', p: 12,
      s: ['**Müşteriler**, mal ve hizmet için ödeme yapan kişi ya da birimlerdir.',
          'Satışlar sayesinde örgüt **varlığını sürdürür**.',
          'Müşteri aslında **tatmin duygusu** satın alır.',
          'Müşteriler yüksek kalite ve satış sonrası hizmet ister.',
          'Bu yüzden örgüt nitelikli çalışanları işe almak, motive etmek ve eğitmek zorundadır.'],
      q: 'Ünitede müşterinin aslında ne satın aldığı söylenir?', a: 'Tatmin duygusu',
      h: 'Müşteri ürün değil, mutluluk alır.' },
    { id: '2-rakip', e: '🏁', t: 'Rakipler', p: 13,
      s: ['Örgütler hem mal piyasasında hem iş gücü piyasasında **rekabet** eder.',
          'Bu rekabet **uluslararası** düzeyde de sürer.',
          'İK’nın temel görevi, uygun sayıda ve **üstün nitelikte** çalışanı bulmak ve tutmaktır.',
          'Rakiplerin önerdiği **ücretler** ve sosyal haklar da incelenmelidir.'],
      q: 'Rekabet ortamında İK departmanının temel görevi nedir?', a: 'Uygun sayıda ve üstün nitelikte çalışanı tedarik etmek ve elde tutmak',
      h: 'Rakip de aynı yetenekleri istiyor. Kim daha iyi teklif verir?' },
    { id: '2-teknoloji', e: '💻', t: 'Teknoloji', p: 14,
      s: ['Teknoloji çok **hızlı** değişiyor.',
          'Bu değişim bazı meslekleri **ortadan kaldırır**. Yeni meslekler doğurur.',
          'Son yirmi yılda **mikro işleme** dayalı teknoloji, mavi ve beyaz yakalıların çalışma dünyasını şekillendirdi.',
          'İK, bu değişime göre yeni stratejiler ve yapılar kurmak zorunda kaldı.'],
      x: ['Teknolojinin getirdiği yeni yapılar: **yatay örgüt yapısı**, yaygın karar alma, esnek çalışma', 'Mavi yakalı: fabrikada, bedenle çalışan', 'Beyaz yakalı: ofiste, masa başında çalışan'],
      q: 'Teknolojideki hızlı gelişme meslekler üzerinde nasıl bir etki yapar?', a: 'Bazı meslekleri ortadan kaldırır, yeni meslekler doğurur',
      h: 'Teknoloji kapı kapatır, kapı açar.' },
    { id: '2-ekonomi', e: '💰', t: 'Ekonomik koşullar', p: 16,
      s: ['Ülke ekonomisindeki **durgunluk** ya da büyüme İKY’yi etkiler.',
          'Enflasyon, faiz oranları ve **işsizlik** düzeyi bu faktörlerdendir.',
          'Ekonomik koşullar **ücret** düzeyini belirlemede rol oynar.',
          'İşe alma ve **işten çıkarma** kararlarını da etkiler.',
          'Bu yüzden planlamacılar ekonomideki değişimleri iyi tahmin etmelidir.'],
      q: 'Ekonomik koşullar hangi İK kararlarında rol oynar?', a: 'Ücret düzeyinin belirlenmesinde, işe alma ve işten çıkarma kararlarında',
      h: 'Ekonomi kötüyse işe alım durur, iyiyse ücretler artar.' },
    { id: '2-cografya', e: '🧳', t: 'Coğrafik koşullar: göç', p: 17,
      s: ['İş gücü arzını etkileyen coğrafik bir faktör **göçtür**.',
          'Doğu ve Güneydoğu’dan Batı’ya göç, doğudaki işverenler için bir **sakıncadır**.',
          'Batıdaki işverenler için ise bir **üstünlüktür**.',
          'Batı Avrupa’ya nitelikli iş gücü göçü, yurt içinde iş gücü arzını **azalttı**.'],
      q: 'İş gücü arzını etkileyen coğrafik faktör hangisidir?', a: 'Göç',
      h: 'Göç = iş gücünün yer değiştirmesi. Biri kaybeder, öbürü kazanır.' },
    { id: '2-proaktif', e: '🔮', t: 'Proaktif ve reaktif davranış', p: 18,
      s: ['Yöneticiler dış çevredeki değişime iki şekilde yaklaşır.',
          '**Proaktif** davranış, değişimi önceden **sezip** eyleme geçmektir.',
          '**Reaktif** davranış, değişim olduktan **sonra** tepki göstermektir.',
          'Ünitenin özetine göre proaktif davranış **çok önemlidir**.'],
      x: ['Proaktif örnek: Yeni bir yasa çıkacağını duyan şirket, çalışanlarını önceden eğitir.', 'Reaktif örnek: Şirket yasa çıktıktan ve ceza aldıktan sonra eğitime başlar.'],
      q: 'Çevresel değişiklikleri önceden sezip önceden eyleme geçmeye ne denir?', a: 'Proaktif davranış',
      h: 'PRO = önce, RE = sonra. Proaktif şemsiyeyi yağmurdan önce alır.' },
    { id: '2-ic', e: '🏠', t: 'İç çevre faktörleri', p: 18,
      s: ['**İç çevre**, dış çevreye göre **daha kolay** denetlenir.',
          'İç çevre faktörleri İK ile diğer bölümler arasındaki etkileşimi de belirler.'],
      x: ['Firmanın **misyonu**', 'Politikalar', 'Örgüt kültürü', 'Üst yöneticilerin yönetim tarzı', 'İşçi ve yönetim ilişkileri', 'Örgütün diğer birimleri', '**Toplu iş sözleşmesi**'],
      q: 'İç çevre ile dış çevre arasındaki fark nedir?', a: 'İç çevre daha kolay denetlenebilir, dış çevre kolay denetlenemez',
      h: 'İçeriyi düzenleyebilirsin, dışarıya uyum sağlarsın.' },
    { id: '2-misyon', e: '🧭', t: 'Misyon, amaç, hedef ve strateji', p: 19,
      s: ['**Misyon**, örgütün **var olma** amacı ya da nedenidir.',
          'Misyon, şirketin topluma sunduğu şeyi ifade eder. Şirketi benzerlerinden ayırır.',
          '**Amaçlar**, belli bir sürede ulaşılmak istenen sonuçlardır. Amacın belirgin ifadesi **hedeftir**.',
          '**Stratejiler**, amaçları eylem planlarına dönüştürür ve örgüte yön verir.'],
      x: ['Örnek misyon: “İnsanlara sağlıklı ve uygun fiyatlı yemek sunmak.”'],
      q: 'Bir örgütün varlığının amacı veya nedenine ne denir?', a: 'Misyon',
      h: 'Misyon = neden varım? Strateji = nasıl yapacağım?' },
    { id: '2-politika', e: '📜', t: 'Politikalar', p: 20,
      s: ['Karar almada yön gösteren işlem dizilerine **politika** denir.',
          'Politikalar örgütün amaçlarıyla ilişkilidir. Gereken eylemlere **yol gösterir**.',
          'Büyük firmaların her ana alanda politikaları vardır.'],
      x: ['İK politikası örnekleri:', 'Çalışanlara **güvenli** bir iş yeri sağlamak.', 'Verimliliği teşvik eden parasal ödüller vermek.', 'Boşalan üst pozisyonlara önce **içeriden** uygun kişileri terfi ettirmek.'],
      q: 'Karar almada yön gösteren siyasalara, işlem dizilerine ve yöntemlere ne denir?', a: 'Politika',
      h: 'Politika = yol tabelası. Yönetici hangi yoldan gideceğini bilir.' },
    { id: '2-kultur', e: '🎎', t: 'Örgüt kültürü', p: 21,
      s: ['**Örgüt kültürü**, örgütte paylaşılan değerler, inançlar ve alışkanlıklardır.',
          'Çalışanlara işlerin nasıl yapılacağını ve **neyin önemli** olduğunu açıklar.',
          'Hangi davranışın **ödüllendirileceğini** de gösterir.',
          'Örgüt kültürü **değişmez değildir**. Dış çevredeki değişiklikler onu da değiştirebilir.'],
      q: 'Örgüt kültürü değişmez mi?', a: 'Hayır, özellikle dış çevredeki değişiklikler onu değiştirebilir',
      h: 'Kültür = örgütün kişiliği. Kişilik de zamanla değişir.' },
    { id: '2-birimler', e: '🧩', t: 'Örgütün diğer birimleri', p: 22,
      s: ['Örgütteki tüm işlevler bir **sistemin** parçasıdır.',
          'Yöneticiler diğer birimlerle **işbirliği** yapmalıdır. Yoksa verimlilik tehlikeye girer.',
          'İK yöneticisinin görevi, İK sistemini diğer sistemlerle **uyumlu** hâle getirmektir.'],
      x: ['Diğer sistemler: üretim, muhasebe ve finansman, pazarlama, bilgi ve teknoloji'],
      q: 'İK yöneticisinin örgütün diğer birimleriyle ilgili görevi nedir?', a: 'İK sistemlerini üretim, muhasebe, pazarlama gibi diğer sistemlerle uyumlu hâle getirmek',
      h: 'Örgüt bir saat: İK çarkı öbür çarklarla uyumlu dönmeli.' },
    { id: '2-tis', e: '📄', t: 'Toplu iş sözleşmesi', p: 23,
      s: ['Çalışanlar **yetkili** bir sendikaya üyeyse işverenle toplu pazarlık yapılır.',
          'Pazarlık anlaşmayla biterse **toplu iş sözleşmesi** imzalanır.',
          'Sözleşme hükümleri **emredicidir**. Hem yönetim hem işçiler buna uyar.',
          'Bu sözleşmeler yöneticilerin eylemlerine **sınırlamalar** getirir.'],
      q: 'Toplu pazarlık anlaşmayla sonuçlanırsa taraflar arasında ne imzalanır?', a: 'Toplu iş sözleşmesi',
      h: 'Pazarlık + anlaşma = toplu iş sözleşmesi.' },
    { id: '2-rekabet', e: '♟️', t: 'Üç rekabetçi strateji', p: 23,
      s: ['Örgütler rakiplerine üstün gelmek için **stratejiler** geliştirir.',
          'Firmalar üç genel strateji kullanır.',
          'Bu stratejiler İKY için önemlidir. Çünkü çalışanların doğru **rol davranışını** göstermesini gerektirir.'],
      x: ['1. **Farklılaşma**', '2. **Odak** stratejiler', '3. **Maliyet liderliği**'],
      q: 'Firmaların kullandığı üç genel rekabetçi strateji hangileridir?', a: 'Farklılaşma, odak stratejiler ve maliyet liderliği',
      h: 'FOM: Farklı ol, Odaklan, Maliyette lider ol.' }
  ],
  pairs: [
    ['Açık sistem', 'İçeriden ve dışarıdan etkilenen örgüt'], ['Proaktif', 'Önceden sezip harekete geçmek'], ['Reaktif', 'Olduktan sonra tepki vermek'],
    ['Misyon', 'Var olma nedeni'], ['Hissedar', 'Şirketin asıl sahibi'], ['Toplu iş sözleşmesi', 'Emredici hukuk'],
    ['Göç', 'Coğrafik faktör'], ['Maliyet liderliği', 'Rekabetçi strateji'], ['Sosyal sorumluluk', 'Şirketin vicdanı']
  ]
};

export const rows = `
2|2|Giriş|Örgütler neden hem iç hem dış faktörlerden etkilenir?|Açık sistem oldukları için|Kapalı sistem oldukları için|Devlete ait oldukları için|Küçük oldukları için|Açık sistem olan örgütler iç ve dış faktörlerden etkilenir.
2|2|Giriş|Aşağıdakilerden hangisi ünitede sayılan iç faktörlerden biridir?|Örgüt kültürü|Rekabet|Yasalar|Sosyal değerler|Örgüt kültürü, strateji ve yapı iç faktörlerdir.
2|2|Giriş|Yüksek performanslı bir İKY için ne önemlidir?|Çevrenin yakından izlenmesi|Çevrenin görmezden gelinmesi|Çalışan sayısının azaltılması|Rakiplerin taklit edilmesi|Yüksek performanslı İKY için çevre yakından izlenmelidir.
2|3|Çevre|Çevre tanımında aşağıdaki faktörlerden hangisi sayılmaz?|Astrolojik|Fiziksel|Kültürel|Ekonomik|Çevre fiziksel, kimyasal, sosyal, kültürel, siyasal ve ekonomik faktörlerin tümüdür.
2|4|Çevre|Örgütler çevreden aldıkları girdileri ne yapar?|Çıktılara dönüştürüp çevreye sunar|Saklar|Yok eder|Rakiplere verir|Girdiler çıktıya dönüştürülüp tekrar çevreye sunulur.
2|5|Çevre|Örgütlerin dış çevresel faktörler üzerindeki denetimi nasıldır?|Pek azdır|Tamdır|Çok fazladır|Sınırsızdır|Örgütlerin dış çevre üzerinde pek az denetimi vardır.
2|5|Çevre|İç çevrede İKY’yi etkileyen faktörlerin başında hangisi gelir?|Şirket kültürü|Hava durumu|Göç|Enflasyon|İç faktörlerin başında şirket kültürü gelir.
2|6|Sorular|Aşağıdakilerden hangisi İK yöneticisinin cevaplaması gereken temel sorulardan biridir?|Şimdi biz neredeyiz?|Rakip kaç kişi?|Bina kaç katlı?|Patron nerede yaşıyor?|Dört soru: Neredeyiz, gelecekte ne istiyoruz, hangi yol en iyi, nasıl ve ne zaman uygularız?
2|6|Dış çevre|Bir sistemle ilgili olan ve sistemin dışında kalan her şeye ne denir?|Dış çevre|İç çevre|Örgüt kültürü|Misyon|Dış çevre bu şekilde tanımlanır.
2|7|İş gücü|Bir örgütün ihtiyaç duyduğu iş gücünü tedarik ettiği dış havuza ne denir?|İş gücü piyasası|Sermaye piyasası|Mal piyasası|Döviz piyasası|Bu havuz iş gücü piyasasıdır.
2|7|İş gücü|Örgüt iş gücü piyasasını kimlerle birlikte kullanır?|Rakipleriyle|Sadece devletle|Hissedarlarla|Müşterilerle|Örgüt aynı iş gücü piyasasından rakipleriyle birlikte yararlanır.
2|8|Yasal|Aşağıdakilerden hangisi İKY’yi etkileyen yasal düzenlemeler arasında sayılır?|Toplu iş sözleşmeleri|Müşteri yorumları|Reklam afişleri|Hava raporları|Toplu iş sözleşmeleri ve iş hukuku kaynakları yasal düzenlemelerdir.
2|9|Yasal|Devletin para-kredi ve ithalat-ihracat politikaları İKY’yi nasıl etkiler?|Dolaylı biçimde|Yönetmelikle bütün çalışanların işe seçimini doğrudan yaparak|Yalnızca özel sektördeki her görevin ücretini tek tek belirleyerek|İşletme içi personel eğitimini bizzat düzenleyerek|Bu politikalar İKY’yi dolaylı biçimde etkiler.|Üretim ve istihdam koşullarını hiçbir biçimde değiştirmeden
2|9|Toplum|Bir şirket vicdan ve ahlak sahibiymiş gibi davranırsa neye sahip olduğu söylenir?|Sosyal sorumluluğa|Tekele|Sermayeye|Rekabet avantajına|Böyle bir şirket sosyal sorumluluk sahibidir.
2|10|Sendika|Sendikalar işverenle çalışma koşullarını hangi yolla belirler?|Toplu pazarlık|Reklam|Kıyaslama|Oryantasyon|Sendikalar toplu pazarlıkla çalışma koşullarını belirler.
2|10|Sendika|Toplu iş sözleşmesi hangi hukuk niteliğindedir?|Emredici hukuk|Tavsiye niteliği|Gönüllü kural|Örf ve adet|Toplu iş sözleşmesi emredici hukuk niteliğindedir.
2|10|Sendika|Sendikasız işverenlerin sendikalaşmayı engellemek için ücretleri yükseltmesi hangi etkiyle açıklanır?|Tehdit etkisi|Kelebek etkisi|Domino etkisi|Ayna etkisi|Sendikalar sendikasız sektördeki uygulamaları tehdit etkisiyle artırır.
2|11|Hissedar|Bir şirketin asıl sahibi kimdir?|Hissedarlar|Müşteriler|Rakipler|Sendikalar|Hissedarlar şirketin asıl sahibidir.
2|11|Hissedar|Hissedarlar İK programlarında en çok neyle ilgilenir?|Kâr payını azaltıp azaltmayacağıyla|Çalışanların hobileriyle|Ofisin rengiyle|Rakiplerin reklamlarıyla|Hissedarlar programın kâr ve gelirleri nasıl etkileyeceğiyle ilgilenir.
2|12|Müşteri|Ünitede müşterinin aslında ne satın aldığı söylenir?|Tatmin duygusu|Sadece ürün|Reklam|Marka adı|Müşteri aslında tatmin duygusu satın alır.
2|13|Müşteri|Müşteri tatmini için İKY ne yapmak zorundadır?|Nitelikli çalışanları istihdam etmek, motive etmek ve eğitmek|Çalışan sayısını azaltmak|Ücretleri düşürmek|Eğitimi kaldırmak|Kaliteli mal ve hizmet için nitelikli çalışanlar gerekir.
2|13|Rakip|Rekabet ortamında İK departmanının temel görevi nedir?|Uygun sayıda ve üstün nitelikte çalışanı tedarik edip tutmak|Rakipleri dava etmek|Reklam yapmak|Fiyatları belirlemek|İK’nın temel görevi nitelikli çalışanı tedarik edip muhafaza etmektir.
2|14|Rakip|İK planlamacıları rakiplerin hangi uygulamalarını incelemelidir?|Önerdikleri ücretler ve sosyal ödemeler|Logo renkleri|Bina mimarisi|Yemek menüleri|Rakiplerin ücretleri ve sosyal ödemeleri incelenmelidir.
2|14|Teknoloji|Teknolojideki hızlı gelişme meslekleri nasıl etkiler?|Bazılarını ortadan kaldırır, yenilerini doğurur|Var olan görevleri korur, yeni görevlerin doğmasına yol açmaz|Yalnızca ücret düzeyini değiştirir, meslek türleri aynı kalır|Bütün meslekleri ortadan kaldırır ama yeni bir meslek ortaya çıkarmaz|Teknoloji birçok mesleği kaldırır, yeni meslekler doğurur.|Sadece çalışma saatlerini etkiler, görev yapısını olduğu gibi bırakır
2|15|Teknoloji|Teknolojik değişimin getirdiği yeni örgütsel yapılardan biri hangisidir?|Yatay örgüt yapısı|Katı hiyerarşi|Tek kişilik karar|Sabit çalışma saatleri|Yatay örgüt yapısı, yaygın karar alma ve esnek çalışma örnek verilir.
2|16|Ekonomi|Aşağıdakilerden hangisi İKY’yi etkileyen ekonomik koşullardan biridir?|İşsizlik düzeyi|Göç|Örgüt kültürü|Misyon|Enflasyon, faiz ve işsizlik düzeyi ekonomik koşullardır.
2|16|Ekonomi|Ekonomik koşullar hangi kararları etkiler?|Ücret, işe alma ve işten çıkarma kararlarını|Logo seçimini|Bina rengini|Tatil yerini|Ekonomik koşullar ücret, işe alma ve işten çıkarma kararlarında rol oynar.
2|17|Coğrafya|İş gücü arzını etkileyen coğrafik faktör hangisidir?|Göç|Enflasyon|Faiz|Teknoloji|Göç, iş gücü arzını etkileyen coğrafik faktördür.
2|17|Coğrafya|Doğu’dan Batı’ya göç, Batı’daki işverenler için ne sağlar?|Üstünlük|Sakınca|Zarar|Ceza|Bu göç Batı’daki işverenlere üstünlük, Doğu’dakilere sakınca getirir.
2|17|Coğrafya|Batı Avrupa’ya nitelikli iş gücü göçü yurt içinde neye yol açmıştır?|İş gücü arzının azalmasına|İşsizliğin artmasına|Ücretlerin düşmesine|Fabrikaların kapanmasına|Bu göç yurt içinde iş gücü arzını azaltmıştır.
2|18|Proaktif|Çevresel değişiklikleri önceden sezip eyleme geçmeye ne denir?|Proaktif davranış|Reaktif davranış|Pasif davranış|Rutin davranış|Önceden sezip harekete geçmek proaktif davranıştır.
2|18|Reaktif|Çevresel değişiklik olduktan sonra tepki göstermeye ne denir?|Reaktif davranış|Proaktif davranış|Stratejik davranış|Öncü davranış|Olaydan sonra tepki vermek reaktif davranıştır.
2|18|İç çevre|Aşağıdakilerden hangisi iç çevre faktörlerinden biridir?|Firmanın misyonu|Müşteriler|Rakipler|Göç|Misyon, politikalar, örgüt kültürü ve yönetim tarzı iç çevre faktörleridir.
2|18|İç çevre|İç çevre dış çevreye göre nasıldır?|Daha kolay denetlenir|Hiç denetlenemez|Daha zor denetlenir|Örgüt dışındadır|İç çevre görece daha kolay denetlenebilir.
2|19|Misyon|Bir örgütün varlığının amacı veya nedenine ne denir?|Misyon|Politika|Hedef|Strateji|Misyon örgütün var olma amacıdır.
2|19|Amaç|Amaçların belirgin ifadesi neyi gösterir?|Hedefi|Misyonu|Kültürü|Politikayı|Amaçların belirgin ifadesi örgütün hedefini gösterir.
2|19|Strateji|Stratejik amaçları eylem planlarına dönüştüren ve örgüte yön veren nedir?|Stratejiler|Politikalar|Normlar|Sendikalar|Stratejiler amaçları eylem planlarına dönüştürür.
2|20|Politika|Karar almada yön gösteren işlem dizilerine ne denir?|Politika|Misyon|Kültür|Hedef|Bunlar politikalardır.
2|21|Politika|Aşağıdakilerden hangisi ünitedeki İKY politika örneklerinden biridir?|Çalışanlara güvenli bir iş yeri sağlamak|Ücretleri dondurmak|Terfiyi yasaklamak|Eğitimi kaldırmak|Güvenli iş yeri sağlamak bir İK politikasıdır.
2|22|Kültür|Örgütte paylaşılan değerler, inançlar ve alışkanlıklara ne denir?|Örgüt kültürü|Misyon|Politika|Toplu sözleşme|Bu tanım örgüt kültürüne aittir.
2|22|Kültür|Örgüt kültürü için hangisi doğrudur?|Değişmez değildir|Değişmesi yalnız dışarıdan bir kararla mümkündür|Çalışanların ortak deneyimi örgüt kültürünü değiştiremez|Kurulduktan sonra yalnız yazılı yönetmelikle değişebilir|Örgüt kültürü değişmez değildir, dış çevre onu değiştirebilir.|Yeni üyeler katılsa da kültürün hiçbir ögesi değişemez
2|22|Birimler|İK yöneticisinin örgütün diğer birimleriyle ilgili görevi nedir?|İK sistemlerini diğer sistemlerle uyumlu hâle getirmek|Diğer birimleri kapatmak|Diğer birimlerle hiç ilişki kurmamak|Sadece muhasebeyi denetlemek|İK sistemi üretim, muhasebe, pazarlama gibi sistemlerle uyumlu olmalıdır.
2|23|TİS|Toplu pazarlık anlaşmayla sonuçlanırsa ne imzalanır?|Toplu iş sözleşmesi|Kira sözleşmesi|Satış sözleşmesi|Kredi sözleşmesi|Taraflar arasında toplu iş sözleşmesi imzalanır.
2|23|Strateji|Aşağıdakilerden hangisi ünitedeki üç rekabetçi stratejiden biri değildir?|Tekelleşme|Farklılaşma|Odak stratejiler|Maliyet liderliği|Üç strateji farklılaşma, odak ve maliyet liderliğidir.
`;
