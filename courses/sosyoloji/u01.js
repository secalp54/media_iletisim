// Ünite 1 · Sosyoloji Nedir? Kaynak: sosyoloji/pdf/mi105_unite1.pdf ("p" = PDF sayfası).

export const unit = {
  n: 1,
  title: 'Sosyoloji Nedir?',
  short: 'Temel kavramlar',
  color: '#C23D77',
  e: '🔎',
  cards: [
    { id: '1-nedir', e: '🌐', t: 'Sosyoloji neyi inceler?', p: 3,
      s: ['Sosyoloji, içinde yaşadığımız **dünyayı anlamaya** çalışan bir bilim dalıdır.',
          'Toplumda olan olayları ve gelişmeleri konu alır.',
          'Alanı çok geniştir. Göç, din, savaş, suç ve **küreselleşme** bu konulardan bazılarıdır.',
          'Berger’e göre sosyoloji, **özeldeki geneli** gören bilimdir.',
          'Sosyoloji **genç** bir bilim olarak değerlendirilir.'],
      q: 'Berger’e göre sosyoloji nasıl bir bilimdir?', a: '“Özeldeki geneli” ya da “benzerlik içindeki farklılığı” gören bilim',
      h: 'Berger: tek ağaçta ormanı görmek.' },
    { id: '1-isim', e: '🏷️', t: 'Adı ve isim babası', p: 3,
      s: ['Sosyolojinin isim babası **Auguste Comte**’tur.',
          'Kelime iki parçadan oluşur: Latince **socius** ve Yunanca **logos**.',
          'Socius, eş, arkadaş ve birliktelik demektir. Logos ise inceleme demektir.',
          'Buna göre sosyoloji, toplumsal üyeliğin temellerini **incelemektir**.'],
      x: ['socius: arkadaş, birliktelik', 'logos: inceleme', 'socius + logos = **sosyoloji**'],
      q: 'Sosyolojinin isim babası kimdir?', a: 'Auguste Comte',
      h: 'Comte koydu adı. Socius arkadaş, logos inceleme: arkadaşlığı incele.' },
    { id: '1-tanimlar', e: '🧑‍🏫', t: 'Sosyologlara göre sosyoloji', p: 3,
      s: ['Sosyologlar çok farklı tanımlar yapmıştır.',
          '**Durkheim**’e göre sosyoloji, toplumsal kurumların bilimidir.',
          'Giddings’e göre toplumsal olayların, yani fenomenlerin bilimidir.',
          '**Weber**’e göre toplumsal eylemi inceleyen bilimdir.',
          'Simmel’e göre insan ilişkilerini inceleyen bilimdir.'],
      x: ['Durkheim: **kurum**', 'Giddings: **olay**', 'Weber: **eylem**', 'Simmel: **ilişki**'],
      q: 'Weber sosyolojiyi nasıl tanımlamıştır?', a: 'Toplumsal eylemi inceleyen bilim',
      h: 'D-Kurum, G-Olay, W-Eylem, S-İlişki. “Durkheim kurar, Weber eyler.”' },
    { id: '1-sosyal', e: '🫂', t: 'İnsan sosyal bir varlıktır', p: 3,
      s: ['Sosyolojiye göre birey, yaşadığı toplumsal bağlamdan **ayrı düşünülemez**.',
          'Aşk ilişkilerinden savaşa kadar yaptığımız her şey **başkalarıyladır**.',
          'Kim olduğumuz, toplumdaki **konumumuzla** yakından ilişkilidir.',
          'Sokakta yaşayan biri ya da bir şirket yöneticisi olsaydık hayatımız çok farklı olurdu.'],
      q: 'Sosyolojiye göre birey içinde yaşadığı toplumsal bağlamdan ayrı düşünülebilir mi?', a: 'Hayır, ayrı düşünülemez',
      h: 'Tek başına kimse yok: biz hep “başkalarıyla”yız.' },
    { id: '1-imgelem', e: '🔭', t: 'Sosyolojik imgelem', p: 4,
      s: ['**Sosyolojik imgelem** kavramını **C. Wright Mills** geliştirdi.',
          'Bu kavram, bireysel deneyimleri toplumsal kurumlarla ve tarihle **ilişkilendirmektir**.',
          'Sosyoloji, kişisel sorunların arkasındaki **toplumsal sorunları** görmemize yardım eder.',
          'Sosyolojik düşünmek, dünyayı farklı bir şekilde görmeye başlamaktır.'],
      x: ['Bir çiftin boşanması **kişisel** bir sorundur.', 'Evliliklerin yarısı boşanmayla bitiyorsa bu **toplumsal** bir sorundur.', 'Bir kişinin işsiz kalması kişiseldir. Nüfusun üçte biri işsizse bu toplumsaldır.'],
      q: 'Sosyolojik imgelem kavramını kim geliştirmiştir?', a: 'C. Wright Mills',
      h: 'Mills’in dürbünü: tek bir boşanmadan toplumun sorununa bak.' },
    { id: '1-tanim', e: '📖', t: 'Sosyolojinin tanımı', p: 4,
      s: ['Sosyoloji, insanın toplumsal yaşamının ve toplumların **bilimsel** incelenmesidir.',
          'Sosyoloji iki düzeyde çalışır.',
          '**Makro düzeyde** toplumsal kurumların ve toplumların yapısını ve değişimini inceler.',
          '**Mikro düzeyde** grupları, gruplar arasındaki etkileşimi ve rolleri inceler.'],
      x: ['Makro: büyük resim. Örnek: Bir ülkenin eğitim sistemi.', 'Mikro: küçük resim. Örnek: Bir sınıftaki öğrencilerin ilişkisi.'],
      q: 'Sosyolojinin grupları ve toplumsal rolleri incelediği düzey hangisidir?', a: 'Mikro düzey',
      h: 'Makro = büyük, kurum ve toplum. Mikro = küçük, grup ve rol.' },
    { id: '1-toplum', e: '⚽', t: 'Toplum nedir?', p: 4,
      s: ['**Toplum**, sosyolojinin en temel kavramıdır.',
          'Toplum, bireylerin **toplamı** demek değildir.',
          'Toplum, ortak kültürü ve kurumları paylaşan insanlar arasındaki **ilişkilerden** oluşur.',
          'Toplumu oluşturan şey ilişkiler, paylaşılan değerler ve davranış kalıplarıdır.'],
      x: ['Futbol bilen 11 kişiyi bir araya getirmek **takım** yapmaz.', 'Aynı şekilde insanları bir araya getirmek de **toplum** yapmaz. Aralarında ilişki gerekir.'],
      q: 'Sosyolojide toplumu oluşturan şey nedir?', a: 'Bireyler arasındaki ilişkiler, paylaşılan değerler ve davranış kalıpları',
      h: '11 oyuncu takım değildir. Takımı pas yapar, toplumu ilişki yapar.' },
    { id: '1-tipler', e: '🌾', t: 'Toplum tipleri', p: 4,
      s: ['Toplumlar en genel olarak **geleneksel** ve **modern** olarak ikiye ayrılır.',
          '**Avcı ve toplayıcı** toplumlar az kişiden oluşur. Eşitsizlik çok azdır.',
          'Tarım toplumlarında yaşam toprağın ekilip biçilmesine bağlıdır.',
          '**Kırsal** toplumlarda tarıma ek olarak hayvancılık önemlidir. Açık eşitsizlikler vardır.'],
      x: ['Avcı ve toplayıcı: birkaç düzine kişi, az eşitsizlik', 'Tarım: toprağa bağlı yaşam', 'Kırsal: tarım ve hayvancılık, açık eşitsizlik'],
      q: 'Birkaç düzine kişiden oluşan ve eşitsizliğin çok az olduğu toplum tipi hangisidir?', a: 'Avcı ve toplayıcı toplumlar',
      h: 'Avcı: az kişi, az eşitsizlik. Kırsal: hayvan var, eşitsizlik var.' },
    { id: '1-modern', e: '🏙️', t: 'Endüstri ve bilgi toplumu', p: 5,
      s: ['19. yüzyıldan sonra geleneksel toplumlar büyük ölçüde ortadan kalktı.',
          'Yerine **modern toplum**, yani **endüstriyel toplum** gelişti.',
          'Bu toplumda insanların çoğu fabrikalarda, ofislerde ve dükkânlarda çalışır. Kentlerde yaşar.',
          'Bugün ise bilgi ve iletişimin öne çıktığı **bilgi toplumu** oluşuyor. Buna endüstri sonrası toplum da denir.'],
      x: ['Geleneksel toplum', 'Endüstri toplumu', 'Bilgi toplumu'],
      q: 'Bilgi ve iletişim sektörünün öne çıktığı yeni toplum tipine ne denir?', a: 'Bilgi toplumu ya da endüstri sonrası toplum',
      h: 'Tarla, fabrika, bilgisayar: geleneksel, endüstri, bilgi.' },
    { id: '1-degisme', e: '🔁', t: 'Toplumsal değişme', p: 5,
      s: ['Geleneksel toplumdan bilgi toplumuna geçiş, **toplumsal değişmenin** sonucudur.',
          'Toplumsal değişme, toplumun bazı özelliklerindeki değişmedir.',
          'Bu özellikler **kültürel**, yapısal, ekolojik ve **demografik**, yani nüfusla ilgili olabilir.'],
      q: 'Toplumsal değişme hangi özelliklerdeki değişmeyi ifade eder?', a: 'Kültürel, yapısal, ekolojik veya demografik özelliklerdeki',
      h: 'KYED: Kültür, Yapı, Ekoloji, Demografi.' },
    { id: '1-davranis', e: '🙋', t: 'Toplumsal davranış', p: 5,
      s: ['Toplumsal davranış, toplumsal kurumları ve yapıyı oluşturan davranıştır.',
          'Her davranış **toplumsal davranış** değildir.',
          'Bir davranış toplumsal olmak için **diğer insanlara** yönelik olmalıdır.',
          'Bu, başkalarının geçmişteki, şimdiki ya da gelecekteki davranışları olabilir.'],
      x: ['Toplumsal değil: Yalnızken esnemek.', 'Toplumsal: Bir arkadaşa selam vermek. Davranış başkasına yöneliktir.'],
      q: 'Bir davranışın toplumsal davranış olabilmesi için ne gerekir?', a: 'Diğer insanların davranışlarına yönelik olması',
      h: 'Başkası yoksa toplumsal davranış da yok.' },
    { id: '1-yapi', e: '🏛️', t: 'Toplumsal yapı', p: 5,
      s: ['Toplumsal yapı, toplumun üyeleri arasındaki **düzenli, kalıcı ve kalıplaşmış** ilişkilerdir.',
          'Toplumsal yapılar, toplumları **birbirinden farklılaştırır**.',
          'Toplumsal yapıdan bahsetmek, statülerden, rollerden, normlardan ve kurumlardan bahsetmektir.'],
      x: ['Örnek: Ailede ebeveyn, çocuk ve akrabalar düzenli bir şekilde etkileşir.', 'Ebeveynlerin çocuklarını okula göndermesi beklenir. Bu beklentiler ailenin yapısını kurar.'],
      q: 'Toplumun üyeleri arasındaki düzenli, kalıcı ve kalıplaşmış ilişkilere ne denir?', a: 'Toplumsal yapı',
      h: 'Yapı = binanın iskeleti. Düzenli, kalıcı, kalıplı.' },
    { id: '1-kurum', e: '🏥', t: 'Toplumsal kurum', p: 6,
      s: ['Toplumsal kurum, normlarla sürekli tekrarlanan ve onaylanan **davranış kalıplarıdır**.',
          'Toplumun yapısını ve temel değerlerini korumak için zorunlu sayılan kurallar topluluğudur.',
          'Sosyal uygulamaların düzenli ve sürekli hâle gelmesine **kurumsallaşma** denir.',
          'Çoğu toplumun merkezinde aile, din, ekonomi, eğitim, sağlık ve **siyaset** kurumları vardır.'],
      q: 'Sosyal uygulamaların kurum hâline gelecek kadar düzenli ve sürekli olmasına ne denir?', a: 'Kurumsallaşma',
      h: 'Altı kurum: Aile, Din, Ekonomi, Eğitim, Sağlık, Siyaset.' },
    { id: '1-olgu', e: '🧱', t: 'Toplumsal olgu', p: 6,
      s: ['Toplumsal olguya **toplumsal gerçeklik** de denir.',
          'Toplumsal olgu, bireyin **dışında** bulunan davranış, düşünce ve hissetme biçimleridir.',
          'Toplumsal olgunun bir **zorlama gücü** vardır. Bu güçle kendini bireye kabul ettirir.',
          'Toplumsal olgular kolektif, yani toplu biçimde gelişir. Bu yüzden **ahlaki** bir içerik taşır.'],
      x: ['Örnek: Bir düğüne siyah giyip gitmezsin. Kimse seni zorlamaz ama toplumun baskısını hissedersin.'],
      q: 'Bireyin dışında olan ve zorlama gücüyle kendini bireye kabul ettiren davranış biçimlerine ne denir?', a: 'Toplumsal olgu',
      h: 'Olgu dışarıdadır ve iter: “Böyle yapacaksın.”' },
    { id: '1-grup', e: '🚌', t: 'Toplumsal grup', p: 6,
      s: ['Toplumsal gruplar, toplumun **yapı taşlarıdır**.',
          'Grup, karşılıklı **etkileşim** içinde olan ve ortak beklentileri paylaşan insanlardır.',
          'Toplumsal grubun ortak amacı ve sürekliliği vardır.',
          'Aile, bir sınıftaki öğrenciler ve iş arkadaşları birer gruptur.'],
      x: ['Durakta otobüs bekleyen insanlar **grup değildir**. Aralarında etkileşim yoktur.', 'Otobüs gecikince birlikte taksi tutup ücreti bölüşürlerse **grup olurlar**.'],
      q: 'Otobüs durağında birlikte bekleyen insanlar neden grup sayılmaz?', a: 'Aralarında karşılıklı etkileşim olmadığı için',
      h: 'Yan yana durmak grup değil. Birlikte taksi tutmak grup.' },
    { id: '1-benlik', e: '🪞', t: 'Benlik', p: 6,
      s: ['İnsan doğduğunda kim olduğu hakkında **hiçbir fikri** yoktur.',
          'Zamanla başkalarının kendisi hakkında ne düşündüğünü öğrenir.',
          'Sonra kendisi de kendisi hakkında öyle düşünmeye başlar.',
          '**Benlik**, kendimize ve kimliğimize ilişkin algı ve düşüncelerimizin **bütünüdür**.'],
      q: 'Kendimize, kimliğimize ve niteliklerimize ilişkin algı ve düşüncelerimizin bütününe ne denir?', a: 'Benlik',
      h: 'Benlik = aynadaki ben. Ama aynayı başkaları tutar.' },
    { id: '1-statu', e: '🎓', t: 'Statü', p: 7,
      s: ['**Statü**, başkalarının bireyin toplumdaki yerine verdiği addır.',
          'Bir kişinin çok sayıda statüsü olabilir. Çocuk, kardeş ve doktor gibi.',
          '**Edinilmiş statü** doğuştan gelir. Buna verilmiş statü de denir.',
          '**Kazanılmış statü** ise kişinin çabasıyla, bazen de şansla elde edilir.'],
      x: ['Edinilmiş statü örnekleri: kadın ya da erkek olmak, zengin bir ailede doğmak', 'Kazanılmış statü örnekleri: öğretmen olmak, baba olmak, piyangoyu kazanıp zengin olmak'],
      q: 'Öğretmen olmak hangi statüye örnektir?', a: 'Kazanılmış statü',
      h: 'Edinilmiş = doğuştan, sana verilir. Kazanılmış = sonradan, sen alırsın.' },
    { id: '1-rol', e: '🎭', t: 'Toplumsal rol', p: 7,
      s: ['**Roller**, statüye uygun hak ve ödevlerden oluşan beklentilerdir.',
          'Her statü kendi rolünü içinde taşır.',
          'Bir kişinin erkek, baba, doktor ve koca gibi çok sayıda rolü olabilir.',
          'Roller birbiriyle uyuşmazsa **rol çatışması** yaşanır.'],
      x: ['Rol çatışması örneği: Polis bir baskında suçluların arasında **kendi çocuğunu** görür.', 'İyi baba gibi davranırsa iyi polis olamaz. İyi polis gibi davranırsa iyi baba olamaz.'],
      q: 'Bireyin rollerinden biri diğerleriyle uyuşmadığında ne yaşanır?', a: 'Rol çatışması',
      h: 'Statü = sandalye, rol = o sandalyede ne yaptığın.' },
    { id: '1-deger', e: '💎', t: 'Değer', p: 7,
      s: ['**Değerler**, neyin doğru neyin yanlış olduğunu söyleyen toplumsal standartlardır.',
          'Bir toplumun ya da grubun önemli gördüğü **ideal ve inançlardır**.',
          'Farklı toplumların değerleri **farklı** olabilir.'],
      x: ['Bazı toplumlarda önemli değerler: aileye bağlılık, mütevazılık, misafirperverlik', 'Bazı toplumlarda ise bireycilik ve rekabet önemlidir. Orada mütevazılık **zayıflık** sayılabilir.'],
      q: 'Toplumun önemli gördüğü, neyin doğru neyin yanlış olduğunu söyleyen standartlara ne denir?', a: 'Değer',
      h: 'Değer = pusula. Doğruyu ve yanlışı gösterir.' },
    { id: '1-norm', e: '🚦', t: 'Norm ve yaptırım', p: 7,
      s: ['**Normlar**, belirli durumlarda nasıl davranılacağını söyleyen **yaptırımı olan** beklentilerdir.',
          'Normlar, değerlere dayalı olarak geliştirilen kurallardır.',
          'Kurala aykırı davranılınca öngörülen sonuçlara **yaptırım** denir.'],
      x: ['Değer: **dürüstlük**', 'Norm: Yalan söyleme.', 'Yaptırım: Yalan söyleyene güvenilmez, ceza verilir.'],
      q: 'Kurala aykırı davranılması hâlinde öngörülen sonuçlara ne denir?', a: 'Yaptırım',
      h: 'Değer pusula, norm trafik kuralı, yaptırım ceza.' },
    { id: '1-toplumsallasma', e: '👶', t: 'Toplumsallaşma', p: 8,
      s: ['Birey, toplumun değerlerini, tutumlarını ve bilgisini öğrenir. Bu sürece **toplumsallaşma** denir.',
          'Buna **sosyalleşme** de denir.',
          'Birey bunu aile, öğretmenler ve arkadaşlarla etkileşerek öğrenir.',
          'Toplumsallaşmanın iki işlevi vardır.'],
      x: ['1. işlev: **Benliğin gelişmesini** sağlamak', '2. işlev: **Kültürün** bir nesilden diğerine aktarılmasını sağlamak'],
      q: 'Toplumsallaşmanın iki fonksiyonu nedir?', a: 'Benliğin gelişmesini ve kültürün nesilden nesle aktarılmasını sağlamak',
      h: 'Toplumsallaşma = toplumun okulu. Ben büyürüm, kültür taşınır.' },
    { id: '1-dogus', e: '🇫🇷', t: 'Sosyolojinin doğuşu', p: 8,
      s: ['Toplumu inceleme fikri **Antik Yunan**’a kadar uzanır.',
          'Ama bilim olarak sosyoloji yaklaşık **200 yıl önce** doğdu.',
          '18. yüzyılın sonundaki **Fransız Devrimi** eski toplumsal yapıyı yıktı. Kaos oluştu.',
          'Ardından gelen **Endüstri Devrimi** aile, eğitim ve ekonomi gibi kurumları değiştirdi.',
          '19. yüzyıl düşünürleri “Toplum nedir?” ve “Toplumlar neden değişir?” diye sordu.'],
      x: ['Fransız Devrimi: düzen yıkıldı.', 'Endüstri Devrimi: kurumlar değişti.', 'Bilimsel yöntem: bu sorulara bilimle cevap arandı. Böylece **sosyoloji** doğdu.'],
      q: 'Bilim olarak sosyolojinin doğuşunda etkili olan iki büyük olay hangisidir?', a: 'Fransız Devrimi ve Endüstri Devrimi',
      h: 'İki devrim, bir bilim: Fransız + Endüstri = Sosyoloji.' },
    { id: '1-comte', e: '👨‍🔬', t: 'Bilimsel yöntem ve Comte', p: 9,
      s: ['Doğa bilimleri gelişti. **Bilimsel yöntem** yaygınlaştı.',
          'İnsanlar toplumsal sorulara da bilimsel yöntemle cevap bulunabileceğini düşündü.',
          'Bu çaba, bilim olarak sosyolojiyi doğurdu.',
          '**Auguste Comte**, toplumun bilimsel incelenmesine ilk kez **sosyoloji** adını verdi.'],
      q: 'Toplumun bilimsel olarak incelenmesini sosyoloji olarak adlandıran ilk düşünür kimdir?', a: 'Auguste Comte',
      h: 'Comte = isim babası. Ad koyan o.' },
    { id: '1-fayda', e: '💡', t: 'Sosyoloji bize nasıl yardım eder?', p: 9,
      s: ['Sosyoloji yaşamımıza üç şekilde yardım eder.',
          '**1. Kültürel farklılıkların bilincinde olmak:** Dünyayı birçok bakış açısından görürüz.',
          '**2. Politikaların etkilerini değerlendirmek:** Bir planın sonuçlarını ölçeriz.',
          '**3. Kendi kendimizi aydınlatmak:** Kendimizi daha iyi anlarız. Bu, en önemlisidir.'],
      x: ['Örnek: Savaş sonrası yapılan büyük sosyal konut blokları yaşamı iyileştirmek için planlandı.', 'Ama araştırmalar oraya taşınanların kendini **yalıtılmış ve mutsuz** hissettiğini gösterdi.', 'Kendini aydınlatan gruplar: **Alkolik isimsizler** ve çevre hareketi.'],
      q: 'Ünitede sosyolojinin yaşamımıza sağladığı katkılardan en önemlisi hangisidir?', a: 'Kendi kendimizi aydınlatma',
      h: 'Üç fayda: Farkı gör, Politikayı ölç, Kendini tanı.' }
  ],
  pairs: [
    ['Auguste Comte', 'Sosyolojinin isim babası'], ['C. Wright Mills', 'Sosyolojik imgelem'], ['Durkheim', 'Toplumsal kurumların bilimi'],
    ['Weber', 'Toplumsal eylemi inceleyen bilim'], ['Simmel', 'İnsan ilişkilerini inceleyen bilim'], ['Edinilmiş statü', 'Doğuştan gelen'],
    ['Kazanılmış statü', 'Çabayla elde edilen'], ['Yaptırım', 'Kurala aykırılığın sonucu'], ['Socius', 'Arkadaş, birliktelik'], ['Logos', 'İnceleme']
  ]
};

export const rows = `
1|3|Tanım|Ünitede sosyolojinin ilgilendiği konular arasında hangisi sayılmaz?|Gezegenlerin hareketi|Göç|Suç|Küreselleşme|Göç, din, savaş, suç, küreselleşme gibi konular sosyolojinin alanıdır.
1|3|Tanım|Berger’e göre sosyoloji nasıl bir bilim dalıdır?|Özeldeki geneli gören|Sadece geçmişi inceleyen|Yalnız sayıları ölçen|Doğayı inceleyen|Berger’e göre sosyoloji “özeldeki geneli” gören bilimdir.
1|3|İsim|Sosyolojinin isim babası kimdir?|Auguste Comte|Max Weber|Emile Durkheim|Georg Simmel|İsim babası Auguste Comte’dur.
1|3|İsim|Sosyoloji kelimesindeki “socius” ne anlama gelir?|Eş, arkadaş, birliktelik|İnceleme|Devlet|Bilim|Socius Latince eş, arkadaş, birliktelik demektir.
1|3|İsim|Sosyoloji kelimesindeki “logos” ne anlama gelir?|İnceleme|Arkadaş|Toplum|Kural|Logos Yunanca inceleme demektir.
1|3|Tanımlar|Durkheim’e göre sosyoloji neyin bilimidir?|Toplumsal kurumların|Toplumsal eylemin|İnsan ilişkilerinin|Doğa olaylarının|Durkheim’e göre sosyoloji toplumsal kurumların bilimidir.
1|3|Tanımlar|Weber sosyolojiyi nasıl tanımlar?|Toplumsal eylemi inceleyen bilim|Toplumsal kurumların bilimi|Doğayı inceleyen bilim|Ekonomiyi inceleyen bilim|Weber’e göre sosyoloji toplumsal eylemi inceler.
1|3|Tanımlar|Sosyolojiyi “insan ilişkilerini inceleyen bilim” olarak tanımlayan kimdir?|Simmel|Weber|Giddings|Comte|Simmel sosyolojiyi insan ilişkilerini inceleyen bilim olarak tanımlar.
1|3|Tanımlar|Giddings’e göre sosyoloji neyin bilimidir?|Toplumsal olayların|Toplumsal kurumların|İnsan ilişkilerinin|Bireysel duyguların|Giddings’e göre sosyoloji toplumsal olayların, yani fenomenlerin bilimidir.
1|4|İmgelem|Sosyolojik imgelem kavramını kim geliştirmiştir?|C. Wright Mills|Peter Berger|Anthony Giddens|Auguste Comte|Sosyolojik imgelem C. Wright Mills’in kavramıdır.
1|4|İmgelem|Sosyolojik imgelem neyi ifade eder?|Bireysel deneyimleri toplumsal kurumlarla ve tarihle ilişkilendirmeyi|Hayal kurmayı|Resim yapmayı|Geleceği tahmin etmeyi|Sosyolojik imgelem bireysel deneyimleri toplumsal kurumlarla ilişkilendirir.
1|4|İmgelem|Ülkede çalışma çağındaki nüfusun üçte birinin işsiz olması nasıl bir sorundur?|Toplumsal bir sorun|Kişisel bir sorun|Sadece ailevi bir sorun|Sorun değildir|Bir kişinin işsizliği kişisel, nüfusun üçte birinin işsizliği toplumsal sorundur.
1|4|Düzeyler|Sosyolojinin toplumsal kurumların yapısını ve değişimini incelediği düzey hangisidir?|Makro düzey|Mikro düzey|Bireysel düzey|Psikolojik düzey|Makro düzeyde kurumlar ve toplumlar incelenir.
1|4|Düzeyler|Grupları, gruplar arası etkileşimi ve toplumsal rolleri inceleyen düzey hangisidir?|Mikro düzey|Makro düzey|Küresel düzey|Tarihsel düzey|Mikro düzeyde gruplar ve roller incelenir.
1|4|Toplum|Sosyolojinin en temel kavramı hangisidir?|Toplum|Statü|Norm|Benlik|Sosyolojinin en temel kavramı toplumdur.
1|4|Toplum|Ünitede toplum için hangisi doğrudur?|Bireyler arasındaki ilişkilerden meydana gelir|Aynı mekânda bulunanların sayısal toplamından ibarettir|Bireylerin ilişkileri önemsizdir; yalnız nüfus sayısı toplumu belirler|Toplumsal yapı yalnızca hukuki sınırların çizilmesiyle kurulur|Toplum bireylerin toplamı değil, aralarındaki ilişkilerdir.|İlişkilerden değil, yalnız bireylerin tek tek sahip olduğu mallardan oluşur
1|4|Toplum|Ünitede futbol takımı örneği neyi anlatmak için kullanılır?|Bireylerin sadece bir araya gelmesiyle toplum oluşmayacağını|Sporun önemini|Rekabetin gerekliliğini|Liderliğin önemini|11 kişi bir araya gelince takım olmadığı gibi bireyler bir araya gelince de toplum olmaz.
1|5|Toplum tipleri|Eşitsizliğin çok az olduğu, birkaç düzine kişiden oluşan toplum tipi hangisidir?|Avcı ve toplayıcı toplumlar|Kırsal toplumlar|Endüstri toplumları|Bilgi toplumları|Avcı ve toplayıcı toplumlarda eşitsizlik çok azdır.
1|5|Toplum tipleri|Tarıma ek olarak hayvancılığın önemli olduğu ve açık eşitsizliklerin bulunduğu toplum hangisidir?|Kırsal toplumlar|Avcı ve toplayıcı toplumlar|Bilgi toplumları|Modern toplumlar|Kırsal toplumlarda hayvancılık önemlidir ve açık eşitsizlik vardır.
1|5|Toplum tipleri|Toplumsal yaşamın toprağın ekilip biçilmesine bağlı olduğu toplum tipi hangisidir?|Tarım toplumları|Bilgi toplumları|Endüstri toplumları|Avcı toplumları|Tarım toplumlarında yaşam toprağa bağlıdır.
1|5|Toplum tipleri|Nüfusun çoğunun fabrika ve ofislerde çalıştığı, kentlerde yaşadığı toplum tipi hangisidir?|Endüstriyel toplum|Avcı ve toplayıcı toplum|Tarım toplumu|Kırsal toplum|Bu toplum tipine modern ya da endüstriyel toplum denir.
1|5|Toplum tipleri|Bilgi ve iletişim sektörünün ön plana çıktığı toplum tipine ne denir?|Bilgi toplumu|Tarım toplumu|Kırsal toplum|Avcı toplumu|Bu toplum tipine bilgi toplumu ya da endüstri sonrası toplum denir.
1|5|Değişme|Toplumsal değişme hangi özelliklerdeki değişmeyi ifade eder?|Kültürel, yapısal, ekolojik veya demografik|Sadece demografik büyüklük ve ortalama yaşa|Yalnızca çevresel şartlara ve bölgesel iklime|Yalnızca seçmen tercihlerine ve siyasal kadrolara|Toplumsal değişme kültürel, yapısal, ekolojik veya demografik değişmedir.|Yalnızca ekonomik üretime ve mülkiyet ilişkilerine
1|5|Davranış|Bir davranışın toplumsal davranış olması için ne gerekir?|Diğer insanların davranışlarına yönelik olması|Yalnızken yapılması|Yasal olması|Pahalı olması|Toplumsal davranış diğer insanların davranışlarına yöneliktir.
1|5|Yapı|Toplumun üyeleri arasındaki düzenli, kalıcı ve kalıplaşmış ilişkilere ne denir?|Toplumsal yapı|Toplumsal olgu|Benlik|Toplumsal değişme|Bu ilişkiler toplumsal yapıyı oluşturur.
1|6|Kurum|Sosyal uygulamaların kurum hâline gelecek kadar düzenli ve sürekli olmasına ne denir?|Kurumsallaşma|Toplumsallaşma|Kentleşme|Laikleşme|Bu sürece kurumsallaşma denir.
1|6|Kurum|Aşağıdakilerden hangisi çoğu toplumun merkezinde bulunan kurumlardan biri değildir?|Futbol kulübü|Aile|Eğitim|Siyaset|Aile, din, ekonomi, eğitim, sağlık ve siyaset temel kurumlardır.
1|6|Olgu|Toplumsal olgu başka hangi adla anılır?|Toplumsal gerçeklik|Toplumsal rol|Toplumsal statü|Toplumsal grup|Toplumsal olguya toplumsal gerçeklik de denir.
1|6|Olgu|Toplumsal olgular neden ahlaki bir içerik taşır?|Kolektif biçimde geliştirildikleri için|Bireysel oldukları için|Yazılı oldukları için|Yeni oldukları için|Toplumsal olgular kolektif biçimde geliştirildiği için ahlaki içerik taşır.
1|6|Olgu|Bireyin dışında bulunan ve zorlama gücüyle kendini kabul ettiren davranış biçimlerine ne denir?|Toplumsal olgu|Benlik|Değer|Toplumsal rol|Bu tanım toplumsal olguya aittir.
1|6|Grup|Ünitede toplumun yapı taşları olarak gösterilen nedir?|Toplumsal gruplar|Binalar|Kanunlar|Şehirler|Toplumsal gruplar toplumun yapı taşlarıdır.
1|6|Grup|Otobüs durağında bekleyen insanlar ne zaman grup olur?|Birlikte taksi tutup ücreti bölüşmeye karar verince|Aynı saatte geldiklerinde|Aynı yöne baktıklarında|Otobüs geldiğinde|Karşılıklı etkileşime girip ortak karar alınca grup olurlar.
1|6|Benlik|Kendimize ve kimliğimize ilişkin algı ve düşüncelerin bütününe ne denir?|Benlik|Statü|Rol|Norm|Bu bütüne benlik denir.
1|7|Statü|Başkalarının bireyin toplumdaki yerine verdiği ada ne denir?|Statü|Rol|Değer|Benlik|Statü, bireyin toplumdaki yerine verilen addır.
1|7|Statü|Zengin bir ailede doğmuş olmak hangi statüye örnektir?|Edinilmiş statü|Kazanılmış statü|Mesleki statü|Geçici statü|Doğuştan gelen statüler edinilmiş, yani verilmiş statülerdir.
1|7|Statü|Piyangoyu kazanıp zengin olmak hangi statüye örnektir?|Kazanılmış statü|Edinilmiş statü|Doğuştan statü|Verilmiş statü|Çabayla ya da şansla sonradan elde edilen statü kazanılmış statüdür.
1|7|Rol|Statüye uygun hak ve ödevlerden oluşan beklentilere ne denir?|Roller|Değerler|Normlar|Kurumlar|Roller statüye uygun hak ve ödevlerden oluşur.
1|7|Rol|Baskında suçluların arasında kendi çocuğunu gören polis ne yaşar?|Rol çatışması|Statü kaybı|Toplumsallaşma|Kurumsallaşma|Baba ve polis rolleri uyuşmadığı için rol çatışması yaşanır.
1|7|Değer|Neyin doğru neyin yanlış olduğunu söyleyen, toplumca paylaşılan standartlara ne denir?|Değer|Yaptırım|Statü|Grup|Bunlar değerlerdir.
1|7|Değer|Bireyciliğin ve rekabetin önemli olduğu toplumlarda hangisi zayıflık olarak görülebilir?|Mütevazılık|Çalışkanlık|Başarı|Zenginlik|Ünitede bu toplumlarda mütevazılığın zayıflık sayılabileceği söylenir.
1|7|Norm|Değerlere dayalı olarak geliştirilen, yaptırımı olan kurallara ne denir?|Norm|Statü|Benlik|Olgu|Normlar değerlere dayalı, yaptırımı olan kurallardır.
1|7|Norm|Kurala aykırı davranılması hâlinde öngörülen sonuçlara ne denir?|Yaptırım|Rol|Statü|Kurum|Bu sonuçlara yaptırım denir.
1|8|Toplumsallaşma|Bireyin toplumun kültürünü öğrendiği etkileşim sürecine ne denir?|Toplumsallaşma|Kurumsallaşma|Kentleşme|Endüstrileşme|Bu sürece toplumsallaşma, yani sosyalleşme denir.
1|8|Toplumsallaşma|Aşağıdakilerden hangisi toplumsallaşmanın fonksiyonlarından biridir?|Kültürün nesilden nesle aktarılması|Nüfusun azalması|Fiyatların düşmesi|Şehirlerin büyümesi|Toplumsallaşma benliği geliştirir ve kültürü aktarır.
1|8|Doğuş|Bilim olarak sosyoloji yaklaşık ne zaman ortaya çıkmıştır?|200 yıl önce|2000 yıl önce|50 yıl önce|10 yıl önce|Bilim olarak sosyoloji yaklaşık 200 yıl önce ortaya çıkmıştır.
1|8|Doğuş|18. yüzyılın sonunda mevcut toplumsal yapıyı yıkıp kaos yaratan olay hangisidir?|Fransız Devrimi|Rönesans|Reform|Coğrafi Keşifler|Fransız Devrimi toplumsal yapıyı yıkmış, kaos meydana gelmiştir.
1|8|Doğuş|Aile, eğitim ve tabakalaşma gibi kurumları değiştiren devrim hangisidir?|Endüstri Devrimi|Fransız Devrimi|Bilgi Devrimi|Tarım Devrimi|Endüstri Devrimi bu kurumları değiştirmiştir.
1|9|Doğuş|Toplumun bilimsel incelenmesini ilk kez sosyoloji olarak adlandıran düşünür kimdir?|Auguste Comte|Karl Marx|Max Weber|C. Wright Mills|Auguste Comte bu nedenle isim babası olarak bilinir.
1|9|Fayda|Ünitede sosyolojinin yaşamımıza katkılarından en önemlisi olarak hangisi gösterilir?|Kendi kendimizi aydınlatma|Para kazanma|Politikacı olma|Sınav kazanma|Kimi bakımlardan en önemlisi kendi kendimizi aydınlatmadır.
1|9|Fayda|Savaş sonrası yapılan büyük konut blokları örneği hangi katkıyı açıklar?|Politikaların etkilerini değerlendirme|Kültürel farklılıkların bilinci|Kendi kendimizi aydınlatma|Toplumsallaşma|Bu örnek politikaların beklenmeyen sonuçlarını değerlendirmeyi anlatır.
1|10|Fayda|Ünitede kendini aydınlatan gruplara örnek olarak hangisi verilir?|Alkolik isimsizler|Futbol taraftarları|Sanayi şirketleri|Siyasi partiler|Alkolik isimsizler ve çevre hareketi örnek olarak verilir.
`;
