// Ünite 8 · Kadın, Aile ve Toplum 2. Kaynak: sosyoloji/pdf/unite8.pdf ("p" = PDF sayfası).

export const unit = {
  n: 8,
  title: 'Kadın, Aile ve Toplum 2',
  short: 'Feminizm, kadın emeği ve yasalar',
  color: '#2E6E73',
  e: '♀️',
  cards: [
    { id: '8-hareket', e: '🌊', t: 'Türkiye’de kadın hareketleri', p: 3,
      s: ['Türkiye’de kadın hareketleri **iki dönemde** incelenir.',
          'Birinci dalga **1910-1920** arasıdır. İkinci dalga **1980’lerden** günümüze sürer.',
          'Bu feministler iyi eğitimli, kentli ve **orta sınıf** kadınlardır.',
          'İlk dalga eğitim, çalışma hayatı ve sosyal hayata katılımla ilgilenir.',
          'Yeni dalga felsefesini **1988**’deki “**Feminist Manifesto**” ile ortaya koyar.'],
      x: ['Türk feminizminin temel yetersizlikleri:', 'Teori yetersizliği', 'Bilinç yükseltme gruplarının yaygınlaşamaması', 'Seçkincilik ve örgütlenememe'],
      q: 'Türkiye’de feminist hareketin yeni dalgası felsefesini hangi metinle ortaya koydu?', a: '1988 Feminist Manifesto',
      h: 'Birinci dalga 1910’lar, ikinci dalga 1980’ler.' },
    { id: '8-liberal', e: '🗳️', t: 'Liberal ve radikal feminizm', p: 3,
      s: ['**Liberal feminizm** köklerini 19. yüzyıldaki **oy hakkı** mücadelesinden alır.',
          'Liberal feministler **toplumsal cinsiyet adaleti** ister.',
          '**Radikal feministlere** göre ataerkil sistem iktidar, baskı ve hiyerarşidir.',
          'Radikal feministler kültürel kurumların da **altüst edilmesini** ister.'],
      x: ['Kadının ezilmişliğinin kaynağı:', 'Radikal feminizme göre: **ataerkillik**', 'Marksist feminizme göre: **kapitalizm**'],
      q: 'Marksist feministlere göre kadının ezilmişliğinin kaynağı nedir?', a: 'Kapitalizm',
      h: 'Radikal: erkek egemenliği. Marksist: sermaye.' },
    { id: '8-psiko', e: '🧠', t: 'Psikanalitik ve varoluşçu feminizm', p: 3,
      s: ['**Psikanalitik** feministlere göre ezilmişliğin temeli kadının **ruhudur**.',
          'Bu görüş **Freud**’un kuramından ve Oedipus döneminden yola çıkar.',
          '**Varoluşçu** feminizme göre kadın **ötekileştirilerek** ezilir.',
          'Kadın ötekidir, çünkü **erkek değildir**.',
          'Kadın kendisini sınırlayanı dönüştürürse **özne** olabilir.'],
      q: 'Varoluşçu feminizme göre kadın nasıl ezilir?', a: 'Ötekileştirilerek',
      h: 'Varoluşçu: kadın = öteki. Çıkış yolu = özne olmak.' },
    { id: '8-postmodern', e: '🌿', t: 'Postmodern, küresel ve ekofeminizm', p: 4,
      s: ['**Postmodern** feministlere göre öteki olmanın da **avantajları** vardır.',
          'Öteki olmak değişime ve **farklılığa** olanak tanır.',
          '**Çokkültürlü ve küresel** feminizme göre benlik kültürel ve ulusal olarak **parçalanmıştır**.',
          '**Ekofeministlere** göre insan hayvanlar ve bitkilerle de bağlıdır.',
          'Kendimizi yok etmemek için **doğayla** da bağ kurmalıyız.'],
      x: ['Sekiz feminist yaklaşım:', 'Liberal, radikal, Marksist, psikanalitik', 'Varoluşçu, postmodern', 'Çokkültürlü ve küresel, ekofeminizm'],
      q: 'Hangi feminist yaklaşım insanın doğayla bağ kurması gerektiğini savunur?', a: 'Ekofeminizm',
      h: 'Eko = doğa. Ekofeminizm = kadın ve doğa birlikte.' },
    { id: '8-turkiye', e: '🇹🇷', t: 'Türkiye’deki feminist görüşler', p: 4,
      s: ['Türkiye’de **liberal, radikal ve sosyalist** feminist görüşler öne çıkar.',
          'Ortak noktaları **yasal değişiklik** taleplerinin yanı sıra kadınları korumaktır.',
          '**Bilinç yükseltme grupları** kurulmasını isterler.',
          '**Kadın sığınma evleri** açılmasını isterler.'],
      q: 'Türkiye’deki feminist görüşlerin ortak taleplerinden biri nedir?', a: 'Kadın sığınma evleri açılması',
      h: 'Yasa değişsin, bilinç yükselsin, sığınak açılsın.' },
    { id: '8-aile', e: '🏠', t: 'Kadının aile içindeki konumu', p: 4,
      s: ['Kapitalist toplumda aile ve ekonomi **ayrı bölgeler** olarak görülür.',
          'Böylece ailenin **ekonomik işlevi** gizlenir.',
          'Kapitalizm öncesinde aile ekonomik üretimin **temel birimiydi**.',
          'O dönemde ücret kazanan yalnızca baba değil, **bütün hanedir**.',
          'Erken kapitalizmde kadınlar aile birimine daha çok **sıkıştırıldı**.'],
      q: 'Kapitalizm öncesi dönemde ekonomik üretimin temel birimi neydi?', a: 'Aile',
      h: 'Eskiden ev = fabrika. Kapitalizm ikisini ayırdı.' },
    { id: '8-evici', e: '🧺', t: 'Kadının ev içi emeği', p: 5,
      s: ['Sanayiyle birlikte üretim **fabrika** gibi büyük birimlerde toplandı.',
          'Kadının evdeki emeği **özel emek** olarak görüldü ve değeri düştü.',
          'Kadın için aile içinde **iş ve hayat** birbirinden ayrılamadı.',
          'Ev içi emek **artı değerin** üretiminde de temel bir işlev görür.',
          'Ev kadınının emeği **emek gücünün yeniden üretimine** hizmet eder.'],
      x: ['Ev içi emek örnekleri:', 'Çocuk bakımı', 'Yemek ve temizlik', 'Aile bireylerine **duygusal destek**'],
      q: 'Ev kadınının emeği neye hizmet eder?', a: 'Emek gücünün yeniden üretimine',
      h: 'Evdeki iş görünmez ama fabrikayı ayakta tutar.' },
    { id: '8-uretken', e: '⚙️', t: 'Ev işi üretken emek mi?', p: 5,
      s: ['**Ev işi**, ev kadınının yaptığı yemek, çamaşır, ütü ve bakım işleridir.',
          '**Üretken emek**, kapitalist için **artı değer** üretir.',
          'Sadece sermayeyle değiş tokuş yapan emek artı değer üretebilir.',
          'Bu düşünceye göre ev içi emek **üretken emek sayılmaz**.',
          'Oysa bu emek **erkeğin** emek gücünün yeniden üretimine hizmet eder.'],
      q: 'Sermayeyle değiş tokuş yapmadığı için üretken sayılmayan emek hangisidir?', a: 'Ev içi emek',
      h: 'Maaş yok, ama emek var.' },
    { id: '8-ucretli', e: '💼', t: 'Kadının ücretli emeği', p: 5,
      s: ['Kadın emeği işgücü piyasasında **ikincil statüde** ve alt sıradadır.',
          'Kadınlar **ucuz** ve piyasadan kolayca çekilebilen bir emek kaynağıdır.',
          'Piyasaya girişte **ayrımcı** işe alma uygulamalarıyla karşılaşırlar.',
          'İşler kadınların **aile içindeki rolleriyle** ilişkilendirilerek verilir.',
          'Gerekçe: Kadınların **devamsızlık** ve işi bırakma olasılığının yüksek görülmesidir.'],
      q: 'Kadının ücretli emeği işgücü piyasasında hangi konumdadır?', a: 'İkincil statüde ve alta sıralanmış',
      h: 'Kadın emeği: ucuz, ikincil, ayrımcılığa açık.' },
    { id: '8-sener', e: '📖', t: 'Şener’in görüşü', p: 6,
      s: ['**Şener**’e göre kadının bazı bakımlardan ikinci planda olması değerini **düşürmez**.',
          'Kadın ve erkeğin yapıları birbirlerinin işlerini **tamamen** taşımaya izin vermez.',
          'Kadına **iki rolü birden** vermek kadına faydadan çok zarar getirmiştir.',
          'Kadın ve erkeğin farklı işlerde **uzmanlaşması** düzenli bir aile hayatı sağlar.'],
      q: 'Şener’e göre kadına faydadan çok zarar getiren anlayış nedir?', a: 'Kadına iki rolü birden veren anlayış',
      h: 'Şener: iki rol birden = fazla yük.' },
    { id: '8-kirsal', e: '🌾', t: 'Kırsal kadın ve ücretsiz aile emeği', p: 6,
      s: ['Tarımda kadın **mülksüz ve sermayesizdir**.',
          'Ama küçük meta üreticiliğinde kadın emeği **vazgeçilmezdir**.',
          'Türkiye tarımında gelir, erkeğin **mevsimlik işçiliği** ve **ücretsiz aile emeğidir**.',
          'Kırda toprak mülkiyeti sorunu **kadının sorunudur**.',
          'Kadın çoğu zaman miras yoluyla hak ettiği **toprağı bile alamaz**.'],
      q: 'Türkiye tarımında kadının mülkiyet açısından durumu nedir?', a: 'Tarihsel olarak mülksüzdür',
      h: 'Tarlada çalışır, tarlaya sahip olamaz.' },
    { id: '8-kent', e: '🏙️', t: 'Kentte kadın', p: 6,
      s: ['Türkiye’de **köyden kente göç** önemli bir yapısal olgudur.',
          'Kent köylü kadın için bir **umut kapısıdır**.',
          '**Birinci kuşak** göçmen kadınlara kent yeni roller getirdi.',
          '**İkinci kuşak** kadınlar kentin etkisini anneleri kadar hissetmez.',
          'Kentli gibi yaşamak isteyince ekonomik zorluk ve **aile baskısıyla** karşılaşırlar.'],
      q: 'İkinci kuşak kadınlar kentli gibi yaşamak istediklerinde neyle karşılaşır?', a: 'Elverişsiz ekonomik şartlar ve aile baskısı',
      h: 'Anne kenti keşfetti, kız aileye takıldı.' },
    { id: '8-siddet', e: '🛑', t: 'Şiddet türleri', p: 7,
      s: ['Kadınlar en fazla şiddete **aile içinde** maruz kalır.',
          'Şiddet **dört** türe ayrılır.',
          '**Ekonomik şiddette** kişinin parasına el konur ve çalışması engellenir.',
          '**Duygusal şiddet**, hakaret, aşağılama ve tehdit gibi davranışlardır.'],
      x: ['1. Fiziksel şiddet: itmek, tokatlamak, tekmelemek', '2. Duygusal şiddet: hakaret, aşağılama, tehdit', '3. Ekonomik şiddet: harcama yetkisini kısıtlamak', '4. Cinsel şiddet: isteği dışında zorlamak'],
      q: 'Kişinin para harcama yetkisinin kısıtlanması hangi tür şiddettir?', a: 'Ekonomik şiddet',
      h: 'Fiziksel, duygusal, ekonomik, cinsel.' },
    { id: '8-bosanma', e: '⚖️', t: 'Boşanma ve yasalar', p: 7,
      s: ['Türk toplumunda boşanma tercih edilen ve **kabul gören** bir olgu değildir.',
          'Kadınların kötü davranışı evliliğin **gereği** gibi görmesi büyük sorunlara yol açar.',
          'Yasadaki boşanma nedenlerinden **biri bile** dava için yeterlidir.',
          '**Yeni Medeni Yasa** ile kadının ev içi emeği ailenin **geçimine katkı** sayıldı.'],
      x: ['Bazı boşanma nedenleri:', 'Kötü muamele', 'Evlilik dışı ilişki', 'Haklı sebep olmadan evi terk', 'Evlilik birliğinin temelinden sarsılması'],
      q: 'Yeni Medeni Yasa kadının ev içi emeğini nasıl kabul etti?', a: 'Ailenin geçimine katkı olarak',
      h: 'Yeni Medeni Yasa: ev işi de katkıdır.' }
  ],
  timeline: [
    [1850, '19. yüzyıl', 'Kadınların oy hakkı mücadelesi, liberal feminizmin kökü'],
    [1910, '1910-1920', 'Türkiye’de birinci dalga kadın hareketi'],
    [1980, '1980’ler', 'Türkiye’de ikinci dalga kadın hareketi başladı'],
    [1988, '1988', 'Feminist Manifesto yayımlandı']
  ],
  pairs: [
    ['Liberal feminizm', 'Oy hakkı mücadelesi'], ['Radikal feminizm', 'Ataerkillik'], ['Marksist feminizm', 'Kapitalizm'], ['Psikanalitik feminizm', 'Freud'],
    ['Varoluşçu feminizm', 'Öteki'], ['Ekofeminizm', 'Doğayla bağ'], ['Ekonomik şiddet', 'Paraya el koyma'], ['1988', 'Feminist Manifesto'],
    ['Yeni Medeni Yasa', 'Ev emeği geçime katkı']
  ]
};

export const rows = `
8|3|Hareket|Türkiye’de birinci dalga kadın hareketi hangi yılları kapsar?|1910-1920|1950-1960|1980-1990|1923-1938|Birinci dalga 1910-1920 arasıdır.
8|3|Hareket|Türkiye’de ikinci dalga kadın hareketi ne zaman başlar?|1980’lerden itibaren|1910’larda|1950’lerde|2000’lerde|İkinci dalga 1980’lerden günümüze sürer.
8|3|Hareket|Türkiye’deki ilk dalga feministler nasıl tanımlanır?|İyi eğitimli, kentli, orta sınıf kadınlar|Köylü kadınlar|İşçi kadınlar|Eğitimsiz kadınlar|Bu feministler iyi eğitimli, kentli ve orta sınıftır.
8|3|Hareket|Yeni dalga feminizm felsefesini hangi metinle ortaya koydu?|Feminist Manifesto|Medeni Kanun|Anayasa|İnsan Hakları Bildirgesi|Yeni dalga 1988’de Feminist Manifesto ile felsefesini ortaya koydu.
8|3|Hareket|Feminist Manifesto hangi yıl ortaya konmuştur?|1988|1910|1923|2001|Feminist Manifesto 1988’dedir.
8|3|Hareket|Aşağıdakilerden hangisi Türkiye’deki feminist hareketin yetersizliklerinden biridir?|Teori yetersizliği|Fazla örgütlenme|Çok kalabalık olma|Fazla teori|Temel yetersizliklerden biri teori yetersizliğidir.
8|3|Liberal|Liberal feminizm köklerini nereden alır?|19. yüzyıl oy hakkı mücadelesinden|Freud’un kuramından|Ekoloji hareketinden|Postmodernizmden|Liberal feminizm oy hakkı mücadelesinden doğar.
8|3|Liberal|Liberal feministler ne ister?|Toplumsal cinsiyet adaleti|Ataerkilliğin güçlenmesi|Kapitalizmin büyümesi|Doğanın korunmasını sadece|Liberal feministler toplumsal cinsiyet adaleti ister.
8|3|Radikal|Radikal feministlere göre kadının ezilmişliğinin kaynağı nedir?|Ataerkillik|Kapitalizm|Doğa|Ruh|Radikal feministlere göre kaynak ataerkilliktir.
8|3|Marksist|Marksist feministlere göre kadının ezilmişliğinin kaynağı nedir?|Kapitalizm|Ataerkillik|Ruh|Ötekileştirme|Marksist feministlere göre kaynak kapitalizmdir.
8|3|Psiko|Psikanalitik feministlere göre ezilmişliğin temeli nedir?|Kadının ruhu|Kapitalizm|Doğa|Devlet|Psikanalitik feministlere göre temel kadının ruhudur.
8|3|Psiko|Psikanalitik feminizm hangi düşünürün kuramından yola çıkar?|Freud|Marx|Engels|Parsons|Psikanalitik feminizm Freud’dan yola çıkar.
8|4|Varoluşçu|Varoluşçu feminizme göre kadın neden ötekidir?|Erkek olmadığı için|Zengin olmadığı için|Köyde yaşadığı için|Çalışmadığı için|Kadın erkek olmadığı için ötekidir.
8|4|Varoluşçu|Varoluşçu feminizme göre kadın nasıl özne olabilir?|Kendisini sınırlayanı dönüştürerek|Evlenerek|Susarak|Göç ederek|Kadın kendisini sınırlayanı dönüştürürse özne olur.
8|4|Postmodern|Postmodern feministlere göre öteki olmak neye olanak tanır?|Değişime ve farklılığa|Baskıya|Sessizliğe|Yalnızlığa|Öteki olmak değişim ve farklılık sağlar.
8|4|Küresel|Çokkültürlü ve küresel feminizme göre benliğin parçalanması nasıldır?|Kültürel ve ulusal|Ekonomik ve dinsel|Biyolojik|Sadece bireysel|Benliğin parçalanması kültürel ve ulusaldır.
8|4|Eko|İnsanın hayvan ve bitkilerle de bağlı olduğunu savunan yaklaşım hangisidir?|Ekofeminizm|Liberal feminizm|Radikal feminizm|Psikanalitik feminizm|Bu yaklaşım ekofeminizmdir.
8|4|Türkiye|Türkiye’de kadın çalışmalarında ele alınan feminist görüşler hangileridir?|Liberal, radikal ve sosyalist|Ekofeminist ve postmodern|Sadece liberal|Psikanalitik ve varoluşçu|Türkiye’de liberal, radikal ve sosyalist görüşler ele alınır.
8|4|Türkiye|Türkiye’deki feminist görüşlerin ortak taleplerinden biri nedir?|Kadın sığınma evleri açılması|Okulların kapanması|Göçün durdurulması|Seçimlerin kaldırılması|Sığınma evleri ortak taleptir.
8|4|Aile|Kapitalist toplumda aile ve ekonomi nasıl görülür?|Ayrı bölgeler olarak|Tek bir bütün olarak|Aynı kurum olarak|Önemsiz olarak|Aile ve ekonomi ayrı bölgeler olarak görülür.
8|4|Aile|Kapitalizm öncesi dönemde ekonomik üretimin temel birimi nedir?|Aile|Fabrika|Devlet|Banka|Kapitalizm öncesinde temel birim ailedir.
8|4|Aile|Kapitalizm öncesinde ücret kazanan kimdi?|Bir bütün olarak hane|Emek piyasasında tek başına baba|Hane dışında çalışan ücretli kadınlar|Yalnız çıraklık yapan çocuklar|Ücret kazanan bütün hanedir.|Her üyesi ayrı ücret sözleşmesi kuran bir aile
8|5|Emek|Sanayinin yükselişiyle kadının evdeki emeği nasıl ele alındı?|Özel emek biçimi olarak|Ücretli emek olarak|Fabrika emeği olarak|Devlet emeği olarak|Kadının ev emeği özel emek olarak görüldü.
8|5|Emek|Ev kadınının emeği neye hizmet eder?|Emek gücünün yeniden üretimine|Sadece eğlenceye|Devlet bütçesine|İhracata|Ev emeği emek gücünün yeniden üretimine hizmet eder.
8|5|Emek|Aşağıdakilerden hangisi ev içi emeğe dâhildir?|Ailedeki bireylere duygusal destek|Fabrikada üretim|Borsada işlem|Askerlik|Duygusal destek de ev içi emektir.
8|5|Emek|Kapitalist için artı değer üreten emeğe ne denir?|Üretken emek|Ev içi emek|Ücretsiz aile emeği|Gönüllü emek|Artı değer üreten emek üretken emektir.
8|5|Emek|Ev içi emek neden üretken emek sayılmaz?|Sermayeyle değiş tokuş yapmadığı için|Çok kolay olduğu için|Erkekler yaptığı için|Yasak olduğu için|Sermayeyle değiş tokuş yapmayan emek üretken sayılmaz.
8|5|Ücretli|Kadının ücretli emeği işgücü piyasasında nasıl konumlanır?|İkincil statüde|Birinci statüde|En üst sırada|Erkeklerle tam eşit|Kadın emeği ikincil statüde ve alt sıradadır.
8|5|Ücretli|Kadınlar işgücü piyasasına girerken neyle karşılaşır?|Ayrımcı işe alma uygulamalarıyla|Öncelikli işe alımla|Yüksek ücretle|Hiçbir engelle|Kadınlar ayrımcı işe alma uygulamalarıyla karşılaşır.
8|5|Ücretli|Kadınlara iş verilirken neye göre davranılır?|Aile içindeki rol ve görevlerine|Boylarına|Doğum yerlerine|Spor geçmişlerine|İşler aile içi rollerle ilişkilendirilerek verilir.
8|6|Şener|Şener’e göre hangi anlayış kadınlara faydadan çok zarar getirmiştir?|Kadına iki rolü birden veren anlayış|Kadının eğitimi|Kadının çalışması|Kadının oy hakkı|Şener’e göre iki rolü birden vermek zarar getirmiştir.
8|6|Şener|Şener’e göre düzenli bir aile ve toplum hayatını ne sağlar?|Kadın ve erkeğin farklı işlerde uzmanlaşması|Kadının hiç çalışmaması|Erkeğin evde kalması|Ailenin dağılması|Farklı işlerde uzmanlaşma düzen sağlar.
8|6|Kırsal|Tarımsal hayatta kadın mülkiyet açısından nasıldır?|Mülksüz ve sermayesiz|Toprak sahibi|Sermaye sahibi|Banka sahibi|Kadın tarımda mülksüz ve sermayesizdir.
8|6|Kırsal|Türkiye tarımında gelir kaynakları nelerdir?|Erkeğin mevsimlik işçiliği ve ücretsiz aile emeği|Tarım dışı sermaye ortaklığı ve ücretli kent istihdamı|Yalnız kira gelirleri ve ithalat komisyonu|Yalnız toprak satışı ve ticari kredi faizleri|Gelir kaynakları mevsimlik işçilik ve ücretsiz aile emeğidir.|İhracat teşvikleri ve kentsel gayrimenkul yatırımı
8|6|Kırsal|Kadın miras yoluyla hak ettiği toprakla ilgili ne yaşar?|Çoğu zaman alamaz|Her zaman alır|İki katını alır|Satmak zorundadır|Kadın çoğu zaman hak ettiği toprağı bile alamaz.
8|6|Kent|Kent köy kökenli kadın için ne ifade eder?|Bir umut kapısı|Bir hapishane|Bir ceza|Hiçbir şey|Kent köy kadını için bir umut kapısıdır.
8|6|Kent|İkinci kuşak genç kadınlar kentli gibi yaşamak istediklerinde neyle karşılaşır?|Ailelerinin baskısı ve ekonomik zorluk|Devlet ödülü|Hiçbir engel|Kolay iş bulma|Ekonomik zorluk ve aile baskısıyla karşılaşırlar.
8|7|Şiddet|Kadınlar en fazla şiddete nerede maruz kalır?|Aile içinde|Okulda|Sokakta|İş yerinde|Kadınlar en fazla aile içinde şiddete maruz kalır.
8|7|Şiddet|Tokatlamak ve tekmelemek hangi tür şiddettir?|Fiziksel şiddet|Ekonomik şiddet|Duygusal şiddet|Cinsel şiddet|Bunlar fiziksel şiddettir.
8|7|Şiddet|Hakaret, aşağılama ve tehdit hangi tür şiddettir?|Duygusal şiddet|Fiziksel şiddet|Ekonomik şiddet|Cinsel şiddet|Bunlar duygusal şiddettir.
8|7|Şiddet|Kişinin parasına el konması hangi tür şiddettir?|Ekonomik şiddet|Duygusal şiddet|Fiziksel şiddet|Cinsel şiddet|Bu ekonomik şiddettir.
8|7|Boşanma|Türk toplumunda boşanma nasıl görülür?|Tercih edilen ve kabul gören bir olgu değildir|Çok yaygın ve teşvik edilir|Hiç görülmez|Zorunludur|Boşanma tercih edilen ve kabul gören bir olgu değildir.
8|7|Boşanma|Boşanma davası açmak için yasadaki nedenlerden kaç tanesi yeterlidir?|Bir tanesi|Hepsi|En az üç tanesi|En az beş tanesi|Nedenlerden biri bile yeterlidir.
8|7|Boşanma|Yeni Medeni Yasa kadının ev içi emeğini nasıl kabul etmiştir?|Ailenin geçimine katkı olarak|Önemsiz iş olarak|Hobi olarak|Ücretli iş olarak|Ev içi emek ailenin geçimine katkı sayılmıştır.
`;
