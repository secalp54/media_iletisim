// Ünite 1 · İletişim. Kaynak: temel-gazetecilik/pdf/MI103_unite1.pdf ("p" = PDF sayfası).

export const unit = {
  n: 1,
  title: 'İletişim',
  short: 'İletişim ve gelişimi',
  color: '#3D5266',
  e: '📡',
  cards: [
    { id: '1-toplumsal', e: '👫', t: 'İnsan toplumsal bir varlıktır', p: 3,
      s: ['İnsan her zaman **bir toplum içinde** yaşamıştır.',
          'İnsanı diğer canlılardan ayıran en önemli özellik **akıl sahibi** olmasıdır.',
          'İnsan düşünür ve düşündüğünü konuşarak dışarıya yansıtır. Yani **iletişim** kurar.',
          'İnsan, iletişimden **en etkin** biçimde yararlanan canlıdır.',
          'İletişim, insanın yaşamını sürdürmek için kullandığı araçların **başında** gelir.'],
      q: 'Ünitede insanı diğer canlılardan ayıran ilk ve en önemli özellik nedir?', a: 'Akıl sahibi olması, düşünüp konuşarak iletişim kurabilmesi',
      h: 'Akıl + söz = iletişim. İnsan en iyi iletişim kuran canlıdır.' },
    { id: '1-amac', e: '🎯', t: 'İletişimin başlıca amacı', p: 3,
      s: ['İletişimin başlıca amacı, **kişiler arası ilişkileri** kurmak ve sürdürmektir.',
          'İletişim yalnızca iki kişi arasında olan bir eylem değildir.',
          'İletişim, etki ve tepki ilişkileri içindeki **toplumsal bir süreçtir**.',
          'İletişimin amacı, ileti alışverişiyle bir **ortaklık yaratmaktır**.',
          'Özetle iletişim, haberin, bilginin ve **kültürün** topluluklara dağıtılmasıdır.'],
      q: 'Ünitede iletişimin başlıca amacı nedir?', a: 'Kişiler arası ilişkilerin kurulmasını ve sürdürülmesini sağlamak',
      h: 'Kur ve sürdür: iletişim ilişkinin hem tohumu hem suyu.' },
    { id: '1-devrim', e: '⚡', t: 'Üçüncü büyük devrim', p: 3,
      s: ['İletişim, insanlık tarihindeki **üçüncü** büyük teknolojik devrimi simgeler.',
          'Toplumsal ve kültürel açıdan belki de **en büyük** devrimdir.',
          'İletişime **bilginin paylaşımı** da denir.',
          'İletişim, bireylerin ve toplumların gelişmesine katkı veren en önemli araçlardandır.'],
      q: 'Ünitede iletişim, insanlık tarihindeki kaçıncı büyük teknolojik devrimi simgeler?', a: 'Üçüncü',
      h: 'Üçüncü devrim = iletişim devrimi. “Bilgiyi paylaş.”' },
    { id: '1-sorun', e: '🧩', t: 'Sorun çözme ve iletişim düzeni', p: 3,
      s: ['İletişimin toplumsal temelinde **sorun çözme** yatar.',
          'Toplumlar sorunlara ürettikleri çözümlerle ilerler ve gelişir.',
          'İletişim düzeni, toplumların **örgütlenme biçimiyle** ilgilidir.',
          'Her toplum, kendi konumuna ve ihtiyacına uygun bir **iletişim düzeni** oluşturur.',
          'İletişim, ulusal ve uluslararası değerleri korumak için de önemlidir.'],
      q: 'Ünitede iletişimin toplumsal temelinde ne yattığı söylenir?', a: 'Sorun çözme',
      h: 'Sorun var, iletişim var. Çözüm iletişimle bulunur.' },
    { id: '1-kitle', e: '📣', t: 'Kitle iletişimi nedir?', p: 3,
      s: ['Toplumlar büyüdükçe iletilerin gideceği gruplar da **büyüdü**.',
          'Yüz yüze iletişim artık **yetersiz** kaldı.',
          'İletişim bazı tekniklerle çoğaltıldı ve güçlendirildi. Böylece çok sayıda kişiye ulaştı.',
          'Buna **kitle iletişimi** denir.',
          '20. yüzyılın sonunda teknolojinin bolluğu, **çok sesliliği** artırdı.'],
      x: ['Yüz yüze iletişim: Bir öğretmen sınıfa ders anlatır.', 'Kitle iletişimi: Bir haber, televizyonla milyonlarca kişiye ulaşır.'],
      q: 'İletişimin teknikle çoğaltılıp çok sayıda kişiyi etkileyecek hâle getirilmesine ne denir?', a: 'Kitle iletişimi',
      h: 'Kitle = kalabalık. Bir mesaj, binlerce kulak.' },
    { id: '1-girgin', e: '🗣️', t: 'Girgin’e göre iletişim', p: 3,
      s: ['**Prof. Dr. Atilla Girgin**’e göre iletişim her yerdedir.',
          'İletişim yüz yüze konuşmadır, televizyondur, **saç biçimimizdir**.',
          'Dünyaya gelen çocuğun **ilk feryadıdır**. Sevgiyle bir dokunuştur.',
          'Ağır bir bakış da iletişimdir.'],
      q: 'Ünitede “İletişim saç biçimimizdir, sevgiyle bir dokunuştur” diyen kimdir?', a: 'Prof. Dr. Atilla Girgin',
      h: 'Girgin: iletişim her şeydir, bir bakış bile.' },
    { id: '1-tanim', e: '📖', t: 'Genel tanım ve kök', p: 3,
      s: ['Genel olarak iletişim, bilgilerin, fikirlerin ve duyguların **simgelerle** iletilmesidir.',
          'İletişim kavramı Latince **communis** kelimesinden gelir.',
          'Bu kelimenin kökünde **common**, yani ortak kelimesi vardır.',
          'Bu yüzden iletişim için **ortak anlamlı** semboller gerekir.'],
      q: 'İletişim kavramı hangi Latince kelimeden gelir?', a: 'Communis',
      h: 'Communis, common, ortak. Ortak işaret yoksa anlaşma yok.' },
    { id: '1-terim', e: '🇹🇷', t: 'İletişim terimi Türkçeye nasıl girdi?', p: 4,
      s: ['Türkiye’de **information** ve **communication** uzun süre aynı anlamda kullanıldı.',
          'İkisi de **haberleşme** anlamında kullanılıyordu.',
          'Information kelimesi olduğu gibi kaldı. Yani **enformasyon** dendi.',
          'Communication ise tam karşılığı olan **iletişim** terimiyle ifade edildi.',
          'Bu yüzden iletişim terimi Türkiye’de **çabuk kabul** edildi.'],
      x: ['information, yani **enformasyon**', 'communication, yani **iletişim**'],
      q: '“Communication” sözcüğünün Türkçe karşılığı nedir?', a: 'İletişim',
      h: 'Information olduğu gibi kaldı: enformasyon. Communication Türkçeleşti: iletişim.' },
    { id: '1-isaret', e: '🔥', t: 'İlk araç: işaretler', p: 4,
      s: ['İletişimde kullanılan araçlarda **ilk sırayı** işaretler alır.',
          'Yazının olmadığı çağlarda kırık bir dal ya da ağaçtaki bir çentik bir **haber** taşırdı.',
          'Gündüz **duman**, gece **ateş** kullanıldı.',
          'Afrikalıların tamtamı da işitsel bir işaretti.',
          'Ama işaretler **belirsizdir**. Bazen yanlış anlaşılır.'],
      x: ['Görsel işaret: duman, ateş, renkli çakıl taşı', 'İşitsel işaret: tamtam'],
      q: 'İnsanların iletişimde kullandığı araçlarda ilk sırayı ne alır?', a: 'İşaretler',
      h: 'Gündüz duman, gece ateş, kulağa tamtam. İlk medya = işaret.' },
    { id: '1-resim', e: '🖼️', t: 'Ses ve mağara resimleri', p: 4,
      s: ['İnsan önce bedenini ve doğal simgeleri kullandı.',
          'Sonra **kendi sesini** kullanarak haberleşmeyi keşfetti.',
          'Bir başka yol da **resim çizmekti**. Mağara duvarlarına resimler yapıldı.',
          'Amaç, sonra gelenlere bir **mesaj bırakmaktı**.',
          'Yazıdan önce bilginin tek kanalı, insan hafızasına dayanan **sözdü**.'],
      q: 'Yazının bulunuşundan önce bilginin aktarılabileceği tek kanal neydi?', a: 'İnsan hafızasından destek alan söz',
      h: 'Yazı yokken her şey ağızdan ağıza, yani hafızada.' },
    { id: '1-yazi', e: '📜', t: 'Yazının bulunuşu', p: 4,
      s: ['Yazının bulunuşu ve **hayvanların evcilleştirilmesi** haberleri hızlandırdı.',
          'At ve deve kullanıldı. Sonra **posta güvercinleri** de kullanıldı.',
          'Ama güvercinler düşmanın şahinlerine yakalanabiliyordu. Haberler düşmanın eline geçiyordu.',
          'Bu durum **şifrelerin** icat edilmesine yol açtı.',
          'Yazıyla birlikte haberler artık **yazılı** aktarılabildi.'],
      q: 'Posta güvercinlerinin düşman şahinlerince yakalanması neye yol açmıştır?', a: 'Şifrelerin icat edilmesine',
      h: 'Güvercin yakalandı, haber çalındı, şifre doğdu.' },
    { id: '1-tarihler', e: '🏺', t: 'Yazı ve kitabın ilk tarihleri', p: 4,
      s: ['Sümerler **M.Ö. 4000** yılında kil tabletlere yazdı.',
          'Ünitede İskenderiye Kütüphanesi’nin yapım yılı **M.Ö. 130** olarak verilir.',
          'İlk Çin kitap baskıları **M.S. 600** yılındadır.',
          'Arapların mürekkep ve kâğıt kullanması da bu yıllardadır.'],
      q: 'Ünitede Sümerlerin kil tablet üzerine yazıları hangi tarihe dayandırılır?', a: 'M.Ö. 4000',
      h: 'Sümer 4000, İskenderiye 130, Çin 600. Kil, kütüphane, kâğıt.' },
    { id: '1-gutenberg', e: '🖨️', t: 'Gutenberg ve baskı makinesi', p: 4,
      s: ['**Johannes Gutenberg** baskı makinesini **1453** yılında buldu.',
          'Bu buluş eğitimi kolaylaştırdı. İnsanlığın kaderini değiştirdi.',
          'Gutenberg **1455** yılında süslü bir İncil’i kâğıda bastı.',
          'Makinede **hareketli madeni harfler** vardı.',
          '1500 yılına kadar yaklaşık **20 milyon** kitap basıldığı ileri sürülür.'],
      q: 'Ünitede baskı makinesinin Gutenberg tarafından bulunduğu yıl hangisidir?', a: '1453',
      h: '1453: İstanbul’un fethi ve Gutenberg aynı yıl. 1455: İncil basıldı.' },
    { id: '1-rabelais', e: '📚', t: 'Herkes okuyor: Rabelais', p: 4,
      s: ['Batı’da okuma çok hızlı yayıldı.',
          'Fransız yazar **Rabelais** 1530’da şaşkınlığını dile getirdi.',
          'Ona göre artık **okumayan kalmamıştı**. Kadınlar ve çocuklar bile okuyordu.',
          '**1830**’da buharlı baskı makinelerine, **1846**’da rotatiflere geçildi.',
          'Elektrikle birlikte iletişim araçları çok hızlı gelişti.'],
      q: '“Artık okumayan kalmadı” diyen Fransız yazar kimdir?', a: 'Rabelais',
      h: 'Rabelais 1530: “Hırsız bile okuyor!” Matbaanın gücü.' },
    { id: '1-icatlar', e: '📻', t: 'Endüstri Devrimi’nden sonra icatlar', p: 5,
      s: ['19. yüzyıldaki **Endüstri Devrimi** ile birçok iletişim aracı icat edildi.',
          'Fotoğraf, telgraf, telefon, sinema, radyo ve televizyon bunlardandır.',
          'Bu icatlar kişinin toplumdaki **yaşam biçimini** değiştirdi.',
          'Kitle iletişimi hızla büyüyen bir **endüstri** oldu.',
          'Kitle iletişimi topluma **bilgi toplumu** damgasını vurdu.'],
      x: ['Fotoğraf **1829**', 'Telgraf **1837**', 'Telefon **1876**', 'İlk ses kaydı **1877**: Thomas Edison', 'Sinema ve radyo **1895**', 'Televizyon **1929**', 'Bilgisayar **1942**', 'Pardus, ilk Türk Linux işletim sistemi: **2006**'],
      q: 'Ünitede kitle iletişiminin topluma vurduğu damga nedir?', a: 'Bilgi toplumu',
      h: 'Telgraf 37, telefon 76, sinema ve radyo 95, televizyon 29.' }
  ],
  timeline: [
    [-4000, 'M.Ö. 4000', 'Sümerler kil tabletlere yazdı'],
    [600, '600', 'İlk Çin kitap baskıları'],
    [1453, '1453', 'Gutenberg baskı makinesini buldu'],
    [1455, '1455', 'Gutenberg İncil’i bastı'],
    [1530, '1530', 'Rabelais: “Artık okumayan kalmadı”'],
    [1830, '1830', 'Buharlı baskı makinelerine geçildi'],
    [1837, '1837', 'Telgraf icat edildi'],
    [1846, '1846', 'Rotatiflere geçildi'],
    [1876, '1876', 'Telefon icat edildi'],
    [1929, '1929', 'Televizyon icat edildi']
  ],
  pairs: [
    ['Communis', 'Latince kök'], ['Kitle iletişimi', 'Çok kişiye ulaşan iletişim'], ['Atilla Girgin', '“İletişim saç biçimimizdir”'],
    ['Gutenberg', 'Baskı makinesi'], ['Rabelais', '“Okumayan kalmadı”'], ['Posta güvercini', 'Şifrelerin doğuşu'],
    ['Tamtam', 'İşitsel işaret'], ['Thomas Edison', 'İlk ses kaydı']
  ]
};

export const rows = `
1|3|Toplumsal varlık|Ünitede insanı diğer canlılardan ayıran ilk ve en önemli özellik nedir?|Akıl sahibi olması|Hızlı koşması|Güçlü olması|Uzun yaşaması|İnsanı ayıran özellik akıl sahibi olması, düşünüp konuşabilmesidir.
1|3|Toplumsal varlık|Ünitede iletişim olgusundan en etkin biçimde yararlanan canlı türü hangisidir?|İnsan|Kuşlar|Arılar|Yunuslar|İnsan, iletişimden en etkin biçimde yararlanan canlı türüdür.
1|3|Amaç|Ünitede iletişimin başlıca amacı nedir?|Kişiler arası ilişkileri kurmak ve sürdürmek|Para kazanmak|Savaş kazanmak|Yalnız kalmak|İletişimin başlıca amacı kişiler arası ilişkilerin kurulması ve sürdürülmesidir.
1|3|Amaç|Ünitede iletişim nasıl bir süreç olarak düşünülmelidir?|Etki-tepki ilişkileri içinde toplumsal bir süreç|Sadece kaynakta gerçekleşen bireysel anlamlandırma|Tepkinin önem taşımadığı tek yönlü iletim|Alıcının hiçbir toplumsal bağlamı olmayan teknik bir işlem|İletişim, etki-tepki ilişkileri çerçevesinde toplumsal bir süreçtir.|Bilginin gönderen ve alan olmadan arşivlenmesi
1|3|Devrim|İletişim insanlık tarihindeki kaçıncı büyük teknolojik devrimi simgeler?|Üçüncü|Birinci|İkinci|Beşinci|İletişim üçüncü büyük teknolojik devrimi simgeler.
1|3|Devrim|Ünitede iletişim başka hangi adla nitelendirilir?|Bilginin paylaşımı|Bilginin saklanması|Bilginin silinmesi|Bilginin satılması|İletişim “bilginin paylaşımı” olarak da nitelendirilir.
1|3|Sorun çözme|Ünitede iletişimin toplumsal temelinde ne yattığı söylenir?|Sorun çözme|Eğlence|Rekabet|Savaş|İletişimin toplumsal temelinde sorun çözme yatar.
1|3|İletişim düzeni|İletişim düzeni doğrudan neyle ilgilidir?|Toplumların örgütlenme biçimiyle|Hava durumuyla|Nüfusun yaşıyla|Dağların yüksekliğiyle|İletişim düzeni toplumların örgütlenme biçimiyle ilgilidir.
1|3|Kitle iletişimi|İletişimin tekniklerle çoğaltılıp çok sayıda kişiyi etkileyecek hâle getirilmesine ne denir?|Kitle iletişimi|Kişiler arası iletişim|Grup içi iletişim|İç iletişim|Bu sürece kitle iletişimi adı verilmiştir.
1|3|Kitle iletişimi|Kitle iletişiminin ortaya çıkma sebebi nedir?|Yüz yüze iletişimin büyüyen gruplara yetersiz kalması|Telefonun yasaklanması|Yazının unutulması|Nüfusun azalması|Gruplar büyüdükçe yüz yüze iletişim yetersiz kalmıştır.
1|3|Tanım|“İletişim yüz yüze konuşmadır, saç biçimimizdir” tanımı kime aittir?|Atilla Girgin|Rabelais|Gutenberg|Thomas Edison|Bu tanım Prof. Dr. Atilla Girgin’e aittir.
1|3|Tanım|Genel olarak iletişim nedir?|Bilgi, fikir ve duyguların simgeler aracılığıyla iletilmesi|Bilgiyi alıcısına iletmeden bir arşivde toplama süreci|Kural, karar ve davranışları inceleyen bir gözlem süreci|Yalnızca kurumlardaki resmî duyuruların dağıtım süreci|İletişim; bilgi, fikir, duygu ve becerilerin simgelerle iletilmesidir.|Karmaşık bilgiyi kaynağı veya alıcısı olmadan sınıflandırma süreci
1|3|Köken|İletişim kavramı hangi Latince kelimeden gelir?|Communis|Logos|Socius|Medium|İletişim Latince “communis” kavramından gelir.
1|4|Köken|“Communis” kavramının kökeninde hangi sözcük vardır?|Common, yani ortak|Logo, yani söz|Media, yani araç|Info, yani bilgi|Communis’in kökeninde “common”, yani ortak sözcüğü vardır.
1|4|Terim|Türkiye’de information ve communication terimleri uzun süre hangi anlamda kullanılmıştır?|Haberleşme|Eğlence|Ticaret|Eğitim|İki terim uzun süre “haberleşme” anlamında kullanılmıştır.
1|4|Terim|“Information” kelimesi Türkçede nasıl kullanılmıştır?|Olduğu gibi, enformasyon olarak|İletişim olarak|Haber olarak|Medya olarak|Information kelimesi olduğu gibi “enformasyon” olarak kullanılmıştır.
1|4|İşaretler|İnsanların iletişimde kullandığı araçlarda ilk sırayı ne alır?|İşaretler|Kitaplar|Telefonlar|Gazeteler|İletişim araçlarında ilk sırayı işaretler alır.
1|4|İşaretler|Aşağıdakilerden hangisi ünitede sayılan işitsel işaretlere örnektir?|Afrikalıların tamtamı|Duman|Kırık dal|Renkli çakıl taşı|Tamtam işitsel, duman ve ateş görsel işaretlerdir.
1|4|İşaretler|İşaretlerin olumsuz yanı nedir?|Belirsiz olmaları ve yanlış anlaşılabilmeleri|Çok pahalı olmaları|Çok uzun sürmeleri|Yazı gerektirmeleri|İşaretler belirsizdir ve bazen yanlış anlaşılmalara yol açar.
1|4|Resim|İlk insanların mağara duvarlarına resim yapmasındaki temel düşünce nedir?|Sonra gelenlere mesaj bırakmak|Evi süslemek|Para kazanmak|Zaman geçirmek|Mağara resimlerindeki amaç, sonra gelenlere bir tür mesaj bırakmaktır.
1|4|Yazı|Yazının bulunuşundan önce bilginin aktarıldığı tek kanal neydi?|İnsan hafızasından destek alan söz|Kil tablet|Kitap|Mektup|Yazıdan önce tek kanal hafızaya dayanan sözdü.
1|4|Yazı|Posta güvercinlerinin düşman şahinlerince yakalanması neye yol açmıştır?|Şifrelerin icat edilmesine|Matbaanın bulunmasına|Telgrafın icadına|Atların kullanılmasına|Haberlerin düşmana geçmesi şifrelerin icadına yol açmıştır.
1|4|Tarihler|Ünitede Sümerlerin kil tablet yazıları hangi tarihe dayandırılır?|M.Ö. 4000|M.Ö. 130|M.S. 600|M.S. 1453|Sümerlerin kil tablet yazıları M.Ö. 4000 yılındadır.
1|4|Tarihler|Ünitede ilk Çin kitap baskılarının tarihi hangisidir?|M.S. 600|M.Ö. 4000|1453|1830|İlk Çin kitap baskıları M.S. 600 yılındadır.
1|4|Gutenberg|Baskı makinesini 1453 yılında bulan kişi kimdir?|Johannes Gutenberg|Thomas Edison|Rabelais|Atilla Girgin|Baskı makinesi 1453’te Johannes Gutenberg tarafından bulunmuştur.
1|4|Gutenberg|Gutenberg süslü İncil’i hangi yıl kâğıda basmıştır?|1455|1453|1500|1530|Gutenberg 1455 yılında İncil’i kâğıda basmıştır.
1|4|Gutenberg|1500 yılına kadar yaklaşık kaç kitap basıldığı ileri sürülür?|20 milyon|2 bin|200 bin|2 milyar|1500’e gelindiğinde 20 milyon dolayında kitap basıldığı ileri sürülür.
1|4|Rabelais|1530’da “Artık okumayan kalmadı” diyen Fransız yazar kimdir?|Rabelais|Gutenberg|Edison|Girgin|Bu söz Fransız yazar Rabelais’ye aittir.
1|4|Baskı|Rotatif baskı makinelerine hangi yıl geçilmiştir?|1846|1830|1453|1895|1830’da buharlı baskıya, 1846’da rotatiflere geçilmiştir.
1|5|İcatlar|Ünitedeki listeye göre telefon hangi yıl icat edilmiştir?|1876|1837|1895|1929|Listede telefon 1876, telgraf 1837 olarak verilir.
1|5|İcatlar|Ünitede ilk ses kaydı kimle ilişkilendirilir?|Thomas Edison|Gutenberg|Rabelais|Atilla Girgin|İlk ses kaydı 1877’de Thomas Edison’a aittir.
1|5|İcatlar|Ünitede ilk Türk Linux işletim sistemi olarak hangisi geçer?|Pardus|Windows|Macintosh|Navigator|Pardus 2006, ilk Türk Linux işletim sistemidir.
1|5|Bilgi toplumu|Kitle iletişimi topluma hangi damgayı vurmuştur?|Bilgi toplumu|Tarım toplumu|Avcı toplumu|Kabile toplumu|Kitle iletişimi topluma “bilgi toplumu” damgasını vurmuştur.
`;
