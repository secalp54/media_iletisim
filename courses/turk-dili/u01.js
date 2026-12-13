// Ünite 1 · Giriş: Dil nedir? Kaynak: turk-dili/pdf/tdi101_unite1.pdf ("p" = PDF sayfası).
// Soru satırı: ünite | sayfa | konu | soru | doğru | çeldirici 1 | çeldirici 2 | çeldirici 3 | açıklama

export const unit = {
  n: 1,
  title: 'Giriş: Dil nedir?',
  short: 'Dilin tanımı',
  color: '#2F6B8A',
  e: '🗣️',
  cards: [
    { id: '1-plan', e: '🗺️', t: 'Dersin haritası: 14 hafta', p: 4,
      s: ['1. hafta **dilin tanımı** işlenir. 2. hafta **dillerin doğuşu** işlenir. 3. hafta dil ve kültür ilişkisi işlenir.',
          '4. hafta **Türkçenin dünya dilleri arasındaki yeri** işlenir.',
          '5. ve 6. hafta **Türk dilinin tarihî gelişimi** işlenir.',
          '7. ve 8. hafta **morfoloji**, yani şekil bilgisi işlenir. 9. hafta **fonoloji**, yani ses bilgisi işlenir.',
          '10. ve 11. hafta **söz varlığı** işlenir. 12. hafta **yazım kuralları** işlenir.',
          '13. ve 14. hafta **noktalama işaretleri** işlenir.'],
      q: 'Ses bilgisi (fonoloji) kaçıncı haftada işlenir?', a: '9. hafta',
      h: 'Sıra: Dil, Doğuş, Kültür, Dünya, Tarih, Şekil, Ses, Söz, Yazım, Nokta. “Dilim Doğdu, Kültürle Dünyaya Tarih Şekil Ses Söz Yazdı Noktaladı.”' },
    { id: '1-gts', e: '📕', t: 'Sözlükteki tanım: GTS', p: 4,
      s: ['**GTS**, **Güncel Türkçe Sözlük** demektir. Türk Dil Kurumunun sözlüğüdür.',
          'GTS’ye göre dil bir **işaretler sistemidir**. Bu işaretler insanlar arasında anlaşmayı sağlar.',
          'Bu işaretler **sesli** ya da **görsel** olabilir.',
          'Bu işaretler **uzlaşmaya dayanır**. Yani insanlar onlar üzerinde anlaşmıştır.',
          'Dilin eş anlamlıları şunlardır: **lisan** ve **zeban**.'],
      q: 'GTS’ye göre dil, nasıl bir işaretler sistemidir?', a: 'Uzlaşmaya dayalı, sesli veya görsel işaretler sistemi',
      h: 'Lisan, zeban, dil: üç kelime, tek anlam. “Lisan Zeban Dil”, yani LZD = “Lütfen Zeki Dinle”.' },
    { id: '1-ergin', e: '⭐', t: 'En meşhur tanım: Muharrem Ergin', p: 4,
      s: ['Dilin **en meşhur tanımı** **Muharrem Ergin**’e aittir.',
          'Ergin’e göre dil, anlaşmayı sağlayan **tabiî bir vasıtadır**. Yani doğal bir araçtır.',
          'Dilin **kendine mahsus kanunları** vardır. Yani kendine özgü kuralları vardır. Dil bu kurallarla gelişen **canlı bir varlıktır**.',
          'Dil, **temeli bilinmeyen zamanlarda** atılmış bir **gizli antlaşmalar sistemidir**.',
          'Dil, **seslerden örülmüş içtimaî bir müessesedir**. Yani seslerden oluşan toplumsal bir kurumdur.'],
      q: 'Dilin en meşhur tanımı kime aittir?', a: 'Muharrem Ergin',
      h: 'Ergin’in 6 özelliği: V-K-C-T-G-İ. “Vakit Kalmadı Can, Tez Git İçeri!” (Vasıta, Kanun, Canlı, Temel, Gizli, İçtimai)' },
    { id: '1-tdk', e: '🔎', t: 'Emin değilsen: TDK sözlüğü', p: 4,
      s: ['Bir kelimenin yazılışından emin olmayabilirsin.',
          'Bu durumda **arama motorları** her zaman güvenilir değildir.',
          'Doğrudan **Türk Dil Kurumu Sözlükleri**’ni kullan. Adresi **sozluk.gov.tr**’dir.',
          'Bu uyarı ünitelerdeki **Hatırlatma** notlarında tekrar tekrar geçer.'],
      q: 'Kelimenin doğru yazılışı için hangi kaynak önerilir?', a: 'TDK sözlükleri (sozluk.gov.tr)',
      h: 'Şüphe varsa: Google değil, TDK. “Şüphe = sozluk.gov.tr”.' },
    { id: '1-ortak', e: '🤝', t: 'Bütün tanımların ortak noktası', p: 5,
      s: ['Dil için pek çok tanım yapılmıştır.',
          'Bu tanımların **en temel ortak noktası** şudur: Dil bir **anlaşma aracıdır**.',
          'İnsan dili önce **kendini anlatmak** için kullanır.',
          'Sonra da **karşısındakini anlamak** için kullanır.',
          'Ergin’in tanımı, dilin temel özelliklerini **tek bir cümlede** toplar.'],
      q: 'Farklı dil tanımlarının en temel ortak noktası nedir?', a: 'Dilin bir anlaşma aracı olması',
      h: 'Bütün tanımlar aynı kapıya çıkar: ANLAŞMA. Dil = köprü.' },
    { id: '1-vasita', e: '🐎', t: 'Tabii, yani doğal bir vasıta: at benzetmesi', p: 5,
      s: ['Dil bir **vasıtadır**, yani bir **araçtır**. Bu, dilin en temel özelliğidir.',
          'Ama dil **doğal** bir araçtır. İnsanın müdahalesini ancak **bir noktaya kadar** kabul eder.',
          'Ergin bunu bir **at benzetmesiyle** anlatır.',
          'Bir arabayı uçurumdan aşağı sürebilirsin. Ama bir atı ancak **uçurumun kıyısına kadar** götürebilirsin.',
          'Yani dil **canlı bir araçtır**. Ona her konuda istediğini yaptıramazsın.'],
      q: 'Ergin dilin doğal bir araç olduğunu hangi benzetmeyle açıklar?', a: 'At benzetmesi',
      h: 'Araba = makine, istediğini yaparsın. At = canlı, uçurumdan atlamaz. Dil de at gibi: “Dil atlamaz!”' },
    { id: '1-kanun', e: '📐', t: 'Kendine mahsus kanunları vardır', p: 5,
      s: ['Her dilin **kendine özgü kuralları** vardır. Mahsus, özgü demektir.',
          'Diller **üç ana parça** üzerine kurulur: **sesler**, ekler ve yapılar, kelimeler.',
          'Ses bilgisine **fonoloji** denir.',
          'Şekil bilgisine **morfoloji** denir. Kelimeler ise **söz varlığını** oluşturur.',
          'Bu kurallar **çiğnenmeye** başlarsa dilin yapısı da **bozulur**.'],
      q: 'Ses bilgisine ne ad verilir?', a: 'Fonoloji',
      h: 'FONo = ses (telefon, mikrofon). MORFo = şekil (morfoloji = biçim). Üçlü: Ses-Ek-Söz. “SES EKle SÖZ olur.”' },
    { id: '1-canli', e: '🌱', t: 'Canlı bir varlıktır', p: 5,
      s: ['Dilin **canlı** olması, **araç** olmasıyla doğrudan ilgilidir.',
          'Dil, bir at gibi **kendi kurallarıyla** hareket eder. Dış müdahaleyi ancak **bir yere kadar** kabul eder.',
          'Ama dil **tamamen bağımsız** da değildir. Belli ölçüde **insan müdahalesi** görür.',
          '**Dil toplumu şekillendirir.** Toplum da dili şekillendirir.'],
      q: 'Dilin canlı bir varlık olması hangi özelliğiyle doğrudan ilişkilidir?', a: 'Araç (vasıta) olmasıyla',
      h: 'Canlı araç = at. Karşılıklı etki: toplum ⇄ dil (iki yönlü ok).' },
    { id: '1-temel', e: '⏳', t: 'Temeli bilinmeyen zamanlarda atılmıştır', p: 6,
      s: ['Dilin ne zaman ve nasıl doğduğu hakkında **birçok görüş** vardır.',
          'Başta **tek bir dil mi** vardı, yoksa **birden fazla dil mi**? Bu tartışmalıdır.',
          'İlk dilin neye benzediği de **tartışmalıdır**.',
          'Görüşlerin **tek ortak noktası** şudur: Dilin temelleri **çok eski** çağlarda atıldı. İnsan bu çağları takip edemez.',
          'Bu konu **2. ünitede**, yani Dillerin Doğuşu ünitesinde işlenir.'],
      q: 'Dilin doğuşuyla ilgili görüşlerin tek ortak noktası nedir?', a: 'Temellerinin takip edilemeyecek kadar eski çağlarda atılmış olması',
      h: 'Temel = görünmeyen kat. Binanın temeli toprağın altında, dilin temeli zamanın altında.' },
    { id: '1-gizli', e: '🤫', t: 'Gizli antlaşmalar sistemi', p: 6,
      s: ['Diller nesnelere **neden ve nasıl isim verdi**? Bunu bilmiyoruz.',
          'Biz **taş** deriz. İngilizler **stone**, Almanlar stein, Fransızlar pierre der.',
          'Sanki bu dilleri konuşanlar yüzyıllar önce **gizli bir antlaşma** yapmış gibidir.',
          '**Nesne aynıdır.** Ama onu anlatan **kelime farklıdır**.'],
      x: ['Ağaç: **tree**, baum, arbre.', 'Dağ: **mountain**, berg, montagne.'],
      q: '“Taş - stone - stein - pierre” örneği dilin hangi özelliğini anlatır?', a: 'Gizli antlaşmalar sistemi olmasını',
      h: 'Aynı taş, dört isim: kimse sebebini bilmez, herkes “sözleşmiş” gibi. Gizli antlaşma = sessiz anlaşma.' },
    { id: '1-ictimai', e: '🏛️', t: 'İçtimai, yani toplumsal bir müessesedir', p: 6,
      s: ['**İçtimai**, toplumsal demektir. **Müessese**, kurum demektir.',
          '**Millet olmanın en büyük dayanağı dildir.**',
          'Her dilde toplumun **yaşayışı**, inançları, gelenekleri ve **tarihi** vardır.',
          'İnsanlar dili şekillendirir. Dil de insanları şekillendirir.',
          'Dil **toplumsal** olduğu için aynı zamanda **millîdir**.'],
      q: 'Millet oluşun en büyük dayanağı nedir?', a: 'Dil',
      h: 'İçtimai = İçinde TOPLUM var. Müessese = kurum (okul, aile gibi). Dil = toplumun kurumu.' }
  ],
  timeline: [],
  pairs: [
    ['Muharrem Ergin', 'En meşhur dil tanımı'], ['GTS', 'Güncel Türkçe Sözlük'], ['Fonoloji', 'Ses bilgisi'],
    ['Morfoloji', 'Şekil bilgisi'], ['At benzetmesi', 'Dil doğal bir araçtır'], ['Taş - stone - stein', 'Gizli antlaşmalar'],
    ['İçtimai müessese', 'Toplumsal kurum'], ['Lisan, zeban', 'Dilin eş anlamlıları'],
  ],
};

export const rows = `
1|4|Ders planı|Türk Dili I dersi kaç haftalık bir süreçte işlenir?|14 hafta|8 hafta|10 hafta|16 hafta|Ders planı 14 haftadır; her hafta bir ünite işlenir.
1|4|Ders planı|Dersin 2. haftasında hangi konu işlenir?|Dillerin doğuşu|Noktalama işaretleri|Yazım kuralları|Söz varlığı|2. hafta dillerin doğuşuna ayrılmıştır.
1|4|Ders planı|Türk dilinin genel fonolojik özellikleri kaçıncı haftada işlenir?|9. hafta|7. hafta|12. hafta|3. hafta|9. hafta ses bilgisi yani fonoloji haftasıdır.
1|4|Ders planı|Türk dilinin morfolojik özellikleri hangi haftalarda işlenir?|7. ve 8. haftalar|5. ve 6. haftalar|10. ve 11. haftalar|13. ve 14. haftalar|Morfoloji (şekil bilgisi) 7 ve 8. haftalarda işlenir.
1|4|Ders planı|Dersin son iki haftasında hangi konu işlenir?|Noktalama işaretleri|Dillerin doğuşu|Türk dilinin tarihî gelişimi|Dil-kültür ilişkisi|13 ve 14. haftalar noktalama işaretleridir.
1|4|Dilin tanımı|Güncel Türkçe Sözlük’e göre dil nasıl bir sistemdir?|Uzlaşmaya dayalı sesli veya görsel işaretler sistemi|Yalnızca yazılı işaretlerden oluşan sistem|Bir kişinin kendi kurduğu kurallar sistemi|Sadece hayvanlar arası iletişim sistemi|GTS dili uzlaşmaya dayalı sesli veya görsel işaretler sistemi olarak tanımlar.
1|4|Dilin tanımı|GTS’de “dil” kelimesinin eş anlamlısı olarak hangileri verilir?|Lisan ve zeban|Lehçe ve ağız|Söz ve kelam|Yazı ve imla|Sözlükte dilin karşılıkları lisan ve zebandır.
1|4|Dilin tanımı|“GTS” kısaltması neyi ifade eder?|Güncel Türkçe Sözlük|Genel Türk Sözlüğü|Gramer ve Türkçe Sözlüğü|Güncel Tarih Sözlüğü|GTS, TDK’nin Güncel Türkçe Sözlük’üdür.
1|4|Dilin tanımı|Dil ile ilgili en meşhur tanım kime aittir?|Muharrem Ergin|Doğan Aksan|Ömer Seyfettin|Kâşgarlı Mahmud|Ünitede en meşhur tanımın Muharrem Ergin’e ait olduğu belirtilir.
1|4|Dilin tanımı|Ergin’in tanımına göre dil, temeli ne zaman atılmış bir sistemdir?|Bilinmeyen zamanlarda|Orhun Yazıtları döneminde|Cumhuriyet döneminde|İslamiyet’in kabulüyle|Ergin: temeli bilinmeyen zamanlarda atılmış gizli antlaşmalar sistemi.
1|4|Dilin tanımı|Ergin’e göre dil, neyden örülmüş içtimai bir müessesedir?|Seslerden|Harflerden|Resimlerden|Rakamlardan|Tanımın son kısmı: seslerden örülmüş içtimaî bir müessesedir.
1|4|Dilin tanımı|Ergin’in tanımında geçen “içtimaî müessese” ifadesinin anlamı nedir?|Toplumsal kurum|Kişisel alışkanlık|Resmî belge|Gizli örgüt|İçtimai toplumsal, müessese kurum demektir.
1|5|Dilin özellikleri|Farklı dil tanımlarındaki en temel ortaklık nedir?|Dilin anlaşma aracı olması|Dilin yazıyla başlaması|Dilin yalnızca kurallardan oluşması|Dilin değişmez olması|Tanımların ortak noktası dilin anlaşma aracı olmasıdır.
1|5|Dilin özellikleri|Ünitede dilin en temel özelliği olarak hangisi belirtilir?|Bir vasıta (araç) olması|Gizli antlaşmalar sistemi olması|Seslerden oluşması|Canlı olması|Dilin araç olması en temel özelliğidir.
1|5|Dilin özellikleri|Ergin, dilin doğal bir araç olduğunu hangi benzetmeyle açıklar?|At benzetmesiyle|Araba benzetmesiyle|Ağaç benzetmesiyle|Nehir benzetmesiyle|At bir araçtır ama araba gibi her isteğe boyun eğmez; dil de böyledir.
1|5|Dilin özellikleri|At benzetmesinde araba ile at arasındaki fark nedir?|Araba her isteğe göre yönetilir, at ise her bağlamda yönetilemez|Aracın davranışı kendi ritmine, atın davranışı sürücünün her komutuna bağlıdır|İkisinin de yönü aynı kesinlikle her an değiştirilebilir|Araba kendi başına tepki verirken at mekanik biçimde işler|Atı ancak uçurumun kıyısına kadar sürebilirsin; dil de müdahaleyi sınırlı kabul eder.|At değişen koşullara tepki vermezken araba kendiliğinden yön bulur
1|5|Dilin özellikleri|Diller hangi üç ana unsur üzerinde yükselir?|Sesler, ekler ve yapılar, kelimeler|Harfler, rakamlar, resimler|Cümleler, paragraflar, metinler|Yazı, konuşma, işaret|Ünitede üç unsur: sesler, ekler/yapılar ve kelimeler.
1|5|Dilin özellikleri|Ses bilgisine ne ad verilir?|Fonoloji|Morfoloji|Semantik|Sentaks|Fonoloji ses bilgisidir.
1|5|Dilin özellikleri|Şekil bilgisine ne ad verilir?|Morfoloji|Fonoloji|Etimoloji|Filoloji|Morfoloji şekil (biçim) bilgisidir.
1|5|Dilin özellikleri|Bir dildeki kelimelerin oluşturduğu bütüne ne denir?|Söz varlığı|Ses bilgisi|Şekil bilgisi|Yazım kuralı|Kelimeler o dilin söz varlığını oluşturur.
1|5|Dilin özellikleri|Dilin kuralları kullanıcılar tarafından ihlal edilirse ne olur?|Dilin yapısı bozulur|Dil daha zengin olur|Dil yeni bir alfabe kazanır|Hiçbir şey değişmez|Ünitede kurallar ihlal edilince dilin yapısının bozulduğu söylenir.
1|6|Dilin özellikleri|“Dil toplumu şekillendirir, toplum da dili şekillendirir.” sözü dilin hangi özelliğiyle ilgilidir?|Canlı bir varlık olmasıyla|Gizli antlaşmalar sistemi olmasıyla|Temelinin bilinmemesiyle|Ses bilgisiyle|Canlı dil tamamen bağımsız değildir; toplumla karşılıklı etkileşir.
1|5|Dilin özellikleri|Dilin canlı bir varlık olması hangi özelliğiyle doğrudan ilişkilidir?|Araç (vasıta) olmasıyla|Yazıya geçirilmesiyle|Alfabesiyle|Sözlüklerle|Ünite, canlılığın araç oluşla doğrudan ilişkili olduğunu söyler.
1|6|Dilin özellikleri|Dilin doğuşu hakkındaki görüşlerin tek ortak noktası nedir?|Temellerinin çok eski çağlarda atılmış olması|İlk dilin Türkçe olması|Tek bir dilden doğmuş olması|Yazının dilden önce doğması|Görüşler sadece dilin çok eski çağlarda doğduğu konusunda birleşir.
1|6|Dilin özellikleri|Başlangıçta tek dil mi yoksa birden çok dil mi vardı sorusu için ünite ne der?|Tartışmalıdır|Kesin olarak tek dil vardı|Kesin olarak üç dil vardı|Bu soru hiç sorulmamıştır|Bu mesele tartışmalıdır; hangi ilk dilin neye benzediği de tartışmalıdır.
1|6|Dilin özellikleri|Taş, stone, stein ve pierre örneği dilin hangi özelliğini açıklar?|Gizli antlaşmalar sistemi olmasını|Canlı bir varlık olmasını|Seslerden oluşmasını|Doğal bir araç olmasını|Aynı nesneye farklı diller farklı ad verir; sebep bilinmez, sanki gizlice anlaşılmıştır.
1|6|Dilin özellikleri|Ünitedeki örneğe göre Almanlar “ağaç” için hangi kelimeyi kullanır?|Baum|Tree|Arbre|Berg|Ağaç: tree (İng.), baum (Alm.), arbre (Fr.).
1|6|Dilin özellikleri|Ünitedeki örneğe göre Fransızca “dağ” kelimesi hangisidir?|Montagne|Mountain|Berg|Pierre|Dağ: mountain (İng.), berg (Alm.), montagne (Fr.).
1|6|Dilin özellikleri|Ünitede millet oluşun en büyük dayanağı olarak ne gösterilir?|Dil|Din|Toprak|Ordu|İçtimai müessese başlığında dil, millet oluşun en büyük dayanağıdır.
1|6|Dilin özellikleri|Dilin toplumsal olması, beraberinde hangi özelliğini getirir?|Millî olmasını|Yazılı olmasını|Değişmez olmasını|Yapay olmasını|Ünite: dilin toplumsal oluşu millî oluşunu da beraberinde getirir.
1|6|Dilin özellikleri|Toplumların yaşayışı, inançları, gelenekleri ve tarihi dilde görülür. Bu, dilin hangi özelliğiyle ilgilidir?|İçtimai (toplumsal) bir müessese olmasıyla|Kendine mahsus kanunları olmasıyla|Doğal bir araç olmasıyla|Fonolojisiyle|Her dilde toplumun izleri vardır; bu dilin toplumsal kurum olmasıdır.
1|4|Hatırlatma|Bir kelimenin doğru yazılışından emin değilsek ünite hangi kaynağı önerir?|Türk Dil Kurumu sözlükleri (sozluk.gov.tr)|Basılı eş anlamlılar sözlükleri|Köken bilgisi sözlükleri|Terim dizinleri ve alan sözlükleri|Arama motorları her zaman güvenilir değildir; TDK sözlükleri kullanılmalıdır.|Yabancı dil çeviri sözlükleri
`;
