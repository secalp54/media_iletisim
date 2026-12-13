// Ünite 10 · Toplumsal Sapma ve Suç 2. Kaynak: sosyoloji/pdf/unite10.pdf ("p" = PDF sayfası).

export const unit = {
  n: 10,
  title: 'Toplumsal Sapma ve Suç 2',
  short: 'Suç yaklaşımları, cinsiyet ve suç türleri',
  color: '#2E6E73',
  e: '🔎',
  cards: [
    { id: '10-ilke', e: '📌', t: 'Sosyolojinin suç hakkındaki görüşleri', p: 3,
      s: ['Sosyolojik teoriler suçlu ve normal bireyler arasındaki **farklara** odaklanır.',
          'Suç **bütün toplumlarda** görülür ve yararlı işlevleri olabilir.',
          'Suç **çatışmaya** ve özellikle ekonomik çıkarlara bağlıdır.',
          'Suç **modern kent yaşamıyla** güçlü biçimde ilişkilidir.',
          'Suç **günlük yaşamdan öğrenilir**.'],
      x: ['Diğer görüşler:', 'Suç toplumdaki gerilim ve stresle ilişkilidir.', 'Suç grup değerlerine bağlılığın azlığından doğar.'],
      q: 'Sosyolojiye göre suç neyle güçlü biçimde ilişkilidir?', a: 'Modern kent yaşamıyla',
      h: 'Suç her yerde, kentte daha çok.' },
    { id: '10-durkheim', e: '🏛️', t: 'İşlevselci yaklaşım: Durkheim', p: 3,
      s: ['İşlevselci teori **Durkheim**’in görüşlerine dayanır.',
          'Durkheim suçu **normal ve işlevsel** görür.',
          'Suça tepki insanları bir araya getirir ve **toplumsal bağları** güçlendirir.',
          'Suçtan yoksun bir toplum **olanaksızdır**. Suç gereklidir.',
          'Ama suç **aşırı bir orana** yükselirse hastalıklı hâle gelir.'],
      q: 'Durkheim suçu nasıl görür?', a: 'Normal ve işlevsel',
      h: 'Durkheim: biraz suç normal, çok suç hastalık.' },
    { id: '10-cloward', e: '🏚️', t: 'Yapısalcı ve alt kültürler yaklaşımı', p: 3,
      s: ['**Yapısal teoriler** sapmanın kaynağını kişinin toplumsal **konumunda** arar.',
          '**Alt kültürler** yaklaşımı sapmayı bir grubun alt kültürüyle açıklar.',
          '**Cloward ve Ohlin**, Cohen’in yaklaşımını benimsedi.',
          'Onlara göre alt sınıflar sapmaya yönelten **büyük bir baskıyla** karşı karşıyadır.',
          'Alt sınıflar bu baskıya **üç** biçimde karşılık verir.'],
      x: ['1. Suç alt kültürleri', '2. Çatışma alt kültürleri', '3. Geri çekilmeci alt kültürler'],
      q: 'Alt sınıfların sapma baskısına üç biçimde karşılık verdiğini söyleyenler kimlerdir?', a: 'Cloward ve Ohlin',
      h: 'Cloward ve Ohlin: suç, çatışma, geri çekilme.' },
    { id: '10-notral', e: '🧯', t: 'Sosyal kontrol ve nötralizasyon', p: 4,
      s: ['**Sosyal kontrol** teorisi normlara uyumda **sosyalleşmeye** vurgu yapar.',
          '**Sykes ve Matza**’nın **nötralizasyon** teorisi bu yaklaşımın örneğidir.',
          'Nötralizasyon, suçu **haklı gösterme** yoludur.',
          'Gençlerin düzene bağlılığı zayıflayınca bu tekniklerle **suçluya dönüşürler**.'],
      x: ['Nötralizasyon teknikleri:', 'Sorumluluğun reddi', 'Zarar vermeyi reddetme: araba çalmak sadece ödünç almaktır', 'Kınayanları kınama: toplum bozuk olduğu için suç işlenir'],
      q: 'Nötralizasyon teorisinin sahipleri kimlerdir?', a: 'Sykes ve Matza',
      h: 'Nötralizasyon = suça bahane bulmak.' },
    { id: '10-etiket', e: '🏷️', t: 'Etkileşimci yaklaşım ve etiketleme', p: 4,
      s: ['Etkileşimci yaklaşım sapma ile onu **tanımlayanlar** arasındaki etkileşime odaklanır.',
          '**Etiketleme teorisi** **1960 ve 1970’lerde** çok popülerdi.',
          'Etiketler toplumdaki **güç yapısını** dile getirir.',
          'Aynı davranışa **farklı anlamlar** yüklenir.'],
      x: ['Önemli etiketleme teorisyenleri:', 'Edwin M. Lemert ve Howard Becker: Kuzey Amerika', 'Albert Cohen: İngiltere'],
      q: 'Etiketleme teorisi hangi yıllarda popüler olmuştur?', a: '1960 ve 1970’ler',
      h: 'Etiket yapıştı mı, kişi ona benzemeye başlar.' },
    { id: '10-etkiler', e: '🔗', t: 'Etiketlenmenin etkileri', p: 4,
      s: ['Birey önce toplumca **sapkın** olarak etiketlenir.',
          'Etiket kişiyi **daha fazla sapmaya** özendirir.',
          'Eski hükümlü **iş bulamayıp** yeniden sapmaya yönelir.',
          'Organize bir sapma grubuna girince **sapma kariyeri** tamamlanır.',
          '**Lemert**’e göre insanlar genellikle sapmadan **sıyrılabilir**.'],
      x: ['Birincil sapma: başlangıçtaki sınır aşma', 'İkincil sapma: kişinin yaftayı kabullenmesi'],
      q: 'Eski bir hükümlünün iş bulamayıp yeniden sapmaya yönelmesi neyin etkisidir?', a: 'Sapma olarak etiketlenmenin',
      h: 'Etiket kapıları kapatır, suç kapısı açık kalır.' },
    { id: '10-chicago', e: '🏙️', t: 'Chicago ekolü ve Sutherland', p: 5,
      s: ['**Chicago ekolü** çevresel yaklaşım olarak da adlandırılır.',
          'Bu ekole göre davranışı genetik değil **sosyal ve fiziki çevre** belirler.',
          '**Edwin H. Sutherland**’e göre sapma **etkileşim yoluyla öğrenilir**.',
          'Sutherland suçu **farklılaşmış birlik** kavramıyla açıkladı.',
          'Bireyler suç normlarını benimseyenlerle **birlik olunca** sapar.'],
      q: 'Suçu farklılaşmış birlik kavramıyla açıklayan kimdir?', a: 'Edwin H. Sutherland',
      h: 'Sutherland: kiminle gezersen suçu ondan öğrenirsin.' },
    { id: '10-marx', e: '⚒️', t: 'Geleneksel ve Neo-Marksist yaklaşım', p: 5,
      s: ['Bu yaklaşımlara **çatışma teorileri** de denir.',
          'Toplumsal kaynakları kontrol eden **egemen bir sınıf** vardır.',
          'Suçun tanımını **güç ve servet** sahipleri kontrol eder.',
          'Suçu ortak ahlak değil, **yönetici sınıfın değerleri** biçimlendirir.'],
      q: 'Neo-Marksist yaklaşıma göre suçun tanımını kim kontrol eder?', a: 'Güç, servet ve yüksek mevki sahipleri',
      h: 'Suçu kim tanımlıyor? Güçlü olan.' },
    { id: '10-cinsiyet', e: '⚧️', t: 'Cinsiyet ve sapma', p: 5,
      s: ['Erkek suçlu sayısı kadın suçlu sayısından **çok daha fazladır**.',
          'Kadınlar İngiliz hapishane nüfusunun yalnızca **%3**’ünü oluşturur.',
          'Kadın suçları ender olarak **şiddet** içerir. Genellikle **küçük** suçlardır.',
          'Kadınların erkeklere yaklaştığı tek suç **dükkân hırsızlığıdır**.',
          'Polis kadınları **daha az tehlikeli** görüp göz yumabilir.'],
      x: ['Tipik kadın suçları:', 'Dükkân hırsızlığı gibi küçük hırsızlıklar', 'Sarhoşken çevreyi rahatsız etmek'],
      q: 'Kadınlar İngiliz hapishane nüfusunun yüzde kaçını oluşturur?', a: '%3',
      h: 'Kadın suçu az, küçük ve şiddetsiz.' },
    { id: '10-tur', e: '🗂️', t: 'Suç türleri', p: 6,
      s: ['**Profesyonel suçlular** suçu bir **meslek** hâline getirmiştir.',
          '**Organize suç**, örgütler arasında koordineli ve grup hâlinde işlenir.',
          'Organize suçun özellikleri **gizlilik**, şiddet, yolsuzluk ve süreklilik.',
          '**Beyaz yakalı suçları** toplumun **varlıklı** kesimi işler.',
          '**Sibersuç**, bilgi teknolojisine dayalı suçlardır.'],
      x: ['Beyaz yakalı suç örnekleri: vergi kaçırma, zimmet', 'Sibersuç örnekleri: siber taciz, telif ihlali, elektronik kara para aklama', 'Mafya tipi suç İtalya ve Amerika’da görülür, Almanya’da aynı biçimde görülmez.'],
      q: 'Toplumun varlıklı kesiminin vergi kaçırma gibi işlediği suçlara ne denir?', a: 'Beyaz yakalı suçlar',
      h: 'Mavi yaka hırsızlık, beyaz yaka zimmet.' },
    { id: '10-cocuk', e: '🧒', t: 'Çocuk suçluluğu', p: 8,
      s: ['Çocuk suçluluğu araştırmalarında **ailenin rolü** üzerinde durulur.',
          'Suçlu çocukların evlerinde ailede **suçlu ya da alkolik** üyeler görülür.',
          'Ebeveynlerden birinin **yokluğu** da sık görülen bir durumdur.',
          '**İşsizlik** ve yetersiz gelir gibi ekonomik baskılar da etkilidir.'],
      x: ['Türkiye’de çocukların en çok işlediği suçlar:', 'Kaçakçılık ve hırsızlık', 'Cinsel suçlar ve şiddet suçları', 'Yankesicilik'],
      q: 'Çocuk suçluluğu araştırmalarında en çok neyin rolü üzerinde durulur?', a: 'Ailenin rolü',
      h: 'Suçlu çocuğun arkasında çoğu zaman sorunlu bir ev vardır.' },
    { id: '10-egitim', e: '🏫', t: 'Eğitim ve okulda şiddet', p: 8,
      s: ['Eğitim düzeyi ile suç arasında **güçlü bir ilişki** vardır.',
          '**İlkokuldan** sonra suç oranları düşme eğilimi gösterir.',
          '**Nye**, 1950’lerin sonunda eğitim ile suç ilişkisini vurguladı.',
          '**Genel gerilim kuramı** kişiler arası ilişkilere odaklanır.',
          '**Kaçış kuramı** psikolojik, yani bireysel etkenlere odaklanır.'],
      x: ['Theriot’a göre okulda en sık görülenler:', 'Lakap takma ve dışlama', 'İtme ve saldırma', 'İftira, tehdit, eşyaya el koyma'],
      q: 'Çocukları suça iten nedeni kişiler arası ilişkilerde gören kuram hangisidir?', a: 'Genel gerilim kuramı',
      h: 'Okul arttıkça suç azalır.' }
  ],
  pairs: [
    ['Durkheim', 'Suç normal ve işlevsel'], ['Cloward ve Ohlin', 'Üç alt kültür'], ['Sykes ve Matza', 'Nötralizasyon'], ['Sutherland', 'Farklılaşmış birlik'],
    ['Chicago ekolü', 'Çevresel yaklaşım'], ['Lemert ve Becker', 'Etiketleme'], ['Nye', 'Eğitim ve suç'], ['Theriot', 'Okulda sapma'],
    ['Beyaz yakalı suç', 'Varlıklı kesim'], ['%3', 'İngiltere kadın mahkûm oranı']
  ]
};

export const rows = `
10|3|İlke|Sosyolojik teoriler neye odaklanır?|Suçlu ve normal bireyler arasındaki farklara|Suça verilen cezanın yalnızca yasal sürelerine|Bireyin kalıtsal özellikleriyle hastalık riski arasındaki ilişkilere|Cezaevi mimarisi ve kurumların fiziki düzenine|Sosyolojik teoriler suçlu ve normal bireyler arasındaki farklara odaklanır.|Sadece bireyin biyolojik gelişimine ve reflekslerine
10|3|İlke|Sosyolojiye göre suç neyle güçlü biçimde ilişkilidir?|Modern kent yaşamıyla|Köy yaşamıyla|Spor yaşamıyla|Sanatla|Suç modern kent yaşamıyla güçlü biçimde ilişkilidir.
10|3|İlke|Sosyolojiye göre suç nereden öğrenilir?|Günlük yaşam durumlarından|Doğuştan gelen ve ilişkilerden bağımsız eğilimlerden|Salt yazılı yasal metinlerden|Yalnız resmî cezaların uygulanmasından|Suç günlük yaşamdan öğrenilir.|Sadece genetik özelliklerin kuşaktan kuşağa geçmesinden
10|3|Durkheim|İşlevselci teori kimin düşüncelerine dayanır?|Durkheim|Marx|Sutherland|Lemert|İşlevselci teori Durkheim’e dayanır.
10|3|Durkheim|Durkheim suçu nasıl görür?|Normal ve işlevsel|Normal bir durum olsa da toplumsal sonuçtan yoksun|Anormal bir aksaklık ve bütünüyle işlevsiz|Kural olmayan toplumlarda ortaya çıkan geçici bir olgu|Durkheim suçu normal ve işlevsel görür.|Toplumsal değil, yalnız biyolojik nedenlerle açıklanan olgu
10|3|Durkheim|Durkheim’e göre suça tepki neyi güçlendirir?|Toplumsal bağları|Suç oranını|Yalnızlığı|Yoksulluğu|Suça tepki toplumsal bağları güçlendirir.
10|3|Durkheim|Durkheim’e göre suç ne zaman anormal hâl alır?|Aşırı bir orana yükseldiğinde|Hiç görülmediğinde|Azaldığında|Cezalandırıldığında|Suç aşırı orana yükselince anormal olur.
10|3|Alt kültür|Sapmanın kaynağını kişinin toplumsal yapıdaki konumunda arayan teoriler hangileridir?|Yapısal teoriler|Etkileşimci teoriler|Biyolojik teoriler|Psikolojik teoriler|Bunlar yapısal teorilerdir.
10|3|Alt kültür|Cohen’in yaklaşımını benimseyip geliştiren teorisyenler kimlerdir?|Cloward ve Ohlin|Sykes ve Matza|Park ve Burgess|Marx ve Engels|Cloward ve Ohlin Cohen’i benimsemiştir.
10|3|Alt kültür|Aşağıdakilerden hangisi Cloward ve Ohlin’in alt kültürlerinden biridir?|Geri çekilmeci alt kültür|Sanat alt kültürü|Spor alt kültürü|Moda alt kültürü|Geri çekilmeci alt kültür bunlardan biridir.
10|4|Kontrol|Nötralizasyon teorisi kime aittir?|Sykes ve Matza|Cloward ve Ohlin|Lemert ve Becker|Park ve Burgess|Nötralizasyon teorisi Sykes ve Matza’ya aittir.
10|4|Kontrol|Araba çalmanın sadece ödünç alma olarak görülmesi hangi nötralizasyon tekniğidir?|Başkasına zarar vermeyi reddetme|Sorumluluğun reddi|Kınayanları kınama|Yüksek sadakat|Bu zarar vermeyi reddetme tekniğidir.
10|4|Kontrol|“Toplum bozulmuş olduğu için suç işlenir” anlayışı hangi tekniktir?|Suçluların kınayanları kınaması|Sorumluluğun reddi|Zarar vermeyi reddetme|Etiketleme|Bu kınayanları kınama tekniğidir.
10|4|Etkileşim|Etiketleme teorisi hangi yıllarda popüler olmuştur?|1960 ve 1970’ler|1900’ler|1930’lar|2000’ler|Etiketleme teorisi 1960 ve 1970’lerde popülerdi.
10|4|Etkileşim|İngiltere’den önemli bir etiketleme teorisyeni kimdir?|Albert Cohen|Howard Becker|Edwin Lemert|Sutherland|İngiltere’den Albert Cohen sayılır.
10|4|Etkileşim|Etiketlemenin büyük bölümünü kimler gerçekleştirir?|Yasa ve düzen güçlerini temsil edenler|Çocuklar|Sanatçılar|Sporcular|Etiketlemeyi yasa ve düzen güçleri yapar.
10|4|Etkileşim|Sapmanın kuralları kimler tarafından kimler için düzenlenmiştir?|Varlıklılar tarafından yoksullar için|Yoksullar tarafından varlıklılar için|Gençler tarafından yaşlılar için|Kadınlar tarafından erkekler için|Kurallar varlıklılar tarafından yoksullar için konmuştur.
10|4|Etkileşim|Sapma kariyeri ne zaman tamamlanır?|Organize bir sapma grubuna girişle|Okula başlayınca|Evlenince|Emekli olunca|Organize gruba girişle sapma kariyeri tamamlanır.
10|5|Lemert|Lemert’e göre bireyin yaftayı kabullendiği durum hangisidir?|İkincil sapma|Birincil sapma|Nötralizasyon|Anomi|Bu ikincil sapmadır.
10|5|Chicago|Çevresel yaklaşım olarak da adlandırılan ekol hangisidir?|Chicago ekolü|Frankfurt okulu|Viyana çevresi|Birmingham okulu|Chicago ekolüne çevresel yaklaşım da denir.
10|5|Chicago|Chicago ekolüne göre insan davranışını ne belirler?|Sosyal ve fiziki çevre|Genetik|Burç|İklim tek başına|Davranışı sosyal ve fiziki çevre belirler.
10|5|Chicago|Suçu farklılaşmış birlik kavramıyla açıklayan kimdir?|Edwin H. Sutherland|Durkheim|Marx|Nye|Bu kavram Sutherland’e aittir.
10|5|Chicago|Sutherland’e göre sapma nasıl öğrenilir?|Etkileşim yoluyla|Doğuştan|Kitaplardan|Rüyalardan|Sapma etkileşim yoluyla öğrenilir.
10|5|Marx|Marx’ın düşüncelerine dayanan yaklaşımlara ne ad verilir?|Çatışma teorileri|İşlevselci teoriler|Etiketleme teorileri|Ekoloji teorileri|Bunlar çatışma teorileridir.
10|5|Marx|Neo-Marksist yaklaşıma göre suçu ne biçimlendirir?|Yönetici sınıfın değerleri|Ortak ahlak|Din|Bilim|Suçu yönetici sınıfın değerleri biçimlendirir.
10|5|Cinsiyet|İngiliz hapishane nüfusunun yüzde kaçı kadındır?|%3|%30|%50|%13|Kadınlar hapishane nüfusunun %3’üdür.
10|5|Cinsiyet|Kadınların işlediği suçlar genellikle nasıldır?|Küçük ve ender olarak şiddet içerir|Büyük ve şiddetli|Hep organize|Hep siber|Kadın suçları genellikle küçüktür.
10|6|Cinsiyet|Kadınların işlenme oranının erkeklere yaklaştığı tek suç hangisidir?|Dükkân hırsızlığı|Cinayet|Gasp|Kaçakçılık|Bu suç dükkân hırsızlığıdır.
10|6|Cinsiyet|Resmî istatistiklerde kadın suçunun az görünmesinin olası nedeni nedir?|Polisin kadınları daha az tehlikeli görüp göz yumması|Kadınların hiç suç işlememesi|Yasaların kadınlara uygulanmaması|Kadın polis olmaması|Polis kadınlara göz yumabilir.
10|6|Tür|Hırsızlık ve entelektüel mülk hırsızlığı hangi suç türüdür?|Mülke ilişkin suçlar|Duygusal suçlar|Cinsel suçlar|Sağlık suçları|Bunlar mülke ilişkin suçlardır.
10|6|Tür|Nefret suçu ve intikam hangi suç türündedir?|Duygusal suçlar|Mülke ilişkin suçlar|Beyaz yakalı suçlar|Siber suçlar|Bunlar duygusal suçlardır.
10|7|Tür|Suçu bir meslek hâline getirenlere ne denir?|Profesyonel suçlular|Beyaz yakalılar|Çocuk suçlular|Siber suçlular|Bunlar profesyonel suçlulardır.
10|7|Tür|Örgütler arasında koordineli ve grup hâlinde işlenen suçlara ne denir?|Organize suç|Beyaz yakalı suç|Duygusal suç|Çocuk suçu|Bu organize suçtur.
10|7|Tür|Aşağıdakilerden hangisi organize suçun belirleyici özelliklerindendir?|Gizlilik|Açıklık|Tesadüflük|Tek kişilik olma|Gizlilik organize suçun özelliğidir.
10|7|Tür|Mafya tipi organize suç hangi ülkede aynı biçimde ortaya çıkmamaktadır?|Almanya|İtalya|Amerika|Hiçbiri|Almanya’da aynı biçimde görülmez.
10|7|Tür|Vergi kaçırma ve zimmete para geçirme hangi tür suçtur?|Beyaz yakalı suç|Profesyonel suç|Çocuk suçu|Duygusal suç|Bunlar beyaz yakalı suçlardır.
10|7|Tür|Siber taciz ve elektronik kara para aklama hangi tür suçtur?|Sibersuç|Duygusal suç|Çocuk suçu|Mülke ilişkin suç|Bunlar sibersuçtur.
10|8|Çocuk|Çocuk suçluluğu araştırmalarında hangisinin rolü üzerinde durulmuştur?|Ailenin|Hava durumunun|Televizyonun|Sporun|Ailenin rolü üzerinde durulmuştur.
10|8|Çocuk|Aşağıdakilerden hangisi Türkiye’de çocukların en çok işlediği suçlardandır?|Yankesicilik|Vergi kaçırma|Zimmet|Siber saldırı|Yankesicilik en çok işlenen suçlardandır.
10|8|Eğitim|Hangi okul düzeyinden sonra suç oranları düşme eğilimi gösterir?|İlkokuldan sonra|Üniversiteden sonra|Anaokulundan önce|Hiçbir zaman|İlkokuldan sonra suç oranları düşer.
10|8|Eğitim|1950’lerin sonunda eğitim ile suç ilişkisini vurgulayan kimdir?|Nye|Theriot|Sutherland|Durkheim|Bu ilişkiyi Nye vurgulamıştır.
10|8|Okul|Çocukları suça iten nedeni kişiler arası ilişkilerde gören kuram hangisidir?|Genel gerilim kuramı|Kaçış kuramı|Etiketleme kuramı|Anomi kuramı|Bu genel gerilim kuramıdır.
10|9|Okul|Psikolojik ve bireysel etkenlere odaklanan kuram hangisidir?|Kaçış kuramı|Genel gerilim kuramı|Çatışma kuramı|İşlevselci kuram|Bu kaçış kuramıdır.
10|9|Okul|Okullarda en sık görülen sapma durumlarını araştıran kimdir?|Theriot|Nye|Lemert|Becker|Bu araştırma Theriot’a aittir.
`;
