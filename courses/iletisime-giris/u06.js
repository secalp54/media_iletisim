// Ünite 6 · İletişimin Sınıflandırılması. Kaynak: iletisime-giris/pdf/MI101_unite6.pdf ("p" = PDF sayfası).

export const unit = {
  n: 6,
  title: 'İletişimin Sınıflandırılması',
  short: 'İletişim türleri',
  color: '#B23A6B',
  e: '🗂️',
  cards: [
    { id: '6-tek', e: '➡️', t: 'Tek yönlü iletişim', p: 3,
      s: ['**Tek yönlü iletişimde** mesaj kaynaktan alıcıya **geri bildirim olmadan** gider.',
          'Genelde **kaynak tek**, alıcı çoktur.',
          'Daha çok nesnel bilgileri ve **bilimsel verileri** iletmek için kullanılır.',
          'Genellikle **örgütsel iletişimde** kullanılır.',
          'İletişimden çok **bilgi akışı** sağlar.'],
      x: ['Örnek: Yasaların **Resmî Gazete**’de yayımlanması', 'Örnek: Yönetmeliklerin kurum panosuna asılması'],
      q: 'Yasaların Resmî Gazete’de yayımlanması hangi iletişim türüne örnektir?', a: 'Tek yönlü iletişim',
      h: 'Tek yön = duyuru panosu. Cevap beklenmez.' },
    { id: '6-cift', e: '🔄', t: 'Çift yönlü iletişim', p: 3,
      s: ['**Çift yönlü iletişimde** kaynak iletisine **geri bildirim** alır.',
          'Kaynak ile alıcı **yer değiştirebilir**.',
          'Çift yönlü iletişim **daha etkin** ve daha **demokratiktir**.',
          'Kişiler arası iletişim genellikle çift yönlüdür.',
          '**Tepkisizlik** de bir mesaj ve geri bildirimdir.'],
      q: 'Kaynak ile alıcının yer değiştirebildiği iletişim türü hangisidir?', a: 'Çift yönlü iletişim',
      h: 'Çift yön = sohbet. Konuşan dinler, dinleyen konuşur.' },
    { id: '6-fark', e: '⚖️', t: 'Tek ve çift yönlü iletişim farkları', p: 3,
      s: ['**Tek yönlü** iletişim **daha hızlıdır**.',
          'Çift yönlü iletişimde **daha doğru** iletişim kurulur.',
          'Çift yönlü iletişimde hedef **güven** duygusu içindedir.',
          'Çift yönlü iletişim **gürültüden** ve dış etkenlerden daha çok etkilenir.'],
      q: 'Tek yönlü iletişimin çift yönlü iletişime göre üstün olduğu özellik nedir?', a: 'Daha hızlı olması',
      h: 'Tek yön hızlı. Çift yön doğru, güvenli, demokratik.' },
    { id: '6-yuzyuze', e: '👥', t: 'Yüz yüze ve uzaktan iletişim', p: 3,
      s: ['**Yüz yüze iletişim**, kişilerin birbirini görerek ve **eş zamanlı** kurduğu iletişimdir.',
          'Yüz yüze iletişim **insanlık tarihi kadar eskidir**.',
          'Duygular en etkin biçimde yüz yüze aktarılır.',
          '**Uzaktan iletişimde** taraflar farklı mekândadır. Araya mutlaka bir **araç** girer.'],
      x: ['Yüz yüze sayılan: **görüntülü telefon**, görüntülü sohbet, telekonferans', 'Uzaktan iletişim örneği: mektup, faks'],
      q: 'Görüntülü telefonla yapılan görüşme hangi iletişim türü olarak kabul edilir?', a: 'Yüz yüze iletişim',
      h: 'Görüyorsan ve aynı anda konuşuyorsan, araç olsa da yüz yüzedir.' },
    { id: '6-kisiici', e: '🧘', t: 'Kişi içi iletişim', p: 4,
      s: ['**Kişi içi iletişim**, kişinin **kendi kendisiyle** kurduğu iletişimdir.',
          'Diğer adları **içsel iletişim** ve **öz iletişimdir**.',
          'Kişi içi iletişim bireyin **psikolojisi** ile ilgilidir.',
          'İnsan başkalarıyla iletişim kuramazsa **kendi kendisiyle** iletişim kurar.'],
      x: ['Örnekler: iç dünyasını gözlemlemek, ihtiyacını fark etmek', 'Örnek: kendine soru sorup cevap üretmek'],
      q: 'Kişinin kendi kendisiyle kurduğu iletişime ne denir?', a: 'Kişi içi iletişim, yani içsel iletişim ya da öz iletişim',
      h: 'Kişi içi = kafamın içindeki ses.' },
    { id: '6-kisiarasi', e: '🤝', t: 'Kişiler arası iletişim', p: 4,
      s: ['İki insan birbirini **fark ettiği an** kişiler arası iletişim **kaçınılmazdır**.',
          'Kişiler arası iletişim için **en az iki kişi** gerekir. Üst sınırı yoktur.',
          'Kişi sayısı artarsa iletişim **kitlelerarası** boyuta dönüşebilir.',
          'Aynı mekânda olmak **gerekmez**. Telefon ya da yazıyla da olur.'],
      q: 'Kişiler arası iletişimin en temel ilkesi nedir?', a: 'İki insan birbirini fark ettiği anda iletişimin kaçınılmaz olması',
      h: 'Fark ettin mi? İletişim başladı bile.' },
    { id: '6-dilotesi', e: '🎵', t: 'İçerik ve dil ötesi iletişim', p: 4,
      s: ['Mesajın **sözcüklerle** sınırlı bölümüne **içerik** denir.',
          'Sözcüklerin ötesinde verilen mesajlara **dil ötesi iletişim** denir.',
          'Dil ötesi iletişim, içeriğin **nasıl** aktarıldığıyla ilgilidir.'],
      x: ['Dil ötesi öğeler: sesin **tonu**, hızı, perdesi, telaffuz, tonlama, stil'],
      q: 'Sesin tonu, hızı ve perdesi hangi iletişim türü içinde değerlendirilir?', a: 'Dil ötesi iletişim',
      h: 'İçerik = ne dedin. Dil ötesi = nasıl dedin.' },
    { id: '6-grup', e: '👨‍👩‍👧‍👦', t: 'Grup iletişimi', p: 4,
      s: ['**Grup iletişimi**, iki ya da daha fazla kişinin **karşılıklı** etkilendiği bir sistemdir.',
          '**Merkezî** grup iletişiminde tüm emirleri sadece **yöneticiler** verir.',
          'Merkezî yapı astların **yeteneğini ve verimini** düşürür.',
          '**Merkezî olmayan**, yani yerinden yapıda **yetki devri** vardır.',
          'Tavsiye edilen yapı **merkezî olmayan** yapıdır.'],
      x: ['Ast: bir yöneticinin altında çalışan kişi'],
      q: 'Grup iletişiminde tavsiye edilen yönetim şekli hangisidir?', a: 'Merkezî olmayan, yani yerinden yönetim',
      h: 'Merkezî = tek ağız. Yerinden = yetki paylaşılır.' },
    { id: '6-orgut', e: '🏢', t: 'Örgütsel iletişim', p: 5,
      s: ['**Örgüt**, belli amaçlar için işbirliği yapan insanların toplumsal sistemidir.',
          'İnsanları bir araya getiren temel unsur **ortak amaçlardır**.',
          'Örgütlerde **biçimsel**, yani formal ve **biçimsel olmayan**, yani informal iletişim vardır.',
          '**Hiyerarşik yapı**, emir komuta zinciri biçimindeki ast-üst ilişkisidir.'],
      x: ['Biçimsel iletişimin dört yönü:', '1. Yukarıdan aşağıya', '2. Aşağıdan yukarıya', '3. Yatay', '4. Çapraz'],
      q: 'Biçimsel iletişim kaç şekilde gerçekleşir?', a: 'Dört: yukarıdan aşağıya, aşağıdan yukarıya, yatay, çapraz',
      h: 'Aşağı, yukarı, yana, çapraza.' },
    { id: '6-yon', e: '↕️', t: 'Biçimsel iletişimin yönleri', p: 5,
      s: ['**Yukarıdan aşağıya**: Üst kademeden gelen politikalar, emirler, kurallar. Genelde **yazılıdır**.',
          '**Aşağıdan yukarıya**: Çalışanların öneri, soru ve tepkilerini üste iletmesi.',
          '**Yatay**: Aynı düzeydeki çalışanlar arasında. Bölümler arası **koordinasyon** sağlar.',
          '**Çapraz**: Bir bölüm yöneticisinin başka bölümdeki teknik personelden bilgi alması.'],
      x: ['Aşağıdan yukarıya iletişimin engelleri:', 'Üst yönetime ulaşma zorluğu', 'Bilgilerin yolda değişmesi', 'Yöneticinin tutumu, çalışanların statüsü, işletme gelenekleri'],
      q: 'Bir bölüm yöneticisinin başka bölümdeki teknik personelden bilgi alması hangi iletişim türüdür?', a: 'Çapraz iletişim',
      h: 'Aynı kat = yatay. Başka bölüm, başka kat = çapraz.' },
    { id: '6-informal', e: '💬', t: 'Biçimsel olmayan ve toplumsal iletişim', p: 5,
      s: ['Resmî kanallar iyi işlemezse çalışanlar **kendi yollarını** geliştirir.',
          'Buna **informal**, yani biçimsel olmayan iletişim denir.',
          '**Dedikodu** ve söylenti informal iletişimdir.',
          '**Toplumsal iletişim** toplumu bilgilendirmek ya da bir konuyu tanıtmak için yapılır.',
          'İletişimi en çok etkileyen temel unsur **önyargılarımızdır**.'],
      x: ['İletişimimizi etkileyen diğer unsurlar: yetiştiğimiz çevre, eğitim, kişilik, roller, inançlar, değerler'],
      q: 'Örgütte dedikodu ve söylenti hangi iletişim türü içinde değerlendirilir?', a: 'Biçimsel olmayan, yani informal iletişim',
      h: 'Resmî kanal tıkanırsa koridor konuşur.' }
  ],
  pairs: [
    ['Tek yönlü', 'Resmî Gazete ilanı'], ['Çift yönlü', 'Kaynak ve alıcı yer değiştirir'], ['Uzaktan iletişim', 'Mektup, faks'], ['Kişi içi', 'Öz iletişim'],
    ['Dil ötesi', 'Ses tonu, hız'], ['Yatay', 'Aynı düzey çalışanlar'], ['Çapraz', 'Başka bölümden bilgi'], ['İnformal', 'Dedikodu']
  ]
};

export const rows = `
6|3|İşleyiş|İşleyiş açısından iletişim kaça ayrılır?|İki|Üç|Dört|Beş|Tek yönlü ve çift yönlü olarak ikiye ayrılır.
6|3|Tek|Geri bildirim olmadan gerçekleşen iletişim türü hangisidir?|Tek yönlü iletişim|Çift yönlü iletişim|Grup iletişimi|Yatay iletişim|Tek yönlü iletişimde geri bildirim yoktur.
6|3|Tek|Tek yönlü iletişim genellikle nerede kullanılır?|Örgütsel iletişimde|Arkadaş sohbetinde|Aile içinde|Kişi içi iletişimde|Tek yönlü iletişim genellikle örgütsel iletişimde kullanılır.
6|3|Tek|Yasaların Resmî Gazete’de yayımlanması hangi iletişime örnektir?|Tek yönlü|Çift yönlü|Yatay|İnformal|Bu tek yönlü iletişime örnektir.
6|3|Tek|Tek yönlü iletişim daha çok neyi sağlamaya yöneliktir?|Bilgi akışı|Duygu paylaşımı|Tartışma|Pazarlık|Tek yönlü iletişim iletişimden çok bilgi akışı sağlar.
6|3|Çift|Kaynağın iletisine geri bildirim aldığı iletişim türü hangisidir?|Çift yönlü iletişim|Tek yönlü iletişim|Kişi içi iletişim|Merkezî iletişim|Çift yönlü iletişimde geri bildirim vardır.
6|3|Çift|Çift yönlü iletişim tek yönlü iletişime göre nasıldır?|Daha etkin ve demokratiktir|Daha hızlıdır|Daha az doğrudur|Gürültüden etkilenmez|Çift yönlü iletişim daha etkin ve demokratiktir.
6|3|Çift|Ünitede tepkisizlik nasıl değerlendirilir?|Bir mesaj türü ve geri bildirimdir|İletişimin sona ermesidir|Gürültüdür|Hiçbir anlamı yoktur|Tepkisizlik de bir mesaj türü ve geri bildirimdir.
6|3|Fark|Aşağıdakilerden hangisi tek yönlü iletişimin özelliğidir?|Daha hızlıdır|Daha demokratiktir|Hedef güven içindedir|Daha doğrudur|Tek yönlü iletişim daha hızlıdır.
6|3|Fark|Gürültü ve dış faktörlerden daha çok etkilenen iletişim türü hangisidir?|Çift yönlü iletişim|Tek yönlü iletişim|Kişi içi iletişim|Yazılı duyuru|Çift yönlü iletişim gürültüden daha çok etkilenir.
6|3|Yüz yüze|Kişilerin birbirini görerek ve eş zamanlı kurduğu iletişim hangisidir?|Yüz yüze iletişim|Uzaktan iletişim|Tek yönlü iletişim|Kitle iletişimi|Bu tanım yüz yüze iletişime aittir.
6|3|Yüz yüze|Görüntülü telekonferans hangi iletişim türü kabul edilir?|Yüz yüze iletişim|Uzaktan iletişim|Kişi içi iletişim|Tek yönlü iletişim|Araç olsa da görüntülü telekonferans yüz yüze iletişim kabul edilir.
6|3|Uzaktan|Kaynak ile alıcı arasına mutlaka bir aracın girdiği iletişim türü hangisidir?|Yüz yüze olmayan iletişim|Yüz yüze iletişim|Kişi içi iletişim|Grup iletişimi|Uzaktan iletişimde araya mutlaka bir araç girer.
6|3|Uzaktan|Aşağıdakilerden hangisi uzaktan iletişime örnektir?|Mektup|Yüz yüze sohbet|Kendi kendine düşünme|Toplantı|Mektup ve faks uzaktan iletişime örnektir.
6|4|Kişi içi|Kişinin kendi kendisiyle iletişimine verilen diğer ad hangisidir?|Öz iletişim|Kitle iletişimi|Yatay iletişim|Çapraz iletişim|Kişi içi iletişime içsel ya da öz iletişim de denir.
6|4|Kişi içi|Kişi içi iletişim en çok neyle ilgilidir?|Bireyin psikolojisi|Örgüt yapısı|Kitle iletişim araçları|Hiyerarşi|Kişi içi iletişim bireyin psikolojisiyle ilgilidir.
6|4|Kişilerarası|Kişiler arası iletişim için en az kaç kişi gerekir?|İki|Bir|Üç|On|Kişiler arası iletişim için en az iki kişi gerekir.
6|4|Kişilerarası|Kişiler arası iletişimde kişi sayısı artarsa iletişim neye dönüşebilir?|Kitlelerarası boyuta|Kişi içi iletişime|Sessizliğe|Tek yönlü iletişime|Kişi sayısı arttıkça kitlelerarası boyuta dönüşme olasılığı artar.
6|4|Dil ötesi|Mesajın sözcüklerle sınırlı bölümüne ne denir?|İçerik|Süreç|Gürültü|Kanal|Sözcüklerle sınırlı bölüme içerik denir.
6|4|Dil ötesi|İçeriğin nasıl aktarıldığıyla ilgili iletişim türü hangisidir?|Dil ötesi iletişim|Yazılı iletişim|Tek yönlü iletişim|Yatay iletişim|İçeriğin nasıl aktarıldığı dil ötesi iletişimle ilgilidir.
6|4|Grup|Tüm emirlerin sadece yöneticiler tarafından verildiği grup iletişimi hangisidir?|Merkezî|Merkezî olmayan|Yatay|İnformal|Merkezî grup iletişiminde emirleri sadece yöneticiler verir.
6|4|Grup|Astların yeteneklerini ve verimliliğini düşüren iletişim şekli hangisidir?|Merkezî iletişim|Yerinden iletişim|Yatay iletişim|Kişi içi iletişim|Merkezî iletişim astların verimini düşürür.
6|4|Grup|Emir ve talimatların yetki devriyle astlara verildiği yapı hangisidir?|Merkezî olmayan, yani yerinden|Merkezî karar alma yapısı|Tek yönlü üst yönetim yapısı|Yetkinin hiyerarşinin tepesinde toplandığı yapı|Yerinden yapıda yetki devri vardır.|Yetki devri olmadan danışma yoluyla çalışan yapı
6|5|Örgüt|İnsanları örgütte bir araya getiren temel unsur nedir?|Ortak amaçlar|Ortak fiziksel mekân|Benzer ücret düzeyleri|Aynı görev unvanları|Temel unsur ortak amaçlardır.|Ortak kıdem şartları
6|5|Örgüt|Emir komuta zinciri biçimindeki ast-üst ilişkisine ne denir?|Hiyerarşik yapı|Yatay yapı|İnformal yapı|Kişi içi yapı|Bu yerleşim hiyerarşik yapıdır.
6|5|Örgüt|Biçimsel iletişim kaç şekilde gerçekleşir?|Dört|İki|Üç|Altı|Yukarıdan aşağıya, aşağıdan yukarıya, yatay ve çapraz olmak üzere dörttür.
6|5|Yön|Politikaların, emirlerin ve kuralların üst kademeden iletildiği iletişim hangisidir?|Yukarıdan aşağıya iletişim|Aşağıdan yukarıya iletişim|Yatay iletişim|İnformal iletişim|Bu, yukarıdan aşağıya iletişimdir.
6|5|Yön|Çalışanların öneri ve tepkilerini üst kademeye iletmesi hangi iletişimdir?|Aşağıdan yukarıya iletişim|Yukarıdan aşağıya iletişim|Çapraz iletişim|Kişi içi iletişim|Bu, aşağıdan yukarıya iletişimdir.
6|5|Yön|Aşağıdakilerden hangisi aşağıdan yukarıya iletişimin engellerinden biridir?|Üst yönetime ulaşma zorluğu|Yatay koordinasyon|Yetki devri|Ortak amaç|Üst yönetime ulaşma zorluğu bir engeldir.
6|5|Yön|Aynı düzeydeki çalışanlar arasında gerçekleşen iletişim hangisidir?|Yatay iletişim|Çapraz iletişim|Dikey iletişim|Tek yönlü iletişim|Bu, yatay iletişimdir.
6|5|Yön|Bölüm yöneticisinin başka bölümdeki teknik personelden bilgi alması hangi iletişimdir?|Çapraz iletişim|Yatay iletişim|Yukarıdan aşağıya iletişim|Kişi içi iletişim|Bu, çapraz iletişimdir.
6|5|İnformal|Dedikodu ve söylenti hangi iletişim türüne girer?|Biçimsel olmayan iletişim|Biçimsel iletişim|Yukarıdan aşağıya iletişim|Tek yönlü iletişim|Dedikodu informal iletişimdir.
6|5|Toplumsal|Ünitede iletişim kurmamızdaki en temel ve etkili unsur olarak ne gösterilir?|Önyargılarımız|Kıyafetimiz|Boyumuz|Telefonumuz|En temel unsur önyargılarımızdır.
`;
